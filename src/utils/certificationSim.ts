import type { Locale } from '../i18n/translations';
import { SIM_DIAGNOSTIC_I18N } from '../i18n/simDiagnosticI18n';

export type OrganizationType = 'spo_coop' | 'spo_assoc' | 'hired_estate';

export interface CertificationSimInput {
  organizationType: OrganizationType;
  memberCount: number;
  avgCoffeeAreaHa: number;
  annualExportBags: number;
  hasInternalControlSystem: boolean;
  hasDemocraticStatute: boolean;
}

export type EligibilityStatus = 'eligible' | 'needs_prep' | 'ineligible';

export interface CertificationSimResult {
  eligibility: EligibilityStatus;
  eligibilityLabel: string;
  eligibilityReason: string;
  estimatedMonthsMin: number;
  estimatedMonthsMax: number;
  estimatedAnnualFeeUsd: number;
  estimatedInitialPrepUsd: number;
  breakevenBags: number;
  projectedAnnualPremiumUsd: number;
  estimatedFirstYearRoiPercent: number;
  roadmapSteps: { step: string; title: string; detail: string }[];
}

const PREMIUM_USD_PER_BAG_60KG = 26.45547; // US$ 0.20/lb * 132.277357 lb

export function simulateCertification(input: CertificationSimInput): CertificationSimResult {
  const members = Math.max(1, Math.round(Number.isFinite(input.memberCount) ? input.memberCount : 1));
  const areaHa = Math.max(0.5, Number.isFinite(input.avgCoffeeAreaHa) ? input.avgCoffeeAreaHa : 1);
  const bags = Math.max(1, Math.round(Number.isFinite(input.annualExportBags) ? input.annualExportBags : 1));

  let baseFeeUsd = 2150;
  if (members > 500) {
    baseFeeUsd = 4600;
  } else if (members > 150) {
    baseFeeUsd = 3450;
  } else if (members > 50) {
    baseFeeUsd = 2750;
  }

  const auditTravelAllowanceUsd = members > 150 ? 950 : 650;
  const estimatedAnnualFeeUsd = baseFeeUsd + auditTravelAllowanceUsd;

  const missingSystemsCount =
    (input.hasInternalControlSystem ? 0 : 1) + (input.hasDemocraticStatute ? 0 : 1);
  const estimatedInitialPrepUsd = missingSystemsCount * 1200;

  const totalFirstYearCostUsd = estimatedAnnualFeeUsd + estimatedInitialPrepUsd;
  const breakevenBags = Math.ceil(totalFirstYearCostUsd / PREMIUM_USD_PER_BAG_60KG);
  const projectedAnnualPremiumUsd = bags * PREMIUM_USD_PER_BAG_60KG;
  const estimatedFirstYearRoiPercent =
    totalFirstYearCostUsd > 0
      ? ((projectedAnnualPremiumUsd - totalFirstYearCostUsd) / totalFirstYearCostUsd) * 100
      : 0;

  let eligibility: EligibilityStatus = 'eligible';
  let eligibilityLabel = 'Elegível (Padrão SPO Café)';
  let eligibilityReason =
    'A organização atende ao perfil de Pequenos Produtores (SPO) exigido para certificação de café Fairtrade.';
  let estimatedMonthsMin = 6;
  let estimatedMonthsMax = 9;

  if (input.organizationType === 'hired_estate') {
    eligibility = 'ineligible';
    eligibilityLabel = 'Incompatível com Padrão SPO';
    eligibilityReason =
      'Para café, a certificação Fairtrade International exige Organização de Pequenos Produtores (SPO) com gestão democrática; fazendas individuais com mão de obra contratada não são elegíveis no escopo café.';
    estimatedMonthsMin = 0;
    estimatedMonthsMax = 0;
  } else if (areaHa > 30) {
    eligibility = 'needs_prep';
    eligibilityLabel = 'Requer Validação de Enquadramento';
    eligibilityReason =
      'A média por associado ultrapassa 30 ha. É obrigatório comprovar que pelo menos 50% dos membros são pequenos produtores familiares sem mão de obra permanente dominante.';
    estimatedMonthsMin = 9;
    estimatedMonthsMax = 14;
  } else if (!input.hasInternalControlSystem || !input.hasDemocraticStatute) {
    eligibility = 'needs_prep';
    eligibilityLabel = 'Requer Adequação Pré-Auditoria';
    eligibilityReason =
      'Antes de protocolar o pedido na FLOCERT, é necessário formalizar o Estatuto Democrático em assembleia e implantar o Sistema de Controle Interno (SCI).';
    estimatedMonthsMin = 8;
    estimatedMonthsMax = 12;
  }

  const roadmapSteps = [
    {
      step: '01',
      title: 'Pré-Cadastro & Estatuto',
      detail: input.hasDemocraticStatute
        ? 'Estatuto democrático validado; preparar lista atualizada de sócios e talhões.'
        : 'Revisar estatuto garantindo voto igualitário e eleição da diretoria em assembleia.',
    },
    {
      step: '02',
      title: 'Implantação do SCI & Lista PML',
      detail: input.hasInternalControlSystem
        ? 'Realizar inspeção interna prévia nas propriedades e validar inventário de defensivos.'
        : 'Estruturar Sistema de Controle Interno (SCI), fichas de campo e banimento da Lista Proibida.',
    },
    {
      step: '03',
      title: 'Solicitação FLOCERT & Auditoria',
      detail: `Protocolar solicitação e receber auditoria presencial amostral (custo estimado: US$ ${estimatedAnnualFeeUsd.toLocaleString('pt-BR')}).`,
    },
    {
      step: '04',
      title: 'Resolução de Não Conformidades & Selo',
      detail: 'Sanar eventuais desvios em até 30–60 dias para emissão da Permissão para Comércio Fair Trade.',
    },
  ];

  return {
    eligibility,
    eligibilityLabel,
    eligibilityReason,
    estimatedMonthsMin,
    estimatedMonthsMax,
    estimatedAnnualFeeUsd,
    estimatedInitialPrepUsd,
    breakevenBags,
    projectedAnnualPremiumUsd,
    estimatedFirstYearRoiPercent,
    roadmapSteps,
  };
}

