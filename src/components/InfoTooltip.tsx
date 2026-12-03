import React, { useEffect, useId, useRef, useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { GLOSSARY_TOOLTIPS } from '../data/coffeeGuideData';
import { GUIDE_CHECKLIST_BY_LOCALE } from '../i18n/guideAndChecklistI18n';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS } from '../i18n/translations';

interface InfoTooltipProps {
  glossaryKey?: keyof typeof GLOSSARY_TOOLTIPS;
  label?: string;
  title?: string;
  summary?: string;
  technicalNote?: string;
  inlineText?: string;
  variant?: 'inline' | 'icon';
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({
  glossaryKey,
  label,
  title,
  summary,
  technicalNote,
  inlineText,
  variant = 'inline',
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const tooltipId = useId();
  const locale = useLocale();
  const common = TRANSLATIONS[locale].common;

  const entry = glossaryKey ? GUIDE_CHECKLIST_BY_LOCALE[locale].glossary[glossaryKey] : undefined;
  const resolvedTitle = title ?? entry?.title ?? entry?.term ?? label ?? common.technicalNote;
  const resolvedSummary = summary ?? entry?.summary ?? '';
  const resolvedNote = technicalNote ?? entry?.technicalNote ?? '';
  const triggerLabel = inlineText ?? label ?? entry?.term ?? common.learnMore;

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [open]);

  return (
    <span ref={containerRef} className="relative inline-flex items-center align-baseline">
      {variant === 'icon' ? (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={open ? tooltipId : undefined}
          aria-label={`${common.tooltipAria} ${resolvedTitle}`}
          className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -my-2 -mx-1 rounded-lg text-[#6F3E2C] hover:text-[#1B4332] hover:bg-[#1B4332]/8 transition-colors cursor-pointer"
        >
          <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls={open ? tooltipId : undefined}
          aria-label={`${common.tooltipInlineAria} ${triggerLabel}`}
          className="inline-flex items-center gap-1 font-medium text-[#1B4332] underline decoration-[#D97706] decoration-dashed underline-offset-4 hover:text-[#6F3E2C] hover:bg-[#D97706]/10 rounded px-1 py-0.5 -mx-0.5 transition-colors cursor-pointer"
        >
          <span>{triggerLabel}</span>
          <HelpCircle className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
        </button>
      )}

      {open && (
        <span
          id={tooltipId}
          role="dialog"
          aria-label={resolvedTitle}
          className="fixed inset-x-4 bottom-20 z-50 block sm:absolute sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:-translate-x-1/2 sm:top-full sm:mt-2 sm:w-80 rounded-xl bg-[#1F2937] text-white p-4 shadow-xl border border-white/15 text-left"
        >
          <span className="flex items-start justify-between gap-3">
            <span className="block">
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                {common.glossaryKicker}
              </span>
              <span className="block font-serif text-sm font-semibold text-white mt-0.5 leading-snug">
                {resolvedTitle}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={`${common.closeAria} ${resolvedTitle}`}
              className="inline-flex items-center justify-center w-8 h-8 -mt-1 -mr-1 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </span>
          <span className="block mt-2 text-xs leading-relaxed text-gray-100">
            {resolvedSummary}
          </span>
          {resolvedNote && (
            <span className="block mt-2.5 pt-2.5 border-t border-white/15 text-[11px] leading-relaxed text-amber-200">
              {resolvedNote}
            </span>
          )}
        </span>
      )}
    </span>
  );
};
