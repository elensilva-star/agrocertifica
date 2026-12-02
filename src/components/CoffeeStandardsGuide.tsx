import React, { useState } from 'react';
import {
  COB_DEFECTS_TABLE,
  PROCESSING_METHODS,
  SCA_ATTRIBUTES_TABLE,
} from '../data/coffeeGuideData';
import { EditorialImage } from './EditorialImage';
import { InfoTooltip } from './InfoTooltip';

type StandardTab = 'processing' | 'cob' | 'sca';

export const CoffeeStandardsGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<StandardTab>('processing');

  return (
    <section id="padroes" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            Qualidade Física &amp; Sensorial de Exportação
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
            Guia de Pós-Colheita, Padrão COB e Protocolo SCA
          </h2>
          <p className="mt-3 text-base text-[#1F2937]/80 leading-relaxed">
            Compare como o processamento no terreiro define o piso Fair Trade aplicável, confira os limites da tabela{' '}
            <InfoTooltip glossaryKey="cob_defeitos" inlineText="COB / Defeitos" /> e os critérios da{' '}
            <InfoTooltip glossaryKey="sca_score" inlineText="Pontuação SCA" />.
          </p>
        </div>

        {/* Visual Editorial Pair */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <EditorialImage
            src="/src/assets/images/coffee_drying_beds_1796233652116.jpg"
            alt="Grãos de café pergaminho secando em terreiros suspensos ao sol"
            caption="Fig. 3 — Secagem em terreiro suspenso: ventilação uniforme reduz risco de defeitos ardidos e preserva umidade entre 11,0% e 12,0%."
          />
          <EditorialImage
            src="/src/assets/images/coffee_cupping_lab_1796233652719.jpg"
            alt="Mesa de prova sensorial de café com xícaras de cupping e medidor de umidade"
            caption="Fig. 4 — Laboratório de prova (Cupping) e aferição digital de umidade antes da emissão do certificado de embarque."
          />
        </div>

        {/* Tab Selector */}
        <div
          role="tablist"
          aria-label="Seções do guia de padrões de café"
          className="mt-8 inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-white border border-[#1F2937]/12"
        >
          {(
            [
              { id: 'processing', label: 'Métodos de Pós-Colheita' },
              { id: 'cob', label: 'Classificação COB & Defeitos' },
              { id: 'sca', label: 'Protocolo Sensorial SCA' },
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
              {PROCESSING_METHODS.map((method) => (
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
                        <dt className="text-[#1F2937]/70">Consumo Hídrico</dt>
                        <dd className="font-medium text-[#1F2937] text-right">{method.waterDemand}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#1F2937]/70">
                          Meta de Secagem <InfoTooltip glossaryKey="umidade" variant="icon" />
                        </dt>
                        <dd className="font-semibold text-[#1B4332] tabular-nums text-right">
                          {method.dryingTarget}
                        </dd>
                      </div>
                    </dl>

                    <p className="mt-4 text-sm text-[#1F2937]/85 leading-relaxed">
                      <strong className="font-semibold text-[#1B4332]">Perfil Sensorial:</strong>{' '}
                      {method.sensoryProfile}
                    </p>
                  </div>

                  <p className="mt-3 pt-3 border-t border-[#1F2937]/10 text-xs text-[#6F3E2C] leading-relaxed">
                    <strong className="font-semibold">Ponto de Atenção em Campo:</strong> {method.fieldRisk}
                  </p>
                </article>
              ))}
            </div>
          )}

          {activeTab === 'cob' && (
            <div className="bg-white rounded-xl border border-[#1F2937]/12 overflow-hidden">
              <div className="p-5 sm:p-6 border-b border-[#1F2937]/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#1B4332]">
                    Tabela de Equivalência COB (Amostra de 300 g)
                  </h3>
                  <p className="text-xs sm:text-sm text-[#1F2937]/75 mt-1">
                    Referência oficial brasileira para classificação física e controle de{' '}
                    <InfoTooltip glossaryKey="peneira" inlineText="Peneira 16+" />.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-semibold text-[#6F3E2C] uppercase tracking-wider">
                      <th className="py-3.5 px-5">Classificação</th>
                      <th className="py-3.5 px-5">Máx. Defeitos (300 g)</th>
                      <th className="py-3.5 px-5">Padrão Comercial</th>
                      <th className="py-3.5 px-5">Peneira Típica</th>
                      <th className="py-3.5 px-5">Aplicação Fair Trade</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                    {COB_DEFECTS_TABLE.map((row) => (
                      <tr key={row.typeLabel} className="hover:bg-[#F9F8F6]/70 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-[#1B4332] whitespace-nowrap">
                          {row.typeLabel}
                        </td>
                        <td className="py-3.5 px-5 font-bold text-[#1F2937] tabular-nums">
                          até {row.maxDefects300g}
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
                <h3 className="font-serif text-lg font-bold text-[#1B4332]">
                  Atributos de Avaliação Sensorial (Escala 0–100 Pontos)
                </h3>
                <p className="text-xs sm:text-sm text-[#1F2937]/75 mt-1">
                  Lotes certificados Fair Trade com pontuação ≥ 80,0 pts qualificam-se para diferenciais de café especial negociados além do piso.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F9F8F6] border-b border-[#1F2937]/12 text-xs font-semibold text-[#6F3E2C] uppercase tracking-wider">
                      <th className="py-3.5 px-5">Atributo Sensorial</th>
                      <th className="py-3.5 px-5">Peso na Nota</th>
                      <th className="py-3.5 px-5">Meta Especial (≥ 80 pts)</th>
                      <th className="py-3.5 px-5">O que o Q-Grader Avalia</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                    {SCA_ATTRIBUTES_TABLE.map((row) => (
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
