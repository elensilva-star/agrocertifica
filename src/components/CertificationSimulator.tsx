import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calculator,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  MessageSquareText,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sprout,
  Tractor,
  TrendingUp,
  Users,
  Warehouse,
} from 'lucide-react';
import type { SimulatorContextSnapshot } from '../utils/consultationContext';
import {
  evaluateCertificationWizard,
  type WizardAnswers,
  type WizardArea,
  type WizardDeforestation,
  type WizardInputs,
  type WizardPostHarvest,
  type WizardProfile,
  type WizardSalesChannel,
} from '../utils/certificationSim';
import { InfoTooltip } from './InfoTooltip';

interface CertificationSimulatorProps {
  onNavigateToCalculator?: () => void;
  onSnapshotChange?: (snapshot: SimulatorContextSnapshot) => void;
  onOpenConsultation?: () => void;
}

const DEFAULT_ANSWERS: WizardAnswers = {
  profile: 'cooperative',
  area: '4_to_50ha',
  deforestation: 'pre_2020',
  inputs: 'synthetic_mip',
  postHarvest: 'complete',
  salesChannel: 'via_coop',
};

interface StepOption<T extends string> {
  value: T;
  label: string;
  description: string;
  badgeHint: string;
}

const STEP_LABELS = [
  'Perfil',
  'Área de Café',
  'Histórico 2020',
  'Insumos',
  'Pós-Colheita',
  'Canal de Venda',
];

const PROFILE_OPTIONS: StepOption<WizardProfile>[] = [
  {
    value: 'individual_family',
    label: 'Produtor Individual (Agricultura Familiar)',
    description:
      'Propriedade administrada principalmente pela família, com ou sem entregas a uma cooperativa regional.',
    badgeHint: 'Elegível a Fairtrade apenas via Cooperativa SPO',
  },
  {
    value: 'individual_hired',
    label: 'Produtor Individual (Fazenda Patronal)',
    description:
      'Fazenda empresarial ou individual operada com mão de obra contratada permanente e gestão própria.',
    badgeHint: 'Acesso direto a Rainforest Alliance e 4C (não elegível a Fairtrade Café)',
  },
  {
    value: 'cooperative',
    label: 'Cooperativa ou Associação de Produtores',
    description:
      'Organização coletiva democrática (1 sócio = 1 voto) reunindo cafeicultores com gestão conjunta de lotes.',
    badgeHint: 'Enquadramento pleno em Fairtrade (SPO) + DDS agregada no TRACES',
  },
];

const AREA_OPTIONS: StepOption<WizardArea>[] = [
  {
    value: 'up_to_4ha',
    label: 'Até 4 hectares (≤ 4 ha)',
    description:
      'Talhões pequenos ou módulos de agricultura familiar com área cafeeira igual ou inferior a 4 hectares.',
    badgeHint: 'EUDR: Ponto Único de GPS permitido (sem polígono complexo)',
  },
  {
    value: '4_to_50ha',
    label: 'De 4 a 50 hectares (4 – 50 ha)',
    description:
      'Talhões comerciais de porte médio com necessidade de delimitação perimetral de lavoura.',
    badgeHint: 'EUDR: Polígono GeoJSON completo obrigatório por talhão',
  },
  {
    value: 'over_50ha',
    label: 'Acima de 50 hectares (> 50 ha)',
    description:
      'Propriedade de grande porte ou múltiplos talhões empresariais voltados à exportação em volume.',
    badgeHint: 'EUDR: Polígonos GeoJSON WGS 84 + análise multirresíduo LMR',
  },
];

