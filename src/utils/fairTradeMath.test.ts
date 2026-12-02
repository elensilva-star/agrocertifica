import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFairTradeCsv,
  calculateFairTradeBatch,
  FAIR_TRADE_PREMIUM_PER_LB,
  LBS_PER_BAG_60KG,
  ORGANIC_DIFFERENTIAL_PER_LB,
} from './fairTradeMath';

test('activates Fair Trade floor price when NY market drops below minimum', () => {
  const result = calculateFairTradeBatch({
    bags60kg: 100,
    category: 'arabica_washed',
    isOrganic: false,
    marketPriceUsdPerLb: 1.40,
    exchangeRateBrlPerUsd: 5.5,
    qualityDiffUsdPerLb: 0,
  });

  assert.equal(result.isFloorActive, true);
  assert.equal(result.floorPricePerLb, 1.80);
  assert.equal(result.effectiveBasePerLb, 1.80);
  assert.equal(result.totalFobPerLb, 2.00); // 1.80 floor + 0.20 premium
  assert.ok(Math.abs(result.totalLbs - 100 * LBS_PER_BAG_60KG) < 0.001);
  assert.ok(Math.abs(result.socialPremiumTotalUsd - 0.20 * result.totalLbs) < 0.01);
});

test('uses NY market price when higher than floor and stacks organic + quality differentials', () => {
  const result = calculateFairTradeBatch({
    bags60kg: 200,
    category: 'arabica_natural',
    isOrganic: true,
    marketPriceUsdPerLb: 2.35,
    exchangeRateBrlPerUsd: 5.8,
    qualityDiffUsdPerLb: 0.15,
  });

  assert.equal(result.isFloorActive, false);
  assert.equal(result.floorPricePerLb, 1.75);
  assert.equal(result.effectiveBasePerLb, 2.35);
  assert.equal(result.organicDiffPerLb, ORGANIC_DIFFERENTIAL_PER_LB);
  assert.equal(result.premiumPerLb, FAIR_TRADE_PREMIUM_PER_LB);
  assert.ok(Math.abs(result.totalFobPerLb - (2.35 + 0.30 + 0.15 + 0.20)) < 0.0001);
  assert.ok(Math.abs(result.qualityProductivityFundUsd - result.socialPremiumTotalUsd * 0.25) < 0.01);
  assert.ok(Math.abs(result.communityAssemblyFundUsd - result.socialPremiumTotalUsd * 0.75) < 0.01);
});

test('generates structured CSV report with batch summary', () => {
  const input = {
    bags60kg: 50,
    category: 'robusta' as const,
    isOrganic: false,
    marketPriceUsdPerLb: 1.10,
    exchangeRateBrlPerUsd: 5.75,
    qualityDiffUsdPerLb: 0,
  };
  const result = calculateFairTradeBatch(input);
  const csv = buildFairTradeCsv(input, result);
  assert.ok(csv.includes('Conilon / Robusta'));
  assert.ok(csv.includes('Piso Ativo (Protegido)'));
});
