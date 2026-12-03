import React from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Compass,
  FileCheck2,
  Globe2,
  HeartHandshake,
  MapPin,
  Scale,
  Sprout,
  TreeDeciduous,
  Users,
} from 'lucide-react';
import { ARTICLE_CONTENT_BY_LOCALE } from '../i18n/articleDataI18n';
import { TRANSLATIONS, type Locale, type ProducerProfileId } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';
import type { NavSectionId } from './HeaderNav';
import { InfoTooltip } from './InfoTooltip';

interface PillarArticleSectionProps {
  locale: Locale;
  selectedProfile: ProducerProfileId;
  onNavigateTab: (section: NavSectionId) => void;
}

export const PillarArticleSection: React.FC<PillarArticleSectionProps> = ({
  locale,
  selectedProfile,
  onNavigateTab,
}) => {
  const t = TRANSLATIONS[locale].article;
  const article = ARTICLE_CONTENT_BY_LOCALE[locale];
  const profileInfo = TRANSLATIONS[locale].profiles.items[selectedProfile];
  const tipPrefix = TRANSLATIONS[locale].profiles.tipPrefix;
  const tips = article.profileTips[selectedProfile];

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="artigo-pilar" className="scroll-mt-24 py-12 sm:py-16 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clickable Table of Contents (Sumário) */}
        <nav
          aria-label={t.tocTitle}
          className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1F2937]/10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                {t.tocTitle}
              </p>
              <p className="mt-1 text-sm text-[#1F2937]/80">{t.tocSubtitle}</p>
            </div>
            <span className="text-xs font-semibold text-[#1B4332]">
              {tipPrefix}: <strong className="text-[#D97706]">{profileInfo.title}</strong>
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { id: 'cap-1', label: t.chapters.c1Nav },
              { id: 'cap-2', label: t.chapters.c2Nav },
              { id: 'cap-3', label: t.chapters.c3Nav },
              { id: 'cap-4', label: t.chapters.c4Nav },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToChapter(item.id)}
                className="text-left px-4 py-3 min-h-[44px] rounded-lg bg-[#F9F8F6] hover:bg-[#1B4332] hover:text-white border border-[#1F2937]/10 text-sm font-semibold text-[#1B4332] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>

        {/* CHAPTER 1: Legislação no Brasil */}
        <article id="cap-1" className="scroll-mt-24 mt-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {article.c1.kicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              {article.c1.title}
            </h2>
            <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
              {article.c1.introBeforeCar}{' '}
              <InfoTooltip glossaryKey="car" inlineText={article.c1.carInline} />
              {article.c1.introBetweenCarEphyto}{' '}
              <InfoTooltip glossaryKey="ephyto" inlineText={article.c1.ephytoInline} />{' '}
              {article.c1.introBetweenEphytoDue}{' '}
              <InfoTooltip glossaryKey="due" inlineText={article.c1.dueInline} />
              {article.c1.introAfterDue}
            </p>
          </div>

          {/* Profile-adapted tip box */}
          <div
            data-testid="chapter-1-profile-tip"
            className="mt-6 rounded-xl border border-[#1B4332]/25 bg-[#1B4332]/5 p-4 sm:p-5 flex items-start gap-3"
          >
            <Compass className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-[#1B4332]">
                {tipPrefix} ({profileInfo.title})
              </p>
              <p className="mt-1 text-sm text-[#1F2937] leading-relaxed">{tips.c1}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {article.c1.laws.map((law) => (
              <div
                key={law.code}
                className="bg-white rounded-xl border border-[#1F2937]/12 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#6F3E2C]">{law.code}</span>
                    <span className="text-[#1F2937]/65 font-medium">{law.agency}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-base font-bold text-[#1B4332] leading-snug">
                    {law.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#1F2937]/85 leading-relaxed">{law.summary}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#1F2937]/10 text-xs text-[#1B4332] font-medium leading-relaxed">
                  {law.practicalRequirement}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* CHAPTER 2: Legislação na União Europeia */}
        <article id="cap-2" className="scroll-mt-24 mt-14 pt-12 border-t border-[#1F2937]/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                {article.c2.kicker}
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
                {article.c2.title}
              </h2>
              <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
                {article.c2.introBeforeEudr}{' '}
                <InfoTooltip glossaryKey="eudr" inlineText={article.c2.eudrInline} />
                {article.c2.introAfterEudrBeforeDate}
                <strong>{article.c2.cutoffDateBold}</strong> {article.c2.introBeforeTraces}{' '}
                <InfoTooltip glossaryKey="traces" inlineText={article.c2.tracesInline} />
                {article.c2.introBeforeOta}{' '}
                <InfoTooltip glossaryKey="ota" inlineText={article.c2.otaInline} />{' '}
                {article.c2.introBeforeLmr}{' '}
                <InfoTooltip glossaryKey="lmr" inlineText={article.c2.lmrInline} />
                {article.c2.introAfterLmr}
              </p>

              {/* EUDR Geolocation & Deadlines Highlight Card */}
              <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6">
                <h3 className="font-serif text-lg font-bold text-[#1B4332] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>{article.c2.gpsCardTitle}</span>
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
                    <p className="text-xs font-bold text-[#6F3E2C]">{article.c2.gpsSmallTitle}</p>
                    <p className="mt-1 font-semibold text-[#1B4332]">{article.c2.gpsSmallHeadline}</p>
                    <p className="mt-1 text-xs text-[#1F2937]/80 leading-relaxed">
                      {article.c2.gpsSmallBody}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
                    <p className="text-xs font-bold text-[#6F3E2C]">{article.c2.gpsLargeTitle}</p>
                    <p className="mt-1 font-semibold text-[#1B4332]">{article.c2.gpsLargeHeadline}</p>
                    <p className="mt-1 text-xs text-[#1F2937]/80 leading-relaxed">
                      {article.c2.gpsLargeBody}
                    </p>
                  </div>
                </div>
                <dl className="mt-4 pt-4 border-t border-[#1F2937]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-[#1F2937]/70">{article.c2.deadlineLargeLabel}</dt>
                    <dd className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                      {article.c2.deadlineLargeValue}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#1F2937]/70">{article.c2.deadlineSmallLabel}</dt>
                    <dd className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                      {article.c2.deadlineSmallValue}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src="/src/assets/images/coffee_cupping_lab_1796233652719.jpg"
                alt={article.c2.fig2Alt}
                caption={article.c2.fig2Caption}
              />
            </div>
          </div>

          <div
            data-testid="chapter-2-profile-tip"
            className="mt-6 rounded-xl border border-[#1B4332]/25 bg-[#1B4332]/5 p-4 sm:p-5 flex items-start gap-3"
          >
            <Compass className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-[#1B4332]">
                {tipPrefix} ({profileInfo.title})
              </p>
              <p className="mt-1 text-sm text-[#1F2937] leading-relaxed">{tips.c2}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {article.c2.laws.map((law) => (
              <div
                key={law.code}
                className="bg-white rounded-xl border border-[#1F2937]/12 p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#6F3E2C]">{law.code}</span>
                    <span className="text-[#1F2937]/65 font-medium">{law.agency}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-base sm:text-lg font-bold text-[#1B4332]">
                    {law.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#1F2937]/85 leading-relaxed">{law.summary}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#1F2937]/10 text-xs text-[#1B4332] font-medium leading-relaxed">
                  {law.practicalRequirement}
                </p>
              </div>
            ))}
          </div>
        </article>

        {/* STRATEGIC MID-ARTICLE CTA BOX */}
        <div className="mt-12 rounded-xl bg-[#1B4332] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
              {article.midCtaKicker}
            </p>
            <h3 className="mt-1.5 font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
              {t.ctaMidTitle}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
              {t.ctaMidBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigateTab('simulador-certificacao')}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>{t.ctaSimBtn}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('calculadora-roi')}
              className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-white text-[#1B4332] hover:bg-[#F9F8F6] text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer"
            >
              <span>{t.ctaCalcBtn}</span>
            </button>
          </div>
        </div>

        {/* CHAPTER 3: Comparativo Brasil vs União Europeia */}
        <article id="cap-3" className="scroll-mt-24 mt-14 pt-12 border-t border-[#1F2937]/10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {article.c3.kicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-[#6F3E2C] shrink-0 hidden sm:inline" aria-hidden="true" />
              <span>{article.c3.title}</span>
            </h2>
            <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
              {article.c3.intro}
            </p>
          </div>

          <div
            data-testid="chapter-3-profile-tip"
            className="mt-6 rounded-xl border border-[#1B4332]/25 bg-[#1B4332]/5 p-4 sm:p-5 flex items-start gap-3"
          >
            <Compass className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-[#1B4332]">
                {tipPrefix} ({profileInfo.title})
              </p>
              <p className="mt-1 text-sm text-[#1F2937] leading-relaxed">{tips.c3}</p>
            </div>
          </div>

          <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-semibold text-[#6F3E2C] uppercase tracking-wider">
                    <th className="py-3.5 px-5">{article.c3.colTopic}</th>
                    <th className="py-3.5 px-5">{article.c3.colBr}</th>
                    <th className="py-3.5 px-5">{article.c3.colEu}</th>
                    <th className="py-3.5 px-5">{article.c3.colRisk}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                  {article.c3.rows.map((row) => (
                    <tr key={row.topic} className="hover:bg-[#F9F8F6]/70 transition-colors align-top">
                      <td className="py-4 px-5 font-semibold text-[#1B4332]">{row.topic}</td>
                      <td className="py-4 px-5 text-[#1F2937]/80">{row.brazilDomestic}</td>
                      <td className="py-4 px-5 font-medium text-[#1B4332]">{row.europeanUnionExport}</td>
                      <td className="py-4 px-5 text-xs sm:text-sm font-medium text-[#B91C1C]">
                        {row.riskIfIgnored}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>

        {/* CHAPTER 4: Certificações Voluntárias & Produção Orgânica */}
        <article id="cap-4" className="scroll-mt-24 mt-14 pt-12 border-t border-[#1F2937]/10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {article.c4.kicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              {article.c4.title}
            </h2>
            <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
              {article.c4.introBeforeSisorg}{' '}
              <InfoTooltip glossaryKey="sisorg" inlineText={article.c4.sisorgInline} />{' '}
              {article.c4.introBetweenSisorgCoi}{' '}
              <InfoTooltip glossaryKey="coi" inlineText={article.c4.coiInline} />
              {article.c4.introAfterCoi}
            </p>
          </div>

          <div
            data-testid="chapter-4-profile-tip"
            className="mt-6 rounded-xl border border-[#1B4332]/25 bg-[#1B4332]/5 p-4 sm:p-5 flex items-start gap-3"
          >
            <Compass className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold text-[#1B4332]">
                {tipPrefix} ({profileInfo.title})
              </p>
              <p className="mt-1 text-sm text-[#1F2937] leading-relaxed">{tips.c4}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {article.c4.standards.map((std) => (
              <div
                key={std.name}
                className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1B4332]">{std.name}</h3>
                  <p className="mt-2 text-xs font-semibold text-[#6F3E2C]">{std.focus}</p>
                  <p className="mt-3 text-sm text-[#1F2937]/85 leading-relaxed">{std.structure}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#1F2937]/10 text-xs font-medium text-[#15803D] leading-relaxed">
                  {std.marketBenefit}
                </p>
              </div>
            ))}
          </div>

          {/* Organic SisOrg vs Reg. UE 2018/848 Alert Card */}
          <div className="mt-8 bg-white rounded-xl border border-[#1F2937]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                <Sprout className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                <span>{article.c4.organicKicker}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
                {article.c4.organicTitle}
              </h3>
              <ul className="space-y-3 text-sm text-[#1F2937]/85 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Globe2 className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>{article.c4.organicBullet1Lead}</strong> {article.c4.organicBullet1Body}{' '}
                    <strong>{article.c4.organicBullet1Bold}</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileCheck2 className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>{article.c4.organicBullet2Lead}</strong> {article.c4.organicBullet2Body}
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>{article.c4.organicBullet3Lead}</strong> {article.c4.organicBullet3Body}{' '}
                    <strong>{article.c4.organicBullet3Bold}</strong> {article.c4.organicBullet3End}
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src="/src/assets/images/coffee_cooperativa_field_1796233653362.jpg"
                alt={article.c4.fig3Alt}
                caption={article.c4.fig3Caption}
              />
            </div>
          </div>

          {/* 2-Column Highlight: Technological Innovation / Climate Resilience + Social Inclusion */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Inovação Tecnológica & Resiliência Climática */}
            <div
              data-testid="climate-resilience-card"
              className="bg-white rounded-xl border border-[#1F2937]/12 p-6 sm:p-7 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#15803D]">
                  <TreeDeciduous className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{article.c4.climateKicker}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1B4332] leading-snug">
                  {article.c4.climateTitle}
                </h3>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  {article.c4.climateIntro}
                </p>
                <ul className="space-y-2.5 text-sm text-[#1F2937]/85 leading-relaxed">
                  <li>
                    <strong className="text-[#1B4332]">{article.c4.climateB1Lead}</strong>{' '}
                    {article.c4.climateB1Body}
                  </li>
                  <li>
                    <strong className="text-[#1B4332]">{article.c4.climateB2Lead}</strong>{' '}
                    {article.c4.climateB2Body}
                  </li>
                  <li>
                    <strong className="text-[#1B4332]">{article.c4.climateB3Lead}</strong>{' '}
                    {article.c4.climateB3Body}
                  </li>
                </ul>
              </div>
              <p className="pt-3 border-t border-[#1F2937]/10 text-xs font-medium text-[#15803D]">
                {article.c4.climateFooter}
              </p>
            </div>

            {/* Inclusão Socioeconômica & Grupos Vulneráveis */}
            <div
              data-testid="social-inclusion-card"
              className="bg-white rounded-xl border border-[#1F2937]/12 p-6 sm:p-7 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                  <HeartHandshake className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>{article.c4.socialKicker}</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1B4332] leading-snug">
                  {article.c4.socialTitle}
                </h3>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  {article.c4.socialIntro}
                </p>
                <ul className="space-y-2.5 text-sm text-[#1F2937]/85 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-[#1B4332] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>{article.c4.socialB1Lead}</strong> {article.c4.socialB1Body}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>{article.c4.socialB2Lead}</strong> {article.c4.socialB2Body}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Compass className="w-4 h-4 text-[#D97706] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>{article.c4.socialB3Lead}</strong> {article.c4.socialB3Body}
                    </span>
                  </li>
                </ul>
              </div>
              <p className="pt-3 border-t border-[#1F2937]/10 text-xs font-medium text-[#6F3E2C]">
                {article.c4.socialFooter}
              </p>
            </div>
          </div>

          {/* Critical Analysis Section: Efficacy, Limitations and Inequalities */}
          <div
            data-testid="critical-analysis-section"
            className="mt-8 bg-white rounded-xl border border-[#6F3E2C]/25 p-6 sm:p-8 space-y-5"
          >
            <div className="max-w-3xl space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                <BookOpenCheck className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>{article.c4.criticalKicker}</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4332] text-balance">
                {article.c4.criticalTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#1F2937]/85 leading-relaxed">
                {article.c4.criticalIntro}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 space-y-2">
                <p className="text-xs font-bold text-[#6F3E2C]">{article.c4.critical1Title}</p>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  {article.c4.critical1Body}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 space-y-2">
                <p className="text-xs font-bold text-[#B45309]">{article.c4.critical2Title}</p>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  {article.c4.critical2Body}
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 space-y-2">
                <p className="text-xs font-bold text-[#1B4332]">{article.c4.critical3Title}</p>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  {article.c4.critical3Body}
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
