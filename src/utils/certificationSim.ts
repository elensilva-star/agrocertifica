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

// --- Etapa 2: 6-Question Interactive Certification & EUDR Diagnostic Wizard ---

export type WizardProfile = 'individual_family' | 'individual_hired' | 'cooperative';
export type WizardArea = 'up_to_4ha' | '4_to_50ha' | 'over_50ha';
export type WizardDeforestation = 'pre_2020' | 'post_2020';
export type WizardInputs = 'synthetic_mip' | 'organic_transition';
export type WizardPostHarvest = 'complete' | 'partial' | 'basic_ground';
export type WizardSalesChannel = 'via_coop' | 'trading' | 'direct_export';

export interface WizardAnswers {
  profile: WizardProfile;
  area: WizardArea;
  deforestation: WizardDeforestation;
  inputs: WizardInputs;
  postHarvest: WizardPostHarvest;
  salesChannel: WizardSalesChannel;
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

export function evaluateCertificationWizard(answers: WizardAnswers): WizardDiagnosticResult {
  const eudrBlocked = answers.deforestation === 'post_2020';
  const fairtradeBlocked = answers.profile === 'individual_hired';
  const wantsOrganic = answers.inputs === 'organic_transition';

  const eudrGeoRequirement =
    answers.area === 'up_to_4ha'
      ? 'Ponto único de GPS (1 coordenada lat/lon com 6 casas decimais) permitido pelo EUDR para talhões ≤ 4 ha.'
      : 'Polígono perimetral completo obrigatório (formato GeoJSON WGS 84) delimitando cada talhão acima de 4 ha.';

  const alerts: WizardAlert[] = [];

  if (eudrBlocked) {
    alerts.push({
      id: 'eudr-block',
      severity: 'critical',
      title: 'Alerta Crítico de Bloqueio EUDR (Reg. UE 2023/1115)',
      message:
        'Café oriundo de áreas abertas ou desmatadas após 31/12/2020 é legalmente proibido na União Europeia, independentemente de possuir autorização ambiental no Brasil (CAR/ASV). Segregue imediatamente talhões consolidados antes de 2020 ou direcione esse lote para outros mercados.',
    });
  } else {
    alerts.push({
      id: 'eudr-ok',
      severity: 'success',
      title: 'Elegível ao Corte Desmatamento Zero (Pré-31/12/2020)',
      message: `${eudrGeoRequirement} Mantenha o recibo do CAR atualizado para gerar a Declaração de Devida Diligência (DDS) no portal TRACES.`,
    });
  }

  if (fairtradeBlocked) {
    alerts.push({
      id: 'fairtrade-block',
      severity: 'warning',
      title: 'Fairtrade Indisponível para Fazenda Individual Patronal',
      message:
        'Para a cultura do café, a norma Fairtrade International aplica-se exclusivamente a Organizações de Pequenos Produtores (SPO) com gestão democrática. Recomendamos focar em Rainforest Alliance ou 4C, que aceitam propriedades patronais individuais.',
    });
  } else if (answers.profile === 'individual_family' && answers.salesChannel !== 'via_coop') {
    alerts.push({
      id: 'fairtrade-coop-req',
      severity: 'info',
      title: 'Acesso ao Fairtrade exige Venda via Cooperativa/Associação',
      message:
        'Produtores familiares individuais não são auditados isoladamente pelo selo Fairtrade; para acessar o piso de US$ 1,80/lb e o Prêmio Social, comercialize os lotes por meio de uma cooperativa certificada SPO.',
    });
  }

  if (wantsOrganic) {
    alerts.push({
      id: 'organic-dual',
      severity: 'info',
      title: 'Dupla Certificação & Período de Conversão Orgânica (24 a 36 meses)',
      message:
        'Como não há acordo de equivalência orgânica entre Brasil (SisOrg) e União Europeia, é necessária auditoria direta no Regulamento (UE) 2018/848 (em dupla certificação com Fairtrade ou Rainforest) e emissão do COI no TRACES. Lavouras perenes exigem 2 a 3 anos de conversão livre de sintéticos.',
    });
  }

  if (answers.postHarvest === 'basic_ground') {
    alerts.push({
      id: 'ota-risk',
      severity: 'warning',
      title: 'Risco Alto de Ocratoxina A (OTA) & Contaminação Cruzada',
      message:
        'Secagem em terreiro de chão e ausência de tulhas separadas elevam o risco de ultrapassar o teto europeu de 3,0 µg/kg de Ocratoxina A e inviabilizam a rastreabilidade exigida pelas auditorias.',
    });
  } else if (answers.postHarvest === 'partial') {
    alerts.push({
      id: 'postharvest-upgrade',
      severity: 'info',
      title: 'Ajuste Necessário em Segregação Física',
      message:
        'Antes da auditoria externa, implante sinalização fixa em moegas, secadores e tulhas e garanta registro calibrado de umidade (11,0% – 12,0%).',
    });
  }

  // Primary Seal & Secondary Recommendations
  let recommendedSeal = '';
  const secondarySeals: string[] = [];
  let headlineSummary = '';

  if (eudrBlocked) {
    recommendedSeal = 'Bloqueio na União Europeia (Exige Segregação de Talhões)';
    secondarySeals.push('Auditoria Fundiária Pré-2020');
    secondarySeals.push('Mercado Interno / Destinos Não-UE');
    headlineSummary =
      'A propriedade possui impedimento regulatório para embarque à União Europeia caso inclua café de áreas abertas após 31/12/2020. Isole exclusivamente talhões consolidados pré-2020 antes de contratar qualquer selo.';
  } else if (answers.profile === 'cooperative') {
    recommendedSeal = wantsOrganic
      ? 'Dupla Certificação: Fairtrade (SPO) + Orgânico UE (Reg. 2018/848)'
      : 'Fairtrade International (Padrão SPO) + Pacote EUDR TRACES';
    secondarySeals.push('Rainforest Alliance (Grupo)');
    secondarySeals.push('4C Services');
    headlineSummary = wantsOrganic
      ? 'Cenário de maior valor agregado na Europa: combina o piso Fairtrade (+US$ 0,20/lb Prêmio Social) com o Diferencial Orgânico (+US$ 0,30/lb) auditado sob o Reg. (UE) 2018/848.'
      : 'Perfil ideal para o selo Fairtrade SPO: permite proteger a margem da cooperativa com preço mínimo FOB, captar o Prêmio Social coletivo e consolidar as coordenadas EUDR dos cooperados.';
  } else if (fairtradeBlocked) {
    if (wantsOrganic) {
      recommendedSeal = 'Dupla Certificação: Rainforest Alliance + Orgânico UE (Reg. 2018/848)';
      secondarySeals.push('4C Services');
      secondarySeals.push('Certificado EUDR Verificado');
      headlineSummary =
        'Como fazenda patronal individual não acessa Fairtrade no café, a combinação Rainforest Alliance + Orgânico UE maximiza o acesso a torradores europeus de nicho com rastreabilidade EUDR nativa.';
    } else if (answers.area === 'over_50ha' || answers.salesChannel === 'direct_export') {
      recommendedSeal = 'Rainforest Alliance (Certificação de Fazenda Individual)';
      secondarySeals.push('4C Services');
      secondarySeals.push('Conformidade LMR & EUDR Direta');
      headlineSummary =
        'Selo mais reconhecido por importadores europeus para médias e grandes propriedades patronais, integrando mapeamento GeoJSON de polígonos, NR-31 e gestão rigorosa de defensivos LMR.';
    } else {
      recommendedSeal = '4C Services (Entrada Rápida & EUDR)';
      secondarySeals.push('Rainforest Alliance');
      headlineSummary =
        'Excelente porta de entrada para propriedades patronais focadas em trading exportadora, validando legalidade ambiental pré-2020, NR-31 e rastreabilidade com menor custo inicial.';
    }
  } else {
    // Individual family grower
    if (answers.salesChannel === 'via_coop') {
      recommendedSeal = wantsOrganic
        ? 'Fairtrade (via Cooperativa SPO) + Orgânico UE (Reg. 2018/848)'
        : 'Fairtrade (via Cooperativa SPO) + EUDR Ponto Único';
      secondarySeals.push('Rainforest Alliance (Grupo)');
      headlineSummary =
        'Ao entregar sua produção por meio de uma cooperativa certificada, você dilui o custo de auditoria, usa ponto GPS simplificado (se ≤ 4 ha) e acessa proteção de preço mínimo e Prêmio Social.';
    } else {
      recommendedSeal = wantsOrganic
        ? 'Orgânico UE (Reg. 2018/848) + Rainforest Alliance'
        : 'Rainforest Alliance ou 4C (ou Adesão a Cooperativa SPO)';
      secondarySeals.push('Fairtrade via Cooperativa');
      headlineSummary =
        'Para venda individual direta a tradings sem cooperativa, Rainforest Alliance ou 4C são viáveis de imediato; caso deseje acessar o selo Fairtrade, avalie associar-se a uma cooperativa SPO regional.';
    }
  }

  // Time & Investment estimation
  let estimatedTimeLabel = '6 a 9 meses';
  let investmentLevel: 'Baixo' | 'Moderado' | 'Elevado' = 'Moderado';
  let investmentSummary =
    'Inclui taxa de auditoria externa, adequação documental (CAR/NR-31) e análises multirresíduo LMR.';

  if (eudrBlocked) {
    estimatedTimeLabel = 'Bloqueado (Requer segregação de talhões)';
    investmentLevel = 'Elevado';
    investmentSummary =
      'Exige auditoria geoespacial retrospectiva (imagens de satélite pré-31/12/2020) e isolamento físico completo de lotes.';
  } else if (wantsOrganic) {
    estimatedTimeLabel = '24 a 36 meses (Conversão Orgânica)';
    investmentLevel = answers.postHarvest === 'complete' ? 'Moderado' : 'Elevado';
    investmentSummary =
      'Durante os 2 a 3 anos de conversão ao Reg. (UE) 2018/848, os custos envolvem bioinsumos, auditoria dupla e emissão de COI no TRACES.';
  } else if (answers.postHarvest === 'basic_ground') {
    estimatedTimeLabel = '9 a 14 meses';
    investmentLevel = 'Elevado';
    investmentSummary =
      'Requer investimento em terreiro suspenso/pavimentado, secador ou contratação de armazém terceirizado para evitar Ocratoxina A.';
  } else if (answers.profile === 'individual_family' && answers.salesChannel === 'via_coop') {
    estimatedTimeLabel = '4 a 7 meses';
    investmentLevel = 'Baixo';
    investmentSummary =
      'Custo diluído no Sistema de Controle Interno (SCI) da cooperativa, com geolocalização simplificada e baixa barreira de entrada.';
  } else if (answers.area === 'over_50ha' || answers.salesChannel === 'direct_export') {
    estimatedTimeLabel = '7 a 11 meses';
    investmentLevel = 'Moderado';
    investmentSummary =
      'Contempla levantamento topográfico GeoJSON, análises laboratoriais ISO 17025 (OTA/LMR) e despacho aduaneiro ePhyto/DU-E.';
  }

  const actionSteps: string[] = [
    answers.area === 'up_to_4ha'
      ? 'Coletar coordenada GPS única (6 casas decimais) de cada talhão e vincular ao recibo do CAR.'
      : 'Gerar arquivos GeoJSON fechados (WGS 84) para todos os talhões acima de 4 hectares.',
    answers.inputs === 'organic_transition'
      ? 'Registrar diário de campo sem sintéticos proibidos e contratar certificadora acreditada no Reg. (UE) 2018/848 para futura emissão de COI.'
      : 'Auditar depósito de defensivos contra a Lista Proibida (PML) e ajustar carência para cumprir LMRs da União Europeia.',
    answers.postHarvest === 'complete'
      ? 'Padronizar placas de segregação física em tulhas e emitir laudo de umidade entre 11,0% e 12,0%.'
      : 'Implementar separação física de lotes em armazém e eliminar secagem direta no chão de terra para prevenir Ocratoxina A.',
    answers.salesChannel === 'direct_export'
      ? 'Estruturar emissão de DU-E/LPCO no Siscomex, ePhyto eletrônico e envio do número DDS no portal TRACES ao importador europeu.'
      : 'Alinhar cronograma de entrega segregada e pacote documental EUDR junto à sua cooperativa ou trading parceira.',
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
