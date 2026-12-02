export type CoffeeTypeId = 'arabica' | 'robusta';
export type RoiScenarioId = '4c' | 'rainforest' | 'fairtrade' | 'organic';
export type CalculatorMode = 'quick' | 'advanced';

export const COFFEE_TYPES_META: Record<
  CoffeeTypeId,
  { label: string; defaultPriceBrl: number; defaultCostPerHaBrl: number; defaultYieldBagsPerHa: number }
> = {
  arabica: {
    label: 'Café Arábica',
    defaultPriceBrl: 1580,
    defaultCostPerHaBrl: 18500,
    defaultYieldBagsPerHa: 28,
  },
  robusta: {
    label: 'Conilon / Robusta',
    defaultPriceBrl: 1180,
    defaultCostPerHaBrl: 15200,
    defaultYieldBagsPerHa: 42,
  },
};

export interface ScenarioPreset {
  id: RoiScenarioId;
  label: string;
  shortLabel: string;
  defaultPremiumPct: number;
  extraManagementCostPct: number;
  baseCapexBrl: number;
  baseOpexAuditBrl: number;
  baseLabIso17025Brl: number;
  requiresCoopNote?: string;
}

export const ROI_SCENARIO_PRESETS: Record<RoiScenarioId, ScenarioPreset> = {
  '4c': {
    id: '4c',
    label: '4C Services (Conformidade + EUDR)',
    shortLabel: '4C',
    defaultPremiumPct: 5,
    extraManagementCostPct: 2,
    baseCapexBrl: 4500,
    baseOpexAuditBrl: 3800,
    baseLabIso17025Brl: 1600,
  },
  rainforest: {
    id: 'rainforest',
    label: 'Rainforest Alliance',
    shortLabel: 'Rainforest',
    defaultPremiumPct: 10,
    extraManagementCostPct: 4,
    baseCapexBrl: 8500,
    baseOpexAuditBrl: 7200,
    baseLabIso17025Brl: 2400,
  },
  fairtrade: {
    id: 'fairtrade',
    label: 'Fairtrade International (SPO)',
    shortLabel: 'Fairtrade',
    defaultPremiumPct: 15,
    extraManagementCostPct: 4,
    baseCapexBrl: 9000,
    baseOpexAuditBrl: 11500,
    baseLabIso17025Brl: 2400,
    requiresCoopNote:
      'Para café, o selo Fairtrade requer comercialização via Cooperativa/Associação (SPO).',
  },
  organic: {
    id: 'organic',
    label: 'Orgânico UE (Reg. 2018/848)',
    shortLabel: 'Orgânico',
    defaultPremiumPct: 25,
    extraManagementCostPct: 8,
    baseCapexBrl: 14000,
    baseOpexAuditBrl: 9800,
    baseLabIso17025Brl: 3200,
  },
};

export const OFFICIAL_NY_LBS_PER_BAG = 132.276;

export interface NyQuoteConversionInput {
  nyCentsPerLb: number;
  differentialUsdPerBag: number;
  usdBrl: number;
  eurBrl: number;
}

export interface NyQuoteConversionResult {
  grossUsdPerBag: number;
  netUsdPerBag: number;
  netBrlPerBag: number;
  netEurPerBag: number;
}

export function convertNyQuoteToBag(input: NyQuoteConversionInput): NyQuoteConversionResult {
  const cents = Math.max(0, Number.isFinite(input.nyCentsPerLb) ? input.nyCentsPerLb : 0);
  const diff = Number.isFinite(input.differentialUsdPerBag) ? input.differentialUsdPerBag : 0;
  const usdFx = Math.max(0.01, Number.isFinite(input.usdBrl) ? input.usdBrl : 5.7);
  const eurFx = Math.max(0.01, Number.isFinite(input.eurBrl) ? input.eurBrl : 6.15);

  const grossUsdPerBag = (cents / 100) * OFFICIAL_NY_LBS_PER_BAG;
  const netUsdPerBag = Math.max(0, grossUsdPerBag + diff);
  const netBrlPerBag = netUsdPerBag * usdFx;
  const netEurPerBag = netBrlPerBag / eurFx;

  return {
    grossUsdPerBag,
    netUsdPerBag,
    netBrlPerBag,
    netEurPerBag,
  };
}

export interface RoiSimulationInput {
  mode: CalculatorMode;
  coffeeType: CoffeeTypeId;
  baseBagPriceBrl: number;
  areaHa: number;
  productivityBagsPerHa: number;
  hasCooperative: boolean;
  scenario: RoiScenarioId;
  // Editable advanced inputs (derived automatically in quick mode)
  farmingCostPerHaBrl: number;
  initialCapexBrl: number;
  annualAuditOpexBrl: number;
  annualLabIsoBrl: number;
  premiumPercent: number;
  usdBrl: number;
  eurBrl: number;
}

