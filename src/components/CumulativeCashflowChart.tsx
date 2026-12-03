import React, { useState } from 'react';
import { CALC_I18N } from '../i18n/simulatorAndCalcI18n';
import type { Locale } from '../i18n/translations';
import { formatBRL } from '../utils/fairTradeMath';
import type { YearlyCashflowPoint } from '../utils/roiCalculator';

interface CumulativeCashflowChartProps {
  locale?: Locale;
  data: YearlyCashflowPoint[];
  scenarioLabel: string;
  isOrganic: boolean;
  premiumPercent?: number;
}

export const CumulativeCashflowChart: React.FC<CumulativeCashflowChartProps> = ({
  locale = 'pt',
  data,
  scenarioLabel,
  isOrganic,
  premiumPercent = 25,
}) => {
  const [selectedYear, setSelectedYear] = useState<number>(5);
  const t = CALC_I18N[locale].chart;

  const width = 680;
  const height = 270;
  const padLeft = 86;
  const padRight = 28;
  const padTop = 26;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const allValues = data.flatMap((d) => [
    d.conventionalCumulativeBrl,
    d.certifiedCumulativeBrl,
  ]);
  const rawMin = Math.min(0, ...allValues);
  const rawMax = Math.max(1000, ...allValues);
  const range = Math.max(rawMax - rawMin, 1);

  const xPos = (index: number) =>
    padLeft + (index / Math.max(1, data.length - 1)) * plotW;
  const yPos = (value: number) =>
    padTop + ((rawMax - value) / range) * plotH;

  const convPath = data
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${xPos(idx).toFixed(1)} ${yPos(pt.conventionalCumulativeBrl).toFixed(1)}`,
    )
    .join(' ');

  const certPath = data
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${xPos(idx).toFixed(1)} ${yPos(pt.certifiedCumulativeBrl).toFixed(1)}`,
    )
    .join(' ');

  const zeroY = yPos(0);
  const yTicks = [rawMax, rawMax * 0.5, 0].filter(
    (v, idx, arr) => arr.findIndex((x) => Math.abs(x - v) < 1) === idx,
  );
  if (rawMin < -100) yTicks.push(rawMin);

  const activePoint = data.find((d) => d.year === selectedYear) ?? data[data.length - 1];

  const formatCompactBRL = (val: number) => {
    const abs = Math.abs(val);
    const sign = val < 0 ? '-' : '';
    const dec = locale === 'en' ? '.' : ',';
    if (abs >= 1_000_000) {
      return `${sign}R$ ${(abs / 1_000_000).toFixed(1).replace('.', dec)}M`;
    }
    if (abs >= 1_000) {
      return `${sign}R$ ${Math.round(abs / 1_000)} ${t.compactThousandSuffix}`;
    }
    return `${sign}R$ ${Math.round(abs)}`;
  };

  return (
    <div
      data-testid="cashflow-chart-card"
      className="bg-white rounded-xl border border-[#1F2937]/12 p-5 sm:p-6 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h4 className="font-serif text-lg font-bold text-[#1B4332]">{t.title}</h4>
          <p className="text-xs text-[#1F2937]/75">
            {isOrganic
              ? t.organicSub.replace('{pct}', String(premiumPercent))
              : t.regularSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold shrink-0">
          <span className="inline-flex items-center gap-1.5 text-[#1B4332]">
            <span className="w-3.5 h-1 bg-[#1B4332] rounded-full inline-block" aria-hidden="true" />
            <span>{scenarioLabel}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#6F3E2C]">
            <span
              className="w-3.5 h-0.5 border-t-2 border-dashed border-[#6F3E2C] inline-block"
              aria-hidden="true"
            />
            <span>{t.conventionalLegend}</span>
          </span>
        </div>
      </div>

      {/* Responsive SVG Chart */}
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={t.ariaLabel}
          className="w-full h-auto min-w-[420px]"
        >
          {/* Organic transition zone shading for Years 1-2 */}
          {isOrganic && (
            <rect
              x={padLeft}
              y={padTop}
              width={xPos(1) - padLeft}
              height={plotH}
              fill="#B45309"
              fillOpacity="0.06"
            />
          )}

          {/* Horizontal Grid Lines & Y-Axis Labels */}
          {yTicks.map((tick) => {
            const y = yPos(tick);
            const isZero = Math.abs(tick) < 1;
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={width - padRight}
                  y2={y}
                  stroke="#1F2937"
                  strokeOpacity={isZero ? 0.35 : 0.1}
                  strokeDasharray={isZero ? undefined : '4 4'}
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#1F2937]/70 text-[11px] font-medium tabular-nums"
                >
                  {formatCompactBRL(tick)}
                </text>
              </g>
            );
          })}

          {/* Baseline zero line */}
          {zeroY >= padTop && zeroY <= padTop + plotH && (
            <line
              x1={padLeft}
              y1={zeroY}
              x2={width - padRight}
              y2={zeroY}
              stroke="#1F2937"
              strokeOpacity="0.3"
            />
          )}

          {/* Conventional Dashed Line */}
          <path
            d={convPath}
            fill="none"
            stroke="#6F3E2C"
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />

          {/* Certified Solid Line */}
          <path d={certPath} fill="none" stroke="#1B4332" strokeWidth="3" />

          {/* Interactive Year Points & X Labels */}
          {data.map((pt, idx) => {
            const cx = xPos(idx);
            const cyConv = yPos(pt.conventionalCumulativeBrl);
            const cyCert = yPos(pt.certifiedCumulativeBrl);
            const isSelected = pt.year === selectedYear;

            return (
              <g
                key={pt.year}
                className="cursor-pointer"
                onClick={() => setSelectedYear(pt.year)}
                onMouseEnter={() => setSelectedYear(pt.year)}
              >
                {isSelected && (
                  <line
                    x1={cx}
                    y1={padTop}
                    x2={cx}
                    y2={padTop + plotH}
                    stroke="#D97706"
                    strokeOpacity="0.45"
                    strokeWidth="1.5"
                  />
                )}
                <circle
                  cx={cx}
                  cy={cyConv}
                  r={isSelected ? 5 : 4}
                  fill="#FFFFFF"
                  stroke="#6F3E2C"
                  strokeWidth="2"
                />
                <circle
                  cx={cx}
                  cy={cyCert}
                  r={isSelected ? 6 : 4.5}
                  fill={isSelected ? '#D97706' : '#1B4332'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={height - 14}
                  textAnchor="middle"
                  className={`text-[12px] tabular-nums ${
                    isSelected ? 'fill-[#1B4332] font-bold' : 'fill-[#1F2937]/75 font-medium'
                  }`}
                >
                  {pt.yearLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Year Inspection Strip */}
      {activePoint && (
        <div className="p-3.5 rounded-lg bg-[#F9F8F6] border border-[#1F2937]/10 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-[#6F3E2C] font-semibold">{activePoint.yearLabel}</p>
            <p className="mt-0.5 font-medium text-[#1F2937]">{activePoint.phaseLabel}</p>
          </div>
          <div>
            <p className="text-[#1F2937]/70">{t.convCumLabel}</p>
            <p className="mt-0.5 font-bold text-[#6F3E2C] tabular-nums">
              {formatBRL(activePoint.conventionalCumulativeBrl, 0, locale)}
            </p>
          </div>
          <div>
            <p className="text-[#1F2937]/70">
              {t.certCumPrefix} {scenarioLabel}
            </p>
            <p className="mt-0.5 font-bold text-[#1B4332] tabular-nums">
              {formatBRL(activePoint.certifiedCumulativeBrl, 0, locale)}
            </p>
          </div>
          <div>
            <p className="text-[#1F2937]/70">{t.diffCumLabel}</p>
            <p
              className={`mt-0.5 font-bold tabular-nums ${
                activePoint.incrementalCumulativeBrl >= 0 ? 'text-[#15803D]' : 'text-[#B91C1C]'
              }`}
            >
              {activePoint.incrementalCumulativeBrl >= 0 ? '+' : ''}
              {formatBRL(activePoint.incrementalCumulativeBrl, 0, locale)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
