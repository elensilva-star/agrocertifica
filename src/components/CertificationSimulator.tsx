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
  detectWizardConflicts,
  evaluateCertificationWizard,
  isWizardComplete,
  type WizardAnswers,
} from '../utils/certificationSim';
import { SIMULATOR_I18N, type StepOptionText } from '../i18n/simulatorAndCalcI18n';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import { InfoTooltip } from './InfoTooltip';

interface CertificationSimulatorProps {
  locale?: Locale;
  onNavigateToCalculator?: () => void;
  onSnapshotChange?: (snapshot: SimulatorContextSnapshot | undefined) => void;
  onOpenConsultation?: () => void;
}

export const CertificationSimulator: React.FC<CertificationSimulatorProps> = ({
  locale = 'pt',
  onNavigateToCalculator,
  onSnapshotChange,
  onOpenConsultation,
}) => {
  const [step, setStep] = useState<number>(1);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [answers, setAnswers] = useState<Partial<WizardAnswers>>({});
  const [validationNotice, setValidationNotice] = useState<string | null>(null);

  const t = SIMULATOR_I18N[locale];
  const conflicts = useMemo(() => detectWizardConflicts(answers, locale), [answers, locale]);
  const complete = useMemo(() => isWizardComplete(answers), [answers]);

  const diagnostic = useMemo(() => {
    if (!isWizardComplete(answers) || conflicts.length > 0) return null;
    return evaluateCertificationWizard(answers, locale);
  }, [answers, conflicts.length, locale]);

  // Keep snapshot synced cleanly with ConsultationModal
  useEffect(() => {
    if (!onSnapshotChange) return;
    if (!diagnostic || !complete) {
      onSnapshotChange(undefined);
      return;
    }

    const profileLabel =
      t.options.profile.find((o) => o.value === answers.profile)?.label ?? String(answers.profile);
    const areaLabel =
      t.options.area.find((o) => o.value === answers.area)?.label ?? String(answers.area);
    const deforestationLabel =
      t.options.deforestation.find((o) => o.value === answers.deforestation)?.label ??
      String(answers.deforestation);
    const inputsLabel =
      t.options.inputs.find((o) => o.value === answers.inputs)?.label ?? String(answers.inputs);

    onSnapshotChange({
      profileLabel,
      areaLabel,
      deforestationLabel,
      inputsLabel,
      recommendedSeal: diagnostic.recommendedSeal,
      eudrBlocked: diagnostic.eudrBlocked,
      estimatedTimeLabel: diagnostic.estimatedTimeLabel,
    });
  }, [answers, complete, diagnostic, onSnapshotChange, t.options]);

  // If user creates a conflict while viewing result, snap back from result
  useEffect(() => {
    if (conflicts.length > 0 && showResult) {
      setShowResult(false);
    }
  }, [conflicts.length, showResult]);

  // Clear stale validation notice on locale switch or answer update
  useEffect(() => {
    setValidationNotice(null);
  }, [locale]);

  const isStepCompleted = (stepNum: number): boolean => {
    switch (stepNum) {
      case 1:
        return Boolean(answers.profile);
      case 2:
        return Boolean(answers.area);
      case 3:
        return Boolean(answers.deforestation && answers.geoType);
      case 4:
        return Boolean(answers.inputs && answers.organicIntent);
      case 5:
        return Boolean(answers.postHarvest);
      case 6:
        return Boolean(answers.salesChannel && answers.desiredSeal);
      default:
        return false;
    }
  };

  const updateAnswer = <K extends keyof WizardAnswers>(key: K, value: WizardAnswers[K]) => {
    setValidationNotice(null);
    setAnswers((prev) => ({ ...prev, [key]: value }));
  };

  const handleNext = () => {
    if (!isStepCompleted(step)) {
      setValidationNotice(t.selectRequiredNotice);
      return;
    }
    setValidationNotice(null);
    if (step < 6) {
      setStep((s) => s + 1);
    } else {
      if (conflicts.length > 0) {
        setValidationNotice(t.conflictBlockingSub);
        return;
      }
      if (!complete) {
        setValidationNotice(t.incompleteBlockedNotice);
        return;
      }
      setShowResult(true);
    }
  };

  const handleTryOpenDiagnostic = () => {
    if (!complete) {
      setValidationNotice(t.incompleteBlockedNotice);
      const firstIncomplete = [1, 2, 3, 4, 5, 6].find((n) => !isStepCompleted(n));
      if (firstIncomplete) {
        setShowResult(false);
        setStep(firstIncomplete);
      }
      return;
    }
    if (conflicts.length > 0) {
      setValidationNotice(t.conflictBlockingSub);
      setShowResult(false);
      return;
    }
    setValidationNotice(null);
    setShowResult(true);
  };

  const handleBack = () => {
    setValidationNotice(null);
    if (showResult) {
      setShowResult(false);
      setStep(6);
    } else if (step > 1) {
      setStep((s) => s - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setStep(1);
    setShowResult(false);
    setValidationNotice(null);
  };

  const renderOptions = <T extends string>(
    field: keyof WizardAnswers,
    options: StepOptionText<T>[],
    selected: T | undefined,
    compact = false,
  ) => (
    <div className={`grid grid-cols-1 gap-3 ${compact ? 'mt-3' : 'mt-5'}`}>
      {options.map((opt) => {
        const isSelected = selected === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            data-testid={`wizard-opt-${opt.value}`}
            aria-pressed={isSelected}
            onClick={() => updateAnswer(field, opt.value as WizardAnswers[typeof field])}
            className={`w-full text-left rounded-xl border ${
              compact ? 'p-3.5 sm:p-4 min-h-[64px]' : 'p-4 sm:p-5 min-h-[76px]'
            } transition-colors cursor-pointer flex items-start justify-between gap-4 ${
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
              <span>{t.steps.s1Kicker}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              {t.steps.s1Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">{t.steps.s1Sub}</p>
            {renderOptions('profile', t.options.profile, answers.profile)}
          </div>
        );
      case 2:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <MapPin className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>{t.steps.s2Kicker}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              {t.steps.s2Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              {t.steps.s2SubBefore}
              <InfoTooltip glossaryKey="eudr" inlineText={t.steps.s2EudrInline} />
              {t.steps.s2SubAfter}
            </p>
            {renderOptions('area', t.options.area, answers.area)}
          </div>
        );
      case 3:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <ShieldAlert className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>{t.steps.s3Kicker}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              {t.steps.s3Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              {t.steps.s3SubBefore} <strong>{t.steps.s3DateBold}</strong> {t.steps.s3SubAfter}
            </p>
            {renderOptions('deforestation', t.options.deforestation, answers.deforestation, true)}

            <div className="mt-6 pt-5 border-t border-[#1F2937]/10">
              <p className="text-sm font-bold text-[#1B4332]">{t.steps.s3bTitle}</p>
              {renderOptions('geoType', t.options.geoType, answers.geoType, true)}
            </div>
          </div>
        );
      case 4:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Sprout className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>{t.steps.s4Kicker}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              {t.steps.s4Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              {t.steps.s4SubBefore}
              <InfoTooltip glossaryKey="lmr" inlineText={t.steps.s4LmrInline} />
              {t.steps.s4SubMid}
              <InfoTooltip glossaryKey="coi" inlineText={t.steps.s4OrgInline} />
              {t.steps.s4SubAfter}
            </p>
            {renderOptions('inputs', t.options.inputs, answers.inputs, true)}

            <div className="mt-6 pt-5 border-t border-[#1F2937]/10">
              <p className="text-sm font-bold text-[#1B4332]">{t.steps.s4bTitle}</p>
              {renderOptions('organicIntent', t.options.organicIntent, answers.organicIntent, true)}
            </div>
          </div>
        );
      case 5:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Warehouse className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>{t.steps.s5Kicker}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              {t.steps.s5Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              {t.steps.s5SubBefore}{' '}
              <InfoTooltip glossaryKey="ota" inlineText={t.steps.s5OtaInline} />{' '}
              {t.steps.s5SubMid}{' '}
              <InfoTooltip glossaryKey="rastreabilidade" inlineText={t.steps.s5SegInline} />{' '}
              {t.steps.s5SubAfter}
            </p>
            {renderOptions('postHarvest', t.options.postHarvest, answers.postHarvest)}
          </div>
        );
      case 6:
      default:
        return (
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#6F3E2C]">
              <Tractor className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
              <span>{t.steps.s6Kicker}</span>
            </div>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-[#1B4332]">
              {t.steps.s6Title}
            </h3>
            <p className="mt-1.5 text-sm text-[#1F2937]/80">
              {t.steps.s6SubBefore}{' '}
              <InfoTooltip glossaryKey="traces" inlineText={t.steps.s6TracesInline} />{' '}
              {t.steps.s6SubAfter}
            </p>
            {renderOptions('salesChannel', t.options.salesChannel, answers.salesChannel, true)}

            <div className="mt-6 pt-5 border-t border-[#1F2937]/10">
              <p className="text-sm font-bold text-[#1B4332]">{t.steps.s6bTitle}</p>
              {renderOptions('desiredSeal', t.options.desiredSeal, answers.desiredSeal, true)}
            </div>
          </div>
        );
    }
  };

  return (
    <section
      id="simulador-certificacao"
      className="scroll-mt-20 py-10 sm:py-14 border-b border-[#1F2937]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Top Reset Button */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
              {t.headerKicker}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#1B4332] text-balance">
              {t.headerTitle}
            </h2>
            <p className="mt-2.5 text-base text-[#1F2937]/80 leading-relaxed">
              {t.headerSubtitle}
            </p>
          </div>

          <button
            type="button"
            data-testid="sim-reset-top-btn"
            onClick={handleReset}
            className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white hover:bg-[#F9F8F6] text-xs sm:text-sm font-semibold text-[#1F2937] transition-colors shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.resetBtnLabel}</span>
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="mt-7 bg-white rounded-xl border border-[#1F2937]/12 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1F2937]/10">
            <span className="text-xs font-bold text-[#1B4332] tabular-nums">
              {showResult
                ? t.completedProgressLabel
                : t.stepProgressLabel.replace('{step}', String(step))}
            </span>
            <span className="text-xs text-[#1F2937]/70">{t.stepperHint}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2">
            {t.stepLabels.map((label, idx) => {
              const stepNum = idx + 1;
              const isCurrent = !showResult && step === stepNum;
              const isDone = isStepCompleted(stepNum);
              const hasStepConflict = conflicts.some((c) => c.affectedSteps.includes(stepNum));

              return (
                <button
                  key={stepNum}
                  type="button"
                  onClick={() => {
                    setShowResult(false);
                    setValidationNotice(null);
                    setStep(stepNum);
                  }}
                  className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-semibold text-left transition-colors cursor-pointer flex items-center gap-1.5 ${
                    hasStepConflict
                      ? 'bg-[#B91C1C]/12 text-[#B91C1C] border border-[#B91C1C]/40'
                      : isCurrent
                        ? 'bg-[#1B4332] text-white'
                        : isDone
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
              disabled={!complete || conflicts.length > 0}
              onClick={handleTryOpenDiagnostic}
              className={`px-3 py-2.5 min-h-[44px] rounded-lg text-xs font-bold text-left transition-colors flex items-center gap-1.5 ${
                showResult
                  ? 'bg-[#D97706] text-white cursor-pointer'
                  : complete && conflicts.length === 0
                    ? 'bg-[#D97706]/15 text-[#B45309] border border-[#D97706]/40 hover:bg-[#D97706]/25 cursor-pointer'
                    : 'bg-[#1F2937]/8 text-[#1F2937]/40 border border-[#1F2937]/12 cursor-not-allowed'
              }`}
            >
              <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{t.viewDiagnosticTab}</span>
            </button>
          </div>
        </div>

        {/* Immediate Regulatory Conflict Validation Banner */}
        {conflicts.length > 0 && (
          <div
            data-testid="wizard-conflict-alerts"
            role="alert"
            className="mt-5 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B] p-5 space-y-3"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-serif text-base font-bold text-[#991B1B]">
                  {t.conflictBlockingHeader}
                </p>
                <p className="text-xs sm:text-sm text-[#991B1B]/90 mt-0.5">
                  {t.conflictBlockingSub}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 pt-1">
              {conflicts.map((conflict) => (
                <div
                  key={conflict.id}
                  data-testid={`wizard-conflict-${conflict.id}`}
                  className="rounded-lg border border-[#FCA5A5] bg-[#FEF2F2] p-4 flex items-start gap-2.5"
                >
                  <ShieldAlert className="w-4 h-4 text-[#991B1B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-[#991B1B]">{conflict.title}</p>
                    <p className="mt-1 text-xs sm:text-sm text-[#991B1B] leading-relaxed">
                      {conflict.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Inline Validation Prompt */}
        {validationNotice && (
          <div
            role="status"
            data-testid="wizard-validation-notice"
            className="mt-4 rounded-xl border border-[#B45309]/35 bg-[#B45309]/10 px-4 py-3 flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-[#B45309]"
          >
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{validationNotice}</span>
          </div>
        )}

        {/* Main Content: Wizard Question OR Result Panel */}
        {!showResult || !diagnostic ? (
          <div className="mt-6 bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-8">
            {renderStepContent()}

            {/* Wizard Navigation Footer + Bottom Reset Button */}
            <div className="mt-8 pt-5 border-t border-[#1F2937]/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 1}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white text-sm font-semibold text-[#1F2937] hover:bg-[#F9F8F6] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.prevBtn}</span>
                </button>

                <button
                  type="button"
                  data-testid="sim-reset-bottom-btn"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] hover:bg-white text-xs sm:text-sm font-semibold text-[#1F2937] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.resetBtnLabel}</span>
                </button>
              </div>

              <button
                type="button"
                data-testid="wizard-next-btn"
                disabled={!isStepCompleted(step) || (step === 6 && conflicts.length > 0)}
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors cursor-pointer disabled:bg-[#1F2937]/15 disabled:text-[#1F2937]/45 disabled:hover:bg-[#1F2937]/15 disabled:cursor-not-allowed"
              >
                <span>{step === 6 ? t.finishBtn : t.nextBtn}</span>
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
                        <span className="text-[#B91C1C]">{t.result.eudrAlertBadge}</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-5 h-5 text-[#15803D] shrink-0" aria-hidden="true" />
                        <span className="text-[#15803D]">{t.result.recommendedBadge}</span>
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
                      {t.result.alternativesLabel}{' '}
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
                    <span>{t.result.gotoCalcBtn}</span>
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
                  <span>{t.result.timeCardLabel}</span>
                </p>
                <p
                  data-testid="wizard-time-estimate"
                  className="mt-2 font-serif text-xl font-bold text-[#1B4332] tabular-nums"
                >
                  {diagnostic.estimatedTimeLabel}
                </p>
                <p className="mt-1.5 text-xs text-[#1F2937]/75 leading-relaxed">
                  {t.result.timeCardNote}
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 min-w-0">
                <p className="text-xs font-semibold text-[#6F3E2C] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#1B4332] shrink-0" aria-hidden="true" />
                  <span>{t.result.investmentCardLabel}</span>
                </p>
                <p
                  data-testid="wizard-investment-level"
                  className="mt-2 font-serif text-xl font-bold text-[#1B4332]"
                >
                  {t.investmentLevels[diagnostic.investmentLevel]}
                </p>
                <p className="mt-1.5 text-xs text-[#1F2937]/75 leading-relaxed">
                  {diagnostic.investmentSummary}
                </p>
              </div>

              <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 min-w-0">
                <p className="text-xs font-semibold text-[#6F3E2C] flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#15803D] shrink-0" aria-hidden="true" />
                  <span>{t.result.gpsCardLabel}</span>
                </p>
                <p className="mt-2 font-serif text-lg font-bold text-[#1B4332]">
                  {answers.area === 'up_to_4ha'
                    ? t.result.gpsPointShort
                    : t.result.gpsPolygonShort}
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
                    <AlertIcon
                      className={`w-5 h-5 shrink-0 mt-0.5 ${style.title}`}
                      aria-hidden="true"
                    />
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

            {/* Concrete 4-Step Action Plan + Bottom Reset */}
            <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1F2937]/10">
                <div className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-[#1B4332] shrink-0" aria-hidden="true" />
                  <h4 className="font-serif text-lg font-bold text-[#1B4332]">
                    {t.result.actionPlanTitle}
                  </h4>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setShowResult(false)}
                    className="text-xs font-semibold text-[#1B4332] hover:text-[#D97706] underline cursor-pointer"
                  >
                    {t.result.adjustAnswersBtn}
                  </button>
                  <button
                    type="button"
                    data-testid="sim-reset-bottom-btn"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] hover:bg-white text-xs font-semibold text-[#1F2937] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t.resetBtnLabel}</span>
                  </button>
                </div>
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
                {t.result.supportKicker}
              </p>
              <h4 className="mt-1 font-serif text-base sm:text-lg font-bold text-[#1B4332]">
                {t.result.supportTitle}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-[#1F2937]/75">{t.result.supportSubtitle}</p>
            </div>
            <button
              type="button"
              data-testid="sim-consult-cta"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{TRANSLATIONS[locale].consultation.simConsultCta}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