export interface DreColumn {
  label: string;
  totalBags: number;
  pricePerBagBrl: number;
  grossRevenueBrl: number;
  totalCostsBrl: number;
  netProfitBrl: number;
  profitPerHaBrl: number;
  netMarginPerBagBrl: number;
}

export interface YearlyCashflowPoint {
  year: number;
  yearLabel: string;
  phaseLabel: string;
  conventionalAnnualProfitBrl: number;
  conventionalCumulativeBrl: number;
  certifiedAnnualCashflowBrl: number;
  certifiedCumulativeBrl: number;
  incrementalCumulativeBrl: number;
}

export interface RoiSimulationResult {
  effectiveCapexBrl: number;
  effectiveAuditOpexBrl: number;
  effectiveLabIsoBrl: number;
  effectiveFarmingCostPerHaBrl: number;
  effectivePremiumPercent: number;
  conventionalDre: DreColumn;
  certifiedMatureDre: DreColumn;
  yearlyCashflow: YearlyCashflowPoint[];
  paybackYears: number | null;
  paybackLabel: string;
  fiveYearIncrementalGainBrl: number;
}

export function getTechnicalDefaultsForQuickMode(
  coffeeType: CoffeeTypeId,
  areaHa: number,
  hasCooperative: boolean,
  scenario: RoiScenarioId,
) {
  const safeArea = Math.max(0.5, Number.isFinite(areaHa) ? areaHa : 1);
  const preset = ROI_SCENARIO_PRESETS[scenario];
  const coopDiscount = hasCooperative ? 0.45 : 1.0;
  const scaleFactor = safeArea <= 4 ? 0.75 : safeArea > 50 ? 1.35 : 1.0;

  return {
    farmingCostPerHaBrl: COFFEE_TYPES_META[coffeeType].defaultCostPerHaBrl,
    initialCapexBrl: Math.round(preset.baseCapexBrl * scaleFactor * (hasCooperative ? 0.8 : 1)),
    annualAuditOpexBrl: Math.round(preset.baseOpexAuditBrl * coopDiscount),
    annualLabIsoBrl: Math.round(preset.baseLabIso17025Brl * (hasCooperative ? 0.65 : 1)),
    premiumPercent: preset.defaultPremiumPct,
  };
}

