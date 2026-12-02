import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateCertificationWizard,
  simulateCertification,
} from './certificationSim';

test('marks smallholder cooperative with SCI and democratic statute as eligible', () => {
  const res = simulateCertification({
    organizationType: 'spo_coop',
    memberCount: 120,
    avgCoffeeAreaHa: 6.5,
    annualExportBags: 1500,
    hasInternalControlSystem: true,
    hasDemocraticStatute: true,
  });

  assert.equal(res.eligibility, 'eligible');
  assert.equal(res.estimatedInitialPrepUsd, 0);
  assert.ok(res.breakevenBags > 50 && res.breakevenBags < 200);
  assert.ok(res.estimatedFirstYearRoiPercent > 500);
});

test('flags individual hired-labor coffee estate as ineligible for Fairtrade coffee SPO scope', () => {
  const res = simulateCertification({
    organizationType: 'hired_estate',
    memberCount: 1,
    avgCoffeeAreaHa: 120,
    annualExportBags: 2000,
    hasInternalControlSystem: true,
    hasDemocraticStatute: false,
  });

  assert.equal(res.eligibility, 'ineligible');
});

test('flags missing SCI or statute as needs_prep with longer timeline', () => {
  const res = simulateCertification({
    organizationType: 'spo_assoc',
    memberCount: 45,
    avgCoffeeAreaHa: 5,
    annualExportBags: 600,
    hasInternalControlSystem: false,
    hasDemocraticStatute: true,
  });

  assert.equal(res.eligibility, 'needs_prep');
  assert.equal(res.estimatedInitialPrepUsd, 1200);
  assert.equal(res.estimatedMonthsMin, 8);
});

test('wizard issues critical EUDR block when area was cleared after 31/12/2020', () => {
  const res = evaluateCertificationWizard({
    profile: 'cooperative',
    area: '4_to_50ha',
    deforestation: 'post_2020',
    inputs: 'synthetic_mip',
    postHarvest: 'complete',
    salesChannel: 'direct_export',
  });

  assert.equal(res.eudrBlocked, true);
  assert.ok(res.alerts.some((a) => a.severity === 'critical' && a.id === 'eudr-block'));
  assert.match(res.recommendedSeal, /Bloqueio na União Europeia/i);
});

test('wizard blocks Fairtrade and recommends Rainforest Alliance or 4C for individual patronal estate', () => {
  const res = evaluateCertificationWizard({
    profile: 'individual_hired',
    area: 'over_50ha',
    deforestation: 'pre_2020',
    inputs: 'synthetic_mip',
    postHarvest: 'complete',
    salesChannel: 'direct_export',
  });

  assert.equal(res.eudrBlocked, false);
  assert.equal(res.fairtradeBlocked, true);
  assert.match(res.recommendedSeal, /Rainforest Alliance/i);
  assert.ok(res.secondarySeals.some((s) => /4C/i.test(s)));
  assert.match(res.eudrGeoRequirement, /GeoJSON/i);
});

test('wizard provides dual certification & 24-36 month conversion guidance for organic transition', () => {
  const res = evaluateCertificationWizard({
    profile: 'cooperative',
    area: 'up_to_4ha',
    deforestation: 'pre_2020',
    inputs: 'organic_transition',
    postHarvest: 'complete',
    salesChannel: 'via_coop',
  });

  assert.equal(res.eudrBlocked, false);
  assert.equal(res.fairtradeBlocked, false);
  assert.match(res.recommendedSeal, /Dupla Certificação/i);
  assert.match(res.estimatedTimeLabel, /24 a 36 meses/i);
  assert.match(res.eudrGeoRequirement, /Ponto único/i);
  assert.ok(res.alerts.some((a) => a.id === 'organic-dual'));
});
