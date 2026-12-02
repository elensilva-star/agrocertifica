import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Info,
  MessageSquareText,
  Printer,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { RoiContextSnapshot } from '../utils/consultationContext';
import {
  fetchLatestBcbPtaxRates,
  OFFLINE_FALLBACK_PTAX,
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
  onRoiSnapshotChange?: (snapshot: RoiContextSnapshot) => void;
  onOpenConsultation?: () => void;
}

export const FairTradeCalculator: React.FC<FairTradeCalculatorProps> = ({
  onRoiSnapshotChange,
  onOpenConsultation,
}) => {
  // 1. BCB PTAX state
  const [ptaxRates, setPtaxRates] = useState<PtaxRates>(OFFLINE_FALLBACK_PTAX);
  const [ptaxLoading, setPtaxLoading] = useState<boolean>(true);

  const loadPtax = async () => {
    setPtaxLoading(true);
    const latest = await fetchLatestBcbPtaxRates();
    setPtaxRates(latest);
    setPtaxLoading(false);
  };

  useEffect(() => {
    let active = true;
    fetchLatestBcbPtaxRates().then((latest) => {
      if (!active) return;
      setPtaxRates(latest);
      setPtaxLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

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

  // 3. 4 Quick inputs
  const [areaHa, setAreaHa] = useState<number>(18);
  const [productivityBagsPerHa, setProductivityBagsPerHa] = useState<number>(
    COFFEE_TYPES_META.arabica.defaultYieldBagsPerHa,
  );
  const [hasCooperative, setHasCooperative] = useState<boolean>(true);
  const [scenario, setScenario] = useState<RoiScenarioId>('rainforest');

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

  // Sync technical defaults cleanly whenever user changes coffee type, scenario, or coop in Quick mode (or picks a new scenario)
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
    setProductivityBagsPerHa(meta.defaultYieldBagsPerHa);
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

  const handleModeSwitch = (nextMode: CalculatorMode) => {
    if (nextMode === 'advanced' && mode === 'quick') {
      syncAdvancedFromDefaults(coffeeType, areaHa, hasCooperative, scenario);
    }
    setMode(nextMode);
  };

  // 5. Run simulation
  const sim = useMemo(
    () =>
      calculateRoiAndCashflow({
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
      }),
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
    ],
  );

  const selectedPreset = ROI_SCENARIO_PRESETS[scenario];

  useEffect(() => {
    if (!onRoiSnapshotChange) return;
    onRoiSnapshotChange({
      coffeeTypeLabel: COFFEE_TYPES_META[coffeeType].label,
      areaHa,
      productivityBagsPerHa,
      hasCooperative,
      scenarioLabel: selectedPreset.label,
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
    selectedPreset.label,
    sim.effectivePremiumPercent,
    sim.fiveYearIncrementalGainBrl,
    sim.paybackLabel,
  ]);
  const usdFx = ptaxRates.usdSellBrl || 5.7;
  const eurFx = ptaxRates.eurSellBrl || 6.15;

  const formatMultiCurrency = (brlValue: number, decimals = 0) => {
    const usd = brlValue / usdFx;
    const eur = brlValue / eurFx;
    return {
      brl: formatBRL(brlValue, decimals),
      usd: formatUSD(usd, decimals),
      eur: formatEUR(eur, decimals),
    };
  };

  const handleExportCsv = () => {
    const lines = [
      ['AgroCertifica - Estudo de Viabilidade Economica (ROI)'],
      ['Cenario', selectedPreset.label],
      ['Especie', COFFEE_TYPES_META[coffeeType].label],
      ['Area (ha)', String(areaHa)],
      ['Produtividade (sacas/ha)', String(productivityBagsPerHa)],
      ['Vinculo Cooperativa', hasCooperative ? 'Sim' : 'Nao'],
      ['Cambio USD/BRL', ptaxRates.usdSellBrl.toFixed(4)],
      ['Cambio EUR/BRL', ptaxRates.eurSellBrl.toFixed(4)],
      ['Premio Aplicado (%)', String(sim.effectivePremiumPercent)],
      ['Payback Estimado', sim.paybackLabel],
      [],
      ['DRE Comparativa Anual (BRL)', 'Convencional', selectedPreset.shortLabel],
      [
        'Receita Bruta (R$)',
        sim.conventionalDre.grossRevenueBrl.toFixed(2),
        sim.certifiedMatureDre.grossRevenueBrl.toFixed(2),
      ],
      [
        'Custos Totais Operacionais (R$)',
        sim.conventionalDre.totalCostsBrl.toFixed(2),
        sim.certifiedMatureDre.totalCostsBrl.toFixed(2),
      ],
      [
        'Lucro Liquido Anual (R$)',
        sim.conventionalDre.netProfitBrl.toFixed(2),
        sim.certifiedMatureDre.netProfitBrl.toFixed(2),
      ],
      [
        'Lucro por Hectare (R$/ha)',
        sim.conventionalDre.profitPerHaBrl.toFixed(2),
        sim.certifiedMatureDre.profitPerHaBrl.toFixed(2),
      ],
      [
        'Margem Liquida por Saca (R$/saca)',
        sim.conventionalDre.netMarginPerBagBrl.toFixed(2),
        sim.certifiedMatureDre.netMarginPerBagBrl.toFixed(2),
      ],
      [],
      [
        'Ano',
        'Fase',
        'Acumulado Convencional (R$)',
        `Acumulado ${selectedPreset.shortLabel} (R$)`,
        'Ganho Liquido Acumulado (R$)',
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
      label: 'Preço Realizado por Saca (60 kg)',
      conv: sim.conventionalDre.pricePerBagBrl,
      cert: sim.certifiedMatureDre.pricePerBagBrl,
      decimals: 2,
    },
    {
      label: 'Receita Bruta Anual',
      conv: sim.conventionalDre.grossRevenueBrl,
      cert: sim.certifiedMatureDre.grossRevenueBrl,
      decimals: 0,
    },
    {
      label: 'Custos Operacionais (Custeio + Auditoria + Lab ISO 17025)',
      conv: sim.conventionalDre.totalCostsBrl,
      cert: sim.certifiedMatureDre.totalCostsBrl,
      decimals: 0,
      isCost: true,
    },
    {
      label: 'Lucro Líquido Anual Total',
      conv: sim.conventionalDre.netProfitBrl,
      cert: sim.certifiedMatureDre.netProfitBrl,
      decimals: 0,
      highlight: true,
    },
    {
      label: 'Lucro Líquido por Hectare',
      conv: sim.conventionalDre.profitPerHaBrl,
      cert: sim.certifiedMatureDre.profitPerHaBrl,
      decimals: 0,
    },
    {
      label: 'Margem Líquida por Saca (60 kg)',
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
    <section id="calculadora-roi" className="scroll-mt-20 py-10 sm:py-14 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Page Header + Print Export */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              Viabilidade Econômica · Câmbio BCB PTAX &amp; Formação de Preço{' '}
              <InfoTooltip glossaryKey="fob" inlineText="FOB" />
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              Calculadora Financeira (ROI) — Convencional vs. Certificado &amp; Orgânico
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#1F2937]/80 leading-relaxed">
              Integre a taxa de câmbio oficial PTAX do Banco Central, converta cotações da Bolsa de NY (¢/lb) e compare a DRE anual, o Payback e o fluxo de caixa em 5 safras.
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              data-testid="roi-export-csv-btn"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1B4332]/25 bg-white hover:bg-[#F9F8F6] text-[#1B4332] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Exportar CSV</span>
            </button>

            <button
              type="button"
              data-testid="roi-print-btn"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Exportar Estudo de Viabilidade (Imprimir / PDF)</span>
            </button>
          </div>
        </div>

        {/* 1. BCB PTAX Official Currency Widget */}
        <BcbPtaxWidget
          rates={ptaxRates}
          loading={ptaxLoading}
          onRefreshPtax={loadPtax}
          onManualRateChange={handleManualRateChange}
        />

        {/* 2. Coffee Reference Price Panel (CEPEA / CONAB / NY) */}
        <CoffeePricePanel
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
                Parâmetros da Propriedade e Cenário de Certificação
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#1F2937]/75">
                Alterne entre preenchimento guiado para pequenos produtores ou engenharia financeira completa.
              </p>
            </div>

            <div
              role="group"
              aria-label="Modo de preenchimento da calculadora"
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
                <span>Modo Rápido (Pequeno Produtor)</span>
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
                <span>Modo Avançado (Médios, Grandes e Cooperativas)</span>
              </button>
            </div>
          </div>

          {/* 4 Essential Inputs (Shared across both modes) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="roi-area-ha" className="block text-xs font-semibold text-[#1F2937]">
                1. Área Produtiva de Café (ha)
              </label>
              <input
                id="roi-area-ha"
                data-testid="roi-area-input"
                type="number"
                min={0.5}
                max={10000}
                step={0.5}
                value={areaHa}
                onChange={(e) => setAreaHa(Math.max(0.5, Number(e.target.value) || 0.5))}
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-base font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/70 tabular-nums">
                Volume total: {formatNumberPtBR(sim.conventionalDre.totalBags, 0)} sacas/ano
              </p>
            </div>

            <div>
              <label htmlFor="roi-yield" className="block text-xs font-semibold text-[#1F2937]">
                2. Produtividade Média (sacas/ha)
              </label>
              <input
                id="roi-yield"
                data-testid="roi-yield-input"
                type="number"
                min={1}
                max={150}
                step={1}
                value={productivityBagsPerHa}
                onChange={(e) =>
                  setProductivityBagsPerHa(Math.max(1, Number(e.target.value) || 1))
                }
                className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-base font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/70">Sacas beneficiadas de 60 kg</p>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1F2937]">
                3. Vínculo com Cooperativa?
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {[
                  { val: true, label: 'Sim' },
                  { val: false, label: 'Não' },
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
              <p className="mt-1 text-[11px] text-[#1F2937]/70">
                Rateio de auditoria em grupo
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#1F2937]">
                4. Cenário Alvo de Certificação
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {SCENARIO_ORDER.map((id) => {
                  const preset = ROI_SCENARIO_PRESETS[id];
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
                      {preset.shortLabel}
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
                <p className="font-bold text-[#B45309]">
                  Elegibilidade Fairtrade International (SPO)
                </p>
                <p className="mt-0.5">
                  No café, o selo Fairtrade é restrito a Organizações de Pequenos Produtores (cooperativas/associações). A simulação projeta os ganhos de referência caso sua produção seja comercializada via cooperativa parceira.
                </p>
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
                <p className="text-[#1F2937]/70">Custeio Agrícola Padrão</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveFarmingCostPerHaBrl, 0)}/ha
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">CAPEX Adequação Inicial</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveCapexBrl, 0)}
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">Auditoria Anual (OPEX)</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveAuditOpexBrl, 0)}/ano
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">Análises ISO 17025</p>
                <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                  {formatBRL(sim.effectiveLabIsoBrl, 0)}/ano
                </p>
              </div>
              <div>
                <p className="text-[#1F2937]/70">Prêmio Médio Projetado</p>
                <p className="mt-0.5 font-bold text-[#15803D] tabular-nums">
                  +{sim.effectivePremiumPercent}% (+{formatBRL(premiumBrlPerBag, 2)}/sc)
                </p>
              </div>
            </div>
          ) : (
            <div
              data-testid="advanced-mode-panel"
              className="p-4 sm:p-5 rounded-xl bg-[#F9F8F6] border border-[#1B4332]/20 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label htmlFor="adv-farming-cost" className="block text-xs font-semibold text-[#1F2937]">
                    Custeio Agrícola (R$/ha)
                  </label>
                  <input
                    id="adv-farming-cost"
                    data-testid="adv-farming-cost-input"
                    type="number"
                    min={1000}
                    max={100000}
                    step={250}
                    value={farmingCostPerHaBrl}
                    onChange={(e) => setFarmingCostPerHaBrl(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="adv-capex" className="block text-xs font-semibold text-[#1F2937]">
                    CAPEX Inicial (GPS, Terreiro, NR-31)
                  </label>
                  <input
                    id="adv-capex"
                    data-testid="adv-capex-input"
                    type="number"
                    min={0}
                    max={2000000}
                    step={500}
                    value={initialCapexBrl}
                    onChange={(e) => setInitialCapexBrl(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="adv-opex-audit" className="block text-xs font-semibold text-[#1F2937]">
                    OPEX Auditoria Anual (R$/ano)
                  </label>
                  <input
                    id="adv-opex-audit"
                    data-testid="adv-opex-input"
                    type="number"
                    min={0}
                    max={500000}
                    step={250}
                    value={annualAuditOpexBrl}
                    onChange={(e) => setAnnualAuditOpexBrl(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="adv-lab-iso" className="block text-xs font-semibold text-[#1F2937]">
                    Análises Laboratoriais ISO 17025 (R$/ano)
                  </label>
                  <input
                    id="adv-lab-iso"
                    data-testid="adv-lab-input"
                    type="number"
                    min={0}
                    max={200000}
                    step={200}
                    value={annualLabIsoBrl}
                    onChange={(e) => setAnnualLabIsoBrl(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
                  />
                </div>
              </div>

              {/* Sensitivity Slider */}
              <div className="pt-3 border-t border-[#1F2937]/10">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <label htmlFor="adv-premium-slider" className="text-xs sm:text-sm font-bold text-[#1B4332]">
                    Sensibilidade de Prêmio Esperado por Saca (%)
                  </label>
                  <span
                    data-testid="adv-premium-readout"
                    className="text-xs sm:text-sm font-bold text-[#15803D] tabular-nums"
                  >
                    +{premiumPercent}% (+{formatBRL(premiumBrlPerBag, 2)}/saca · +
                    {formatUSD(premiumBrlPerBag / usdFx)} · +{formatEUR(premiumBrlPerBag / eurFx)})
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
                  <span>0% (Sem prêmio)</span>
                  <span>+15% (Fairtrade ref.)</span>
                  <span>+25% (Orgânico ref.)</span>
                  <span>+50% (Microlote Especial)</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 4. Top Economic KPIs: Payback, Bag Price, 5-Year Incremental Gain */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div
            data-testid="kpi-payback-card"
            className="bg-white rounded-xl border border-[#1F2937]/12 p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                Payback do Investimento
              </p>
              <Clock className="w-5 h-5 text-[#D97706] shrink-0" aria-hidden="true" />
            </div>
            <p
              data-testid="roi-payback-value"
              className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] tabular-nums"
            >
              {sim.paybackLabel}
            </p>
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              CAPEX de {formatBRL(sim.effectiveCapexBrl, 0)} compensado pelo ganho líquido acumulado.
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                Preço Saca · {selectedPreset.shortLabel}
              </p>
              <TrendingUp className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
            </div>
            <p className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] tabular-nums">
              {certPriceMulti.brl}
            </p>
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              {certPriceMulti.usd}/saca · {certPriceMulti.eur}/saca (+{sim.effectivePremiumPercent}%)
            </p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
                Ganho Líquido Acumulado (5 Anos)
              </p>
              <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
            </div>
            <p
              data-testid="roi-5yr-gain-value"
              className={`mt-2 font-serif text-2xl sm:text-3xl font-bold tabular-nums ${
                sim.fiveYearIncrementalGainBrl >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
              }`}
            >
              {sim.fiveYearIncrementalGainBrl >= 0 ? '+' : ''}
              {fiveYearGainMulti.brl}
            </p>
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              {fiveYearGainMulti.usd} · {fiveYearGainMulti.eur} acima do convencional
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
                DRE Comparativa Anual (Convencional vs. {selectedPreset.label})
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">
                {scenario === 'organic'
                  ? 'Coluna Orgânico apresenta a safra plena (a partir do Ano 3 após conversão UE 2018/848). Os Anos 1 e 2 de transição estão detalhados no gráfico de 5 anos.'
                  : 'Valores operacionais anuais estabilizados em Reais (R$), Dólares (US$) e Euros (€) pela taxa PTAX configurada.'}
              </p>
            </div>
            <div className="text-xs font-semibold text-[#15803D] tabular-nums shrink-0">
              Diferencial Anual no Lucro:{' '}
              {annualDeltaProfit >= 0 ? '+' : ''}
              {formatBRL(annualDeltaProfit, 0)}/ano
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-bold text-[#1B4332]">
                  <th className="py-3.5 px-5">Indicador Financeiro (DRE)</th>
                  <th className="py-3.5 px-5 text-right text-[#6F3E2C]">Café Convencional</th>
                  <th className="py-3.5 px-5 text-right text-[#1B4332]">
                    {selectedPreset.shortLabel}
                  </th>
                  <th className="py-3.5 px-5 text-right text-[#15803D]">Variação</th>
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
                          {formatBRL(diff, row.decimals)}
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
          data={sim.yearlyCashflow}
          scenarioLabel={selectedPreset.shortLabel}
          isOrganic={scenario === 'organic'}
          premiumPercent={sim.effectivePremiumPercent}
        />

        {/* 7. Methodological Transparency Note */}
        <div
          data-testid="methodology-note"
          className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 flex items-start gap-3.5"
        >
          <Info className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-[#1F2937]/80 leading-relaxed space-y-1.5">
            <h4 className="font-serif text-base font-bold text-[#1B4332]">
              Nota de Transparência Metodológica e Premissas Técnicas
            </h4>
            <p>
              <strong>1. Câmbio e Bolsa de NY:</strong> As conversões entre Real, Dólar e Euro utilizam a cotação PTAX oficial mais recente obtida via API aberta do Banco Central do Brasil (ou referência offline editável em fins de semana/feriados). A conversão da Bolsa de NY adota o fator técnico de <strong>132,276 lb por saca de 60 kg</strong> acrescido do diferencial negociado.
            </p>
            <p>
              <strong>2. Transição Orgânica (Reg. UE 2018/848 e Lei 10.831/2003):</strong> Quando o cenário Orgânico é selecionado, o modelo aplica automaticamente queda conservadora de <strong>-15% de produtividade nos Anos 1 e 2</strong> com venda a preço convencional (café em conversão), liberando o prêmio orgânico a partir do Ano 3 com emissão do Certificado de Inspeção (COI).
            </p>
            <p>
              <strong>3. Custos de Conformidade e Auditoria:</strong> Os valores de Modo Rápido refletem médias setoriais brasileiras (georreferenciamento EUDR, auditorias anuais 4C/RA/Fairtrade diluídas via cooperativa quando aplicável e laudos multirresíduos LMR/Ocratoxina A em laboratórios acreditados ISO/IEC 17025). Ajuste qualquer premissa no Modo Avançado para aderência exata ao seu talhão.
            </p>
          </div>
        </div>

        {/* 8. Footer Consultancy Callout */}
        {onOpenConsultation && (
          <div className="no-print bg-white rounded-xl border border-[#1B4332]/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                Viabilidade &amp; Comercialização Internacional
              </p>
              <h4 className="mt-1 font-serif text-base sm:text-lg font-bold text-[#1B4332]">
                Deseja revisar esta projeção de ROI e estruturar a certificação da safra?
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">
                Os valores da sua simulação atual ({selectedPreset.shortLabel} · {areaHa} ha) são enviados automaticamente para a consultoria.
              </p>
            </div>
            <button
              type="button"
              data-testid="roi-consult-cta"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Falar com Consultor sobre ROI</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
