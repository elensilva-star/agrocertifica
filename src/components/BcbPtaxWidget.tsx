import React, { useEffect, useState } from 'react';
import { ArrowLeftRight, CheckCircle2, Landmark, RefreshCw, WifiOff } from 'lucide-react';
import { CALC_I18N } from '../i18n/simulatorAndCalcI18n';
import type { Locale } from '../i18n/translations';
import type { PtaxRates } from '../utils/bcbPtax';
import { formatBRL, formatUSD } from '../utils/fairTradeMath';
import { formatEUR } from '../utils/roiCalculator';

interface BcbPtaxWidgetProps {
  locale?: Locale;
  rates: PtaxRates;
  loading: boolean;
  justUpdated?: boolean;
  resetSignal?: number;
  onRefreshPtax: () => void;
  onManualRateChange: (currency: 'usd' | 'eur', value: number) => void;
}

export const BcbPtaxWidget: React.FC<BcbPtaxWidgetProps> = ({
  locale = 'pt',
  rates,
  loading,
  justUpdated = false,
  resetSignal = 0,
  onRefreshPtax,
  onManualRateChange,
}) => {
  const [brlAmount, setBrlAmount] = useState<number>(1580);
  const t = CALC_I18N[locale].ptax;

  useEffect(() => {
    if (resetSignal > 0) {
      setBrlAmount(0);
    }
  }, [resetSignal]);

  const safeUsdRate = rates.usdSellBrl > 0 ? rates.usdSellBrl : 5.7;
  const safeEurRate = rates.eurSellBrl > 0 ? rates.eurSellBrl : 6.15;

  const usdAmount = brlAmount / safeUsdRate;
  const eurAmount = brlAmount / safeEurRate;

  const handleBrlChange = (val: number) => {
    setBrlAmount(Math.max(0, Number.isFinite(val) ? val : 0));
  };

  const handleUsdChange = (val: number) => {
    const clean = Math.max(0, Number.isFinite(val) ? val : 0);
    setBrlAmount(clean * safeUsdRate);
  };

  const handleEurChange = (val: number) => {
    const clean = Math.max(0, Number.isFinite(val) ? val : 0);
    setBrlAmount(clean * safeEurRate);
  };

  return (
    <div
      data-testid="bcb-ptax-widget"
      className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 space-y-5"
    >
      {/* Top Status & Source Header (single compact icon-only refresh button) */}
      <div className="pb-4 border-b border-[#1F2937]/10">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-bold text-[#1B4332]">
            <Landmark className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
            <span>{t.sourceBadge}</span>
          </span>
          <span aria-hidden="true" className="text-[#1F2937]/30">
            ·
          </span>

          <div className="inline-flex flex-wrap items-center gap-1.5">
            {rates.source === 'bcb_live' ? (
              <span
                data-testid="ptax-timestamp-badge"
                className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#15803D]/10 text-[#15803D] font-semibold tabular-nums"
              >
                {t.officialPrefix} ({rates.quotedAt}) · {t.checkedLabel} {rates.checkedAt}
              </span>
            ) : rates.source === 'offline_fallback' ? (
              <span
                data-testid="ptax-timestamp-badge"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#B45309]/10 text-[#B45309] font-semibold tabular-nums"
              >
                <WifiOff className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {t.offlineBadge} {rates.checkedAt}
                </span>
              </span>
            ) : (
              <span
                data-testid="ptax-timestamp-badge"
                className="inline-flex items-center px-2.5 py-1 rounded-md bg-[#6F3E2C]/10 text-[#6F3E2C] font-semibold tabular-nums"
              >
                {t.manualBadge} {rates.checkedAt}
              </span>
            )}

            <button
              type="button"
              data-testid="ptax-inline-refresh-btn"
              onClick={onRefreshPtax}
              disabled={loading}
              aria-label={t.refreshTooltip}
              title={t.refreshTooltip}
              className="no-print inline-flex items-center justify-center w-7 h-7 rounded-md border border-[#1B4332]/20 bg-[#F9F8F6] hover:bg-[#1B4332] hover:text-white text-[#1B4332] transition-colors shrink-0 cursor-pointer disabled:opacity-70"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 transition-transform duration-300 ${
                  loading ? 'animate-spin' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {justUpdated && !loading && (
              <span
                role="status"
                aria-live="polite"
                data-testid="ptax-updated-feedback"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#15803D]/10 text-[#15803D] text-[11px] font-semibold"
              >
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.updatedToast}</span>
              </span>
            )}
          </div>
        </div>

        <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
          {t.title}
        </h3>
      </div>

      {/* Editable Projected Rates + Quick Bidirectional Converter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Projected Rates */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
            <label htmlFor="ptax-usd" className="block text-xs font-semibold text-[#6F3E2C]">
              {t.usdLabel}
            </label>
            <input
              id="ptax-usd"
              data-testid="ptax-usd-input"
              type="number"
              min={1}
              max={20}
              step={0.01}
              value={Number(rates.usdSellBrl.toFixed(4))}
              onChange={(e) =>
                onManualRateChange('usd', Math.max(0.1, Number(e.target.value) || 5.7))
              }
              className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-base font-bold text-[#1B4332] tabular-nums"
            />
            <p className="mt-1 text-[11px] text-[#1F2937]/70">{t.usdHint}</p>
          </div>

          <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
            <label htmlFor="ptax-eur" className="block text-xs font-semibold text-[#6F3E2C]">
              {t.eurLabel}
            </label>
            <input
              id="ptax-eur"
              data-testid="ptax-eur-input"
              type="number"
              min={1}
              max={20}
              step={0.01}
              value={Number(rates.eurSellBrl.toFixed(4))}
              onChange={(e) =>
                onManualRateChange('eur', Math.max(0.1, Number(e.target.value) || 6.15))
              }
              className="mt-1.5 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-base font-bold text-[#1B4332] tabular-nums"
            />
            <p className="mt-1 text-[11px] text-[#1F2937]/70">{t.eurHint}</p>
          </div>
        </div>

        {/* Quick Bidirectional Converter */}
        <div className="lg:col-span-7 p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="text-xs font-bold text-[#1B4332] flex items-center gap-1.5">
              <ArrowLeftRight className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              <span>{t.converterTitle}</span>
            </p>
            <div className="flex items-center gap-1.5">
              {[
                { label: formatBRL(1580, 0, locale), fn: () => handleBrlChange(1580) },
                { label: formatUSD(1000, 0, locale), fn: () => handleUsdChange(1000) },
                { label: formatEUR(1000, 0, locale), fn: () => handleEurChange(1000) },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={preset.fn}
                  className="px-2 py-1 rounded border border-[#1F2937]/15 bg-white text-[11px] font-semibold text-[#1B4332] hover:border-[#1B4332]/40 cursor-pointer tabular-nums"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="conv-brl" className="block text-[11px] font-semibold text-[#1F2937]/75">
                {t.brlLabel}
              </label>
              <input
                id="conv-brl"
                data-testid="conv-brl-input"
                type="number"
                min={0}
                step={10}
                placeholder="0"
                value={brlAmount === 0 ? '' : Number(brlAmount.toFixed(2))}
                onChange={(e) =>
                  handleBrlChange(e.target.value === '' ? 0 : Number(e.target.value) || 0)
                }
                className="mt-1 w-full min-h-[42px] px-3 py-1.5 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/65 tabular-nums">
                {formatBRL(brlAmount, 2, locale)}
              </p>
            </div>

            <div>
              <label htmlFor="conv-usd" className="block text-[11px] font-semibold text-[#1F2937]/75">
                {t.usdCurrencyLabel}
              </label>
              <input
                id="conv-usd"
                data-testid="conv-usd-input"
                type="number"
                min={0}
                step={10}
                placeholder="0"
                value={usdAmount === 0 ? '' : Number(usdAmount.toFixed(2))}
                onChange={(e) =>
                  handleUsdChange(e.target.value === '' ? 0 : Number(e.target.value) || 0)
                }
                className="mt-1 w-full min-h-[42px] px-3 py-1.5 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/65 tabular-nums">
                {formatUSD(usdAmount, 2, locale)}
              </p>
            </div>

            <div>
              <label htmlFor="conv-eur" className="block text-[11px] font-semibold text-[#1F2937]/75">
                {t.eurCurrencyLabel}
              </label>
              <input
                id="conv-eur"
                data-testid="conv-eur-input"
                type="number"
                min={0}
                step={10}
                placeholder="0"
                value={eurAmount === 0 ? '' : Number(eurAmount.toFixed(2))}
                onChange={(e) =>
                  handleEurChange(e.target.value === '' ? 0 : Number(e.target.value) || 0)
                }
                className="mt-1 w-full min-h-[42px] px-3 py-1.5 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
              <p className="mt-1 text-[11px] text-[#1F2937]/65 tabular-nums">
                {formatEUR(eurAmount, 2, locale)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
