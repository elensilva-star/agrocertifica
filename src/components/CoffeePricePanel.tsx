import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Calculator, ExternalLink, RotateCcw } from 'lucide-react';
import { CALC_I18N } from '../i18n/simulatorAndCalcI18n';
import type { Locale } from '../i18n/translations';
import { formatBRL, formatUSD } from '../utils/fairTradeMath';
import {
  COFFEE_TYPES_META,
  convertNyQuoteToBag,
  formatEUR,
  type CoffeeTypeId,
} from '../utils/roiCalculator';

interface CoffeePricePanelProps {
  locale?: Locale;
  resetSignal?: number;
  coffeeType: CoffeeTypeId;
  onChangeCoffeeType: (type: CoffeeTypeId) => void;
  baseBagPriceBrl: number;
  onChangeBaseBagPriceBrl: (price: number) => void;
  usdBrl: number;
  eurBrl: number;
}

export const CoffeePricePanel: React.FC<CoffeePricePanelProps> = ({
  locale = 'pt',
  resetSignal = 0,
  coffeeType,
  onChangeCoffeeType,
  baseBagPriceBrl,
  onChangeBaseBagPriceBrl,
  usdBrl,
  eurBrl,
}) => {
  const [nyCentsPerLb, setNyCentsPerLb] = useState<number>(225);
  const [differentialUsdPerBag, setDifferentialUsdPerBag] = useState<number>(-15);
  const [appliedFeedback, setAppliedFeedback] = useState<boolean>(false);

  const t = CALC_I18N[locale].coffeePrice;
  const coffeeNames = CALC_I18N[locale].coffeeTypes;

  useEffect(() => {
    if (resetSignal > 0) {
      setNyCentsPerLb(0);
      setDifferentialUsdPerBag(0);
    }
  }, [resetSignal]);

  const referenceLinks = [
    {
      title: t.cepeaLinkTitle,
      source: 'CEPEA / ESALQ-USP',
      url: 'https://www.cepea.esalq.usp.br/br/indicador/cafe.aspx',
    },
    {
      title: t.conabLinkTitle,
      source: 'CONAB',
      url: 'https://www.gov.br/conab/pt-br/atuacao/informacoes-agropecuarias/precos-minimos',
    },
    {
      title: t.icoLinkTitle,
      source: t.icoSourceName,
      url: 'https://www.ico.org/coffee_prices.asp',
    },
  ];

  const nyConversion = useMemo(
    () =>
      convertNyQuoteToBag({
        nyCentsPerLb,
        differentialUsdPerBag,
        usdBrl,
        eurBrl,
      }),
    [nyCentsPerLb, differentialUsdPerBag, usdBrl, eurBrl],
  );

  const defaultPriceBrl = COFFEE_TYPES_META[coffeeType].defaultPriceBrl;
  const isDefaultPrice = Math.abs(baseBagPriceBrl - defaultPriceBrl) < 0.01;

  const handleApplyNyToSimulation = () => {
    onChangeBaseBagPriceBrl(Math.round(nyConversion.netBrlPerBag));
    setAppliedFeedback(true);
    setTimeout(() => setAppliedFeedback(false), 1800);
  };

  const handleRestoreDefaultPrice = () => {
    onChangeBaseBagPriceBrl(defaultPriceBrl);
  };

  return (
    <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            {t.kicker}
          </p>
          <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
            {t.title}
          </h3>
        </div>

        {/* Official External Quote Links */}
        <div className="flex flex-wrap gap-2">
          {referenceLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              title={link.title}
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#1F2937]/15 bg-[#F9F8F6] hover:border-[#1B4332]/45 text-xs font-semibold text-[#1B4332] transition-colors"
            >
              <span>{link.source}</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Coffee Type + Editable Base Bag Price */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <span className="block text-xs font-semibold text-[#1F2937] mb-1.5">
              {t.speciesLabel}
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {(['arabica', 'robusta'] as CoffeeTypeId[]).map((id) => {
                const isActive = coffeeType === id;
                return (
                  <button
                    key={id}
                    type="button"
                    data-testid={`coffee-type-${id}`}
                    aria-pressed={isActive}
                    onClick={() => onChangeCoffeeType(id)}
                    className={`px-3.5 py-3 min-h-[44px] rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1B4332] text-white border-[#1B4332]'
                        : 'bg-[#F9F8F6] text-[#1F2937] border-[#1F2937]/15 hover:border-[#1B4332]/45'
                    }`}
                  >
                    {coffeeNames[id]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
            <label htmlFor="base-bag-price-brl" className="block text-xs font-semibold text-[#6F3E2C]">
              {t.basePriceLabel}
            </label>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <input
                id="base-bag-price-brl"
                data-testid="base-bag-price-input"
                type="number"
                min={0}
                max={10000}
                step={10}
                placeholder="0"
                value={baseBagPriceBrl === 0 ? '' : baseBagPriceBrl}
                onChange={(e) => {
                  const raw = e.target.value;
                  onChangeBaseBagPriceBrl(raw === '' ? 0 : Math.max(0, Number(raw) || 0));
                }}
                className="w-full sm:w-32 shrink-0 min-h-[44px] px-3.5 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-lg font-bold text-[#1B4332] tabular-nums"
              />

              <a
                href="https://www.cepea.esalq.usp.br/br/indicador/cafe.aspx"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="cepea-daily-quote-link"
                title={t.viewCepeaTitle}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border border-[#1B4332]/25 bg-white hover:border-[#1B4332] text-xs font-semibold text-[#1B4332] whitespace-nowrap transition-colors"
              >
                <span>{t.viewCepeaBtn}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
              </a>

              <button
                type="button"
                data-testid="restore-base-price-btn"
                onClick={handleRestoreDefaultPrice}
                disabled={isDefaultPrice}
                title={`${t.restoreDefaultTitle} (${formatBRL(defaultPriceBrl, 0, locale)})`}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg border border-[#1F2937]/20 bg-white hover:bg-[#1B4332] hover:text-white text-xs font-semibold text-[#1F2937] whitespace-nowrap transition-colors cursor-pointer disabled:opacity-45 disabled:hover:bg-white disabled:hover:text-[#1F2937] disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.restoreDefaultBtn}</span>
              </button>
            </div>
            <p className="mt-2 text-xs text-[#1F2937]/75 tabular-nums">
              {t.ptaxEquivPrefix}{' '}
              <strong>{formatUSD(baseBagPriceBrl / usdBrl, 2, locale)}</strong>
              {t.perBag} · <strong>{formatEUR(baseBagPriceBrl / eurBrl, 2, locale)}</strong>
              {t.perBag} · {t.defaultRefLabel}{' '}
              <strong>{formatBRL(defaultPriceBrl, 0, locale)}</strong>
            </p>
          </div>
        </div>

        {/* Auxiliary NY "C" Converter */}
        <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-[#1B4332] flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>{t.nyTitle}</span>
            </p>
            <span className="text-[11px] font-medium text-[#1F2937]/70 tabular-nums">
              {t.nyFormula}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="ny-cents-input" className="block text-xs font-semibold text-[#1F2937]">
                {t.nyCentsLabel}
              </label>
              <input
                id="ny-cents-input"
                data-testid="ny-cents-input"
                type="number"
                min={0}
                max={600}
                step={5}
                placeholder="0"
                value={nyCentsPerLb === 0 ? '' : nyCentsPerLb}
                onChange={(e) =>
                  setNyCentsPerLb(
                    e.target.value === '' ? 0 : Math.max(0, Number(e.target.value) || 0),
                  )
                }
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="ny-diff-input" className="block text-xs font-semibold text-[#1F2937]">
                {t.nyDiffLabel}
              </label>
              <input
                id="ny-diff-input"
                data-testid="ny-diff-input"
                type="number"
                min={-150}
                max={250}
                step={1}
                placeholder="0"
                value={differentialUsdPerBag === 0 ? '' : differentialUsdPerBag}
                onChange={(e) =>
                  setDifferentialUsdPerBag(
                    e.target.value === '' ? 0 : Number(e.target.value) || 0,
                  )
                }
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#1F2937]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold text-[#6F3E2C]">{t.nyResultLabel}</p>
              <p
                data-testid="ny-converted-brl"
                className="text-lg font-bold text-[#1B4332] tabular-nums"
              >
                {formatBRL(nyConversion.netBrlPerBag, 2, locale)}
              </p>
              <p
                data-testid="ny-converted-eur"
                className="text-xs text-[#1F2937]/75 tabular-nums"
              >
                {formatUSD(nyConversion.netUsdPerBag, 2, locale)} ·{' '}
                {formatEUR(nyConversion.netEurPerBag, 2, locale)}
              </p>
            </div>

            <button
              type="button"
              data-testid="apply-ny-price-btn"
              onClick={handleApplyNyToSimulation}
              disabled={nyConversion.netBrlPerBag <= 0}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{appliedFeedback ? t.appliedBtn : t.applyPriceBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
