import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Calculator,
  CheckCircle2,
  Clock,
  Download,
  Info,
  MessageSquareText,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { CALC_I18N } from '../i18n/simulatorAndCalcI18n';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import type { RoiContextSnapshot } from '../utils/consultationContext';
import {
  createOfflineFallbackPtax,
  fetchLatestBcbPtaxRates,
  type PtaxRates,
} from '../utils/bcbPtax';
import { formatBRL, formatNumberPtBR, formatUSD } from '../utils/fairTradeMath';
import {
  calculateRoiAndCashflow,
  COFFEE_TYPES_META,
  formatEUR,
  getTechnicalDefaultsForQuickMode,
  ROI_SCENARIO_PRESETS,
  type CalculatorMode,
  type CoffeeTypeId,
  type RoiScenarioId,
} from '../utils/roiCalculator';
import { BcbPtaxWidget } from './BcbPtaxWidget';
import { CoffeePricePanel } from './CoffeePricePanel';
import { CumulativeCashflowChart } from './CumulativeCashflowChart';
import { InfoTooltip } from './InfoTooltip';

const SCENARIO_ORDER: RoiScenarioId[] = ['4c', 'rainforest', 'fairtrade', 'organic'];

interface FairTradeCalculatorProps {
  locale?: Locale;
  onRoiSnapshotChange?: (snapshot: RoiContextSnapshot | undefined) => void;
  onOpenConsultation?: () => void;
}

