import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { InfoTooltip } from './InfoTooltip';
import { EditorialImage } from './EditorialImage';
import type { NavSectionId } from './HeaderNav';

interface HeroSectionProps {
  locale: Locale;
  onNavigateTab: (section: NavSectionId) => void;
  onScrollToArticle: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  locale,
  onNavigateTab,
  onScrollToArticle,
}) => {
  const t = TRANSLATIONS[locale].hero;

  return (
    <section id="inicio" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#6F3E2C]">
              <ShieldCheck className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
              <span>{t.credibilityBadge}</span>
            </p>

            <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#1B4332] leading-[1.15] tracking-tight text-balance">
              {t.title}
            </h1>

            <p className="mt-4 text-base sm:text-[17px] text-[#1F2937]/85 leading-relaxed max-w-2xl">
              {t.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigateTab('simulador-certificacao')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm sm:text-base font-semibold transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onScrollToArticle}
                className="inline-flex items-center justify-center px-5 py-3 min-h-[48px] rounded-lg border border-[#1B4332]/30 bg-white hover:bg-[#1B4332]/5 text-[#1B4332] text-sm sm:text-base font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.secondaryCta}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <EditorialImage
              src="/src/assets/images/hero_coffee_harvest_1796233651929.jpg"
              alt="Lavoura de café Arábica em altitude no Brasil sob luz solar"
              caption={t.imageCaption}
              aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              className="w-full"
            />
          </div>
        </div>

        {/* Full-width 4-Column Regulatory & Price Benchmark Strip */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-[#1F2937]/10 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6F3E2C]">{t.kpi1Title}</span>
              <InfoTooltip glossaryKey="eudr" variant="icon" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1B4332] tabular-nums">{t.kpi1Value}</p>
            <p className="mt-1 text-xs text-[#1F2937]/75">{t.kpi1Sub}</p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/10 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6F3E2C]">{t.kpi2Title}</span>
              <InfoTooltip glossaryKey="traces" variant="icon" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1B4332] tabular-nums">{t.kpi2Value}</p>
            <p className="mt-1 text-xs text-[#1F2937]/75">{t.kpi2Sub}</p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/10 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6F3E2C]">{t.kpi3Title}</span>
              <InfoTooltip glossaryKey="ota" variant="icon" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1B4332] tabular-nums">{t.kpi3Value}</p>
            <p className="mt-1 text-xs text-[#1F2937]/75">{t.kpi3Sub}</p>
          </div>

          <div className="bg-white rounded-xl border border-[#1F2937]/10 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-[#6F3E2C]">{t.kpi4Title}</span>
              <InfoTooltip glossaryKey="floor_price" variant="icon" />
            </div>
            <p className="mt-2 text-2xl font-bold text-[#1B4332] tabular-nums">{t.kpi4Value}</p>
            <p className="mt-1 text-xs text-[#1F2937]/75">{t.kpi4Sub}</p>
          </div>
        </div>
      </div>
    </section>
  );
};
