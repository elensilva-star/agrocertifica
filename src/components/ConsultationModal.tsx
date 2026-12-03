import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  FileText,
  Info,
  Send,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { TRANSLATIONS, type Locale } from '../i18n/translations';
import {
  buildConsultationSummaryText,
  type ConsultationContextData,
} from '../utils/consultationContext';
import { formatBRL } from '../utils/fairTradeMath';

interface ConsultationModalProps {
  locale?: Locale;
  isOpen: boolean;
  onClose: () => void;
  contextData: ConsultationContextData;
}

const CLIPBOARD_LABELS: Record<
  Locale,
  { protocol: string; draft: string; applicant: string; contact: string; focus: string; header: string; notes: string }
> = {
  pt: { protocol: 'Protocolo', draft: 'Rascunho', applicant: 'Solicitante', contact: 'Contato', focus: 'Foco', header: 'Resumo AgroCertifica', notes: 'Observações' },
  en: { protocol: 'Protocol', draft: 'Draft', applicant: 'Applicant', contact: 'Contact', focus: 'Focus', header: 'AgroCertifica Summary', notes: 'Notes' },
  fr: { protocol: 'Protocole', draft: 'Brouillon', applicant: 'Demandeur', contact: 'Contact', focus: 'Objectif', header: 'Synthèse AgroCertifica', notes: 'Notes' },
  de: { protocol: 'Protokoll', draft: 'Entwurf', applicant: 'Antragsteller', contact: 'Kontakt', focus: 'Fokus', header: 'AgroCertifica-Zusammenfassung', notes: 'Hinweise' },
  es: { protocol: 'Protocolo', draft: 'Borrador', applicant: 'Solicitante', contact: 'Contacto', focus: 'Enfoque', header: 'Resumen AgroCertifica', notes: 'Notas' },
  it: { protocol: 'Protocollo', draft: 'Bozza', applicant: 'Richiedente', contact: 'Contatto', focus: 'Focus', header: 'Riepilogo AgroCertifica', notes: 'Note' },
};

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  locale,
  isOpen,
  onClose,
  contextData,
}) => {
  const contextLocale = useLocale();
  const activeLocale = locale ?? contextLocale;
  const m = TRANSLATIONS[activeLocale].consultation.modal;
  const clipLbl = CLIPBOARD_LABELS[activeLocale] ?? CLIPBOARD_LABELS.pt;

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [region, setRegion] = useState('');
  const [focusIndex, setFocusIndex] = useState(0);
  const [notes, setNotes] = useState('');
  const [includeAutoSummary, setIncludeAutoSummary] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedProtocol, setSubmittedProtocol] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const focusTopic = m.focusOptions[focusIndex] ?? m.focusOptions[0];

  const summaryText = useMemo(
    () => buildConsultationSummaryText(contextData, activeLocale),
    [contextData, activeLocale],
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setErrorMessage(m.validationError);
      return;
    }
    setErrorMessage('');
    const code = String(Math.floor(1000 + Math.random() * 9000));
    setSubmittedProtocol(`AGRO-2026-${code}`);
  };

  const handleReset = () => {
    setSubmittedProtocol(null);
    setErrorMessage('');
  };

  const handleCopyFullPayload = async () => {
    const payload = [
      `${clipLbl.protocol}: ${submittedProtocol ?? clipLbl.draft}`,
      `${clipLbl.applicant}: ${name || '-'} (${region || '-'})`,
      `${clipLbl.contact}: ${contact || '-'}`,
      `${clipLbl.focus}: ${focusTopic}`,
      includeAutoSummary ? `\n--- ${clipLbl.header} ---\n${summaryText}` : '',
      notes.trim() ? `\n${clipLbl.notes}: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked silently
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consult-modal-title"
      data-testid="consultation-modal"
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-[#1F2937]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#F9F8F6] border border-[#1B4332]/25 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#1F2937]/12 px-5 sm:px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#6F3E2C] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
              <span>{m.kicker}</span>
            </p>
            <h3
              id="consult-modal-title"
              className="mt-1 font-serif text-lg sm:text-xl font-bold text-[#1B4332]"
            >
              {m.title}
            </h3>
          </div>

          <button
            type="button"
            data-testid="consultation-close-btn"
            onClick={onClose}
            aria-label={m.closeAria}
            className="w-10 h-10 rounded-lg border border-[#1F2937]/15 bg-[#F9F8F6] hover:bg-[#1B4332] hover:text-white text-[#1F2937] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* Institutional & Educational COIL Disclaimer */}
          <div
            data-testid="modal-legal-disclaimer"
            className="rounded-xl border border-[#1B4332]/20 bg-white px-4 py-3 flex items-start gap-2.5 text-xs text-[#1F2937]/85 leading-relaxed"
          >
            <Info className="w-4 h-4 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-bold text-[#1B4332]">{m.demoNoticeTitle}</p>
              <p>{m.demoNoticeBody}</p>
              <p className="text-[11px] text-[#1F2937]/70 pt-0.5">
                {TRANSLATIONS[activeLocale].footer.legalDisclaimer}
              </p>
            </div>
          </div>

          {/* Automatic Context Summary Card */}
          <div
            data-testid="consultation-auto-summary"
            className="bg-white rounded-xl border border-[#1B4332]/20 p-4 space-y-2.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-[#1B4332] flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>{m.summaryTitle}</span>
              </p>

              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1F2937]/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeAutoSummary}
                  onChange={(e) => setIncludeAutoSummary(e.target.checked)}
                  className="accent-[#1B4332] w-4 h-4 cursor-pointer"
                />
                <span>{m.attachSummary}</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
                <p className="font-bold text-[#6F3E2C]">{m.simLabel}</p>
                {contextData.simulator ? (
                  <div className="mt-1 space-y-0.5 text-[#1F2937]/85">
                    <p>
                      <strong>{m.sealLabel}:</strong> {contextData.simulator.recommendedSeal}
                    </p>
                    <p>
                      <strong>{m.profileAreaLabel}:</strong> {contextData.simulator.profileLabel} ·{' '}
                      {contextData.simulator.areaLabel}
                    </p>
                    <p>
                      <strong>{m.estTimelineLabel}:</strong>{' '}
                      {contextData.simulator.estimatedTimeLabel}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1 text-[#1F2937]/70">
                    {m.selectedProfilePrefix} <strong>{contextData.activeProfileHome}</strong>.{' '}
                    {m.simPendingNote}
                  </p>
                )}
              </div>

              <div className="p-3 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
                <p className="font-bold text-[#6F3E2C]">{m.calcLabel}</p>
                {contextData.roi ? (
                  <div className="mt-1 space-y-0.5 text-[#1F2937]/85 tabular-nums">
                    <p>
                      <strong>{m.scenarioLabel}:</strong> {contextData.roi.scenarioLabel} (+
                      {contextData.roi.effectivePremiumPercent}%)
                    </p>
                    <p>
                      <strong>{m.scaleLabel}:</strong> {contextData.roi.areaHa} ha ×{' '}
                      {contextData.roi.productivityBagsPerHa} {m.bagsPerHaUnit}
                    </p>
                    <p>
                      <strong>{m.payback5yrLabel}:</strong> {contextData.roi.paybackLabel} ·{' '}
                      {formatBRL(contextData.roi.fiveYearIncrementalGainBrl, 0, activeLocale)}
                    </p>
                  </div>
                ) : (
                  <p className="mt-1 text-[#1F2937]/70">{m.roiPendingNote}</p>
                )}
              </div>
            </div>
          </div>

          {submittedProtocol ? (
            <div
              data-testid="consultation-confirmation"
              className="bg-white rounded-xl border border-[#15803D]/35 p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#15803D]">
                    {m.confirmedBadgePrefix} {submittedProtocol}
                  </p>
                  <h4 className="mt-1 font-serif text-lg font-bold text-[#1B4332]">
                    {m.confirmedTitle}
                  </h4>
                  <p className="mt-1.5 text-sm text-[#1F2937]/80 leading-relaxed">
                    {m.confirmedBodyPrefix} <strong>{contact}</strong> {m.confirmedBodySuffix}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#1F2937]/10">
                <button
                  type="button"
                  onClick={handleCopyFullPayload}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1B4332]/25 bg-[#F9F8F6] hover:bg-white text-xs font-semibold text-[#1B4332] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                      <span className="text-[#15803D]">{m.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{m.copyBtn}</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white text-xs font-semibold text-[#1F2937] hover:bg-[#F9F8F6] cursor-pointer"
                >
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>{m.newRequestBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto inline-flex items-center px-5 py-2.5 min-h-[44px] rounded-lg bg-[#1B4332] hover:bg-[#143326] text-white text-xs font-semibold cursor-pointer"
                >
                  {m.doneBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-[#1F2937]/12 p-5 space-y-4">
              {errorMessage && (
                <div
                  role="alert"
                  className="p-3 rounded-lg bg-[#B91C1C]/8 border border-[#B91C1C]/30 text-xs font-semibold text-[#B91C1C]"
                >
                  {errorMessage}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-name" className="block text-xs font-semibold text-[#1F2937]">
                    {m.formNameLabel}
                  </label>
                  <input
                    id="consult-name"
                    data-testid="consult-name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={m.formNamePlaceholder}
                    className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-sm text-[#1F2937]"
                  />
                </div>

                <div>
                  <label htmlFor="consult-contact" className="block text-xs font-semibold text-[#1F2937]">
                    {m.formContactLabel}
                  </label>
                  <input
                    id="consult-contact"
                    data-testid="consult-contact-input"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder={m.formContactPlaceholder}
                    className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-sm text-[#1F2937]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="consult-region" className="block text-xs font-semibold text-[#1F2937]">
                    {m.formRegionLabel}
                  </label>
                  <input
                    id="consult-region"
                    type="text"
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    placeholder={m.formRegionPlaceholder}
                    className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-sm text-[#1F2937]"
                  />
                </div>

                <div>
                  <label htmlFor="consult-focus" className="block text-xs font-semibold text-[#1F2937]">
                    {m.formFocusLabel}
                  </label>
                  <select
                    id="consult-focus"
                    value={focusIndex}
                    onChange={(e) => setFocusIndex(Number(e.target.value))}
                    className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-sm text-[#1F2937]"
                  >
                    {m.focusOptions.map((opt, idx) => (
                      <option key={opt} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="consult-notes" className="block text-xs font-semibold text-[#1F2937]">
                  {m.formNotesLabel}
                </label>
                <textarea
                  id="consult-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={m.formNotesPlaceholder}
                  className="mt-1 w-full px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-[#F9F8F6] text-sm text-[#1F2937]"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white text-xs sm:text-sm font-semibold text-[#1F2937] hover:bg-[#F9F8F6] cursor-pointer"
                >
                  {m.cancelBtn}
                </button>
                <button
                  type="submit"
                  data-testid="consult-submit-btn"
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{m.submitBtn}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