export const FairTradeCalculator: React.FC<FairTradeCalculatorProps> = ({
  locale = 'pt',
  onRoiSnapshotChange,
  onOpenConsultation,
}) => {
  const t = CALC_I18N[locale];

  // 1. BCB PTAX state
  const [ptaxRates, setPtaxRates] = useState<PtaxRates>(() =>
    createOfflineFallbackPtax(new Date(), locale),
  );
  const [ptaxLoading, setPtaxLoading] = useState<boolean>(true);
  const [ptaxJustUpdated, setPtaxJustUpdated] = useState<boolean>(false);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadPtax = async () => {
    if (noticeTimerRef.current) {
      clearTimeout(noticeTimerRef.current);
      noticeTimerRef.current = null;
    }
    setPtaxJustUpdated(false);
    setPtaxLoading(true);
    const [latest] = await Promise.all([
      fetchLatestBcbPtaxRates(4500, fetch, new Date(), locale),
      new Promise((resolve) => setTimeout(resolve, 450)),
    ]);
    setPtaxRates(latest);
    setPtaxLoading(false);
    setPtaxJustUpdated(true);
    noticeTimerRef.current = setTimeout(() => {
      setPtaxJustUpdated(false);
      noticeTimerRef.current = null;
    }, 4500);
  };

  useEffect(() => {
    let active = true;
    fetchLatestBcbPtaxRates(4500, fetch, new Date(), locale).then((latest) => {
      if (!active) return;
      setPtaxRates((prev) =>
        prev.source === 'manual_override' ? prev : latest,
      );
      setPtaxLoading(false);
    });
    return () => {
      active = false;
      if (noticeTimerRef.current) {
        clearTimeout(noticeTimerRef.current);
      }
    };
  }, [locale]);

  const handleManualRateChange = (currency: 'usd' | 'eur', value: number) => {
    setPtaxRates((prev) => ({
      ...prev,
      usdSellBrl: currency === 'usd' ? value : prev.usdSellBrl,
      eurSellBrl: currency === 'eur' ? value : prev.eurSellBrl,
      source: 'manual_override',
    }));
  };

  // 2. Coffee market price & calculator mode
  const [mode, setMode] = useState<CalculatorMode>('quick');
  const [coffeeType, setCoffeeType] = useState<CoffeeTypeId>('arabica');
  const [baseBagPriceBrl, setBaseBagPriceBrl] = useState<number>(
    COFFEE_TYPES_META.arabica.defaultPriceBrl,
  );
  const [resetSignal, setResetSignal] = useState<number>(0);

  // 3. 4 Quick inputs (Area and Productivity start empty so user drives simulation)
  const [areaHa, setAreaHa] = useState<number>(0);
  const [productivityBagsPerHa, setProductivityBagsPerHa] = useState<number>(0);
  const [hasCooperative, setHasCooperative] = useState<boolean>(true);
  const [scenario, setScenario] = useState<RoiScenarioId>('rainforest');
  const [calcValidationNotice, setCalcValidationNotice] = useState<boolean>(false);
  const [wasResetNotice, setWasResetNotice] = useState<boolean>(false);

  // 4. Advanced editable technical & sensitivity fields
  const [farmingCostPerHaBrl, setFarmingCostPerHaBrl] = useState<number>(
    COFFEE_TYPES_META.arabica.defaultCostPerHaBrl,
  );
  const [initialCapexBrl, setInitialCapexBrl] = useState<number>(
    ROI_SCENARIO_PRESETS.rainforest.baseCapexBrl,
  );
  const [annualAuditOpexBrl, setAnnualAuditOpexBrl] = useState<number>(
    Math.round(ROI_SCENARIO_PRESETS.rainforest.baseOpexAuditBrl * 0.45),
  );
  const [annualLabIsoBrl, setAnnualLabIsoBrl] = useState<number>(
    Math.round(ROI_SCENARIO_PRESETS.rainforest.baseLabIso17025Brl * 0.65),
  );
  const [premiumPercent, setPremiumPercent] = useState<number>(
    ROI_SCENARIO_PRESETS.rainforest.defaultPremiumPct,
  );

  const syncAdvancedFromDefaults = (
    nextCoffeeType: CoffeeTypeId,
    nextArea: number,
    nextCoop: boolean,
    nextScenario: RoiScenarioId,
  ) => {
    const defaults = getTechnicalDefaultsForQuickMode(
      nextCoffeeType,
      nextArea,
      nextCoop,
      nextScenario,
    );
    setFarmingCostPerHaBrl(defaults.farmingCostPerHaBrl);
    setInitialCapexBrl(defaults.initialCapexBrl);
    setAnnualAuditOpexBrl(defaults.annualAuditOpexBrl);
    setAnnualLabIsoBrl(defaults.annualLabIsoBrl);
    setPremiumPercent(defaults.premiumPercent);
  };

  const handleCoffeeTypeChange = (nextType: CoffeeTypeId) => {
    setCoffeeType(nextType);
    const meta = COFFEE_TYPES_META[nextType];
    setBaseBagPriceBrl(meta.defaultPriceBrl);
    setFarmingCostPerHaBrl(meta.defaultCostPerHaBrl);
  };

  const handleScenarioChange = (nextScenario: RoiScenarioId) => {
    setScenario(nextScenario);
    syncAdvancedFromDefaults(coffeeType, areaHa, hasCooperative, nextScenario);
  };

  const handleCooperativeChange = (nextCoop: boolean) => {
    setHasCooperative(nextCoop);
    if (mode === 'quick') {
      syncAdvancedFromDefaults(coffeeType, areaHa, nextCoop, scenario);
    } else {
      const defaults = getTechnicalDefaultsForQuickMode(coffeeType, areaHa, nextCoop, scenario);
      setAnnualAuditOpexBrl(defaults.annualAuditOpexBrl);
      setAnnualLabIsoBrl(defaults.annualLabIsoBrl);
      setInitialCapexBrl(defaults.initialCapexBrl);
    }
  };

  const [assumptionsRestored, setAssumptionsRestored] = useState<boolean>(false);

  const handleModeSwitch = (nextMode: CalculatorMode) => {
    if (nextMode === 'advanced' && mode === 'quick') {
      syncAdvancedFromDefaults(coffeeType, areaHa, hasCooperative, scenario);
    }
    setMode(nextMode);
  };

  const handleRestoreTechnicalAssumptions = () => {
    const safeArea = areaHa > 0 ? areaHa : 10;
    const defaults = getTechnicalDefaultsForQuickMode(
      coffeeType,
      safeArea,
      hasCooperative,
      scenario,
    );
    setFarmingCostPerHaBrl(defaults.farmingCostPerHaBrl);
    setInitialCapexBrl(defaults.initialCapexBrl);
    setAnnualAuditOpexBrl(defaults.annualAuditOpexBrl);
    setAnnualLabIsoBrl(defaults.annualLabIsoBrl);
    setPremiumPercent(defaults.premiumPercent);
    setAssumptionsRestored(true);
    setTimeout(() => setAssumptionsRestored(false), 2500);
  };

  const handleResetSimulation = () => {
    setAreaHa(0);
    setProductivityBagsPerHa(0);
    setBaseBagPriceBrl(COFFEE_TYPES_META[coffeeType].defaultPriceBrl);
    syncAdvancedFromDefaults(coffeeType, 0, hasCooperative, scenario);
    setCalcValidationNotice(false);
    setWasResetNotice(true);
    setResetSignal((n) => n + 1);
  };

  const handleCalculateViability = () => {
    if (areaHa <= 0 || productivityBagsPerHa <= 0 || baseBagPriceBrl <= 0) {
      setCalcValidationNotice(true);
      return;
    }
    setCalcValidationNotice(false);
    setWasResetNotice(false);
    document.getElementById('roi-results-area')?.scrollIntoView({ behavior: 'smooth' });
  };

  // 5. Run simulation
  const sim = useMemo(
    () =>
      calculateRoiAndCashflow(
        {
          mode,
          coffeeType,
          baseBagPriceBrl,
          areaHa,
          productivityBagsPerHa,
          hasCooperative,
          scenario,
          farmingCostPerHaBrl,
          initialCapexBrl,
          annualAuditOpexBrl,
          annualLabIsoBrl,
          premiumPercent,
          usdBrl: ptaxRates.usdSellBrl,
          eurBrl: ptaxRates.eurSellBrl,
        },
        locale,
      ),
    [
      mode,
      coffeeType,
      baseBagPriceBrl,
      areaHa,
      productivityBagsPerHa,
      hasCooperative,
      scenario,
      farmingCostPerHaBrl,
      initialCapexBrl,
      annualAuditOpexBrl,
      annualLabIsoBrl,
      premiumPercent,
      ptaxRates.usdSellBrl,
      ptaxRates.eurSellBrl,
      locale,
    ],
  );

  const selectedScenarioMeta = t.scenarios[scenario];

  useEffect(() => {
    if (!onRoiSnapshotChange) return;
    if (sim.isZeroed) {
      onRoiSnapshotChange(undefined);
      return;
    }
    onRoiSnapshotChange({
      coffeeTypeLabel: t.coffeeTypes[coffeeType],
      areaHa,
      productivityBagsPerHa,
      hasCooperative,
      scenarioLabel: selectedScenarioMeta.label,
      baseBagPriceBrl,
      effectivePremiumPercent: sim.effectivePremiumPercent,
      paybackLabel: sim.paybackLabel,
      fiveYearIncrementalGainBrl: sim.fiveYearIncrementalGainBrl,
    });
  }, [
    areaHa,
    baseBagPriceBrl,
    coffeeType,
    hasCooperative,
    onRoiSnapshotChange,
    productivityBagsPerHa,
    selectedScenarioMeta.label,
    sim.effectivePremiumPercent,
    sim.fiveYearIncrementalGainBrl,
    sim.isZeroed,
    sim.paybackLabel,
    t.coffeeTypes,
  ]);

  const usdFx = ptaxRates.usdSellBrl > 0 ? ptaxRates.usdSellBrl : 5.7;
  const eurFx = ptaxRates.eurSellBrl > 0 ? ptaxRates.eurSellBrl : 6.15;

  const formatMultiCurrency = (brlValue: number, decimals = 0) => {
    const safe = Number.isFinite(brlValue) ? brlValue : 0;
    const usd = safe / usdFx;
    const eur = safe / eurFx;
    return {
      brl: formatBRL(safe, decimals, locale),
      usd: formatUSD(usd, decimals, locale),
      eur: formatEUR(eur, decimals, locale),
    };
  };

  const handleExportCsv = () => {
    const lines = [
      [t.csv.title],
      [t.csv.scenario, selectedScenarioMeta.label],
      [t.csv.species, t.coffeeTypes[coffeeType]],
      [t.csv.area, String(areaHa)],
      [t.csv.yield, String(productivityBagsPerHa)],
      [t.csv.coop, hasCooperative ? t.csv.yes : t.csv.no],
      [t.csv.usdFx, usdFx.toFixed(4)],
      [t.csv.eurFx, eurFx.toFixed(4)],
      [t.csv.premiumPct, String(sim.effectivePremiumPercent)],
      [t.csv.payback, sim.paybackLabel],
      [],
      [t.csv.dreHeader, t.csv.conventional, selectedScenarioMeta.shortLabel],
      [
        t.csv.grossRev,
        sim.conventionalDre.grossRevenueBrl.toFixed(2),
        sim.certifiedMatureDre.grossRevenueBrl.toFixed(2),
      ],
      [
        t.csv.opCosts,
        sim.conventionalDre.totalCostsBrl.toFixed(2),
        sim.certifiedMatureDre.totalCostsBrl.toFixed(2),
      ],
      [
        t.csv.netProfit,
        sim.conventionalDre.netProfitBrl.toFixed(2),
        sim.certifiedMatureDre.netProfitBrl.toFixed(2),
      ],
      [
        t.csv.profitHa,
        sim.conventionalDre.profitPerHaBrl.toFixed(2),
        sim.certifiedMatureDre.profitPerHaBrl.toFixed(2),
      ],
      [
        t.csv.marginBag,
        sim.conventionalDre.netMarginPerBagBrl.toFixed(2),
        sim.certifiedMatureDre.netMarginPerBagBrl.toFixed(2),
      ],
      [],
      [
        t.csv.year,
        t.csv.phase,
        t.csv.cumConv,
        `${t.csv.cumCertPrefix} ${selectedScenarioMeta.shortLabel} (R$)`,
        t.csv.netGainCum,
      ],
      ...sim.yearlyCashflow.map((y) => [
        y.yearLabel,
        y.phaseLabel,
        y.conventionalCumulativeBrl.toFixed(2),
        y.certifiedCumulativeBrl.toFixed(2),
        y.incrementalCumulativeBrl.toFixed(2),
      ]),
    ];

    const csv = lines.map((row) => row.map((cell) => `"${cell}"`).join(';')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `agrocertifica-estudo-roi-${scenario}-${areaHa}ha.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const dreRows = [
    {
      label: t.dre.rows.bagPrice,
      conv: sim.conventionalDre.pricePerBagBrl,
      cert: sim.certifiedMatureDre.pricePerBagBrl,
      decimals: 2,
    },
    {
      label: t.dre.rows.grossRevenue,
      conv: sim.conventionalDre.grossRevenueBrl,
      cert: sim.certifiedMatureDre.grossRevenueBrl,
      decimals: 0,
    },
    {
      label: t.dre.rows.opexCosts,
      conv: sim.conventionalDre.totalCostsBrl,
      cert: sim.certifiedMatureDre.totalCostsBrl,
      decimals: 0,
      isCost: true,
    },
    {
      label: t.dre.rows.netProfit,
      conv: sim.conventionalDre.netProfitBrl,
      cert: sim.certifiedMatureDre.netProfitBrl,
      decimals: 0,
      highlight: true,
    },
    {
      label: t.dre.rows.profitPerHa,
      conv: sim.conventionalDre.profitPerHaBrl,
      cert: sim.certifiedMatureDre.profitPerHaBrl,
      decimals: 0,
    },
    {
      label: t.dre.rows.marginPerBag,
      conv: sim.conventionalDre.netMarginPerBagBrl,
      cert: sim.certifiedMatureDre.netMarginPerBagBrl,
      decimals: 2,
    },
  ];

  const certPriceMulti = formatMultiCurrency(sim.certifiedMatureDre.pricePerBagBrl, 2);
  const fiveYearGainMulti = formatMultiCurrency(sim.fiveYearIncrementalGainBrl, 0);
  const annualDeltaProfit =
    sim.certifiedMatureDre.netProfitBrl - sim.conventionalDre.netProfitBrl;
  const premiumBrlPerBag =
    sim.certifiedMatureDre.pricePerBagBrl - sim.conventionalDre.pricePerBagBrl;

  return (
    <section
      id="calculadora-roi"
      className="scroll-mt-20 py-10 sm:py-14 border-b border-[#1F2937]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Page Header + Reset & Print Export */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {t.headerKickerBefore}{' '}
              <InfoTooltip glossaryKey="fob" inlineText={t.headerFobInline} />
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              {t.headerTitle}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#1F2937]/80 leading-relaxed">
              {t.headerSubtitle}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-testid="roi-reset-btn"
              onClick={handleResetSimulation}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white hover:bg-[#F9F8F6] text-[#1F2937] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.resetSimulationBtn}</span>
            </button>

            <button
              type="button"
              data-testid="roi-export-csv-btn"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1B4332]/25 bg-white hover:bg-[#F9F8F6] text-[#1B4332] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.exportCsvBtn}</span>
            </button>

            <button
              type="button"
              data-testid="roi-print-btn"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.printPdfBtn}</span>
            </button>
          </div>
        </div>

        {/* Reset Confirmation Notice (after explicit Reset) */}
        {wasResetNotice && sim.isZeroed && (
          <div
            role="status"
            data-testid="roi-empty-notice"
            className="rounded-xl border border-[#B45309]/35 bg-[#B45309]/10 px-4 py-3.5 flex items-center gap-3 text-xs sm:text-sm font-semibold text-[#B45309]"
          >
            <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.resetEmptyNotice}</span>
          </div>
        )}

        {/* 1. BCB PTAX Official Currency Widget */}
        <BcbPtaxWidget
          locale={locale}
          rates={ptaxRates}
          loading={ptaxLoading}
          justUpdated={ptaxJustUpdated}
          resetSignal={resetSignal}
          onRefreshPtax={loadPtax}
          onManualRateChange={handleManualRateChange}
        />

        {/* 2. Coffee Reference Price Panel (CEPEA / CONAB / NY) */}
        <CoffeePricePanel
          locale={locale}
          resetSignal={resetSignal}
          coffeeType={coffeeType}
          onChangeCoffeeType={handleCoffeeTypeChange}
          baseBagPriceBrl={baseBagPriceBrl}
          onChangeBaseBagPriceBrl={setBaseBagPriceBrl}
          usdBrl={usdFx}
          eurBrl={eurFx}
        />

        {/* 3. Two-Mode Simulation Workspace */}
        <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 space-y-6">
          {/* Mode Toggle Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#1F2937]/10">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
                {t.workspace.title}
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#1F2937]/75">
                {t.workspace.subtitle}
              </p>
            </div>

            <div
              role="group"
              aria-label={t.workspace.modeAria}
              className="no-print grid grid-cols-1 sm:grid-cols-2 gap-2 p-1 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/12 shrink-0"
            >
              <button
                type="button"
                data-testid="mode-quick-btn"
                aria-pressed={mode === 'quick'}
                onClick={() => handleModeSwitch('quick')}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'quick'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#1F2937] hover:bg-white'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.workspace.modeQuick}</span>
              </button>

              <button
                type="button"
                data-testid="mode-advanced-btn"
                aria-pressed={mode === 'advanced'}
                onClick={() => handleModeSwitch('advanced')}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  mode === 'advanced'
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#1F2937] hover:bg-white'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.workspace.modeAdvanced}</span>
              </button>
            </div>
          </div>

          {/* 4 Essential Inputs (Shared across both modes) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="roi-area-ha" className="block text-xs font-semibold text-[#1F2937]">
                {t.workspace.areaLabel}
              </label>
              <input
                id="roi-area-ha"
                data-testid="roi-area-input"
                type="number"
                min={0}
                max={10000}
                step={0.5}
                placeholder={t.workspace.areaPlaceholder}
                value={areaHa === 0 ? '' : areaHa}
                onChange={(e) => {
                  const raw = e.target.value;
                  setAreaHa(raw === '' ? 0 : Math.max(0, Number(raw) || 0));
                  setCalcValidationNotice(false);
                  setWasResetNotice(false);
                }}
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-base font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/70 tabular-nums">
                {t.workspace.totalVolumePrefix}{' '}
                {formatNumberPtBR(sim.conventionalDre.totalBags, 0, locale)}{' '}
                {t.workspace.bagsPerYearSuffix}
              </p>
            </div>

            <div>
              <label htmlFor="roi-yield" className="block text-xs font-semibold text-[#1F2937]">
                {t.workspace.yieldLabel}
              </label>
              <input
                id="roi-yield"
                data-testid="roi-yield-input"
                type="number"
                min={0}
                max={150}
                step={1}
                placeholder={t.workspace.yieldPlaceholder}
                value={productivityBagsPerHa === 0 ? '' : productivityBagsPerHa}
                onChange={(e) => {
                  const raw = e.target.value;
                  setProductivityBagsPerHa(raw === '' ? 0 : Math.max(0, Number(raw) || 0));
                  setCalcValidationNotice(false);
                  setWasResetNotice(false);
                }}
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-base font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/70">{t.workspace.yieldHint}</p>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1F2937]">
                {t.workspace.coopLabel}
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {[
                  { val: true, label: t.workspace.yes },
                  { val: false, label: t.workspace.no },
                ].map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    data-testid={`roi-coop-${opt.val ? 'yes' : 'no'}`}
                    aria-pressed={hasCooperative === opt.val}
                    onClick={() => handleCooperativeChange(opt.val)}
                    className={`min-h-[44px] px-3 rounded-lg border text-sm font-bold transition-colors cursor-pointer ${
                      hasCooperative === opt.val
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-[#F9F8F6] text-[#1F2937] border-[#1F2937]/15 hover:border-[#1B4332]/45'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="mt-1 text-[11px] text-[#1F2937]/70">{t.workspace.coopHint}</p>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1F2937]">
                {t.workspace.scenarioLabel}
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {SCENARIO_ORDER.map((id) => {
                  const scMeta = t.scenarios[id];
                  const active = scenario === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      data-testid={`roi-scenario-${id}`}
                      aria-pressed={active}
                      onClick={() => handleScenarioChange(id)}
                      className={`min-h-[44px] px-2.5 py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#6F3E2C] text-white border-[#6F3E2C]'
                          : 'bg-[#F9F8F6] text-[#1F2937] border-[#1F2937]/15 hover:border-[#6F3E2C]/45'
                      }`}
                    >
                      {scMeta.shortLabel}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Fairtrade Cooperative Rule Advisory */}
          {scenario === 'fairtrade' && !hasCooperative && (
            <div
              data-testid="fairtrade-coop-warning"
              className="p-4 rounded-xl bg-[#B45309]/8 border border-[#B45309]/30 flex items-start gap-3"
            >
              <AlertTriangle className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-xs sm:text-sm text-[#1F2937]/90 leading-relaxed">
                <p className="font-bold text-[#B45309]">{t.workspace.fairtradeWarningTitle}</p>
                <p className="mt-0.5">{t.workspace.fairtradeWarningBody}</p>
              </div>
            </div>
          )}

          {/* Quick Mode Auto-filled Benchmark Summary OR Advanced Editable Controls */}
          {mode === 'quick' ? (
            <div
              data-testid="quick-mode-summary"
              className="p-4 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs"
            >
              <div>
                <p className="text-[#1F2937]/70">{t.workspace.quickFarmingCost}</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveFarmingCostPerHaBrl, 0, locale)}
                  {t.workspace.perHa}
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">{t.workspace.quickCapex}</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveCapexBrl, 0, locale)}
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">{t.workspace.quickOpex}</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveAuditOpexBrl, 0, locale)}
                  {t.workspace.perYear}
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">{t.workspace.quickLab}</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveLabIsoBrl, 0, locale)}
                  {t.workspace.perYear}
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">{t.workspace.quickPremium}</p>
                <p className="mt-0.5 font-bold text-[#15803D] tabular-nums">
                  +{sim.effectivePremiumPercent}% (+{formatBRL(premiumBrlPerBag, 2, locale)}
                  {t.workspace.perBagShort})
                </p>
              </div>
            </div>
          ) : (
            <div
              data-testid="advanced-mode-panel"
              className="p-4 sm:p-5 rounded-xl bg-[#F9F8F6] border border-[#1B4332]/20 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3.5 border-b border-[#1F2937]/10">
                <div>
                  <p className="text-xs font-bold text-[#1B4332]">
                    {t.workspace.advHeaderPrefix} ({selectedScenarioMeta.shortLabel} ·{' '}
                    {t.coffeeTypes[coffeeType]})
                  </p>
                  <p className="text-[11px] text-[#1F2937]/70 mt-0.5">{t.workspace.advHeaderHint}</p>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                  {assumptionsRestored && (
                    <span
                      role="status"
                      aria-live="polite"
                      data-testid="assumptions-restored-feedback"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.workspace.assumptionsRestored}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    data-testid="restore-advanced-defaults-btn"
                    onClick={handleRestoreTechnicalAssumptions}
                    className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#1B4332]/25 bg-white hover:bg-[#1B4332] hover:text-white text-xs font-semibold text-[#1B4332] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.workspace.restoreAssumptionsBtn}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="adv-farming-cost" className="block text-xs font-semibold text-[#1F2937]">
                    {t.workspace.advFarmingLabel}
                  </label>
                  <input
                    id="adv-farming-cost"
                    data-testid="adv-farming-cost-input"
                    type="number"
                    min={0}
                    max={100000}
                    step={250}
                    placeholder="0"
                    value={farmingCostPerHaBrl === 0 ? '' : farmingCostPerHaBrl}
                    onChange={(e) =>
                      setFarmingCostPerHaBrl(
                        e.target.value === '' ? 0 : Math.max(0, Number(e.target.value) || 0),
                      )
                    }
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="adv-capex" className="block text-xs font-semibold text-[#1F2937]">
                    {t.workspace.advCapexLabel}
                  </label>
                  <input
                    id="adv-capex"
                    data-testid="adv-capex-input"
                    type="number"
                    min={0}
                    max={2000000}
                    step={500}
                    placeholder="0"
                    value={initialCapexBrl === 0 ? '' : initialCapexBrl}
                    onChange={(e) =>
                      setInitialCapexBrl(
                        e.target.value === '' ? 0 : Math.max(0, Number(e.target.value) || 0),
                      )
                    }
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="adv-opex-audit" className="block text-xs font-semibold text-[#1F2937]">
                    {t.workspace.advOpexLabel}
                  </label>
                  <input
                    id="adv-opex-audit"
                    data-testid="adv-opex-input"
                    type="number"
                    min={0}
                    max={500000}
                    step={250}
                    placeholder="0"
                    value={annualAuditOpexBrl === 0 ? '' : annualAuditOpexBrl}
                    onChange={(e) =>
                      setAnnualAuditOpexBrl(
                        e.target.value === '' ? 0 : Math.max(0, Number(e.target.value) || 0),
                      )
                    }
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="adv-lab-iso" className="block text-xs font-semibold text-[#1F2937]">
                    {t.workspace.advLabLabel}
                  </label>
                  <input
                    id="adv-lab-iso"
                    data-testid="adv-lab-input"
                    type="number"
                    min={0}
                    max={200000}
                    step={200}
                    placeholder="0"
                    value={annualLabIsoBrl === 0 ? '' : annualLabIsoBrl}
                    onChange={(e) =>
                      setAnnualLabIsoBrl(
                        e.target.value === '' ? 0 : Math.max(0, Number(e.target.value) || 0),
                      )
                    }
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>
              </div>

              {/* Sensitivity Slider */}
              <div className="pt-3 border-t border-[#1F2937]/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label htmlFor="adv-premium-slider" className="text-xs sm:text-sm font-bold text-[#1B4332]">
                    {t.workspace.sliderLabel}
                  </label>
                  <span
                    data-testid="adv-premium-readout"
                    className="text-xs sm:text-sm font-bold text-[#15803D] tabular-nums"
                  >
                    +{premiumPercent}% (+{formatBRL(premiumBrlPerBag, 2, locale)}
                    {t.workspace.perBagShort} · +{formatUSD(premiumBrlPerBag / usdFx, 2, locale)} · +
                    {formatEUR(premiumBrlPerBag / eurFx, 2, locale)})
                  </span>
                </div>
                <input
                  id="adv-premium-slider"
                  data-testid="adv-premium-slider"
                  type="range"
                  min={0}
                  max={50}
                  step={1}
                  value={premiumPercent}
                  onChange={(e) => setPremiumPercent(Number(e.target.value))}
                  className="w-full accent-[#D97706] cursor-pointer h-3"
                />
                <div className="flex justify-between text-[11px] text-[#1F2937]/65 tabular-nums mt-1">
                  <span>{t.workspace.sliderZero}</span>
                  <span>{t.workspace.sliderFtRef}</span>
                  <span>{t.workspace.sliderOrgRef}</span>
                  <span>{t.workspace.sliderMicroRef}</span>
                </div>
              </div>
            </div>
          )}

          {/* Primary Calculate CTA & Inline Input Validation */}
          <div className="no-print pt-2 border-t border-[#1F2937]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex-1">
              {calcValidationNotice && (
                <p
                  role="status"
                  data-testid="roi-calc-validation"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#991B1B]"
                >
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.workspace.calculateMissingNotice}</span>
                </p>
              )}
            </div>

            <button
              type="button"
              data-testid="roi-calculate-btn"
              onClick={handleCalculateViability}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors shrink-0 cursor-pointer"
            >
              <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.workspace.calculateBtn}</span>
            </button>
          </div>
        </div>

        {/* Results Container: Shown only after producer fills Area & Productivity */}
        <div id="roi-results-area" className="space-y-6 scroll-mt-24">
          {sim.isZeroed ? (
            <div
              data-testid="roi-pending-results-card"
              className="bg-white rounded-xl border border-[#1B4332]/20 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            >
              <div className="flex items-start gap-3.5 max-w-2xl">
                <Calculator className="w-6 h-6 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
                    {t.workspace.pendingResultsTitle}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#1F2937]/80 leading-relaxed">
                    {t.workspace.pendingResultsBody}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCalculateViability}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs sm:text-sm font-semibold shrink-0 transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.workspace.calculateBtn}</span>
              </button>
            </div>
          ) : (
            <>

        {/* 4. Top Economic KPIs: Payback, Bag Price, 5-Year Incremental Gain */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            data-testid="kpi-payback-card"
            className="bg-white rounded-xl border border-[#1F2937]/12 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                {t.kpis.paybackTitle}
              </p>
              <Clock className="w-5 h-5 text-[#D97706] shrink-0" aria-hidden="true" />
            </div>
            <p
              data-testid="roi-payback-value"
              className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] tabular-nums"
            >
              {sim.isZeroed ? t.kpis.noSimulationDash : sim.paybackLabel}
            </p>
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              {t.kpis.paybackNote.replace(
                '{capex}',
                formatBRL(sim.effectiveCapexBrl, 0, locale),
              )}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                {t.kpis.bagPricePrefix} · {selectedScenarioMeta.shortLabel}
              </p>
              <TrendingUp className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] tabular-nums">
              {sim.isZeroed ? t.kpis.noSimulationDash : certPriceMulti.brl}
            </p>
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              {certPriceMulti.usd}
              {t.workspace.perBagShort} · {certPriceMulti.eur}
              {t.workspace.perBagShort} (+{sim.effectivePremiumPercent}%)
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                {t.kpis.gain5YrTitle}
              </p>
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
            </div>
            <p
              data-testid="roi-5yr-gain-value"
              className={`mt-2 font-serif text-2xl sm:text-3xl font-bold tabular-nums ${
                sim.fiveYearIncrementalGainBrl >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
              }`}
            >
              {sim.isZeroed
                ? t.kpis.noSimulationDash
                : `${sim.fiveYearIncrementalGainBrl >= 0 ? '+' : ''}${fiveYearGainMulti.brl}`}
            </p>
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              {fiveYearGainMulti.usd} · {fiveYearGainMulti.eur} {t.kpis.aboveConvSuffix}
            </p>
          </div>
        </div>

        {/* 5. Side-by-Side Comparative DRE (R$ + US$ + EUR) */}
        <div
          data-testid="comparative-dre-card"
          className="bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden"
        >
          <div className="p-5 sm:p-6 border-b border-[#1F2937]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
                {t.dre.titlePrefix} {selectedScenarioMeta.label}
                {t.dre.vsLabel}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">
                {scenario === 'organic' ? t.dre.organicSubtitle : t.dre.regularSubtitle}
              </p>
            </div>
            <div className="text-xs font-semibold text-[#15803D] tabular-nums shrink-0">
              {t.dre.annualDeltaLabel}{' '}
              {annualDeltaProfit >= 0 ? '+' : ''}
              {formatBRL(annualDeltaProfit, 0, locale)}
              {t.workspace.perYear}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-bold text-[#1B4332]">
                  <th className="py-3.5 px-5">{t.dre.colIndicator}</th>
                  <th className="py-3.5 px-5 text-right text-[#6F3E2C]">
                    {t.dre.colConventional}
                  </th>
                  <th className="py-3.5 px-5 text-right text-[#1B4332]">
                    {selectedScenarioMeta.shortLabel}
                  </th>
                  <th className="py-3.5 px-5 text-right text-[#15803D]">{t.dre.colVariation}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                {dreRows.map((row) => {
                  const convMulti = formatMultiCurrency(row.conv, row.decimals);
                  const certMulti = formatMultiCurrency(row.cert, row.decimals);
                  const diff = row.cert - row.conv;
                  const favorable = row.isCost ? diff <= 0 : diff >= 0;

                  return (
                    <tr
                      key={row.label}
                      className={row.highlight ? 'bg-[#1B4332]/4 font-semibold' : ''}
                    >
                      <td className="py-4 px-5 text-[#1F2937] align-top">
                        <span className={row.highlight ? 'font-bold text-[#1B4332]' : 'font-medium'}>
                          {row.label}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-right align-top tabular-nums">
                        <div className="font-bold text-[#6F3E2C]">{convMulti.brl}</div>
                        <div className="text-[11px] text-[#1F2937]/65 mt-0.5">
                          {convMulti.usd} · {convMulti.eur}
                        </div>
                      </td>

                      <td className="py-4 px-5 text-right align-top tabular-nums">
                        <div className="font-bold text-[#1B4332]">{certMulti.brl}</div>
                        <div className="text-[11px] text-[#1F2937]/65 mt-0.5">
                          {certMulti.usd} · {certMulti.eur}
                        </div>
                      </td>

                      <td className="py-4 px-5 text-right align-top tabular-nums">
                        <span
                          className={`inline-block font-bold ${
                            favorable ? 'text-[#15803D]' : 'text-[#B45309]'
                          }`}
                        >
                          {diff >= 0 ? '+' : ''}
                          {formatBRL(diff, row.decimals, locale)}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* 6. 5-Year Cumulative Cashflow Chart */}
        <CumulativeCashflowChart
          locale={locale}
          data={sim.yearlyCashflow}
          scenarioLabel={selectedScenarioMeta.shortLabel}
          isOrganic={scenario === 'organic'}
          premiumPercent={sim.effectivePremiumPercent}
        />
            </>
          )}
        </div>

        {/* 7. Methodological Transparency Note */}
        <div
          data-testid="methodology-note"
          className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-[#1F2937]/80 leading-relaxed space-y-1.5">
            <h4 className="font-serif text-base font-bold text-[#1B4332]">{t.methodology.title}</h4>
            <p>
              <strong>{t.methodology.p1Lead}</strong> {t.methodology.p1Body}
            </p>
            <p>
              <strong>{t.methodology.p2Lead}</strong> {t.methodology.p2Body}
            </p>
            <p>
              <strong>{t.methodology.p3Lead}</strong> {t.methodology.p3Body}
            </p>
          </div>
        </div>

        {/* 8. Footer Consultancy Callout */}
        {onOpenConsultation && (
          <div className="no-print bg-white rounded-xl border border-[#1B4332]/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                {t.support.kicker}
              </p>
              <h4 className="mt-1 font-serif text-base sm:text-lg font-bold text-[#1B4332]">
                {t.support.title}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">
                {t.support.subtitleTemplate
                  .replace('{scenario}', selectedScenarioMeta.shortLabel)
                  .replace('{area}', String(areaHa))}
              </p>
            </div>
            <button
              type="button"
              data-testid="roi-consult-cta"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{TRANSLATIONS[locale].consultation.roiConsultCta}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
