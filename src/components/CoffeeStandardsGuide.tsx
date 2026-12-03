import React, { useState } from 'react';
import { GUIDE_CHECKLIST_BY_LOCALE } from '../i18n/guideAndChecklistI18n';
import type { Locale } from '../i18n/translations';
import { EditorialImage } from './EditorialImage';
import { InfoTooltip } from './InfoTooltip';

type StandardTab = 'processing' | 'cob' | 'sca';

interface CoffeeStandardsGuideProps {
  locale: Locale;
}

export const CoffeeStandardsGuide: React.FC<CoffeeStandardsGuideProps> = ({ locale }) => {
  const [activeTab, setActiveTab] = useState<StandardTab>('processing');
  const bundle = GUIDE_CHECKLIST_BY_LOCALE[locale];
  const ui = bundle.standardsUi;

  return (
    <section id="padroes" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            {ui.kicker}
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
            {ui.title}
          </h2>
          <p className="mt-3 text-base text-[#1F2937]/80 leading-relaxed">
            {ui.introBeforeCob}{' '}
            <InfoTooltip glossaryKey="cob_defeitos" inlineText={ui.cobInline} />{' '}
            {ui.introBetweenCobSca}{' '}
            <InfoTooltip glossaryKey="sca_score" inlineText={ui.scaInline} />
            {ui.introAfterSca}
          </p>
        </div>

        {/* Visual Editorial Pair */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <EditorialImage
            src="/src/assets/images/coffee_drying_beds_1796233652116.jpg"
            alt={ui.fig3Alt}
            caption={ui.fig3Caption}
          />
          <EditorialImage
            src="/src/assets/images/coffee_cupping_lab_1796233652719.jpg"
            alt={ui.fig4Alt}
            caption={ui.fig4Caption}
          />
        </div>

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label={ui.tablistAria}
          className="mt-8 inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white border border-[#1F2937]/12"
        >
          {(
            [
              { id: 'processing', label: ui.tabProcessing },
              { id: 'cob', label: ui.tabCob },
              { id: 'sca', label: ui.tabSca },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2.5 min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B4332] text-white'
                    : 'text-[#1F2937]/80 hover:text-[#1B4332] hover:bg-[#F9F8F6]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content */}
        <div role="tabpanel" className="mt-6">
          {activeTab === 'processing' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {bundle.processingMethods.map((method) => (
                <article
                  key={method.id}
                  className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#6F3E2C]">{method.ftCategory}</span>
                      <span className="font-bold text-[#1B4332] tabular-nums">{method.floorPriceUsd}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-lg font-bold text-[#1B4332]">{method.name}</h3>

                    <dl className="mt-4 space-y-2.5 text-sm border-t border-[#1F2937]/10 pt-4">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#1F2937]/70">{ui.waterDemandLabel}</dt>
                        <dd className="font-medium text-[#1F2937] text-right">{method.waterDemand}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#1F2937]/70">
                          {ui.dryingTargetLabel} <InfoTooltip glossaryKey="umidade" variant="icon" />
                        </dt>
                        <dd className="font-semibold text-[#1B4332] tabular-nums text-right">
                          {method.dryingTarget}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-sm text-[#1F2937]/85 leading-relaxed">
                      <strong className="font-semibold text-[#1B4332]">{ui.sensoryProfileLabel}</strong>{' '}
                      {method.sensoryProfile}
                    </p>
                  </div>

                  <p className="mt-3 pt-3 border-t border-[#1F2937]/10 text-xs text-[#6F3E2C] leading-relaxed">
                    <strong className="font-semibold">{ui.fieldRiskLabel}</strong> {method.fieldRisk}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'cob' && (
            <div className="bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-[#1F2937]/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1B4332]">{ui.cobTitle}</h3>
                  <p className="text-xs sm:text-sm text-[#1F2937]/75 mt-1">
                    {ui.cobSubtitleBefore}{' '}
                    <InfoTooltip glossaryKey="peneira" inlineText={ui.cobScreenInline} />.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-semibold text-[#6F3E2C] uppercase tracking-wider">
                      <th className="py-3.5 px-5">{ui.cobColClass}</th>
                      <th className="py-3.5 px-5">{ui.cobColMax}</th>
                      <th className="py-3.5 px-5">{ui.cobColGrade}</th>
                      <th className="py-3.5 px-5">{ui.cobColScreen}</th>
                      <th className="py-3.5 px-5">{ui.cobColFt}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                    {bundle.cobDefects.map((row) => (
                      <tr key={row.typeLabel} className="hover:bg-[#F9F8F6]/70 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-[#1B4332] whitespace-nowrap">
                          {row.typeLabel}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-[#1F2937] tabular-nums">
                          {ui.cobUpToPrefix} {row.maxDefects300g}
                        </td>
                        <td className="py-3.5 px-5 text-[#1F2937]">{row.exportGrade}</td>
                        <td className="py-3.5 px-5 text-[#1F2937]/85">{row.typicalScreen}</td>
                        <td className="py-3.5 px-5 text-xs sm:text-sm text-[#1F2937]/80">
                          {row.marketNote}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'sca' && (
            <div className="bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-[#1F2937]/10">
                <h3 className="font-serif text-lg font-bold text-[#1B4332]">{ui.scaTitle}</h3>
                <p className="text-xs sm:text-sm text-[#1F2937]/75 mt-1">{ui.scaSubtitle}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-semibold text-[#6F3E2C] uppercase tracking-wider">
                      <th className="py-3.5 px-5">{ui.scaColAttr}</th>
                      <th className="py-3.5 px-5">{ui.scaColWeight}</th>
                      <th className="py-3.5 px-5">{ui.scaColTarget}</th>
                      <th className="py-3.5 px-5">{ui.scaColCheck}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                    {bundle.scaAttributes.map((row) => (
                      <tr key={row.attribute} className="hover:bg-[#F9F8F6]/70 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-[#1B4332]">{row.attribute}</td>
                        <td className="py-3.5 px-5 font-medium text-[#1F2937] tabular-nums whitespace-nowrap">
                          {row.weight}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-[#15803D] tabular-nums whitespace-nowrap">
                          {row.targetSpecialty}
                        </td>
                        <td className="py-3.5 px-5 text-xs sm:text-sm text-[#1F2937]/80">
                          {row.whatGradersCheck}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