const DEFORESTATION_OPTIONS: StepOption<WizardDeforestation>[] = [
  {
    value: 'pre_2020',
    label: 'Anterior a 31/12/2020 (Área já consolidada)',
    description:
      'Todo o café destinado à exportação é colhido em áreas abertas antes da data de corte oficial do EUDR.',
    badgeHint: 'Conforme ao critério Desmatamento Zero da União Europeia',
  },
  {
    value: 'post_2020',
    label: 'Posterior a 31/12/2020 (Houve abertura/supressão recente)',
    description:
      'Parte ou totalidade dos talhões foi implantada após conversão de vegetação nativa depois de 31/12/2020.',
    badgeHint: 'Risco crítico de bloqueio automático na alfândega europeia',
  },
];

const INPUTS_OPTIONS: StepOption<WizardInputs>[] = [
  {
    value: 'synthetic_mip',
    label: 'Uso de insumos químicos sintéticos (Convencional / MIP)',
    description:
      'Utiliza fungicidas, herbicidas ou inseticidas registrados com foco em Manejo Integrado de Pragas.',
    badgeHint: 'Exige banimento da Lista PML e controle de carência LMR UE',
  },
  {
    value: 'organic_transition',
    label: 'Interesse em manejo 100% Orgânico ou Transição',
    description:
      'Substituição de sintéticos por bioinsumos visando o mercado europeu orgânico e prêmio adicional.',
    badgeHint: 'Exige Reg. (UE) 2018/848, COI no TRACES e conversão de 2 a 3 anos',
  },
];

const POSTHARVEST_OPTIONS: StepOption<WizardPostHarvest>[] = [
  {
    value: 'complete',
    label: 'Completa: terreiro suspenso/asfalto, secador e tulhas separadas',
    description:
      'Infraestrutura capaz de secar até 11–12% rapidamente e manter lotes certificados fisicamente isolados.',
    badgeHint: 'Baixo risco de Ocratoxina A (OTA) e alta aderência à rastreabilidade',
  },
  {
    value: 'partial',
    label: 'Parcial: falta cobertura, secador ou separação física de tulhas',
    description:
      'Possui área pavimentada ou suspensa, mas ainda divide tulhas/moegas ou depende de terceiros para secar.',
    badgeHint: 'Exige adequação de sinalização e placas de segregação física',
  },
  {
    value: 'basic_ground',
    label: 'Básica: secagem em terreiro de chão ou armazenamento conjunto',
    description:
      'Secagem lenta em contato direto com solo e ausência de controle separado por talhão ou produtor.',
    badgeHint: 'Alto risco de Ocratoxina A (> 3,0 µg/kg) e reprovação em auditoria',
  },
];

const SALES_OPTIONS: StepOption<WizardSalesChannel>[] = [
  {
    value: 'via_coop',
    label: 'Via Cooperativa ou Associação',
    description:
      'Entrega a produção para beneficiamento, padronização e exportação coletiva pela cooperativa.',
    badgeHint: 'Dilui taxas de auditoria via Sistema de Controle Interno (SCI)',
  },
  {
    value: 'trading',
    label: 'Trading ou Corretora de Exportação',
    description:
      'Negocia sacas diretamente com exportadoras brasileiras que consolidam os dados EUDR no porto.',
    badgeHint: 'Requer entrega de arquivo GeoJSON/GPS e CAR a cada contrato',
  },
  {
    value: 'direct_export',
    label: 'Exportação Direta para Importadores/Torrefadores na UE',
    description:
      'Realiza despacho aduaneiro próprio (DU-E, LPCO, ePhyto) enviando contêiner diretamente à Europa.',
    badgeHint: 'Exige controle próprio de LMR, OTA, TRACES e emissão de COI (se orgânico)',
  },
];

