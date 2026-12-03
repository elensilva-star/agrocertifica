import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FlaskConical,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { GUIDE_CHECKLIST_BY_LOCALE } from '../i18n/guideAndChecklistI18n';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import {
  evaluateAuditReadiness,
  getPendingActionItems,
  type AuditCategoryId,
  type AuditStatus,
  type AuditStatusMap,
} from '../utils/auditLogic';
import { InfoTooltip } from './InfoTooltip';
import { PesticideLmrGuide } from './PesticideLmrGuide';

const STORAGE_KEY = 'agrocertifica_eu_audit_v2';

const DEFAULT_STATUSES: AuditStatusMap = {
  'eudr-2': 'compliant',
  'agro-3': 'compliant',
  'pos-3': 'compliant',
  'nr31-1': 'compliant',
  'eudr-1': 'pending',
  'agro-1': 'pending',
  'agro-2': 'pending',
  'pos-1': 'pending',
  'pos-2': 'pending',
};

interface AuditChecklistProps {
  locale?: Locale;
}

export const AuditChecklist: React.FC<AuditChecklistProps> = ({ locale }) => {
  const contextLocale = useLocale();
  const activeLocale = locale ?? contextLocale;
  const bundle = GUIDE_CHECKLIST_BY_LOCALE[activeLocale] ?? GUIDE_CHECKLIST_BY_LOCALE.pt;
  const ui = bundle.auditUi;
  const auditCategories = bundle.auditCategories;
  const auditCriteria = bundle.auditCriteria;
  const regulatoryBadge = TRANSLATIONS[activeLocale].common.regulatoryGovernanceBadge;

  const [statuses, setStatuses] = useState<AuditStatusMap>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as AuditStatusMap;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_STATUSES;
  });

  const [categoryFilter, setCategoryFilter] = useState<'all' | AuditCategoryId>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'compliant'>('all');
  const [showActionPlanPreview, setShowActionPlanPreview] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(statuses));
    } catch {
      // ignore storage errors
    }
  }, [statuses]);

  const summary = useMemo(
    () => evaluateAuditReadiness(auditCriteria, statuses, activeLocale),
    [auditCriteria, statuses, activeLocale],
  );
  const pendingActionItems = useMemo(
    () => getPendingActionItems(auditCriteria, statuses),
    [auditCriteria, statuses],
  );

  const visibleCategories = useMemo(() => {
    if (categoryFilter === 'all') return auditCategories;
    return auditCategories.filter((cat) => cat.id === categoryFilter);
  }, [auditCategories, categoryFilter]);

  const filteredByCategory = useMemo(() => {
    const map = new Map<AuditCategoryId, typeof auditCriteria>();
    for (const cat of visibleCategories) {
      const items = auditCriteria.filter((item) => {
        if (item.category !== cat.id) return false;
        const st = statuses[item.id] ?? 'pending';
        if (statusFilter === 'pending' && st !== 'pending') return false;
        if (statusFilter === 'compliant' && st !== 'compliant') return false;
        return true;
      });
      if (items.length > 0) {
        map.set(cat.id, items);
      }
    }
    return map;
  }, [auditCriteria, statusFilter, statuses, visibleCategories]);

  const setItemStatus = (id: string, nextStatus: AuditStatus) => {
    setStatuses((prev) => ({ ...prev, [id]: nextStatus }));
  };

  const handleReset = () => {
    setStatuses(DEFAULT_STATUSES);
    setCategoryFilter('all');
    setStatusFilter('all');
    setShowActionPlanPreview(false);
  };

  const handlePrintActionPlan = () => {
    setShowActionPlanPreview(true);
    setTimeout(() => {
      if (typeof window.print === 'function') {
        window.print();
      }
    }, 80);
  };

  const statusTone =
    summary.level === 'apto'
      ? {
          bg: 'bg-[#15803D]/10 border-[#15803D]/30',
          text: 'text-[#15803D]',
          bar: 'bg-[#15803D]',
          Icon: ShieldCheck,
        }
      : summary.level === 'critico'
        ? {
            bg: 'bg-[#B91C1C]/10 border-[#B91C1C]/30',
            text: 'text-[#B91C1C]',
            bar: 'bg-[#B91C1C]',
            Icon: ShieldAlert,
          }
        : {
            bg: 'bg-[#B45309]/10 border-[#B45309]/30',
            text: 'text-[#B45309]',
            bar: 'bg-[#B45309]',
            Icon: AlertTriangle,
          };

  const StatusIcon = statusTone.Icon;
  const formattedActionStats = ui.actionPlanStats
    .replace('{pct}', String(summary.readinessPercent))
    .replace('{pending}', String(pendingActionItems.length))
    .replace('{critical}', String(summary.criticalPendingCount));

  return (
    <section id="checklist-lmr" className="scroll-mt-20 py-10 sm:py-14 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Quick Jump Between Tools A and B */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 no-print">
          <div className="max-w-3xl">
            <div
              data-testid="regulatory-governance-badge-checklist"
              className="mb-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1B4332]/20 bg-white text-xs font-medium text-[#1B4332]"
            >
              <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>{regulatoryBadge}</span>
            </div>

            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {ui.kicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              {ui.title}
            </h2>
            <p className="mt-2.5 text-base text-[#1F2937]/80 leading-relaxed">{ui.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="#ferramenta-checklist"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#1B4332] text-white text-xs sm:text-sm font-semibold whitespace-nowrap hover:bg-[#143326] transition-colors"
            >
              <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{ui.jumpChecklist}</span>
            </a>
            <a
              href="#ferramenta-defensivos"
              className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-white border border-[#1B4332]/25 text-[#1B4332] text-xs sm:text-sm font-semibold whitespace-nowrap hover:bg-[#F9F8F6] transition-colors"
            >
              <FlaskConical className="w-4 h-4 shrink-0 text-[#D97706]" aria-hidden="true" />
              <span>{ui.jumpPesticides}</span>
            </a>
          </div>
        </div>

        {/* TOOL A: Interactive Compliance Checklist (4 Pillars) */}
        <div id="ferramenta-checklist" className="scroll-mt-24 mt-8">
          {/* Readiness Progress Bar & Printable Plan Controls */}
          <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-center gap-3.5">
                <div
                  className={`w-12 h-12 rounded-lg border flex items-center justify-center shrink-0 ${statusTone.bg}`}
                >
                  <StatusIcon className={`w-6 h-6 ${statusTone.text}`} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#1F2937]/70">{ui.readinessHeading}</p>
                  <p data-testid="audit-status-label" className={`text-lg font-bold ${statusTone.text}`}>
                    {ui.readinessLabels[summary.level] ?? summary.statusLabel}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-5 sm:gap-7">
                <div>
                  <span className="block text-xs text-[#1F2937]/70">{ui.readinessPercentLabel}</span>
                  <span
                    data-testid="audit-percent"
                    className="text-xl font-bold text-[#1B4332] tabular-nums"
                  >
                    {summary.readinessPercent}% ({summary.compliantCount}/{summary.applicableCount})
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#1F2937]/70">{ui.criticalPendingLabel}</span>
                  <span
                    data-testid="audit-critical-pending"
                    className={`text-xl font-bold tabular-nums ${
                      summary.criticalPendingCount > 0 ? 'text-[#B91C1C]' : 'text-[#15803D]'
                    }`}
                  >
                    {summary.criticalPendingCount}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 no-print">
                  <button
                    type="button"
                    data-testid="print-action-plan-btn"
                    onClick={handlePrintActionPlan}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{ui.printBtn}</span>
                  </button>

                  <button
                    type="button"
                    data-testid="toggle-action-plan-btn"
                    onClick={() => setShowActionPlanPreview((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] hover:bg-white text-xs font-semibold text-[#1B4332] whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>
                      {showActionPlanPreview
                        ? ui.hideSummary
                        : `${ui.viewPendingPrefix} (${pendingActionItems.length})`}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label={ui.resetAria}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/15 bg-white hover:bg-[#F9F8F6] text-xs font-semibold text-[#1F2937]/80 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{ui.resetBtn}</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <div
                role="progressbar"
                aria-valuenow={summary.readinessPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={ui.progressAria}
                className="h-3 w-full rounded-full bg-[#F9F8F6] border border-[#1F2937]/10 overflow-hidden"
              >
                <div
                  style={{ width: `${summary.readinessPercent}%` }}
                  className={`h-full transition-all duration-200 ${statusTone.bar}`}
                />
              </div>
            </div>
          </div>

          {/* Printable / In-Page Action Plan Summary */}
          {showActionPlanPreview && (
            <div
              data-testid="action-plan-summary"
              className="mt-5 bg-white rounded-xl border border-[#D97706]/40 p-5 sm:p-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1F2937]/10">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                    {ui.actionPlanKicker}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-[#1B4332]">
                    {ui.actionPlanTitle}
                  </h3>
                  <p className="mt-1 text-xs text-[#1F2937]/75 tabular-nums">
                    {formattedActionStats}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => window.print?.()}
                  className="no-print inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <Printer className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{ui.sendPrintBtn}</span>
                </button>
              </div>

              {pendingActionItems.length === 0 ? (
                <div className="mt-4 p-4 rounded-lg bg-[#15803D]/10 border border-[#15803D]/25 text-sm font-semibold text-[#15803D] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>{ui.noPendingMsg}</span>
                </div>
              ) : (
                <ol className="mt-4 space-y-3">
                  {pendingActionItems.map((item, idx) => {
                    const catLabel =
                      auditCategories.find((c) => c.id === item.category)?.label ?? '';
                    return (
                      <li
                        key={item.id}
                        className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-bold text-[#1B4332] tabular-nums">
                              #{idx + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span
                              className={`font-bold ${
                                item.severity === 'critical'
                                  ? 'text-[#B91C1C]'
                                  : item.severity === 'major'
                                    ? 'text-[#B45309]'
                                    : 'text-[#1B4332]'
                              }`}
                            >
                              {ui.severityLabels[item.severity]}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#6F3E2C] font-medium">{catLabel}</span>
                          </div>
                          <p className="font-serif text-sm sm:text-base font-bold text-[#1B4332]">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#1F2937]/80 leading-relaxed">
                            <strong>{ui.actionRequiredLabel}</strong> {item.evidenceExample}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              )}
            </div>
          )}

          {/* Filter Bar */}
          <div className="mt-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 no-print">
            <div className="flex flex-wrap gap-2" role="group" aria-label={ui.filterPillarAria}>
              <button
                type="button"
                onClick={() => setCategoryFilter('all')}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-[#1B4332] text-white'
                    : 'bg-white text-[#1F2937] border border-[#1F2937]/15 hover:border-[#1B4332]/40'
                }`}
              >
                {ui.allPillarsPrefix} ({auditCriteria.length})
              </button>
              {auditCategories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    categoryFilter === cat.id
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-white text-[#1F2937] border border-[#1F2937]/15 hover:border-[#1B4332]/40'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 p-1 rounded-lg bg-white border border-[#1F2937]/12 self-start xl:self-auto">
              {(
                [
                  { id: 'all', label: ui.statusAll },
                  { id: 'pending', label: ui.statusPending },
                  { id: 'compliant', label: ui.statusCompliant },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 min-h-[36px] rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    statusFilter === tab.id
                      ? 'bg-[#D97706] text-white'
                      : 'text-[#1F2937]/75 hover:text-[#1F2937]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 4-Pillar Grouped Criteria List */}
          {filteredByCategory.size === 0 ? (
            <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-8 text-center no-print">
              <p className="font-serif text-base font-semibold text-[#1B4332]">
                {ui.emptyFilterTitle}
              </p>
              <p className="mt-1 text-sm text-[#1F2937]/75">{ui.emptyFilterSubtitle}</p>
            </div>
          ) : (
            <div className="mt-6 space-y-8 no-print" data-testid="audit-list">
              {visibleCategories.map((cat, catIdx) => {
                const items = filteredByCategory.get(cat.id);
                if (!items || items.length === 0) return null;

                return (
                  <div key={cat.id} className="space-y-3">
                    <div className="flex items-baseline justify-between gap-3 border-b border-[#1F2937]/12 pb-2">
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
                        <span className="text-[#6F3E2C] tabular-nums mr-2">0{catIdx + 1}.</span>
                        {cat.label}
                      </h3>
                      <span className="text-xs font-semibold text-[#1F2937]/65 tabular-nums">
                        {items.filter((i) => statuses[i.id] === 'compliant').length}/{items.length}{' '}
                        {ui.compliantCountSuffix}
                      </span>
                    </div>

                    <div className="space-y-3">
                      {items.map((item) => {
                        const status = statuses[item.id] ?? 'pending';
                        const isCompliant = status === 'compliant';
                        const isNa = status === 'na';

                        return (
                          <div
                            key={item.id}
                            className={`bg-white rounded-xl border p-4 sm:p-5 transition-colors ${
                              isCompliant
                                ? 'border-[#15803D]/35'
                                : item.severity === 'critical' && status === 'pending'
                                  ? 'border-[#B91C1C]/30'
                                  : 'border-[#1F2937]/12'
                            }`}
                          >
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <span
                                    className={`font-semibold ${
                                      item.severity === 'critical'
                                        ? 'text-[#B91C1C]'
                                        : item.severity === 'major'
                                          ? 'text-[#B45309]'
                                          : 'text-[#1B4332]'
                                    }`}
                                  >
                                    {ui.severityLabels[item.severity]}
                                  </span>
                                  <span aria-hidden="true" className="text-[#1F2937]/40">
                                    ·
                                  </span>
                                  <span
                                    className={`inline-flex items-center gap-1 font-semibold ${
                                      isCompliant
                                        ? 'text-[#15803D]'
                                        : isNa
                                          ? 'text-[#1F2937]/60'
                                          : 'text-[#B45309]'
                                    }`}
                                  >
                                    {isCompliant ? (
                                      <>
                                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>{ui.statusCompliantBadge}</span>
                                      </>
                                    ) : isNa ? (
                                      <span>{ui.statusNaBadge}</span>
                                    ) : (
                                      <>
                                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                                        <span>{ui.statusPendingBadge}</span>
                                      </>
                                    )}
                                  </span>
                                </div>

                                <h4 className="mt-1.5 font-serif text-base sm:text-lg font-bold text-[#1B4332] leading-snug">
                                  {item.title}{' '}
                                  {item.tooltipTerm && item.tooltipText && (
                                    <InfoTooltip
                                      variant="icon"
                                      title={item.tooltipTerm}
                                      summary={item.tooltipText}
                                    />
                                  )}
                                </h4>

                                <p className="mt-1.5 text-sm text-[#1F2937]/85 leading-relaxed">
                                  {item.requirement}
                                </p>

                                <p className="mt-2 text-xs text-[#1F2937]/70 leading-relaxed">
                                  <strong className="font-semibold text-[#6F3E2C]">
                                    {ui.evidenceRequiredLabel}
                                  </strong>{' '}
                                  {item.evidenceExample}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0 self-start">
                                <button
                                  type="button"
                                  data-testid={`checklist-toggle-${item.id}`}
                                  onClick={() =>
                                    setItemStatus(item.id, isCompliant ? 'pending' : 'compliant')
                                  }
                                  aria-pressed={isCompliant}
                                  className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                                    isCompliant
                                      ? 'bg-[#15803D] text-white hover:bg-[#15803D]/90'
                                      : 'bg-[#F9F8F6] text-[#1B4332] border border-[#1B4332]/25 hover:bg-[#1B4332]/8'
                                  }`}
                                >
                                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                                  <span>{isCompliant ? ui.compliantBtn : ui.markCompliant}</span>
                                </button>

                                <button
                                  type="button"
                                  onClick={() => setItemStatus(item.id, isNa ? 'pending' : 'na')}
                                  aria-pressed={isNa}
                                  aria-label={`${ui.markNaAriaPrefix} ${item.title}`}
                                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                                    isNa
                                      ? 'bg-[#1F2937] text-white'
                                      : 'bg-white text-[#1F2937]/70 border border-[#1F2937]/15 hover:text-[#1F2937]'
                                  }`}
                                >
                                  {ui.naShort}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* TOOL B: Real-time EU MRL Pesticide Lookup (15 Active Ingredients) */}
        <div className="no-print">
          <PesticideLmrGuide locale={activeLocale} />
        </div>
      </div>
    </section>
  );
};
