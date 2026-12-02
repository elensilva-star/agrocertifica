import { formatBRL } from './fairTradeMath';

export interface SimulatorContextSnapshot {
  profileLabel: string;
  areaLabel: string;
  deforestationLabel: string;
  inputsLabel: string;
  recommendedSeal: string;
  eudrBlocked: boolean;
  estimatedTimeLabel: string;
}

export interface RoiContextSnapshot {
  coffeeTypeLabel: string;
  areaHa: number;
  productivityBagsPerHa: number;
  hasCooperative: boolean;
  scenarioLabel: string;
  baseBagPriceBrl: number;
  effectivePremiumPercent: number;
  paybackLabel: string;
  fiveYearIncrementalGainBrl: number;
}

export interface ConsultationContextData {
  activeProfileHome: string;
  simulator?: SimulatorContextSnapshot;
  roi?: RoiContextSnapshot;
}

export function buildConsultationSummaryText(ctx: ConsultationContextData): string {
  const lines: string[] = [
    `Perfil selecionado no Guia: ${ctx.activeProfileHome}`,
  ];

  if (ctx.simulator) {
    lines.push(
      `Simulador — Perfil: ${ctx.simulator.profileLabel} | Área: ${ctx.simulator.areaLabel} | Corte 2020: ${ctx.simulator.deforestationLabel}`,
      `Recomendação do Simulador: ${ctx.simulator.recommendedSeal} (Prazo est.: ${ctx.simulator.estimatedTimeLabel})${ctx.simulator.eudrBlocked ? ' [ALERTA EUDR]' : ''}`,
    );
  }

  if (ctx.roi) {
    lines.push(
      `Calculadora ROI — ${ctx.roi.coffeeTypeLabel}, ${ctx.roi.areaHa} ha × ${ctx.roi.productivityBagsPerHa} sc/ha, Coop: ${ctx.roi.hasCooperative ? 'Sim' : 'Não'}`,
      `Cenário ROI: ${ctx.roi.scenarioLabel} (+${ctx.roi.effectivePremiumPercent}% sobre ${formatBRL(ctx.roi.baseBagPriceBrl, 0)}/sc) | Payback: ${ctx.roi.paybackLabel} | Ganho 5 anos: ${formatBRL(ctx.roi.fiveYearIncrementalGainBrl, 0)}`,
    );
  }

  return lines.join('\n');
}
