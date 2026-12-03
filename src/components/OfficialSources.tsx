import React, { useMemo, useState } from 'react';
import { ExternalLink, Filter, Library, Search, ShieldCheck, X } from 'lucide-react';
import {
  SOURCE_CATEGORIES,
  type SourceCategory,
} from '../data/officialSourcesData';
import { useLocale } from '../i18n/LocaleContext';
import { SOURCES_ENTRIES_BY_LOCALE, SOURCES_UI_BY_LOCALE } from '../i18n/sourcesI18n';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { filterOfficialSources } from '../utils/sourcesFilter';

const CATEGORY_TEXT_TONE: Record<SourceCategory, string> = {
  'União Europeia': 'text-[#1B4332]',
  'Brasil - MAPA/Siscomex': 'text-[#15803D]',
  'Preços e Câmbio': 'text-[#B45309]',
  'Certificadoras Voluntárias': 'text-[#6F3E2C]',
  'Organismos Internacionais (OIT, FAO e OIC)': 'text-[#1B4332]',
};

interface OfficialSourcesProps {
  locale?: Locale;
}

export const OfficialSources: React.FC<OfficialSourcesProps> = ({ locale }) => {
  const contextLocale = useLocale();
  const activeLocale = locale ?? contextLocale;
  const ui = SOURCES_UI_BY_LOCALE[activeLocale] ?? SOURCES_UI_BY_LOCALE.pt;
  const catalog = SOURCES_ENTRIES_BY_LOCALE[activeLocale] ?? SOURCES_ENTRIES_BY_LOCALE.pt;
  const regulatoryBadge = TRANSLATIONS[activeLocale].common.regulatoryGovernanceBadge;

  const [selectedCategory, setSelectedCategory] = useState<'all' | SourceCategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSources = useMemo(
    () => filterOfficialSources(catalog, selectedCategory, searchQuery, ui.categories),
    [catalog, selectedCategory, searchQuery, ui.categories],
  );

  const countByCategory = useMemo(() => {
    const counts = new Map<SourceCategory, number>();
    for (const cat of SOURCE_CATEGORIES) {
      counts.set(
        cat,
        catalog.filter((item) => item.category === cat).length,
      );
    }
    return counts;
  }, [catalog]);

  const showingLabel = ui.showingCount
    .replace('{shown}', String(filteredSources.length))
    .replace('{total}', String(catalog.length));

  return (
    <section id="fontes-oficiais" className="scroll-mt-20 py-10 sm:py-14 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div
              data-testid="regulatory-governance-badge-sources"
              className="mb-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#1B4332]/20 bg-white text-xs font-medium text-[#1B4332]"
            >
              <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>{regulatoryBadge}</span>
            </div>

            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C] flex items-center gap-1.5">
              <Library className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>
                {ui.kickerPrefix} {catalog.length} {ui.verifiedSourcesSuffix}
              </span>
            </p>
            <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              {ui.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#1F2937]/80 leading-relaxed">
              {ui.subtitle}
            </p>
          </div>

          <div className="text-xs font-semibold text-[#1B4332] tabular-nums shrink-0 bg-white px-4 py-2.5 rounded-lg border border-[#1F2937]/12">
            {showingLabel}
          </div>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="bg-white rounded-xl border border-[#1F2937]/12 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor="sources-search-input" className="sr-only">
                {ui.searchLabel}
              </label>
              <Search
                className="w-4 h-4 text-[#1F2937]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="sources-search-input"
                data-testid="sources-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full min-h-[44px] pl-10 pr-9 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-sm text-[#1F2937] placeholder:text-[#1F2937]/50"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={ui.clearSearchAria}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-[#1F2937]/60 hover:text-[#1F2937] cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label={ui.filterGroupAria}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6F3E2C] mr-1">
              <Filter className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.categoryPrefix}</span>
            </span>

            <button
              type="button"
              data-testid="source-cat-all"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-[#1B4332] text-white'
                  : 'bg-[#F9F8F6] text-[#1F2937] border border-[#1F2937]/15 hover:border-[#1B4332]/40'
              }`}
            >
              {ui.allCategories} ({catalog.length})
            </button>

            {SOURCE_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count = countByCategory.get(category) ?? 0;
              return (
                <button
                  key={category}
                  type="button"
                  data-testid={`source-cat-${category}`}
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B4332] text-white'
                      : 'bg-[#F9F8F6] text-[#1F2937] border border-[#1F2937]/15 hover:border-[#1B4332]/40'
                  }`}
                >
                  {ui.categories[category]} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {filteredSources.length === 0 ? (
          <div className="bg-white rounded-xl border border-[#1F2937]/12 p-8 text-center">
            <p className="font-serif text-base font-bold text-[#1B4332]">
              {ui.emptyTitle.replace('{query}', searchQuery)}
            </p>
            <p className="mt-1 text-sm text-[#1F2937]/75">{ui.emptySubtitle}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center px-4 py-2 min-h-[40px] rounded-lg bg-[#D97706] text-white text-xs font-semibold hover:bg-[#B45309] transition-colors cursor-pointer"
            >
              {ui.clearFiltersBtn}
            </button>
          </div>
        ) : (
          <>
            {/* Desktop Structured Table */}
            <div className="hidden md:block bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse" data-testid="sources-table">
                  <thead>
                    <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-bold text-[#1B4332] uppercase tracking-wider">
                      <th className="py-3.5 px-5">{ui.colTopic}</th>
                      <th className="py-3.5 px-5">{ui.colAuthority}</th>
                      <th className="py-3.5 px-5">{ui.colReference}</th>
                      <th className="py-3.5 px-5 text-right">{ui.colLink}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                    {filteredSources.map((source) => (
                      <tr
                        key={source.id}
                        className="hover:bg-[#F9F8F6]/70 transition-colors"
                      >
                        <td className="py-4 px-5 align-top">
                          <span className={`block text-[11px] font-bold mb-0.5 ${CATEGORY_TEXT_TONE[source.category]}`}>
                            {ui.categories[source.category]}
                          </span>
                          <span className="font-serif font-bold text-[#1B4332] leading-snug">
                            {source.topic}
                          </span>
                        </td>

                        <td className="py-4 px-5 align-top font-medium text-[#1F2937]">
                          {source.authority}
                        </td>

                        <td className="py-4 px-5 align-top text-[#1F2937]/85">
                          {source.reference}
                        </td>

                        <td className="py-4 px-5 align-top text-right whitespace-nowrap">
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={ui.openAriaTemplate.replace('{topic}', source.topic)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg border border-[#1B4332]/25 bg-[#F9F8F6] hover:bg-[#1B4332] hover:text-white text-xs font-semibold text-[#1B4332] transition-colors"
                          >
                            <span>{ui.accessBtn}</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-3" data-testid="sources-mobile-list">
              {filteredSources.map((source) => (
                <article
                  key={source.id}
                  className="bg-white rounded-xl border border-[#1F2937]/12 p-4 space-y-2.5"
                >
                  <p className={`text-[11px] font-bold ${CATEGORY_TEXT_TONE[source.category]}`}>
                    {ui.categories[source.category]}
                  </p>
                  <h3 className="font-serif text-base font-bold text-[#1B4332] leading-snug">
                    {source.topic}
                  </h3>
                  <dl className="text-xs space-y-1 text-[#1F2937]/85">
                    <div>
                      <dt className="inline font-semibold text-[#6F3E2C]">{ui.mobileAuthorityLabel} </dt>
                      <dd className="inline">{source.authority}</dd>
                    </div>
                    <div>
                      <dt className="inline font-semibold text-[#6F3E2C]">{ui.mobileReferenceLabel} </dt>
                      <dd className="inline">{source.reference}</dd>
                    </div>
                  </dl>
                  <div className="pt-2 border-t border-[#1F2937]/10">
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={ui.openAriaTemplate.replace('{topic}', source.topic)}
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1B4332]/25 bg-[#F9F8F6] hover:bg-[#1B4332] hover:text-white text-xs font-semibold text-[#1B4332] transition-colors"
                    >
                      <span>{ui.mobileOpenDocBtn}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};
