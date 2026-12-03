import type { Locale } from '../i18n/translations';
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

interface SummaryLabels {
  profileLine: string;
  simPrefix: string;
  area: string;
  cutoff: string;
  recommendation: string;
  estTimeline: string;
  eudrAlert: string;
  calcPrefix: string;
  bagsPerHa: string;
  bagShort: string;
  coop: string;
  yes: string;
  no: string;
  roiScenario: string;
  over: string;
  payback: string;
  gain5yr: string;
}

const SUMMARY_LABELS: Record<Locale, SummaryLabels> = {
  pt: {
    profileLine: 'Perfil selecionado no Guia:',
    simPrefix: 'Simulador — Perfil:',
    area: 'Área:',
    cutoff: 'Corte 2020:',
    recommendation: 'Recomendação do Simulador:',
    estTimeline: 'Prazo est.:',
    eudrAlert: ' [ALERTA EUDR]',
    calcPrefix: 'Calculadora ROI —',
    bagsPerHa: 'sc/ha',
    bagShort: 'sc',
    coop: 'Coop:',
    yes: 'Sim',
    no: 'Não',
    roiScenario: 'Cenário ROI:',
    over: 'sobre',
    payback: 'Payback:',
    gain5yr: 'Ganho 5 anos:',
  },
  en: {
    profileLine: 'Selected profile in Guide:',
    simPrefix: 'Simulator — Profile:',
    area: 'Area:',
    cutoff: '2020 Cutoff:',
    recommendation: 'Simulator Recommendation:',
    estTimeline: 'Est. timeline:',
    eudrAlert: ' [EUDR ALERT]',
    calcPrefix: 'ROI Calculator —',
    bagsPerHa: 'bags/ha',
    bagShort: 'bag',
    coop: 'Co-op:',
    yes: 'Yes',
    no: 'No',
    roiScenario: 'ROI Scenario:',
    over: 'on',
    payback: 'Payback:',
    gain5yr: '5-yr Gain:',
  },
  fr: {
    profileLine: 'Profil sélectionné dans le Guide :',
    simPrefix: 'Simulateur — Profil :',
    area: 'Surface :',
    cutoff: 'Seuil 2020 :',
    recommendation: 'Recommandation du Simulateur :',
    estTimeline: 'Délai est. :',
    eudrAlert: ' [ALERTE RDUE]',
    calcPrefix: 'Calculateur ROI —',
    bagsPerHa: 'sacs/ha',
    bagShort: 'sac',
    coop: 'Coop :',
    yes: 'Oui',
    no: 'Non',
    roiScenario: 'Scénario ROI :',
    over: 'sur',
    payback: 'Retour :',
    gain5yr: 'Gain 5 ans :',
  },
  de: {
    profileLine: 'Ausgewähltes Profil im Leitfaden:',
    simPrefix: 'Simulator — Profil:',
    area: 'Fläche:',
    cutoff: 'Stichtag 2020:',
    recommendation: 'Simulator-Empfehlung:',
    estTimeline: 'Gesch. Dauer:',
    eudrAlert: ' [EUDR-WARNUNG]',
    calcPrefix: 'ROI-Rechner —',
    bagsPerHa: 'Säcke/ha',
    bagShort: 'Sack',
    coop: 'Koop.:',
    yes: 'Ja',
    no: 'Nein',
    roiScenario: 'ROI-Szenario:',
    over: 'auf',
    payback: 'Amortisation:',
    gain5yr: '5-Jahres-Gewinn:',
  },
  es: {
    profileLine: 'Perfil seleccionado en la Guía:',
    simPrefix: 'Simulador — Perfil:',
    area: 'Área:',
    cutoff: 'Corte 2020:',
    recommendation: 'Recomendación del Simulador:',
    estTimeline: 'Plazo est.:',
    eudrAlert: ' [ALERTA EUDR]',
    calcPrefix: 'Calculadora ROI —',
    bagsPerHa: 'sacos/ha',
    bagShort: 'saco',
    coop: 'Coop:',
    yes: 'Sí',
    no: 'No',
    roiScenario: 'Escenario ROI:',
    over: 'sobre',
    payback: 'Payback:',
    gain5yr: 'Ganancia 5 años:',
  },
  it: {
    profileLine: 'Profilo selezionato nella Guida:',
    simPrefix: 'Simulatore — Profilo:',
    area: 'Area:',
    cutoff: 'Taglio 2020:',
    recommendation: 'Raccomandazione del Simulatore:',
    estTimeline: 'Tempo stim.:',
    eudrAlert: ' [ALLERTA EUDR]',
    calcPrefix: 'Calcolatore ROI —',
    bagsPerHa: 'sacchi/ha',
    bagShort: 'sacco',
    coop: 'Coop:',
    yes: 'Sì',
    no: 'No',
    roiScenario: 'Scenario ROI:',
    over: 'su',
    payback: 'Payback:',
    gain5yr: 'Guadagno 5 anni:',
  },
};

export function buildConsultationSummaryText(
  ctx: ConsultationContextData,
  locale: Locale = 'pt',
): string {
  const lbl = SUMMARY_LABELS[locale] ?? SUMMARY_LABELS.pt;
  const lines: string[] = [`${lbl.profileLine} ${ctx.activeProfileHome}`];

  if (ctx.simulator) {
    lines.push(
      `${lbl.simPrefix} ${ctx.simulator.profileLabel} | ${lbl.area} ${ctx.simulator.areaLabel} | ${lbl.cutoff} ${ctx.simulator.deforestationLabel}`,
      `${lbl.recommendation} ${ctx.simulator.recommendedSeal} (${lbl.estTimeline} ${ctx.simulator.estimatedTimeLabel})${ctx.simulator.eudrBlocked ? lbl.eudrAlert : ''}`,
    );
  }

  if (ctx.roi) {
    lines.push(
      `${lbl.calcPrefix} ${ctx.roi.coffeeTypeLabel}, ${ctx.roi.areaHa} ha × ${ctx.roi.productivityBagsPerHa} ${lbl.bagsPerHa}, ${lbl.coop} ${ctx.roi.hasCooperative ? lbl.yes : lbl.no}`,
      `${lbl.roiScenario} ${ctx.roi.scenarioLabel} (+${ctx.roi.effectivePremiumPercent}% ${lbl.over} ${formatBRL(ctx.roi.baseBagPriceBrl, 0, locale)}/${lbl.bagShort}) | ${lbl.payback} ${ctx.roi.paybackLabel} | ${lbl.gain5yr} ${formatBRL(ctx.roi.fiveYearIncrementalGainBrl, 0, locale)}`,
    );
  }

  return lines.join('\n');
}
