import type { Locale } from '../i18n/translations';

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

  if (cents === 0) {
    return { grossUsdPerBag: 0, netUsdPerBag: 0, netBrlPerBag: 0, netEurPerBag: 0 };
  }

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
  isZeroed?: boolean;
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

const ROI_LOCALE_TEXT: Record<
  Locale,
  {
    intl: string;
    convLabel: string;
    yearPrefix: string;
    phaseTransition: string;
    phaseOrganic: string;
    phaseCertified: string;
    harvestsUnit: string;
    over5: string;
    organicShort: string;
    decimalComma: boolean;
  }
> = {
  pt: {
    intl: 'pt-BR',
    convLabel: 'Café Convencional',
    yearPrefix: 'Ano',
    phaseTransition: 'Transição Orgânica (-15% prod., preço conv.)',
    phaseOrganic: 'Orgânico Certificado',
    phaseCertified: 'Certificado',
    harvestsUnit: 'safras',
    over5: 'Acima de 5 safras',
    organicShort: 'Orgânico',
    decimalComma: true,
  },
  en: {
    intl: 'en-US',
    convLabel: 'Conventional Coffee',
    yearPrefix: 'Year',
    phaseTransition: 'Organic Transition (-15% yield, conv. price)',
    phaseOrganic: 'Certified Organic',
    phaseCertified: 'Certified',
    harvestsUnit: 'harvests',
    over5: 'Over 5 harvests',
    organicShort: 'Organic',
    decimalComma: false,
  },
  fr: {
    intl: 'fr-FR',
    convLabel: 'Café Conventionnel',
    yearPrefix: 'An',
    phaseTransition: 'Conversion Bio (-15 % rend., prix conv.)',
    phaseOrganic: 'Bio Certifié',
    phaseCertified: 'Certifié',
    harvestsUnit: 'récoltes',
    over5: 'Plus de 5 récoltes',
    organicShort: 'Bio UE',
    decimalComma: true,
  },
  de: {
    intl: 'de-DE',
    convLabel: 'Konventioneller Kaffee',
    yearPrefix: 'Jahr',
    phaseTransition: 'Bio-Umstellung (-15 % Ertrag, konv. Preis)',
    phaseOrganic: 'Bio-Zertifiziert',
    phaseCertified: 'Zertifiziert',
    harvestsUnit: 'Ernten',
    over5: 'Über 5 Ernten',
    organicShort: 'EU-Bio',
    decimalComma: true,
  },
  es: {
    intl: 'es-ES',
    convLabel: 'Café Convencional',
    yearPrefix: 'Año',
    phaseTransition: 'Transición Orgánica (-15% prod., precio conv.)',
    phaseOrganic: 'Orgánico Certificado',
    phaseCertified: 'Certificado',
    harvestsUnit: 'cosechas',
    over5: 'Más de 5 cosechas',
    organicShort: 'Orgánico',
    decimalComma: true,
  },
  it: {
    intl: 'it-IT',
    convLabel: 'Caffè Convenzionale',
    yearPrefix: 'Anno',
    phaseTransition: 'Conversione Bio (-15% resa, prezzo conv.)',
    phaseOrganic: 'Biologico Certificato',
    phaseCertified: 'Certificato',
    harvestsUnit: 'raccolti',
    over5: 'Oltre 5 raccolti',
    organicShort: 'Biologico',
    decimalComma: true,
  },
};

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