// --- 6-Question Interactive Certification & EUDR Diagnostic Wizard ---

export type WizardProfile = 'individual_family' | 'individual_hired' | 'cooperative';
export type WizardArea = 'up_to_4ha' | '4_to_50ha' | 'over_50ha';
export type WizardDeforestation = 'pre_2020' | 'post_2020';
export type WizardGeoType = 'single_point' | 'polygon_geojson' | 'no_geo';
export type WizardInputs = 'synthetic_mip' | 'organic_transition';
export type WizardOrganicIntent = 'none' | 'transition_2_3y' | 'immediate_no_transition';
export type WizardPostHarvest = 'complete' | 'partial' | 'basic_ground';
export type WizardSalesChannel = 'via_coop' | 'trading' | 'direct_export' | 'non_eu';
export type WizardDesiredSeal = 'recommended' | 'fairtrade' | 'rainforest_4c' | 'organic_eu';

export interface WizardAnswers {
  profile: WizardProfile;
  area: WizardArea;
  deforestation: WizardDeforestation;
  geoType?: WizardGeoType;
  inputs: WizardInputs;
  organicIntent?: WizardOrganicIntent;
  postHarvest: WizardPostHarvest;
  salesChannel: WizardSalesChannel;
  desiredSeal?: WizardDesiredSeal;
}

export interface WizardConflict {
  id:
    | 'fairtrade_hired_estate'
    | 'eudr_post2020_eu'
    | 'organic_synthetic_immediate'
    | 'eudr_area_over4ha_single_point';
  title: string;
  message: string;
  affectedSteps: number[];
}

export type WizardAlertSeverity = 'critical' | 'warning' | 'success' | 'info';

export interface WizardAlert {
  id: string;
  severity: WizardAlertSeverity;
  title: string;
  message: string;
}

export interface WizardDiagnosticResult {
  eudrBlocked: boolean;
  fairtradeBlocked: boolean;
  recommendedSeal: string;
  secondarySeals: string[];
  headlineSummary: string;
  estimatedTimeLabel: string;
  investmentLevel: 'Baixo' | 'Moderado' | 'Elevado';
  investmentSummary: string;
  eudrGeoRequirement: string;
  alerts: WizardAlert[];
  actionSteps: string[];
}

export function isWizardComplete(answers: Partial<WizardAnswers>): answers is WizardAnswers {
  return Boolean(
    answers.profile &&
      answers.area &&
      answers.deforestation &&
      answers.geoType &&
      answers.inputs &&
      answers.organicIntent &&
      answers.postHarvest &&
      answers.salesChannel &&
      answers.desiredSeal,
  );
}

