import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateAuditReadiness,
  getPendingActionItems,
  type AuditCriterion,
} from './auditLogic';

const sampleCriteria: AuditCriterion[] = [
  {
    id: 'c1',
    category: 'eudr_land',
    title: 'Geolocalização EUDR',
    severity: 'critical',
    requirement: 'Req 1',
    evidenceExample: 'Ev 1',
  },
  {
    id: 'c2',
    category: 'labor_nr31',
    title: 'EPI NR-31',
    severity: 'major',
    requirement: 'Req 2',
    evidenceExample: 'Ev 2',
  },
  {
    id: 'c3',
    category: 'postharvest_ota',
    title: 'Controle de Umidade',
    severity: 'recommended',
    requirement: 'Req 3',
    evidenceExample: 'Ev 3',
  },
];

test('reports Atenção Crítica when a critical criterion is pending', () => {
  const summary = evaluateAuditReadiness(sampleCriteria, {
    c1: 'pending',
    c2: 'compliant',
    c3: 'compliant',
  });

  assert.equal(summary.level, 'critico');
  assert.equal(summary.criticalPendingCount, 1);
  assert.equal(summary.readinessPercent, 67);
});

test('reports Em Adequação when critical items are compliant but major/recommended items remain pending', () => {
  const summary = evaluateAuditReadiness(sampleCriteria, {
    c1: 'compliant',
    c2: 'pending',
    c3: 'na',
  });

  assert.equal(summary.level, 'adequacao');
  assert.equal(summary.applicableCount, 2);
  assert.equal(summary.naCount, 1);
  assert.equal(summary.readinessPercent, 50);
});

test('reports Apto para Exportação UE when all applicable criteria are compliant', () => {
  const summary = evaluateAuditReadiness(sampleCriteria, {
    c1: 'compliant',
    c2: 'compliant',
    c3: 'na',
  });

  assert.equal(summary.level, 'apto');
  assert.equal(summary.readinessPercent, 100);
});

test('orders pending action plan items by severity (critical first)', () => {
  const pending = getPendingActionItems(sampleCriteria, {
    c1: 'pending',
    c2: 'compliant',
    c3: 'pending',
  });

  assert.equal(pending.length, 2);
  assert.equal(pending[0].id, 'c1');
  assert.equal(pending[1].id, 'c3');
});

test('localizes readiness status labels for EN and IT', () => {
  const enReady = evaluateAuditReadiness(
    sampleCriteria,
    { c1: 'compliant', c2: 'compliant', c3: 'compliant' },
    'en',
  );
  assert.equal(enReady.statusLabel, 'Ready for EU Export');

  const itCritical = evaluateAuditReadiness(
    sampleCriteria,
    { c1: 'pending', c2: 'compliant', c3: 'compliant' },
    'it',
  );
  assert.equal(itCritical.statusLabel, 'Attenzione Critica');
});
