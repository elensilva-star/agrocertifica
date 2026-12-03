import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GUIDE_CHECKLIST_BY_LOCALE } from '../i18n/guideAndChecklistI18n';
import type { Locale } from '../i18n/translations';

interface GlossarySectionProps {
  locale: Locale;
}

export const GlossarySection: React.FC<GlossarySectionProps> = ({ locale }) => {
  const [query, setQuery] = useState('');
  const bundle = GUIDE_CHECKLIST_BY_LOCALE[locale];
  const ui = bundle.glossaryUi;

  const terms = useMemo(() => {
    const all = Object.entries(bundle.glossary);
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return all;
    return all.filter(
      ([, def]) =>
        def.term.toLowerCase().includes(trimmed) ||
        def.title.toLowerCase().includes(trimmed) ||
        def.summary.toLowerCase().includes(trimmed),
    );
  }, [bundle.glossary, query]);

  return (
    <section id="glossario" className="scroll-mt-20 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {ui.kicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332]">
              {ui.title}
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <label htmlFor="glossary-search" className="sr-only">
              {ui.searchLabel}
            </label>
            <Search
              className="w-4 h-4 text-[#1F2937]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="glossary-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm text-[#1F2937] placeholder:text-[#1F2937]/50"
            />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {terms.map(([key, item]) => (
            <article
              key={key}
              className="bg-white rounded-xl border border-[#1F2937]/12 p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#6F3E2C]">{item.term}</p>
                <h3 className="mt-1 font-serif text-base font-bold text-[#1B4332]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#1F2937]/85 leading-relaxed">{item.summary}</p>
              </div>
              <p className="mt-3 pt-3 border-t border-[#1F2937]/10 text-xs text-[#1F2937]/70 leading-relaxed">
                {item.technicalNote}
              </p>
            </article>
          ))}
        </div>

        {terms.length === 0 && (
          <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-6 text-center text-sm text-[#1F2937]/75">
            {ui.emptyResult} &ldquo;{query}&rdquo;.
          </div>
        )}
      </div>
    </section>
  );
};