export function detectWizardConflicts(
  answers: Partial<WizardAnswers>,
  locale: Locale = 'pt',
): WizardConflict[] {
  const txt = SIM_DIAGNOSTIC_I18N[locale].conflicts;
  const conflicts: WizardConflict[] = [];

  // (a) Fazenda Individual Patronal + Fairtrade
  if (answers.profile === 'individual_hired' && answers.desiredSeal === 'fairtrade') {
    conflicts.push({
      id: 'fairtrade_hired_estate',
      title: txt.fairtradeHiredTitle,
      message: txt.fairtradeHiredMsg,
      affectedSteps: [1, 6],
    });
  }

  // (b) Desmatamento pós-31/12/2020 + Exportação para União Europeia
  const isEuChannel =
    answers.salesChannel === 'via_coop' ||
    answers.salesChannel === 'trading' ||
    answers.salesChannel === 'direct_export';
  if (answers.deforestation === 'post_2020' && isEuChannel) {
    conflicts.push({
      id: 'eudr_post2020_eu',
      title: txt.eudrEuTitle,
      message: txt.eudrEuMsg,
      affectedSteps: [3, 6],
    });
  }

  // (c) Defensivos químicos sintéticos + Certificação Orgânica imediata sem transição
  if (
    answers.inputs === 'synthetic_mip' &&
    answers.organicIntent === 'immediate_no_transition'
  ) {
    conflicts.push({
      id: 'organic_synthetic_immediate',
      title: txt.organicImmediateTitle,
      message: txt.organicImmediateMsg,
      affectedSteps: [4],
    });
  }

  // (d) Área > 4 ha + Apenas 1 ponto GPS central (exige polígono GeoJSON/KML)
  if (
    (answers.area === '4_to_50ha' || answers.area === 'over_50ha') &&
    answers.geoType === 'single_point'
  ) {
    conflicts.push({
      id: 'eudr_area_over4ha_single_point',
      title: txt.areaOver4haPointTitle,
      message: txt.areaOver4haPointMsg,
      affectedSteps: [2, 3],
    });
  }

  return conflicts;
}

