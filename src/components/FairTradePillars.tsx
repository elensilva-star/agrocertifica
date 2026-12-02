import React, { useState } from 'react';
import { CheckCircle2, FileText } from 'lucide-react';
import { FAIR_TRADE_PILLARS } from '../data/coffeeGuideData';
import { InfoTooltip } from './InfoTooltip';
import { EditorialImage } from './EditorialImage';

export const FairTradePillars: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(FAIR_TRADE_PILLARS[0].id);
  const current = FAIR_TRADE_PILLARS.find((p) => p.id === selectedId) ?? FAIR_TRADE_PILLARS[0];

  return (
    <section id="guia" className="scroll-mt-20 py-12 sm:py-16 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            Estrutura Normativa Fairtrade International
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
            Os Quatro Pilares da Certificação no Campo
          </h2>
          <p className="mt-3 text-base text-[#1F2937]/80 leading-relaxed">
            Selecione um pilar técnico para consultar os critérios operacionais exigidos das cooperativas e a documentação cobrada na auditoria anual.
          </p>
        </div>

        {/* Segmented selector tabs */}
        <div
          role="tablist"
          aria-label="Pilares da certificação Fair Trade"
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {FAIR_TRADE_PILLARS.map((pillar) => {
            const isSelected = pillar.id === selectedId;
            return (
              <button
                key={pillar.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setSelectedId(pillar.id)}
                className={`text-left p-4 min-h-[68px] rounded-xl border transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#1B4332] text-white border-[#1B4332] shadow-sm'
                    : 'bg-white text-[#1F2937] border-[#1F2937]/12 hover:border-[#1B4332]/40'
                }`}
              >
                <span
                  className={`text-xs font-semibold tabular-nums ${
                    isSelected ? 'text-amber-300' : 'text-[#6F3E2C]'
                  }`}
                >
                  Pilar {pillar.index}
                </span>
                <p className="mt-1 font-serif text-sm sm:text-base font-bold leading-snug">
                  {pillar.title}
                </p>
              </button>
            );
          })}
        </div>

        {/* Selected Pillar Detail Panel */}
        <div
          role="tabpanel"
          className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1F2937]/10">
              <div>
                <p className="text-xs font-semibold text-[#6F3E2C]">{current.subtitle}</p>
                <h3 className="mt-1 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
                  {current.index}. {current.title}
                </h3>
              </div>
              <InfoTooltip glossaryKey={current.tooltipKey} />
            </div>

            <p className="mt-4 text-base text-[#1F2937]/85 leading-relaxed">{current.summary}</p>

            <h4 className="mt-6 text-xs font-semibold uppercase tracking-wider text-[#1F2937]/70">
              Requisitos Técnicos Obrigatórios
            </h4>
            <ul className="mt-3 space-y-3">
              {current.keyRules.map((rule, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] text-[#1F2937] leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-[#1F2937]/10 flex items-start gap-3">
              <FileText className="w-5 h-5 text-[#6F3E2C] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
                  Evidência Documental na Auditoria
                </p>
                <p className="mt-1 text-sm text-[#1F2937]/85 leading-relaxed">{current.auditFocus}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <EditorialImage
              src="/src/assets/images/coffee_cooperativa_field_1796233653362.jpg"
              alt="Agrônoma e cafeicultor cooperado inspecionando lavoura de café"
              caption="Fig. 2 — Assistência técnica cooperativista em campo: acompanhamento de maturação e conformidade trabalhista e ambiental."
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
