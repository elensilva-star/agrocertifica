import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectWizardConflicts,
  evaluateCertificationWizard,
  isWizardComplete,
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

test('isWizardComplete requires all 9 selections including geoType and starts false for blank state', () => {
  assert.equal(isWizardComplete({}), false);
  assert.equal(
    isWizardComplete({
      profile: 'cooperative',
      area: '4_to_50ha',
      deforestation: 'pre_2020',
      inputs: 'synthetic_mip',
      organicIntent: 'none',
      postHarvest: 'complete',
      salesChannel: 'via_coop',
      desiredSeal: 'recommended',
    }),
    false,
  );
  assert.equal(
    isWizardComplete({
      profile: 'cooperative',
      area: '4_to_50ha',
      deforestation: 'pre_2020',
      geoType: 'polygon_geojson',
      inputs: 'synthetic_mip',
      organicIntent: 'none',
      postHarvest: 'complete',
      salesChannel: 'via_coop',
      desiredSeal: 'recommended',
    }),
    true,
  );
});

test('detectWizardConflicts catches Rules (a) Fairtrade+Patronal, (b) Post-2020+EU, (c) Synthetic+ImmediateOrganic, and (d) >4ha+SinglePoint', () => {
  const conflicts = detectWizardConflicts({
    profile: 'individual_hired',
    desiredSeal: 'fairtrade',
    area: '4_to_50ha',
    geoType: 'single_point',
    deforestation: 'post_2020',
    salesChannel: 'direct_export',
    inputs: 'synthetic_mip',
    organicIntent: 'immediate_no_transition',
  });

  assert.equal(conflicts.length, 4);
  assert.deepEqual(
    conflicts.map((c) => c.id),
    [
      'fairtrade_hired_estate',
      'eudr_post2020_eu',
      'organic_synthetic_immediate',
      'eudr_area_over4ha_single_point',
    ],
  );

  // Bidirectional resolution for Conflict 4: switching to polygon_geojson or <=4ha clears it
  assert.equal(
    detectWizardConflicts({ area: 'over_50ha', geoType: 'polygon_geojson' }).length,
    0,
  );
  assert.equal(
    detectWizardConflicts({ area: 'up_to_4ha', geoType: 'single_point' }).length,
    0,
  );

  // Switching salesChannel to non_eu clears EUDR EU conflict
  const nonEuConflicts = detectWizardConflicts({
    deforestation: 'post_2020',
    salesChannel: 'non_eu',
  });
  assert.equal(nonEuConflicts.length, 0);
});

test('evaluates wizard output cleanly in English and Italian without Portuguese leakage', () => {
  const en = evaluateCertificationWizard(
    {
      profile: 'cooperative',
      area: 'up_to_4ha',
      deforestation: 'pre_2020',
      geoType: 'single_point',
      inputs: 'organic_transition',
      organicIntent: 'transition_2_3y',
      postHarvest: 'complete',
      salesChannel: 'via_coop',
      desiredSeal: 'fairtrade',
    },
    'en',
  );
  assert.match(en.recommendedSeal, /Dual Certification/i);
  assert.match(en.estimatedTimeLabel, /24 to 36 months/i);

  const esConflict = detectWizardConflicts(
    { area: '4_to_50ha', geoType: 'single_point' },
    'es',
  );
  assert.equal(esConflict.length, 1);
  assert.match(esConflict[0].message, /polígono georreferenciado/i);

  const it = evaluateCertificationWizard(
    {
      profile: 'individual_hired',
      area: 'over_50ha',
      deforestation: 'pre_2020',
      geoType: 'polygon_geojson',
      inputs: 'synthetic_mip',
      organicIntent: 'none',
      postHarvest: 'complete',
      salesChannel: 'non_eu',
      desiredSeal: 'rainforest_4c',
    },
    'it',
  );
  assert.equal(it.eudrBlocked, false);
  assert.match(it.recommendedSeal, /Brasile|Extra-UE/i);
  assert.ok(it.alerts.some((a) => a.id === 'non-eu-channel'));
});
