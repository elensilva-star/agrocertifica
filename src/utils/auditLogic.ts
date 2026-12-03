import type { Locale } from '../i18n/translations';

export type AuditSeverity = 'critical' | 'major' | 'recommended';
export type AuditStatus = 'pending' | 'compliant' | 'na';

export type AuditCategoryId =
  | 'eudr_land'
  | 'agronomy_lmr'
  | 'postharvest_ota'
  | 'labor_nr31';

export interface AuditCriterion {
  id: string;
  category: AuditCategoryId;
  title: string;
  severity: AuditSeverity;
  requirement: string;
  evidenceExample: string;
  tooltipTerm?: string;
  tooltipText?: string;
}

export type AuditStatusMap = Record<string, AuditStatus>;

export type ReadinessLevel = 'apto' | 'adequacao' | 'critico';

export interface AuditSummary {
  totalCount: number;
  applicableCount: number;
  compliantCount: number;
  pendingCount: number;
  naCount: number;
  criticalPendingCount: number;
  readinessPercent: number;
  level: ReadinessLevel;
  statusLabel: string;
}

const READINESS_STATUS_LABELS: Record<Locale, Record<ReadinessLevel, string>> = {
  pt: {
    critico: 'Atenção Crítica',
    adequacao: 'Em Adequação',
    apto: 'Apto para Exportação UE',
  },
  en: {
    critico: 'Critical Attention',
    adequacao: 'In Progress',
    apto: 'Ready for EU Export',
  },
  fr: {
    critico: 'Attention Critique',
    adequacao: 'En Cours de Mise en Conformité',
    apto: 'Prêt pour l’Exportation UE',
  },
  de: {
    critico: 'Kritische Prüfung Erforderlich',
    adequacao: 'In Anpassung',
    apto: 'Bereit für den EU-Export',
  },
  es: {
    critico: 'Atención Crítica',
    adequacao: 'En Adecuación',
    apto: 'Apto para Exportación UE',
  },
  it: {
    critico: 'Attenzione Critica',
    adequacao: 'In Adeguamento',
    apto: 'Idoneo per l’Export UE',
  },
};

export function evaluateAuditReadiness(
  criteria: AuditCriterion[],
  statuses: AuditStatusMap,
  locale: Locale = 'pt',
): AuditSummary {
  let compliantCount = 0;
  let pendingCount = 0;
  let naCount = 0;
  let criticalPendingCount = 0;

  for (const item of criteria) {
    const status = statuses[item.id] ?? 'pending';
    if (status === 'na') {
      naCount += 1;
      continue;
    }
    if (status === 'compliant') {
      compliantCount += 1;
    } else {
      pendingCount += 1;
      if (item.severity === 'critical') {
        criticalPendingCount += 1;
      }
    }
  }

  const applicableCount = criteria.length - naCount;
  const readinessPercent =
    applicableCount > 0 ? Math.round((compliantCount / applicableCount) * 100) : 100;

  let level: ReadinessLevel = 'adequacao';

  if (criticalPendingCount > 0) {
    level = 'critico';
  } else if (readinessPercent === 100) {
    level = 'apto';
  }

  const statusLabel = (READINESS_STATUS_LABELS[locale] ?? READINESS_STATUS_LABELS.pt)[level];

  return {
    totalCount: criteria.length,
    applicableCount,
    compliantCount,
    pendingCount,
    naCount,
    criticalPendingCount,
    readinessPercent,
    level,
    statusLabel,
  };
}

export function getPendingActionItems(
  criteria: AuditCriterion[],
  statuses: AuditStatusMap,
): AuditCriterion[] {
  const severityRank: Record<AuditSeverity, number> = {
    critical: 0,
    major: 1,
    recommended: 2,
  };

  return criteria
    .filter((item) => (statuses[item.id] ?? 'pending') === 'pending')
    .sort((a, b) => severityRank[a.severity] - severityRank[b.severity]);
}
