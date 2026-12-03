export type CoffeeCategory = 'arabica_washed' | 'arabica_natural' | 'robusta';

export const LBS_PER_BAG_60KG = 132.277357;
export const FAIR_TRADE_PREMIUM_PER_LB = 0.20;
export const FAIR_TRADE_QUALITY_SHARE = 0.25;
export const ORGANIC_DIFFERENTIAL_PER_LB = 0.30;

export const FAIR_TRADE_MINIMUMS: Record<
  CoffeeCategory,
  { label: string; floorUsdPerLb: number; description: string }
> = {
  arabica_washed: {
    label: 'Arábica Lavado / Cereja Descascado',
    floorUsdPerLb: 1.80,
    description: 'Café Arábica submetido a despolpamento e remoção da mucilagem por via úmida.',
  },
  arabica_natural: {
    label: 'Arábica Natural (Via Seca)',
    floorUsdPerLb: 1.75,
    description: 'Café Arábica seco em coco integralmente no terreiro ou secador mecânico.',
  },
  robusta: {
    label: 'Conilon / Robusta',
    floorUsdPerLb: 1.20,
    description: 'Café Coffea canephora beneficiado em via seca ou úmida padrão exportação.',
  },
};

export interface FairTradeInput {
  bags60kg: number;
  category: CoffeeCategory;
  isOrganic: boolean;
  marketPriceUsdPerLb: number;
  exchangeRateBrlPerUsd: number;
  qualityDiffUsdPerLb: number;
}

export interface FairTradeResult {
  totalLbs: number;
  totalKg: number;
  floorPricePerLb: number;
  isFloorActive: boolean;
  effectiveBasePerLb: number;
  organicDiffPerLb: number;
  qualityDiffPerLb: number;
  premiumPerLb: number;
  totalFobPerLb: number;
  totalFobPerBagUsd: number;
  totalFobPerBagBrl: number;
  totalRevenueUsd: number;
  totalRevenueBrl: number;
  socialPremiumTotalUsd: number;
  socialPremiumTotalBrl: number;
  qualityProductivityFundUsd: number;
  qualityProductivityFundBrl: number;
  communityAssemblyFundUsd: number;
  communityAssemblyFundBrl: number;
  conventionalPerLb: number;
  conventionalTotalUsd: number;
  fairTradeGainUsd: number;
  fairTradeGainBrl: number;
  fairTradeGainPercent: number;
}

export function calculateFairTradeBatch(input: FairTradeInput): FairTradeResult {
  const bags = Math.max(0, Number.isFinite(input.bags60kg) ? input.bags60kg : 0);
  const marketPrice = Math.max(0, Number.isFinite(input.marketPriceUsdPerLb) ? input.marketPriceUsdPerLb : 0);
  const fx = Math.max(0.01, Number.isFinite(input.exchangeRateBrlPerUsd) ? input.exchangeRateBrlPerUsd : 5.75);
  const qualityDiff = Math.max(0, Number.isFinite(input.qualityDiffUsdPerLb) ? input.qualityDiffUsdPerLb : 0);

  const floorPricePerLb = FAIR_TRADE_MINIMUMS[input.category].floorUsdPerLb;
  const isFloorActive = marketPrice < floorPricePerLb;
  const effectiveBasePerLb = Math.max(marketPrice, floorPricePerLb);
  const organicDiffPerLb = input.isOrganic ? ORGANIC_DIFFERENTIAL_PER_LB : 0;
  const premiumPerLb = FAIR_TRADE_PREMIUM_PER_LB;

  const totalFobPerLb = effectiveBasePerLb + organicDiffPerLb + qualityDiff + premiumPerLb;

  const totalKg = bags * 60;
  const totalLbs = bags * LBS_PER_BAG_60KG;

  const totalFobPerBagUsd = totalFobPerLb * LBS_PER_BAG_60KG;
  const totalFobPerBagBrl = totalFobPerBagUsd * fx;

  const totalRevenueUsd = totalFobPerLb * totalLbs;
  const totalRevenueBrl = totalRevenueUsd * fx;

  const socialPremiumTotalUsd = premiumPerLb * totalLbs;
  const socialPremiumTotalBrl = socialPremiumTotalUsd * fx;

  const qualityProductivityFundUsd = socialPremiumTotalUsd * FAIR_TRADE_QUALITY_SHARE;
  const qualityProductivityFundBrl = qualityProductivityFundUsd * fx;
  const communityAssemblyFundUsd = socialPremiumTotalUsd - qualityProductivityFundUsd;
  const communityAssemblyFundBrl = communityAssemblyFundUsd * fx;

  const conventionalPerLb = marketPrice + qualityDiff;
  const conventionalTotalUsd = conventionalPerLb * totalLbs;

  const fairTradeGainUsd = totalRevenueUsd - conventionalTotalUsd;
  const fairTradeGainBrl = fairTradeGainUsd * fx;
  const fairTradeGainPercent =
    conventionalTotalUsd > 0 ? (fairTradeGainUsd / conventionalTotalUsd) * 100 : totalRevenueUsd > 0 ? 100 : 0;

  return {
    totalLbs,
    totalKg,
    floorPricePerLb,
    isFloorActive,
    effectiveBasePerLb,
    organicDiffPerLb,
    qualityDiffPerLb: qualityDiff,
    premiumPerLb,
    totalFobPerLb,
    totalFobPerBagUsd,
    totalFobPerBagBrl,
    totalRevenueUsd,
    totalRevenueBrl,
    socialPremiumTotalUsd,
    socialPremiumTotalBrl,
    qualityProductivityFundUsd,
    qualityProductivityFundBrl,
    communityAssemblyFundUsd,
    communityAssemblyFundBrl,
    conventionalPerLb,
    conventionalTotalUsd,
    fairTradeGainUsd,
    fairTradeGainBrl,
    fairTradeGainPercent,
  };
}

