import React, { useMemo, useState } from 'react';
import { ArrowDownRight, Calculator, ExternalLink } from 'lucide-react';
import { formatBRL, formatUSD } from '../utils/fairTradeMath';
import {
  COFFEE_TYPES_META,
  convertNyQuoteToBag,
  formatEUR,
  type CoffeeTypeId,
} from '../utils/roiCalculator';

interface CoffeePricePanelProps {
  coffeeType: CoffeeTypeId;
  onChangeCoffeeType: (type: CoffeeTypeId) => void;
  baseBagPriceBrl: number;
  onChangeBaseBagPriceBrl: (price: number) => void;
  usdBrl: number;
  eurBrl: number;
}

const REFERENCE_LINKS = [
  {
    title: 'Indicador do Café Arábica e Robusta',
    source: 'CEPEA / ESALQ-USP',
    url: 'https://www.cepea.esalq.usp.br/br/indicador/cafe.aspx',
  },
  {
    title: 'Preços Mínimos e Custos Agropecuários',
    source: 'CONAB',
    url: 'https://www.gov.br/conab/pt-br/atuacao/informacoes-agropecuarias/precos-minimos',
  },
  {
    title: 'Preços Indicativos Mundiais',
    source: 'Organização Internacional do Café (ICO)',
    url: 'https://www.ico.org/coffee_prices.asp',
  },
];

export const CoffeePricePanel: React.FC<CoffeePricePanelProps> = ({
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

  const handleApplyNyToSimulation = () => {
    onChangeBaseBagPriceBrl(Math.round(nyConversion.netBrlPerBag));
    setAppliedFeedback(true);
    setTimeout(() => setAppliedFeedback(false), 1800);
  };

  return (
    <div className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#6F3E2C]">
            Referência de Mercado · CEPEA / CONAB / Bolsa de NY
          </p>
          <h3 className="mt-1 font-serif text-lg sm:text-xl font-bold text-[#1B4332]">
            Formação de Preço da Saca (60 kg)
          </h3>
        </div>

        {/* Official External Quote Links */}
        <div className="flex flex-wrap gap-2">
          {REFERENCE_LINKS.map((link) => (
            <a
              key={link.source}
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
              Espécie / Tipo de Café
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
                    {COFFEE_TYPES_META[id].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10">
            <label htmlFor="base-bag-price-brl" className="block text-xs font-semibold text-[#6F3E2C]">
              Preço Base Convencional na Simulação (R$/saca 60 kg)
            </label>
            <input
              id="base-bag-price-brl"
              data-testid="base-bag-price-input"
              type="number"
              min={200}
              max={10000}
              step={10}
              value={baseBagPriceBrl}
              onChange={(e) => onChangeBaseBagPriceBrl(Math.max(100, Number(e.target.value) || 100))}
              className="mt-1.5 w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-lg font-bold text-[#1B4332] tabular-nums"
            />
            <p className="mt-1.5 text-xs text-[#1F2937]/75 tabular-nums">
              Equivalente PTAX: <strong>{formatUSD(baseBagPriceBrl / usdBrl)}</strong>/saca ·{' '}
              <strong>{formatEUR(baseBagPriceBrl / eurBrl)}</strong>/saca
            </p>
          </div>
        </div>

        {/* Auxiliary NY "C" Converter */}
        <div className="lg:col-span-7 p-4 sm:p-5 rounded-xl bg-[#F9F8F6] border border-[#1F2937]/12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-bold text-[#1B4332] flex items-center gap-2">
              <Calculator className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>Converter Cotação Internacional (Bolsa de NY ¢/lb → R$/saca)</span>
            </p>
            <span className="text-[11px] font-medium text-[#1F2937]/70 tabular-nums">
              Fórmula: (¢/lb ÷ 100 × 132,276 + dif.) × PTAX
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="ny-cents-input" className="block text-xs font-semibold text-[#1F2937]">
                Cotação NY &ldquo;C&rdquo; (¢/lb — centavos de dólar)
              </label>
              <input
                id="ny-cents-input"
                data-testid="ny-cents-input"
                type="number"
                min={50}
                max={600}
                step={5}
                value={nyCentsPerLb}
                onChange={(e) => setNyCentsPerLb(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
            </div>

            <div>
              <label htmlFor="ny-diff-input" className="block text-xs font-semibold text-[#1F2937]">
                Diferencial / Deságio (US$/saca)
              </label>
              <input
                id="ny-diff-input"
                data-testid="ny-diff-input"
                type="number"
                min={-150}
                max={250}
                step={1}
                value={differentialUsdPerBag}
                onChange={(e) => setDifferentialUsdPerBag(Number(e.target.value) || 0)}
                className="mt-1 w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#1F2937]/20 bg-white text-sm font-bold text-[#1B4332] tabular-nums"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-[#1F2937]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold text-[#6F3E2C]">
                Valor Líquido Calculado da Saca (60 kg)
              </p>
              <p
                data-testid="ny-converted-brl"
                className="text-lg font-bold text-[#1B4332] tabular-nums"
              >
                {formatBRL(nyConversion.netBrlPerBag)}
              </p>
              <p className="text-xs text-[#1F2937]/75 tabular-nums">
                {formatUSD(nyConversion.netUsdPerBag)} · {formatEUR(nyConversion.netEurPerBag)}
              </p>
            </div>

            <button
              type="button"
              data-testid="apply-ny-price-btn"
              onClick={handleApplyNyToSimulation}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[44px] rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer"
            >
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{appliedFeedback ? 'Preço Aplicado!' : 'Aplicar na Simulação'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