export function evaluateCertificationWizard(
  answers: WizardAnswers,
  locale: Locale = 'pt',
): WizardDiagnosticResult {
  const txt = SIM_DIAGNOSTIC_I18N[locale];
  const isNonEu = answers.salesChannel === 'non_eu';
  const eudrBlocked = answers.deforestation === 'post_2020' && !isNonEu;
  const fairtradeBlocked = answers.profile === 'individual_hired';
  const wantsOrganic =
    answers.inputs === 'organic_transition' ||
    answers.organicIntent === 'transition_2_3y' ||
    answers.desiredSeal === 'organic_eu';

  const eudrGeoRequirement = answers.area === 'up_to_4ha' ? txt.geoSmall : txt.geoLarge;

  const alerts: WizardAlert[] = [];

  if (isNonEu) {
    alerts.push({
      id: 'non-eu-channel',
      severity: 'info',
      title: txt.alerts.nonEuTitle,
      message: txt.alerts.nonEuMsg,
    });
  } else if (eudrBlocked) {
    alerts.push({
      id: 'eudr-block',
      severity: 'critical',
      title: txt.alerts.eudrBlockTitle,
      message: txt.alerts.eudrBlockMsg,
    });
  } else {
    alerts.push({
      id: 'eudr-ok',
      severity: 'success',
      title: txt.alerts.eudrOkTitle,
      message: `${eudrGeoRequirement} ${txt.alerts.eudrOkSuffix}`,
    });
  }

  if (fairtradeBlocked) {
    alerts.push({
      id: 'fairtrade-block',
      severity: 'warning',
      title: txt.alerts.ftBlockedTitle,
      message: txt.alerts.ftBlockedMsg,
    });
  } else if (answers.profile === 'individual_family' && answers.salesChannel !== 'via_coop') {
    alerts.push({
      id: 'fairtrade-coop-req',
      severity: 'info',
      title: txt.alerts.ftCoopReqTitle,
      message: txt.alerts.ftCoopReqMsg,
    });
  }

  if (wantsOrganic) {
    alerts.push({
      id: 'organic-dual',
      severity: 'info',
      title: txt.alerts.organicDualTitle,
      message: txt.alerts.organicDualMsg,
    });
  }

  if (answers.postHarvest === 'basic_ground') {
    alerts.push({
      id: 'ota-risk',
      severity: 'warning',
      title: txt.alerts.otaRiskTitle,
      message: txt.alerts.otaRiskMsg,
    });
  } else if (answers.postHarvest === 'partial') {
    alerts.push({
      id: 'postharvest-upgrade',
      severity: 'info',
      title: txt.alerts.postHarvestUpgradeTitle,
      message: txt.alerts.postHarvestUpgradeMsg,
    });
  }

  // Primary Seal & Secondary Recommendations
  let recommendedSeal = '';
  const secondarySeals: string[] = [];
  let headlineSummary = '';

  if (eudrBlocked) {
    recommendedSeal = txt.seals.eudrBlockedSeal;
    secondarySeals.push(txt.seals.eudrBlockedSec1);
    secondarySeals.push(txt.seals.eudrBlockedSec2);
    headlineSummary = txt.seals.eudrBlockedHeadline;
  } else if (isNonEu && !wantsOrganic) {
    recommendedSeal = txt.seals.nonEuSeal;
    secondarySeals.push(txt.seals.nonEuSec);
    headlineSummary = txt.seals.nonEuHeadline;
  } else if (answers.profile === 'cooperative') {
    if (answers.desiredSeal === 'rainforest_4c' && !wantsOrganic) {
      recommendedSeal = txt.seals.coopSec1;
      secondarySeals.push(txt.seals.coopConvSeal);
      secondarySeals.push(txt.seals.coopSec2);
      headlineSummary = txt.seals.coopConvHeadline;
    } else {
      recommendedSeal = wantsOrganic ? txt.seals.coopOrgSeal : txt.seals.coopConvSeal;
      secondarySeals.push(txt.seals.coopSec1);
      secondarySeals.push(txt.seals.coopSec2);
      headlineSummary = wantsOrganic ? txt.seals.coopOrgHeadline : txt.seals.coopConvHeadline;
    }
  } else if (fairtradeBlocked) {
    if (wantsOrganic) {
      recommendedSeal = txt.seals.hiredOrgSeal;
      secondarySeals.push(txt.seals.coopSec2);
      secondarySeals.push(txt.seals.hiredOrgSec2);
      headlineSummary = txt.seals.hiredOrgHeadline;
    } else if (
      answers.area === 'over_50ha' ||
      answers.salesChannel === 'direct_export' ||
      answers.desiredSeal === 'rainforest_4c'
    ) {
      recommendedSeal = txt.seals.hiredLargeSeal;
      secondarySeals.push(txt.seals.coopSec2);
      secondarySeals.push(txt.seals.hiredLargeSec2);
      headlineSummary = txt.seals.hiredLargeHeadline;
    } else {
      recommendedSeal = txt.seals.hired4cSeal;
      secondarySeals.push(txt.seals.hired4cSec1);
      headlineSummary = txt.seals.hired4cHeadline;
    }
  } else {
    // Individual family grower
    if (answers.salesChannel === 'via_coop') {
      recommendedSeal = wantsOrganic ? txt.seals.famCoopOrgSeal : txt.seals.famCoopConvSeal;
      secondarySeals.push(txt.seals.coopSec1);
      headlineSummary = txt.seals.famCoopHeadline;
    } else {
      recommendedSeal = wantsOrganic ? txt.seals.famDirectOrgSeal : txt.seals.famDirectConvSeal;
      secondarySeals.push(txt.seals.famDirectSec);
      headlineSummary = txt.seals.famDirectHeadline;
    }
  }

  // Time & Investment estimation
  let estimatedTimeLabel = txt.times.base;
  let investmentLevel: 'Baixo' | 'Moderado' | 'Elevado' = 'Moderado';
  let investmentSummary = txt.invest.baseSummary;

  if (eudrBlocked) {
    estimatedTimeLabel = txt.times.blocked;
    investmentLevel = 'Elevado';
    investmentSummary = txt.invest.blockedSummary;
  } else if (wantsOrganic) {
    estimatedTimeLabel = txt.times.organic;
    investmentLevel = answers.postHarvest === 'complete' ? 'Moderado' : 'Elevado';
    investmentSummary = txt.invest.organicSummary;
  } else if (answers.postHarvest === 'basic_ground') {
    estimatedTimeLabel = txt.times.basicGround;
    investmentLevel = 'Elevado';
    investmentSummary = txt.invest.basicGroundSummary;
  } else if (answers.profile === 'individual_family' && answers.salesChannel === 'via_coop') {
    estimatedTimeLabel = txt.times.famCoop;
    investmentLevel = 'Baixo';
    investmentSummary = txt.invest.famCoopSummary;
  } else if (answers.area === 'over_50ha' || answers.salesChannel === 'direct_export') {
    estimatedTimeLabel = txt.times.largeDirect;
    investmentLevel = 'Moderado';
    investmentSummary = txt.invest.largeDirectSummary;
  }

  const actionSteps: string[] = [
    answers.area === 'up_to_4ha' ? txt.steps.gpsSmall : txt.steps.gpsLarge,
    wantsOrganic ? txt.steps.inputsOrg : txt.steps.inputsConv,
    answers.postHarvest === 'complete' ? txt.steps.phComplete : txt.steps.phIncomplete,
    answers.salesChannel === 'direct_export'
      ? txt.steps.salesDirect
      : answers.salesChannel === 'non_eu'
        ? txt.steps.salesNonEu
        : txt.steps.salesPartner,
  ];

  return {
    eudrBlocked,
    fairtradeBlocked,
    recommendedSeal,
    secondarySeals,
    headlineSummary,
    estimatedTimeLabel,
    investmentLevel,
    investmentSummary,
    eudrGeoRequirement,
    alerts,
    actionSteps,
  };
}