export function calculateRoiAndCashflow(
  input: RoiSimulationInput,
  locale: Locale = 'pt',
): RoiSimulationResult {
  const loc = ROI_LOCALE_TEXT[locale];
  const preset = ROI_SCENARIO_PRESETS[input.scenario];
  const certShortLabel = input.scenario === 'organic' ? loc.organicShort : preset.shortLabel;

  const isZeroed =
    !Number.isFinite(input.areaHa) ||
    !Number.isFinite(input.productivityBagsPerHa) ||
    !Number.isFinite(input.baseBagPriceBrl) ||
    input.areaHa <= 0 ||
    input.productivityBagsPerHa <= 0 ||
    input.baseBagPriceBrl <= 0;

  if (isZeroed) {
    const emptyDre = (label: string): DreColumn => ({
      label,
      totalBags: 0,
      pricePerBagBrl: 0,
      grossRevenueBrl: 0,
      totalCostsBrl: 0,
      netProfitBrl: 0,
      profitPerHaBrl: 0,
      netMarginPerBagBrl: 0,
    });
    const yearlyCashflow: YearlyCashflowPoint[] = [1, 2, 3, 4, 5].map((year) => ({
      year,
      yearLabel: `${loc.yearPrefix} ${year}`,
      phaseLabel: '—',
      conventionalAnnualProfitBrl: 0,
      conventionalCumulativeBrl: 0,
      certifiedAnnualCashflowBrl: 0,
      certifiedCumulativeBrl: 0,
      incrementalCumulativeBrl: 0,
    }));

    return {
      isZeroed: true,
      effectiveCapexBrl: 0,
      effectiveAuditOpexBrl: 0,
      effectiveLabIsoBrl: 0,
      effectiveFarmingCostPerHaBrl: 0,
      effectivePremiumPercent: 0,
      conventionalDre: emptyDre(loc.convLabel),
      certifiedMatureDre: emptyDre(certShortLabel),
      yearlyCashflow,
      paybackYears: null,
      paybackLabel: '—',
      fiveYearIncrementalGainBrl: 0,
    };
  }

  const area = Math.max(0.5, input.areaHa);
  const yieldPerHa = Math.max(1, input.productivityBagsPerHa);
  const basePrice = Math.max(100, input.baseBagPriceBrl);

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
    label: loc.convLabel,
    totalBags: convBags,
    pricePerBagBrl: basePrice,
    grossRevenueBrl: convGross,
    totalCostsBrl: convTotalCosts,
    netProfitBrl: convNet,
    profitPerHaBrl: area > 0 ? convNet / area : 0,
    netMarginPerBagBrl: convBags > 0 ? convNet / convBags : 0,
  };

  // Certified mature annual DRE
  const certPricePerBag = basePrice * (1 + effectivePremiumPercent / 100);
  const certBags = convBags;
  const certGross = certBags * certPricePerBag;
  const certFarmingCost = convTotalCosts * (1 + preset.extraManagementCostPct / 100);
  const certTotalOpexCosts = certFarmingCost + effectiveAuditOpexBrl + effectiveLabIsoBrl;
  const certNet = certGross - certTotalOpexCosts;

  const certifiedMatureDre: DreColumn = {
    label: certShortLabel,
    totalBags: certBags,
    pricePerBagBrl: certPricePerBag,
    grossRevenueBrl: certGross,
    totalCostsBrl: certTotalOpexCosts,
    netProfitBrl: certNet,
    profitPerHaBrl: area > 0 ? certNet / area : 0,
    netMarginPerBagBrl: certBags > 0 ? certNet / certBags : 0,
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
      yearLabel: `${loc.yearPrefix} ${year}`,
      phaseLabel: isOrganicTransitionYear
        ? loc.phaseTransition
        : input.scenario === 'organic'
          ? `${loc.phaseOrganic} (+${effectivePremiumPercent}%)`
          : `${loc.phaseCertified} ${certShortLabel} (+${effectivePremiumPercent}%)`,
      conventionalAnnualProfitBrl: convNet,
      conventionalCumulativeBrl: convCum,
      certifiedAnnualCashflowBrl: certAnnualNet,
      certifiedCumulativeBrl: certCum,
      incrementalCumulativeBrl: certCum - convCum,
    });
  }

  let paybackYears: number | null = null;
  for (let i = 0; i < yearlyCashflow.length; i += 1) {
    const pt = yearlyCashflow[i];
    if (pt.incrementalCumulativeBrl >= 0) {
      if (i === 0) {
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

  const paybackFormatted =
    paybackYears !== null
      ? loc.decimalComma
        ? paybackYears.toFixed(1).replace('.', ',')
        : paybackYears.toFixed(1)
      : null;

  const paybackLabel =
    paybackFormatted !== null ? `${paybackFormatted} ${loc.harvestsUnit}` : loc.over5;

  return {
    isZeroed: false,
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

export function formatEUR(
  value: number,
  decimals = 2,
  locale: Locale = 'pt',
): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(ROI_LOCALE_TEXT[locale].intl, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}