export const CertificationSimulator: React.FC<CertificationSimulatorProps> = ({
  onNavigateToCalculator,
  onSnapshotChange,
  onOpenConsultation,
}) => {
  const [step, setStep] = useState<number>(1);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [answers, setAnswers] = useState<WizardAnswers>(DEFAULT_ANSWERS);

  const diagnostic = useMemo(() => evaluateCertificationWizard(answers), [answers]);

  useEffect(() => {
    if (!onSnapshotChange) return;
    const profileLabel =
      PROFILE_OPTIONS.find((o) => o.value === answers.profile)?.label ?? answers.profile;
    const areaLabel = AREA_OPTIONS.find((o) => o.value === answers.area)?.label ?? answers.area;
    const deforestationLabel =
      DEFORESTATION_OPTIONS.find((o) => o.value === answers.deforestation)?.label ??
      answers.deforestation;
    const inputsLabel =
      INPUTS_OPTIONS.find((o) => o.value === answers.inputs)?.label ?? answers.inputs;

    onSnapshotChange({
      profileLabel,
      areaLabel,
      deforestationLabel,
      inputsLabel,
      recommendedSeal: diagnostic.recommendedSeal,
      eudrBlocked: diagnostic.eudrBlocked,
      estimatedTimeLabel: diagnostic.estimatedTimeLabel,
    });
  }, [answers, diagnostic, onSnapshotChange]);

  const updateAnswer = <K extends keyof WizardAnswers>(key: K, value: WizardAnswers[K]) => {
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (step < 6) {
      setStep((s) => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
      setStep(6);
    } else if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const handleReset = () => {
    setAnswers(DEFAULT_ANSWERS);
    setStep(1);
    setShowResult(false);
  };

  const renderOptions = <T extends string>(
    field: keyof WizardAnswers,
    options: StepOption<T>[],
    selected: T,
  ) => (
    <div className="grid grid-cols-1 gap-3.5 mt-5">
      {options.map((opt) => {
        const isSelected = selected === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            data-testid={`wizard-opt-${opt.value}`}
            aria-pressed={isSelected}
            onClick={() => updateAnswer(field, opt.value as WizardAnswers[typeof field])}
            className={`w-full text-left rounded-xl border p-4 sm:p-5 min-h-[76px] transition-colors cursor-pointer flex items-start justify-between gap-4 ${
              isSelected
                ? 'bg-[#1B4332] text-white border-[#1B4332] shadow-sm'
                : 'bg-[#F9F8F6] text-[#1F2937] border-[#1F2937]/15 hover:border-[#1B4332]/50 hover:bg-white'
            }`}
          >
            <div className="space-y-1">
              <p className="font-serif text-base sm:text-lg font-bold leading-snug">{opt.label}</p>
              <p
                className={`text-xs sm:text-sm leading-relaxed ${
                  isSelected ? 'text-white/90' : 'text-[#1F2937]/80'
                }`}
              >
                {opt.description}
              </p>
              <p
                className={`pt-1 text-xs font-semibold ${
                  isSelected ? 'text-amber-300' : 'text-[#6F3E2C]'
                }`}
              >
                {opt.badgeHint}
              </p>
            </div>

            <div
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-1 ${
                isSelected ? 'border-amber-300 bg-[#D97706]' : 'border-[#1F2937]/30 bg-white'
              }`}
              aria-hidden="true"
            >
              {isSelected && <CheckCircle2 className="w-4 h-4 text-white" />}
            </div>
          </button>
        );
      })}
    </div>
  );

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Users className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Pergunta 1 de 6 · Estrutura Jurídica</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              Qual é o perfil produtivo da propriedade ou organização?
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              A natureza jurídica define imediatamente quais selos aceitam sua candidatura (ex.: Fairtrade Café exige organização democrática SPO).
            </p>
            {renderOptions('profile', PROFILE_OPTIONS, answers.profile)}
          </div>
        );
      case 2:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <MapPin className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Pergunta 2 de 6 · Escala e Geolocalização EUDR</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              Qual é a área plantada de café por talhão ou propriedade?
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              O Regulamento UE 2023/1115 (<InfoTooltip glossaryKey="eudr" inlineText="EUDR" />) diferencia a exigência de coordenadas GPS na fronteira dos 4 hectares.
            </p>
            {renderOptions('area', AREA_OPTIONS, answers.area)}
          </div>
        );
      case 3:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <ShieldAlert className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Pergunta 3 de 6 · Histórico Ambiental e Corte Temporal</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              Quando ocorreu a abertura ou implantação da área cafeeira?
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              Qualquer desmatamento posterior a <strong>31 de dezembro de 2020</strong> bloqueia o acesso ao mercado europeu, mesmo com autorização legal no Brasil.
            </p>
            {renderOptions('deforestation', DEFORESTATION_OPTIONS, answers.deforestation)}
          </div>
        );
      case 4:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Sprout className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Pergunta 4 de 6 · Manejo Agronômico e Resíduos</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              Como é o manejo de insumos na lavoura?
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              Avalie se o foco é controle químico dentro dos limites europeus (<InfoTooltip glossaryKey="lmr" inlineText="LMR UE" />) ou conversão para certificação orgânica (<InfoTooltip glossaryKey="coi" inlineText="Reg. UE 2018/848" />).
            </p>
            {renderOptions('inputs', INPUTS_OPTIONS, answers.inputs)}
          </div>
        );
      case 5:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Warehouse className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Pergunta 5 de 6 · Infraestrutura de Pós-Colheita e Umidade</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              Qual é a estrutura disponível para secagem e armazenagem?
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              A infraestrutura define o risco sanitário de <InfoTooltip glossaryKey="ota" inlineText="Ocratoxina A" /> e a capacidade de <InfoTooltip glossaryKey="rastreabilidade" inlineText="segregação física" /> exigida em auditoria.
            </p>
            {renderOptions('postHarvest', POSTHARVEST_OPTIONS, answers.postHarvest)}
          </div>
        );
      case 6:
      default:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Tractor className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>Pergunta 6 de 6 · Estratégia Comercial</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              Por qual canal você pretende comercializar o café exportado?
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              O canal de escoamento determina quem emite a DU-E/ePhyto e quem protocola a Declaração de Devida Diligência (DDS) no sistema <InfoTooltip glossaryKey="traces" inlineText="TRACES" />.
            </p>
            {renderOptions('salesChannel', SALES_OPTIONS, answers.salesChannel)}
          </div>
        );
    }
  };

  return (
    <section id="simulador-certificacao" className="scroll-mt-20 py-10 sm:py-14 border-b border-[#1F2937]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              Diagnóstico Estratégico em 6 Passos · EUDR &amp; Selos Sustentáveis
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              Simulador de Certificação e Conformidade para Exportação
            </h2>
            <p className="mt-2.5 text-base text-[#1F2937]/80 leading-relaxed">
              Responda às 6 perguntas abaixo sobre perfil, área, histórico pós-2020, manejo, pós-colheita e canal de venda para receber a recomendação ideal de certificação e alertas regulatórios.
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white hover:bg-[#F9F8F6] text-xs sm:text-sm font-semibold text-[#1F2937] transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Reiniciar Questionário</span>
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="mt-7 bg-white rounded-xl border border-[#1F2937]/12 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1F2937]/10">
            <span className="text-xs font-bold text-[#1B4332] tabular-nums">
              {showResult ? 'Diagnóstico Concluído (6/6)' : `Etapa ${step} de 6`}
            </span>
            <span className="text-xs text-[#1F2937]/70">
              Clique em qualquer etapa para revisar ou alterar sua resposta
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
            {STEP_LABELS.map((label, idx) => {
              const stepNum = idx + 1;
              const isCurrent = !showResult && step === stepNum;
              const isCompleted = showResult || step > stepNum;

              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    setShowResult(false);
                    setStep(stepNum);
                  }}
                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer flex items-center gap-1.5 ${
                    isCurrent
                      ? 'bg-[#1B4332] text-white'
                      : isCompleted
                        ? 'bg-[#15803D]/10 text-[#15803D] border border-[#15803D]/25 hover:bg-[#15803D]/15'
                        : 'bg-[#F9F8F6] text-[#1F2937]/75 border border-[#1F2937]/12 hover:text-[#1B4332]'
                  }`}
                >
                  <span className="tabular-nums font-bold">0{stepNum}.</span>
                  <span className="truncate">{label}</span>
                </button>
              );
            })}

            <button
              type="button"
              data-testid="wizard-tab-result"
              onClick={() => setShowResult(true)}
              className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-bold text-left transition-colors cursor-pointer flex items-center gap-1.5 ${
                showResult
                  ? 'bg-[#D97706] text-white'
                  : 'bg-[#D97706]/12 text-[#B45309] border border-[#D97706]/30 hover:bg-[#D97706]/20'
              }`}
            >
              <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Ver Diagnóstico</span>
            </button>
          </div>
        </div>

        {/* Main Content: Wizard Question OR Result Panel */}
        {!showResult ? (
          <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-8">
            {renderStepContent()}

            {/* Wizard Navigation Footer */}
            <div className="mt-8 pt-5 border-t border-[#1F2937]/10 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 1}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white text-sm font-semibold text-[#1F2937] hover:bg-[#F9F8F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pergunta Anterior</span>
              </button>

              <button
                type="button"
                data-testid="wizard-next-btn"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{step === 6 ? 'Gerar Diagnóstico Completo' : 'Próxima Pergunta'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6" data-testid="wizard-diagnostic-result">
            {/* Primary Diagnosis Banner */}
            <div
              className={`rounded-xl border p-6 sm:p-8 ${
                diagnostic.eudrBlocked
                  ? 'bg-[#B91C1C]/8 border-[#B91C1C]/35'
                  : 'bg-white border-[#1B4332]/25'
              }`}
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                <div className="max-w-3xl space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
                    {diagnostic.eudrBlocked ? (
                      <>
                        <ShieldAlert className="w-5 h-5 text-[#B91C1C] shrink-0" aria-hidden="true" />
                        <span className="text-[#B91C1C]">
                          Alerta Crítico · Impedimento Regulatório EUDR
                        </span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                        <span className="text-[#15803D]">
                          Recomendação Principal de Certificação
                        </span>
                      </>
                    )}
                  </div>

                  <h3
                    data-testid="wizard-recommended-seal"
                    className={`font-serif text-2xl sm:text-3xl font-bold text-balance ${
                      diagnostic.eudrBlocked ? 'text-[#B91C1C]' : 'text-[#1B4332]'
                    }`}
                  >
                    {diagnostic.recommendedSeal}
                  </h3>

                  <p className="text-sm sm:text-base text-[#1F2937]/85 leading-relaxed">
                    {diagnostic.headlineSummary}
                  </p>

                  {diagnostic.secondarySeals.length > 0 && (
                    <p className="text-xs sm:text-sm text-[#6F3E2C] font-medium">
                      Alternativas / Trilhas Complementares:{' '}
                      <strong className="text-[#1B4332]">
                        {diagnostic.secondarySeals.join(' · ')}
                      </strong>
                    </p>
                  )}
                </div>

                {onNavigateToCalculator && (
                  <button
                    type="button"
                    data-testid="wizard-goto-calculator"
                    onClick={onNavigateToCalculator}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[48px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
                  >
                    <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Simular na Calculadora Financeira</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {/* 3 Diagnostic KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 min-w-0">
                <p className="text-xs font-semibold text-[#6F3E2C] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                  <span>Tempo Estimado de Adequação</span>
                </p>
                <p
                  data-testid="wizard-time-estimate"
                  className="mt-2 font-serif text-xl font-bold text-[#1B4332] tabular-nums"
                >
                  {diagnostic.estimatedTimeLabel}
                </p>
                <p className="mt-1.5 text-xs text-[#1F2937]/75 leading-relaxed">
                  Considera preparo documental, inspeção interna e auditoria externa inicial.
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 min-w-0">
                <p className="text-xs font-semibold text-[#6F3E2C] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
                  <span>Nível de Investimento Previsto</span>
                </p>
                <p
                  data-testid="wizard-investment-level"
                  className="mt-2 font-serif text-xl font-bold text-[#1B4332]"
                >
                  {diagnostic.investmentLevel}
                </p>
                <p className="mt-1.5 text-xs text-[#1F2937]/75 leading-relaxed">
                  {diagnostic.investmentSummary}
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 min-w-0">
                <p className="text-xs font-semibold text-[#6F3E2C] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                  <span>Regra GPS / EUDR Aplicável</span>
                </p>
                <p className="mt-2 font-serif text-lg font-bold text-[#1B4332]">
                  {answers.area === 'up_to_4ha' ? 'Ponto Único GPS' : 'Polígono GeoJSON'}
                </p>
                <p className="mt-1.5 text-xs text-[#1F2937]/75 leading-relaxed">
                  {diagnostic.eudrGeoRequirement}
                </p>
              </div>
            </div>

            {/* Regulatory & Technical Alerts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {diagnostic.alerts.map((alert) => {
                const style =
                  alert.severity === 'critical'
                    ? {
                        card: 'bg-[#B91C1C]/8 border-[#B91C1C]/30',
                        title: 'text-[#B91C1C]',
                        Icon: ShieldAlert,
                      }
                    : alert.severity === 'warning'
                      ? {
                          card: 'bg-[#B45309]/8 border-[#B45309]/30',
                          title: 'text-[#B45309]',
                          Icon: AlertTriangle,
                        }
                      : alert.severity === 'success'
                        ? {
                            card: 'bg-[#15803D]/8 border-[#15803D]/30',
                            title: 'text-[#15803D]',
                            Icon: ShieldCheck,
                          }
                        : {
                            card: 'bg-white border-[#1B4332]/20',
                            title: 'text-[#1B4332]',
                            Icon: Info,
                          };
                const AlertIcon = style.Icon;

                return (
                  <div
                    key={alert.id}
                    className={`rounded-xl border p-5 flex items-start gap-3.5 ${style.card}`}
                  >
                    <AlertIcon className={`w-5 h-5 shrink-0 mt-0.5 ${style.title}`} aria-hidden="true" />
                    <div>
                      <p className={`text-sm font-bold ${style.title}`}>{alert.title}</p>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#1F2937]/85 leading-relaxed">
                        {alert.message}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Concrete 4-Step Action Plan */}
            <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1F2937]/10">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#1B4332] shrink-0" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-bold text-[#1B4332]">
                    Plano Imediato de Execução em Campo
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setShowResult(false)}
                  className="text-xs font-semibold text-[#1B4332] hover:text-[#D97706] underline cursor-pointer self-start sm:self-auto"
                >
                  Ajustar Respostas do Questionário
                </button>
              </div>

              <ol className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {diagnostic.actionSteps.map((action, index) => (
                  <li
                    key={action}
                    className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10 flex items-start gap-3"
                  >
                    <span className="w-6 h-6 rounded-md bg-[#1B4332] text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                      {index + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-[#1F2937]/90 leading-relaxed">{action}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}

        {/* Footer Consultancy Callout */}
        {onOpenConsultation && (
          <div className="no-print mt-8 bg-white rounded-xl border border-[#1B4332]/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
                Apoio Técnico AgroCertifica
              </p>
              <h4 className="mt-1 font-serif text-base sm:text-lg font-bold text-[#1B4332]">
                Quer validar este diagnóstico com um especialista EUDR / FLOCERT?
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">
                Suas respostas do simulador serão anexadas automaticamente ao pedido de consultoria.
              </p>
            </div>
            <button
              type="button"
              data-testid="sim-consult-cta"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Agendar Diagnóstico Técnico</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
