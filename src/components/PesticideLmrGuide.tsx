import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  Search,
  ShieldAlert,
} from 'lucide-react';
import type { PesticideStatus } from '../data/coffeeGuideData';
import { useLocale } from '../i18n/LocaleContext';
import { GUIDE_CHECKLIST_BY_LOCALE } from '../i18n/guideAndChecklistI18n';
import type { Locale } from '../i18n/translations';
import { InfoTooltip } from './InfoTooltip';

interface PesticideLmrGuideProps {
  locale?: Locale;
}

export const PesticideLmrGuide: React.FC<PesticideLmrGuideProps> = ({ locale }) => {
  const contextLocale = useLocale();
  const activeLocale = locale ?? contextLocale;
  const bundle = GUIDE_CHECKLIST_BY_LOCALE[activeLocale] ?? GUIDE_CHECKLIST_BY_LOCALE.pt;
  const pesticideList = bundle.pesticides;
  const ui = bundle.pesticideUi;

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PesticideStatus>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pesticideList.filter((item) => {
      if (statusFilter !== 'all' && item.fairtradeStatus !== statusFilter) return false;
      if (!q) return true;
      return (
        item.activeIngredient.toLowerCase().includes(q) ||
        item.targetClass.toLowerCase().includes(q) ||
        item.statusLabel.toLowerCase().includes(q) ||
        item.fieldGuidance.toLowerCase().includes(q)
      );
    });
  }, [pesticideList, query, statusFilter]);

  const counts = useMemo(() => {
    return {
      all: pesticideList.length,
      permitted: pesticideList.filter((i) => i.fairtradeStatus === 'permitted').length,
      restricted: pesticideList.filter((i) => i.fairtradeStatus === 'restricted').length,
      prohibited: pesticideList.filter((i) => i.fairtradeStatus === 'prohibited').length,
    };
  }, [pesticideList]);

  const showingText = ui.showingCount
    .replace('{shown}', String(filtered.length))
    .replace('{total}', String(pesticideList.length));

  return (
    <div id="ferramenta-defensivos" className="scroll-mt-24 mt-14 pt-12 border-t border-[#1F2937]/12">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            {ui.kicker}
          </p>
          <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332]">
            {ui.titleBeforeLmr}{' '}
            <InfoTooltip glossaryKey="lmr" inlineText={ui.lmrInline} />{' '}
            {ui.titleBetweenLmrPml}
            <InfoTooltip glossaryKey="pml" inlineText={ui.pmlInline} />
            {ui.titleAfterPml}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-[#1F2937]/80 leading-relaxed">
            {ui.subtitle}
          </p>
        </div>

        <div className="relative w-full lg:w-80 shrink-0">
          <label htmlFor="pesticide-search" className="sr-only">
            {ui.searchLabel}
          </label>
          <Search
            className="w-4 h-4 text-[#1F2937]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="pesticide-search"
            data-testid="pesticide-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm text-[#1F2937] placeholder:text-[#1F2937]/50"
          />
        </div>
      </div>

      {/* Filter buttons */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2" role="group" aria-label={ui.filterAria}>
          {(
            [
              { id: 'all', label: `${ui.filterAll} (${counts.all})` },
              { id: 'permitted', label: `${ui.filterPermitted} (${counts.permitted})` },
              { id: 'restricted', label: `${ui.filterRestricted} (${counts.restricted})` },
              { id: 'prohibited', label: `${ui.filterProhibited} (${counts.prohibited})` },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setStatusFilter(btn.id)}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                statusFilter === btn.id
                  ? 'bg-[#1B4332] text-white'
                  : 'bg-white text-[#1F2937] border border-[#1F2937]/15 hover:border-[#1B4332]/40'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <p data-testid="pesticide-count" className="text-xs font-semibold text-[#1F2937]/70 tabular-nums">
          {showingText}
        </p>
      </div>

      {/* Responsive Table */}
      <div className="mt-5 bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-semibold text-[#6F3E2C] uppercase tracking-wider">
                <th className="py-3.5 px-4 sm:px-5">{ui.colActive}</th>
                <th className="py-3.5 px-4 sm:px-5">{ui.colAlert}</th>
                <th className="py-3.5 px-4 sm:px-5">{ui.colAnvisa}</th>
                <th className="py-3.5 px-4 sm:px-5">{ui.colEu}</th>
                <th className="py-3.5 px-4 sm:px-5">{ui.colGuidance}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2937]/10 text-sm" data-testid="pesticide-table-body">
              {filtered.map((item) => {
                const badgeStyle =
                  item.fairtradeStatus === 'prohibited'
                    ? {
                        wrapper: 'bg-[#B91C1C]/10 border-[#B91C1C]/30 text-[#B91C1C]',
                        Icon: ShieldAlert,
                      }
                    : item.fairtradeStatus === 'restricted'
                      ? {
                          wrapper: 'bg-[#B45309]/10 border-[#B45309]/30 text-[#B45309]',
                          Icon: AlertTriangle,
                        }
                      : {
                          wrapper: 'bg-[#15803D]/10 border-[#15803D]/30 text-[#15803D]',
                          Icon: CheckCircle2,
                        };

                const Icon = badgeStyle.Icon;

                return (
                  <tr
                    key={item.id}
                    data-testid={`pesticide-row-${item.id}`}
                    className="hover:bg-[#F9F8F6]/70 transition-colors align-top"
                  >
                    <td className="py-4 px-4 sm:px-5">
                      <p className="font-semibold text-[#1B4332]">{item.activeIngredient}</p>
                      <p className="text-xs text-[#1F2937]/70 mt-0.5">{item.targetClass}</p>
                    </td>
                    <td className="py-4 px-4 sm:px-5">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-bold leading-snug ${badgeStyle.wrapper}`}
                      >
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{item.statusLabel}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-5 text-xs sm:text-sm font-medium text-[#1F2937] tabular-nums whitespace-nowrap">
                      {item.lmrBrAnvisa}
                    </td>
                    <td className="py-4 px-4 sm:px-5 text-xs sm:text-sm font-semibold text-[#1B4332] tabular-nums whitespace-nowrap">
                      {item.lmrUeExport}
                    </td>
                    <td className="py-4 px-4 sm:px-5 text-xs text-[#1F2937]/85 leading-relaxed min-w-[240px]">
                      <p className="font-semibold text-[#6F3E2C] mb-0.5">
                        {ui.safetyIntervalPrefix} {item.safetyInterval}
                      </p>
                      <p>{item.fieldGuidance}</p>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-[#1F2937]/75">
            {ui.emptySearch.replace('{query}', query)}
          </div>
        )}
      </div>

      {/* Educational Agronomist & EU Pesticides Database Notice */}
      <div className="mt-5 rounded-xl border border-[#1B4332]/20 bg-[#1B4332]/5 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-[#1F2937]/85 leading-relaxed">
            <strong className="text-[#1B4332]">{ui.noticeTitle}</strong>{' '}
            {ui.noticeBeforeAgronomist} <strong>{ui.agronomistBold}</strong>{' '}
            {ui.noticeBetweenAgronomistDb} <strong>{ui.euDbBold}</strong>
            {ui.noticeAfterDb}
          </div>
        </div>

        <a
          href="https://ec.europa.eu/food/plant/pesticides/eu-pesticides-database/start/screen/mrls"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-white border border-[#1B4332]/25 text-xs font-semibold text-[#1B4332] hover:bg-[#1B4332] hover:text-white transition-colors whitespace-nowrap shrink-0"
        >
          <span>{ui.euDbBtn}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
