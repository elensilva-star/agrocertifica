import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateRoiAndCashflow,
  convertNyQuoteToBag,
  OFFICIAL_NY_LBS_PER_BAG,
} from './roiCalculator';

test('converts NY cents/lb + differential into BRL and EUR using official 132.276 lb/bag formula', () => {
  const res = convertNyQuoteToBag({
    nyCentsPerLb: 200, // US$ 2.00/lb
    differentialUsdPerBag: -10, // -US$ 10/bag
    usdBrl: 5.7,
    eurBrl: 6.15,
  });

  const expectedUsd = 2.0 * OFFICIAL_NY_LBS_PER_BAG - 10;
  assert.ok(Math.abs(res.netUsdPerBag - expectedUsd) < 0.001);
  assert.ok(Math.abs(res.netBrlPerBag - expectedUsd * 5.7) < 0.01);
  assert.ok(Math.abs(res.netEurPerBag - res.netBrlPerBag / 6.15) < 0.01);
});

test('applies 15% yield drop and conventional price in Years 1-2 for Organic transition, then +25% premium from Year 3', () => {
  const res = calculateRoiAndCashflow({
    mode: 'quick',
    coffeeType: 'arabica',
    baseBagPriceBrl: 1500,
    areaHa: 10,
    productivityBagsPerHa: 30,
    hasCooperative: true,
    scenario: 'organic',
    farmingCostPerHaBrl: 18500,
    initialCapexBrl: 14000,
    annualAuditOpexBrl: 9800,
    annualLabIsoBrl: 3200,
    premiumPercent: 25,
    usdBrl: 5.7,
    eurBrl: 6.15,
  });

  // Year 1 & 2 revenue must reflect 85% productivity * 1500 base price (300 * 0.85 * 1500 = 382,500)
  // vs Conventional annual profit: 300*1500 - 10*18500 = 450,000 - 185,000 = 265,000
  assert.ok(res.yearlyCashflow[0].incrementalCumulativeBrl < 0);
  assert.ok(res.yearlyCashflow[1].incrementalCumulativeBrl < res.yearlyCashflow[0].incrementalCumulativeBrl);
  // By Year 3 (+25% premium = 1875/bag * 300 = 562,500), cumulative gap recovers strongly
  assert.ok(res.yearlyCashflow[2].certifiedAnnualCashflowBrl > res.yearlyCashflow[2].conventionalAnnualProfitBrl);
  assert.ok(res.yearlyCashflow[4].incrementalCumulativeBrl > 0);
  assert.ok(res.paybackYears !== null && res.paybackYears > 2 && res.paybackYears <= 5);
});

test('computes higher mature net margin per bag in Fairtrade quick mode vs conventional', () => {
  const res = calculateRoiAndCashflow({
    mode: 'quick',
    coffeeType: 'arabica',
    baseBagPriceBrl: 1580,
    areaHa: 12,
    productivityBagsPerHa: 28,
    hasCooperative: true,
    scenario: 'fairtrade',
    farmingCostPerHaBrl: 18500,
    initialCapexBrl: 9000,
    annualAuditOpexBrl: 11500,
    annualLabIsoBrl: 2400,
    premiumPercent: 15,
    usdBrl: 5.7,
    eurBrl: 6.15,
  });

  assert.ok(res.certifiedMatureDre.netMarginPerBagBrl > res.conventionalDre.netMarginPerBagBrl);
  assert.ok(res.fiveYearIncrementalGainBrl > 0);
});

test('recalculates NY bag values in BRL and EUR when PTAX exchange rates update', () => {
  const atOldFx = convertNyQuoteToBag({
    nyCentsPerLb: 225,
    differentialUsdPerBag: -15,
    usdBrl: 5.0,
    eurBrl: 5.5,
  });
  const atNewFx = convertNyQuoteToBag({
    nyCentsPerLb: 225,
    differentialUsdPerBag: -15,
    usdBrl: 5.8,
    eurBrl: 6.2,
  });

  assert.equal(atOldFx.netUsdPerBag, atNewFx.netUsdPerBag);
  assert.ok(atNewFx.netBrlPerBag > atOldFx.netBrlPerBag);
  assert.notEqual(atNewFx.netEurPerBag.toFixed(2), atOldFx.netEurPerBag.toFixed(2));
});

test('getTechnicalDefaultsForQuickMode restores reference costs while respecting producer area', async () => {
  const { COFFEE_TYPES_META, getTechnicalDefaultsForQuickMode, ROI_SCENARIO_PRESETS } = await import('./roiCalculator');
  const defaults = getTechnicalDefaultsForQuickMode('arabica', 50, true, 'rainforest');

  assert.equal(defaults.farmingCostPerHaBrl, COFFEE_TYPES_META.arabica.defaultCostPerHaBrl);
  assert.equal(defaults.initialCapexBrl, Math.round(ROI_SCENARIO_PRESETS.rainforest.baseCapexBrl * 0.8));
  assert.ok(defaults.annualAuditOpexBrl < ROI_SCENARIO_PRESETS.rainforest.baseOpexAuditBrl);
});

test('returns clean zeroed state without NaN or Infinity when reset to 0 inputs', () => {
  const res = calculateRoiAndCashflow(
    {
      mode: 'quick',
      coffeeType: 'arabica',
      baseBagPriceBrl: 0,
      areaHa: 0,
      productivityBagsPerHa: 0,
      hasCooperative: true,
      scenario: 'rainforest',
      farmingCostPerHaBrl: 0,
      initialCapexBrl: 0,
      annualAuditOpexBrl: 0,
      annualLabIsoBrl: 0,
      premiumPercent: 0,
      usdBrl: 5.7,
      eurBrl: 6.15,
    },
    'en',
  );

  assert.equal(res.isZeroed, true);
  assert.equal(res.paybackLabel, '—');
  assert.equal(res.conventionalDre.grossRevenueBrl, 0);
  assert.equal(res.conventionalDre.profitPerHaBrl, 0);
  assert.equal(res.conventionalDre.netMarginPerBagBrl, 0);
  assert.ok(Number.isFinite(res.fiveYearIncrementalGainBrl));
  assert.equal(res.yearlyCashflow[0].yearLabel, 'Year 1');
});