const INTL_LOCALES: Record<'pt' | 'en' | 'fr' | 'de' | 'es' | 'it', string> = {
  pt: 'pt-BR',
  en: 'en-US',
  fr: 'fr-FR',
  de: 'de-DE',
  es: 'es-ES',
  it: 'it-IT',
};

export function formatUSD(
  value: number,
  decimals = 2,
  locale: 'pt' | 'en' | 'fr' | 'de' | 'es' | 'it' = 'pt',
): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function formatBRL(
  value: number,
  decimals = 2,
  locale: 'pt' | 'en' | 'fr' | 'de' | 'es' | 'it' = 'pt',
): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(INTL_LOCALES[locale], {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function formatNumberPtBR(
  value: number,
  decimals = 0,
  locale: 'pt' | 'en' | 'fr' | 'de' | 'es' | 'it' = 'pt',
): string {
  const safe = Number.isFinite(value) ? value : 0;
  return new Intl.NumberFormat(INTL_LOCALES[locale], {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safe);
}

export function buildFairTradeCsv(input: FairTradeInput, result: FairTradeResult): string {
  const rows = [
    ['Parâmetro', 'Valor', 'Unidade'],
    ['Categoria de Café', FAIR_TRADE_MINIMUMS[input.category].label, '-'],
    ['Volume do Lote', String(input.bags60kg), 'sacas (60 kg)'],
    ['Peso Equivalente', result.totalLbs.toFixed(2), 'libras-peso (lb)'],
    ['Certificação Orgânica', input.isOrganic ? 'Sim' : 'Não', '-'],
    ['Cotação Mercado / NY C', input.marketPriceUsdPerLb.toFixed(2), 'USD/lb'],
    ['Piso Mínimo Fair Trade', result.floorPricePerLb.toFixed(2), 'USD/lb'],
    ['Status do Piso', result.isFloorActive ? 'Piso Ativo (Protegido)' : 'Mercado Acima do Piso', '-'],
    ['Preço Base Aplicado', result.effectiveBasePerLb.toFixed(2), 'USD/lb'],
    ['Diferencial Orgânico', result.organicDiffPerLb.toFixed(2), 'USD/lb'],
    ['Diferencial de Qualidade', result.qualityDiffPerLb.toFixed(2), 'USD/lb'],
    ['Prêmio Social Fair Trade', result.premiumPerLb.toFixed(2), 'USD/lb'],
    ['Preço Total FOB', result.totalFobPerLb.toFixed(2), 'USD/lb'],
    ['Valor por Saca (USD)', result.totalFobPerBagUsd.toFixed(2), 'USD/saca'],
    ['Valor por Saca (BRL)', result.totalFobPerBagBrl.toFixed(2), 'BRL/saca'],
    ['Receita Bruta Total (USD)', result.totalRevenueUsd.toFixed(2), 'USD'],
    ['Receita Bruta Total (BRL)', result.totalRevenueBrl.toFixed(2), 'BRL'],
    ['Prêmio Social Total (USD)', result.socialPremiumTotalUsd.toFixed(2), 'USD'],
    ['Fundo Qualidade 25% (USD)', result.qualityProductivityFundUsd.toFixed(2), 'USD'],
    ['Fundo Assembleia 75% (USD)', result.communityAssemblyFundUsd.toFixed(2), 'USD'],
    ['Ganho Adicional vs Convencional (USD)', result.fairTradeGainUsd.toFixed(2), 'USD'],
  ];

  return rows.map((cols) => cols.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
}
