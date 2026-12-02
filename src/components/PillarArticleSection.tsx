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
import {
  BR_VS_EU_COMPARISON,
  BRAZIL_LAWS,
  EU_LAWS,
  PROFILE_CHAPTER_TIPS,
  VOLUNTARY_STANDARDS,
} from '../data/euCoffeeArticleData';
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
  const profileInfo = TRANSLATIONS[locale].profiles.items[selectedProfile];
  const tipPrefix = TRANSLATIONS[locale].profiles.tipPrefix;
  const tips = PROFILE_CHAPTER_TIPS[selectedProfile];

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
              Capítulo 01 · Origem &amp; Despacho Aduaneiro
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              Legislação Cafeeira e Exportadora no Brasil
            </h2>
            <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
              Antes de embarcar um contêiner no Porto de Santos, Paranaguá ou Vitória, o café precisa estar regularizado sob as normas físicas do MAPA, ambientalmente mapeado no{' '}
              <InfoTooltip glossaryKey="car" inlineText="CAR" />, em conformidade trabalhista (NR-31) e habilitado via{' '}
              <InfoTooltip glossaryKey="ephyto" inlineText="ePhyto" /> e{' '}
              <InfoTooltip glossaryKey="due" inlineText="DU-E no Siscomex" />.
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
            {BRAZIL_LAWS.map((law) => (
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
                Capítulo 02 · Regulamentação Europeia de Importação
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
                Exigências da União Europeia: EUDR, Ocratoxina A, LMR e TRACES
              </h2>
              <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
                O mercado europeu impõe barreiras regulatórias diretas na fronteira. O destaque central é o{' '}
                <InfoTooltip glossaryKey="eudr" inlineText="EUDR (Reg. UE 2023/1115)" />, que exige comprovação de desmatamento zero pós-<strong>31/12/2020</strong> e registro no{' '}
                <InfoTooltip glossaryKey="traces" inlineText="Sistema TRACES" />, além dos tetos rigorosos de{' '}
                <InfoTooltip glossaryKey="ota" inlineText="Ocratoxina A (OTA)" /> e{' '}
                <InfoTooltip glossaryKey="lmr" inlineText="LMR de pesticidas" />.
              </p>

              {/* EUDR Geolocation & Deadlines Highlight Card */}
              <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6">
                <h3 className="font-serif text-lg font-bold text-[#1B4332] flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>Regras de Coordenadas GPS e Prazos do EUDR</span>
                </h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
                    <p className="text-xs font-bold text-[#6F3E2C]">Áreas até 4 hectares (≤ 4 ha)</p>
                    <p className="mt-1 font-semibold text-[#1B4332]">Ponto Único de GPS</p>
                    <p className="mt-1 text-xs text-[#1F2937]/80 leading-relaxed">
                      Basta fornecer 1 coordenada (latitude e longitude com 6 casas decimais) situada no interior do talhão de café.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
                    <p className="text-xs font-bold text-[#6F3E2C]">Áreas acima de 4 hectares (&gt; 4 ha)</p>
                    <p className="mt-1 font-semibold text-[#1B4332]">Polígono Completo (GeoJSON)</p>
                    <p className="mt-1 text-xs text-[#1F2937]/80 leading-relaxed">
                      Obrigatório contorno perimetral fechado em coordenadas geográficas (WGS 84) delimitando toda a lavoura.
                    </p>
                  </div>
                </div>
                <dl className="mt-4 pt-4 border-t border-[#1F2937]/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <dt className="text-[#1F2937]/70">Médias e Grandes Operadoras UE</dt>
                    <dd className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                      Prazo oficial: 30 de dezembro de 2026
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#1F2937]/70">Micro e Pequenas Empresas</dt>
                    <dd className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
                      Prazo oficial: 30 de junho de 2027
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src="/src/assets/images/coffee_cupping_lab_1796233652719.jpg"
                alt="Laboratório técnico de análise física e umidade de café para exportação europeia"
                caption="Fig. 2 — Controle de umidade (11–12%) e análises acreditadas ISO/IEC 17025 garantem conformidade com Ocratoxina A (≤ 3,0 µg/kg) e LMR europeu."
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
            {EU_LAWS.map((law) => (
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
              Ferramentas Práticas AgroCertifica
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
              Capítulo 03 · Lacunas Regulatórias Críticas
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance flex items-center gap-2.5">
              <Scale className="w-6 h-6 text-[#6F3E2C] shrink-0 hidden sm:inline" aria-hidden="true" />
              <span>Comparativo: Mercado Interno Brasileiro vs. União Europeia</span>
            </h2>
            <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
              Um lote perfeitamente legal para venda no mercado interno brasileiro pode ser barrado na alfândega europeia. Veja ponto a ponto o que a Europa exige além da norma nacional.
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
                    <th className="py-3.5 px-5">Critério Técnico</th>
                    <th className="py-3.5 px-5">Exigência no Mercado Interno (Brasil)</th>
                    <th className="py-3.5 px-5">Exigência na União Europeia (Exportação)</th>
                    <th className="py-3.5 px-5">Risco de Não Conformidade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1F2937]/10 text-sm">
                  {BR_VS_EU_COMPARISON.map((row) => (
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
              Capítulo 04 · Selos de Mercado &amp; Regra Orgânica
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              Certificações Voluntárias (4C, Rainforest, Fairtrade) e Produção Orgânica
            </h2>
            <p className="mt-3 text-base text-[#1F2937]/85 leading-relaxed">
              Além dos requisitos legais obrigatórios, selos privados agregam prêmios comerciais e facilitam a diligência prévia EUDR. Na produção orgânica, porém, é vital compreender a diferença entre a{' '}
              <InfoTooltip glossaryKey="sisorg" inlineText="Lei 10.831/2003 (SisOrg)" /> e o{' '}
              <InfoTooltip glossaryKey="coi" inlineText="COI europeu" />.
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
            {VOLUNTARY_STANDARDS.map((std) => (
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
                <span>Produção Orgânica Brasil vs. União Europeia</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
                Ausência de Equivalência: SisOrg (Lei 10.831/2003) vs. Reg. (UE) 2018/848
              </h3>
              <ul className="space-y-3 text-sm text-[#1F2937]/85 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <Globe2 className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Sem acordo de equivalência Brasil–UE:</strong> O selo brasileiro (SisOrg) permite venda orgânica apenas no Brasil. Para exportar à Europa como orgânico, a propriedade precisa de auditoria direta no padrão <strong>Regulamento (UE) 2018/848</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FileCheck2 className="w-5 h-5 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>COI Obrigatório no TRACES:</strong> Todo embarque orgânico exige a emissão eletrônica do <em>Certificate of Inspection (COI)</em> pela certificadora no portal TRACES antes da saída do navio.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong>Período de Conversão (2 a 3 anos):</strong> Lavouras perenes de café exigem até <strong>36 meses (3 anos)</strong> de manejo livre de insumos sintéticos proibidos (ou 24 meses conforme histórico documental auditado) antes da colheita do primeiro lote orgânico certificado.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <EditorialImage
                src="/src/assets/images/coffee_cooperativa_field_1796233653362.jpg"
                alt="Agrônoma e produtor cooperado avaliando lavoura de café"
                caption="Fig. 3 — Inspeção técnica de transição orgânica e preparação documental para certificação conjunta Fairtrade + Reg. (UE) 2018/848."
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
                  <span>Inovação Tecnológica &amp; Resiliência Climática</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1B4332] leading-snug">
                  Sistemas Agroflorestais, Solo Vivo e Adaptação Climática
                </h3>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  Além da substituição de insumos sintéticos exigida pelo selo orgânico, a cafeicultura de baixo impacto no Brasil avança com estratégias agronômicas de alta resiliência contra extremos térmicos e hídricos:
                </p>
                <ul className="space-y-2.5 text-sm text-[#1F2937]/85 leading-relaxed">
                  <li>
                    <strong className="text-[#1B4332]">Sistemas Agroflorestais (Café Sombreado):</strong> consórcio planejado com espécies arbóreas nativas ou frutíferas para atenuar picos de calor foliar, reduzir a evapotranspiração e elevar a biodiversidade funcional.
                  </li>
                  <li>
                    <strong className="text-[#1B4332]">Regeneração da Saúde do Solo:</strong> uso contínuo de bioinsumos microbiológicos, compostagem da palha/casca de café e manejo de plantas de cobertura vegetal nas entrelinhas para sequestro de carbono e retenção de umidade.
                  </li>
                  <li>
                    <strong className="text-[#1B4332]">Adaptação às Mudanças Climáticas:</strong> proteção de nascentes, curva de nível e monitoramento agrometeorológico visando estabilizar produtividade e qualidade de bebida frente a veranicos prolongados.
                  </li>
                </ul>
              </div>
              <p className="pt-3 border-t border-[#1F2937]/10 text-xs font-medium text-[#15803D]">
                Referência técnica alinhada às diretrizes da FAO para resiliência climática em cafezais de montanha e agricultura tropical sustentável.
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
                  <span>Inclusão Socioeconômica &amp; Grupos Vulneráveis</span>
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1B4332] leading-snug">
                  Inclusão Social e Trabalho Digno na Cafeicultura
                </h3>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  A sustentabilidade social na exportação para a União Europeia vai além do cumprimento mínimo da <strong>NR-31</strong> e envolve estruturar oportunidades equitativas em toda a base produtiva:
                </p>
                <ul className="space-y-2.5 text-sm text-[#1F2937]/85 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-[#1B4332] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Agricultura Familiar, Mulheres e Jovens:</strong> políticas de assistência técnica inclusiva para <strong>mulheres cafeicultoras</strong> (acesso a crédito e titularidade de lotes), estímulo à <strong>sucessão familiar jovem</strong> com tecnologia rural e fortalecimento de pequenos agricultores familiares.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Trabalhadores Sazonais da Colheita:</strong> garantia de recrutamento justo, registro formal, alojamentos dignos, água potável e proteção contra jornadas abusivas para safristas migrantes ou temporários.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Compass className="w-4 h-4 text-[#D97706] shrink-0 mt-1" aria-hidden="true" />
                    <span>
                      <strong>Governança Cooperativa &amp; Prêmio Fairtrade:</strong> destinação democrática dos fundos do Prêmio Social (assembleias gerais) para infraestrutura comunitária, capacitação de gênero/juventude e melhoria de segurança no trabalho.
                    </span>
                  </li>
                </ul>
              </div>
              <p className="pt-3 border-t border-[#1F2937]/10 text-xs font-medium text-[#6F3E2C]">
                Convergente com os programas de Trabalho Decente e Recrutamento Justo da Organização Internacional do Trabalho (OIT / Vision Zero Fund).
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
                <span>Análise Baseada em Evidências · Banco Mundial, OIT &amp; Cadeias Globais de Valor</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4332] text-balance">
                Visão Crítica: Eficácia, Limitações e Desigualdades nas Cadeias do Café
              </h3>
              <p className="text-sm sm:text-base text-[#1F2937]/85 leading-relaxed">
                Embora certificações como <strong>Fairtrade</strong> e <strong>Rainforest Alliance</strong> promovam boas práticas agronômicas, governança democrática e mecanismos de proteção de preço mínimo, estudos econômicos independentes (Banco Mundial, OIT e pesquisas sobre cadeias globais de valor) apontam limites estruturais importantes que produtores e cooperativas precisam considerar:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 space-y-2">
                <p className="text-xs font-bold text-[#6F3E2C]">01 · Impactos Regionais Desiguais</p>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  Os benefícios líquidos da certificação variam fortemente entre regiões produtoras. Fazendas com maior escala, logística portuária próxima e assistência técnica consolidada capturam retornos mais rápidos do que regiões isoladas ou de baixa produtividade média.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 space-y-2">
                <p className="text-xs font-bold text-[#B45309]">02 · Risco de Exclusão de Pequenos Produtores</p>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  Altos custos anuais de auditoria, laudos laboratoriais ISO 17025 e exigências digitais do <strong>EUDR</strong> (polígonos GeoJSON e registro TRACES) podem atuar como barreiras técnicas e excluir pequenos agricultores que operam fora de cooperativas organizadas.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/10 space-y-2">
                <p className="text-xs font-bold text-[#1B4332]">03 · Concentração de Valor na Ponta Consumidora</p>
                <p className="text-sm text-[#1F2937]/85 leading-relaxed">
                  Mesmo com diferenciais de sustentabilidade e prêmio social pagos ao grão verde na origem, estudos de cadeias globais de valor demonstram que a maior parcela da margem financeira ainda permanece concentrada nas etapas de <strong>torrefação, marca e varejo internacional</strong> nos países importadores.
                </p>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