export function calculateRoiAndCashflow(input: RoiSimulationInput): RoiSimulationResult {
  const area = Math.max(0.5, Number.isFinite(input.areaHa) ? input.areaHa : 1);
  const yieldPerHa = Math.max(1, Number.isFinite(input.productivityBagsPerHa) ? input.productivityBagsPerHa : 20);
  const basePrice = Math.max(100, Number.isFinite(input.baseBagPriceBrl) ? input.baseBagPriceBrl : 1500);
  const preset = ROI_SCENARIO_PRESETS[input.scenario];

  const quickDefaults = getTechnicalDefaultsForQuickMode(
    input.coffeeType,
    area,
    input.hasCooperative,
    input.scenario,
  );

  const effectiveFarmingCostPerHaBrl =
    input.mode === 'quick'
      ? quickDefaults.farmingCostPerHaBrl
      : Math.max(0, Number.isFinite(input.farmingCostPerHaBrl) ? input.farmingCostPerHaBrl : 0);

  const effectiveCapexBrl =
    input.mode === 'quick'
      ? quickDefaults.initialCapexBrl
      : Math.max(0, Number.isFinite(input.initialCapexBrl) ? input.initialCapexBrl : 0);

  const effectiveAuditOpexBrl =
    input.mode === 'quick'
      ? quickDefaults.annualAuditOpexBrl
      : Math.max(0, Number.isFinite(input.annualAuditOpexBrl) ? input.annualAuditOpexBrl : 0);

  const effectiveLabIsoBrl =
    input.mode === 'quick'
      ? quickDefaults.annualLabIsoBrl
      : Math.max(0, Number.isFinite(input.annualLabIsoBrl) ? input.annualLabIsoBrl : 0);

  const effectivePremiumPercent =
    input.mode === 'quick'
      ? quickDefaults.premiumPercent
      : Math.max(0, Number.isFinite(input.premiumPercent) ? input.premiumPercent : 0);

  // Conventional annual baseline
  const convBags = area * yieldPerHa;
  const convGross = convBags * basePrice;
  const convTotalCosts = area * effectiveFarmingCostPerHaBrl;
  const convNet = convGross - convTotalCosts;

  const conventionalDre: DreColumn = {
    label: 'Café Convencional',
    totalBags: convBags,
    pricePerBagBrl: basePrice,
    grossRevenueBrl: convGross,
    totalCostsBrl: convTotalCosts,
    netProfitBrl: convNet,
    profitPerHaBrl: convNet / area,
    netMarginPerBagBrl: convNet / convBags,
  };

  // Certified mature annual DRE (Year 3+ for organic; Year 1+ operational for other seals excluding initial CAPEX)
  const certPricePerBag = basePrice * (1 + effectivePremiumPercent / 100);
  const certBags = convBags;
  const certGross = certBags * certPricePerBag;
  const certFarmingCost = convTotalCosts * (1 + preset.extraManagementCostPct / 100);
  const certTotalOpexCosts = certFarmingCost + effectiveAuditOpexBrl + effectiveLabIsoBrl;
  const certNet = certGross - certTotalOpexCosts;

  const certifiedMatureDre: DreColumn = {
    label: preset.shortLabel,
    totalBags: certBags,
    pricePerBagBrl: certPricePerBag,
    grossRevenueBrl: certGross,
    totalCostsBrl: certTotalOpexCosts,
    netProfitBrl: certNet,
    profitPerHaBrl: certNet / area,
    netMarginPerBagBrl: certNet / certBags,
  };

  // 5-Year Cumulative Cashflow Simulation
  const yearlyCashflow: YearlyCashflowPoint[] = [];
  let convCum = 0;
  let certCum = 0;

  for (let year = 1; year <= 5; year += 1) {
    const isOrganicTransitionYear = input.scenario === 'organic' && year <= 2;

    const yearYieldFactor = isOrganicTransitionYear ? 0.85 : 1.0;
    const yearPrice = isOrganicTransitionYear ? basePrice : certPricePerBag;
    const yearBags = convBags * yearYieldFactor;
    const yearRevenue = yearBags * yearPrice;

    const capexThisYear = year === 1 ? effectiveCapexBrl : 0;
    const yearCost = certFarmingCost + effectiveAuditOpexBrl + effectiveLabIsoBrl + capexThisYear;
    const certAnnualNet = yearRevenue - yearCost;

    convCum += convNet;
    certCum += certAnnualNet;

    yearlyCashflow.push({
      year,
      yearLabel: `Ano ${year}`,
      phaseLabel: isOrganicTransitionYear
        ? 'Transição Orgânica (-15% prod., preço conv.)'
        : input.scenario === 'organic'
          ? `Orgânico Certificado (+${effectivePremiumPercent}%)`
          : `Certificado ${preset.shortLabel} (+${effectivePremiumPercent}%)`,
      conventionalAnnualProfitBrl: convNet,
      conventionalCumulativeBrl: convCum,
      certifiedAnnualCashflowBrl: certAnnualNet,
      certifiedCumulativeBrl: certCum,
      incrementalCumulativeBrl: certCum - convCum,
    });
  }

  // Compute Payback of Initial CAPEX (fractional harvest count based on incremental cumulative gain over conventional, or cumulative certified cashflow recovering CAPEX)
  // Specifically: payback is when incremental cumulative gain vs conventional >= 0 (or recovers initial CAPEX)
  let paybackYears: number | null = null;
  for (let i = 0; i < yearlyCashflow.length; i += 1) {
    const pt = yearlyCashflow[i];
    if (pt.incrementalCumulativeBrl >= 0) {
      if (i === 0) {
        // Paid back within Year 1
        const gainBeforeCapex = pt.incrementalCumulativeBrl + effectiveCapexBrl;
        if (gainBeforeCapex > 0 && effectiveCapexBrl > 0) {
          paybackYears = Math.max(0.2, Math.min(1, effectiveCapexBrl / gainBeforeCapex));
        } else {
          paybackYears = 0.5;
        }
      } else {
        const prev = yearlyCashflow[i - 1].incrementalCumulativeBrl;
        const delta = pt.incrementalCumulativeBrl - prev;
        const fraction = delta > 0 ? Math.abs(prev) / delta : 0;
        paybackYears = i + Math.min(1, Math.max(0, fraction));
      }
      break;
    }
  }

  const paybackLabel =
    paybackYears !== null
      ? `${paybackYears.toFixed(1).replace('.', ',')} safras`
      : 'Acima de 5 safras';

  return {
    effectiveCapexBrl,
    effectiveAuditOpexBrl,
    effectiveLabIsoBrl,
    effectiveFarmingCostPerHaBrl,
    effectivePremiumPercent,
    conventionalDre,
    certifiedMatureDre,
    yearlyCashflow,
    paybackYears,
    paybackLabel,
    fiveYearIncrementalGainBrl: yearlyCashflow[4].incrementalCumulativeBrl,
  };
}

export function formatEUR(value: number, decimals = 2): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
