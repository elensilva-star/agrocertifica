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
