import type { Locale } from './translations';
import type {
  WizardArea,
  WizardDeforestation,
  WizardDesiredSeal,
  WizardGeoType,
  WizardInputs,
  WizardOrganicIntent,
  WizardPostHarvest,
  WizardProfile,
  WizardSalesChannel,
} from '../utils/certificationSim';
import type { CoffeeTypeId, RoiScenarioId } from '../utils/roiCalculator';

export interface StepOptionText<T extends string> {
  value: T;
  label: string;
  description: string;
  badgeHint: string;
}

export interface SimulatorLocaleBundle {
  headerKicker: string;
  headerTitle: string;
  headerSubtitle: string;
  resetBtnLabel: string;
  stepProgressLabel: string;
  completedProgressLabel: string;
  stepperHint: string;
  stepLabels: [string, string, string, string, string, string];
  viewDiagnosticTab: string;
  prevBtn: string;
  nextBtn: string;
  finishBtn: string;
  selectRequiredNotice: string;
  incompleteBlockedNotice: string;
  conflictBlockingHeader: string;
  conflictBlockingSub: string;
  investmentLevels: Record<'Baixo' | 'Moderado' | 'Elevado', string>;
  steps: {
    s1Kicker: string;
    s1Title: string;
    s1Sub: string;
    s2Kicker: string;
    s2Title: string;
    s2SubBefore: string;
    s2EudrInline: string;
    s2SubAfter: string;
    s3Kicker: string;
    s3Title: string;
    s3SubBefore: string;
    s3DateBold: string;
    s3SubAfter: string;
    s3bTitle: string;
    s4Kicker: string;
    s4Title: string;
    s4SubBefore: string;
    s4LmrInline: string;
    s4SubMid: string;
    s4OrgInline: string;
    s4SubAfter: string;
    s4bTitle: string;
    s5Kicker: string;
    s5Title: string;
    s5SubBefore: string;
    s5OtaInline: string;
    s5SubMid: string;
    s5SegInline: string;
    s5SubAfter: string;
    s6Kicker: string;
    s6Title: string;
    s6SubBefore: string;
    s6TracesInline: string;
    s6SubAfter: string;
    s6bTitle: string;
  };
  options: {
    profile: StepOptionText<WizardProfile>[];
    area: StepOptionText<WizardArea>[];
    deforestation: StepOptionText<WizardDeforestation>[];
    geoType: StepOptionText<WizardGeoType>[];
    inputs: StepOptionText<WizardInputs>[];
    organicIntent: StepOptionText<WizardOrganicIntent>[];
    postHarvest: StepOptionText<WizardPostHarvest>[];
    salesChannel: StepOptionText<WizardSalesChannel>[];
    desiredSeal: StepOptionText<WizardDesiredSeal>[];
  };
  result: {
    eudrAlertBadge: string;
    recommendedBadge: string;
    alternativesLabel: string;
    gotoCalcBtn: string;
    timeCardLabel: string;
    timeCardNote: string;
    investmentCardLabel: string;
    gpsCardLabel: string;
    gpsPointShort: string;
    gpsPolygonShort: string;
    actionPlanTitle: string;
    adjustAnswersBtn: string;
    supportKicker: string;
    supportTitle: string;
    supportSubtitle: string;
  };
  conflicts: {
    fairtradeHiredTitle: string;
    fairtradeHiredMsg: string;
    eudrEuTitle: string;
    eudrEuMsg: string;
    organicImmediateTitle: string;
    organicImmediateMsg: string;
    areaOver4haPointTitle: string;
    areaOver4haPointMsg: string;
  };
}

export interface CalcLocaleBundle {
  headerKickerBefore: string;
  headerFobInline: string;
  headerTitle: string;
  headerSubtitle: string;
  resetSimulationBtn: string;
  resetEmptyNotice: string;
  exportCsvBtn: string;
  printPdfBtn: string;
  ptax: {
    sourceBadge: string;
    officialPrefix: string;
    quotedLabel: string;
    checkedLabel: string;
    offlineBadge: string;
    manualBadge: string;
    refreshTooltip: string;
    updatedToast: string;
    title: string;
    usdLabel: string;
    usdHint: string;
    eurLabel: string;
    eurHint: string;
    converterTitle: string;
    brlLabel: string;
    usdCurrencyLabel: string;
    eurCurrencyLabel: string;
    offlineRef: string;
    lastCloseFallback: string;
  };
  coffeePrice: {
    kicker: string;
    title: string;
    cepeaLinkTitle: string;
    conabLinkTitle: string;
    icoLinkTitle: string;
    icoSourceName: string;
    speciesLabel: string;
    basePriceLabel: string;
    viewCepeaBtn: string;
    viewCepeaTitle: string;
    restoreDefaultBtn: string;
    restoreDefaultTitle: string;
    ptaxEquivPrefix: string;
    perBag: string;
    defaultRefLabel: string;
    nyTitle: string;
    nyFormula: string;
    nyCentsLabel: string;
    nyDiffLabel: string;
    nyResultLabel: string;
    applyPriceBtn: string;
    appliedBtn: string;
  };
  coffeeTypes: Record<CoffeeTypeId, string>;
  scenarios: Record<
    RoiScenarioId,
    { label: string; shortLabel: string; coopNote?: string }
  >;
  workspace: {
    title: string;
    subtitle: string;
    modeAria: string;
    modeQuick: string;
    modeAdvanced: string;
    areaLabel: string;
    areaPlaceholder: string;
    totalVolumePrefix: string;
    bagsPerYearSuffix: string;
    yieldLabel: string;
    yieldPlaceholder: string;
    yieldHint: string;
    calculateBtn: string;
    calculateMissingNotice: string;
    pendingResultsTitle: string;
    pendingResultsBody: string;
    coopLabel: string;
    yes: string;
    no: string;
    coopHint: string;
    scenarioLabel: string;
    fairtradeWarningTitle: string;
    fairtradeWarningBody: string;
    quickFarmingCost: string;
    quickCapex: string;
    quickOpex: string;
    quickLab: string;
    quickPremium: string;
    perHa: string;
    perYear: string;
    perBagShort: string;
    advHeaderPrefix: string;
    advHeaderHint: string;
    assumptionsRestored: string;
    restoreAssumptionsBtn: string;
    advFarmingLabel: string;
    advCapexLabel: string;
    advOpexLabel: string;
    advLabLabel: string;
    sliderLabel: string;
    sliderZero: string;
    sliderFtRef: string;
    sliderOrgRef: string;
    sliderMicroRef: string;
  };
  kpis: {
    paybackTitle: string;
    paybackNote: string;
    bagPricePrefix: string;
    gain5YrTitle: string;
    aboveConvSuffix: string;
    noSimulationDash: string;
  };
  dre: {
    titlePrefix: string;
    vsLabel: string;
    organicSubtitle: string;
    regularSubtitle: string;
    annualDeltaLabel: string;
    colIndicator: string;
    colConventional: string;
    colVariation: string;
    rows: {
      bagPrice: string;
      grossRevenue: string;
      opexCosts: string;
      netProfit: string;
      profitPerHa: string;
      marginPerBag: string;
    };
  };
  chart: {
    title: string;
    organicSub: string;
    regularSub: string;
    conventionalLegend: string;
    ariaLabel: string;
    compactThousandSuffix: string;
    convCumLabel: string;
    certCumPrefix: string;
    diffCumLabel: string;
    yearPrefix: string;
    phaseTransition: string;
    phaseOrganic: string;
    phaseCertified: string;
    paybackHarvestsUnit: string;
    paybackOver5: string;
  };
  methodology: {
    title: string;
    p1Lead: string;
    p1Body: string;
    p2Lead: string;
    p2Body: string;
    p3Lead: string;
    p3Body: string;
  };
  support: {
    kicker: string;
    title: string;
    subtitleTemplate: string;
  };
  csv: {
    title: string;
    scenario: string;
    species: string;
    area: string;
    yield: string;
    coop: string;
    yes: string;
    no: string;
    usdFx: string;
    eurFx: string;
    premiumPct: string;
    payback: string;
    dreHeader: string;
    conventional: string;
    grossRev: string;
    opCosts: string;
    netProfit: string;
    profitHa: string;
    marginBag: string;
    year: string;
    phase: string;
    cumConv: string;
    cumCertPrefix: string;
    netGainCum: string;
  };
}

export const SIMULATOR_I18N: Record<Locale, SimulatorLocaleBundle> = {
  pt: {
    headerKicker: 'Diagnóstico Estratégico em 6 Passos · EUDR & Selos Sustentáveis',
    headerTitle: 'Simulador de Certificação e Conformidade para Exportação',
    headerSubtitle:
      'Responda às 6 perguntas abaixo sobre perfil, área, histórico pós-2020, manejo, pós-colheita e canal de venda para receber a recomendação ideal de certificação e alertas regulatórios.',
    resetBtnLabel: 'Limpar / Reiniciar Simulação',
    stepProgressLabel: 'Etapa {step} de 6',
    completedProgressLabel: 'Diagnóstico Concluído (6/6)',
    stepperHint: 'Clique em qualquer etapa para revisar ou alterar sua resposta',
    stepLabels: ['Perfil', 'Área de Café', 'Histórico 2020', 'Insumos', 'Pós-Colheita', 'Canal de Venda'],
    viewDiagnosticTab: 'Ver Diagnóstico',
    prevBtn: 'Pergunta Anterior',
    nextBtn: 'Próxima Pergunta',
    finishBtn: 'Gerar Diagnóstico Completo',
    selectRequiredNotice: 'Selecione uma opção nesta etapa antes de avançar para a próxima pergunta.',
    incompleteBlockedNotice:
      'Responda a todas as 6 etapas (sem seleções pendentes) antes de gerar o diagnóstico completo.',
    conflictBlockingHeader: 'Incompatibilidade Regulatória Detectada — Diagnóstico Bloqueado',
    conflictBlockingSub:
      'Resolva os conflitos abaixo ajustando suas respostas antes de gerar a recomendação de certificação.',
    investmentLevels: { Baixo: 'Baixo', Moderado: 'Moderado', Elevado: 'Elevado' },
    steps: {
      s1Kicker: 'Pergunta 1 de 6 · Estrutura Jurídica',
      s1Title: 'Qual é o perfil produtivo da propriedade ou organização?',
      s1Sub: 'A natureza jurídica define imediatamente quais selos aceitam sua candidatura (ex.: Fairtrade Café exige organização democrática SPO).',
      s2Kicker: 'Pergunta 2 de 6 · Escala e Geolocalização EUDR',
      s2Title: 'Qual é a área plantada de café por talhão ou propriedade?',
      s2SubBefore: 'O Regulamento UE 2023/1115 (',
      s2EudrInline: 'EUDR',
      s2SubAfter: ') diferencia a exigência de coordenadas GPS na fronteira dos 4 hectares.',
      s3Kicker: 'Pergunta 3 de 6 · Histórico Ambiental e Corte Temporal',
      s3Title: 'Quando ocorreu a abertura ou implantação da área cafeeira?',
      s3SubBefore: 'Qualquer desmatamento posterior a',
      s3DateBold: '31 de dezembro de 2020',
      s3SubAfter: 'bloqueia o acesso ao mercado europeu, mesmo com autorização legal no Brasil.',
      s3bTitle: '3b. Tipo de Geolocalização EUDR disponível na propriedade:',
      s4Kicker: 'Pergunta 4 de 6 · Manejo Agronômico e Resíduos',
      s4Title: 'Como é o manejo de insumos na lavoura?',
      s4SubBefore: 'Avalie seu manejo atual (',
      s4LmrInline: 'LMR UE',
      s4SubMid: ') e o interesse em certificação orgânica (',
      s4OrgInline: 'Reg. UE 2018/848',
      s4SubAfter: ').',
      s4bTitle: '4b. Interesse específico em Certificação Orgânica:',
      s5Kicker: 'Pergunta 5 de 6 · Infraestrutura de Pós-Colheita e Umidade',
      s5Title: 'Qual é a estrutura disponível para secagem e armazenagem?',
      s5SubBefore: 'A infraestrutura define o risco sanitário de',
      s5OtaInline: 'Ocratoxina A',
      s5SubMid: 'e a capacidade de',
      s5SegInline: 'segregação física',
      s5SubAfter: 'exigida em auditoria.',
      s6Kicker: 'Pergunta 6 de 6 · Estratégia Comercial & Selo Desejado',
      s6Title: 'Por qual canal você pretende comercializar o café?',
      s6SubBefore: 'O destino define o cumprimento do EUDR no sistema',
      s6TracesInline: 'TRACES',
      s6SubAfter: 'e a elegibilidade de cada selo.',
      s6bTitle: '6b. Selo de Certificação Pretendido:',
    },
    options: {
      profile: [
        {
          value: 'individual_family',
          label: 'Produtor Individual (Agricultura Familiar)',
          description: 'Propriedade administrada pela família, com ou sem entregas a uma cooperativa regional.',
          badgeHint: 'Elegível a Fairtrade apenas via Cooperativa SPO',
        },
        {
          value: 'individual_hired',
          label: 'Produtor Individual (Fazenda Patronal)',
          description: 'Fazenda empresarial ou individual operada com mão de obra contratada permanente e gestão própria.',
          badgeHint: 'Acesso direto a Rainforest Alliance e 4C (inelegível ao Fairtrade Café)',
        },
        {
          value: 'cooperative',
          label: 'Cooperativa ou Associação de Produtores',
          description: 'Organização coletiva democrática (1 sócio = 1 voto) reunindo cafeicultores com gestão conjunta.',
          badgeHint: 'Enquadramento pleno em Fairtrade (SPO) + DDS agregada no TRACES',
        },
      ],
      area: [
        {
          value: 'up_to_4ha',
          label: 'Até 4 hectares (≤ 4 ha)',
          description: 'Talhões pequenos ou módulos de agricultura familiar com área cafeeira até 4 hectares.',
          badgeHint: 'EUDR: Ponto Único de GPS permitido',
        },
        {
          value: '4_to_50ha',
          label: 'De 4 a 50 hectares (4 – 50 ha)',
          description: 'Talhões comerciais de porte médio com necessidade de delimitação perimetral de lavoura.',
          badgeHint: 'EUDR: Polígono GeoJSON completo obrigatório por talhão',
        },
        {
          value: 'over_50ha',
          label: 'Acima de 50 hectares (> 50 ha)',
          description: 'Propriedade de grande porte ou múltiplos talhões empresariais voltados à exportação em volume.',
          badgeHint: 'EUDR: Polígonos GeoJSON WGS 84 + análise multirresíduo LMR',
        },
      ],
      deforestation: [
        {
          value: 'pre_2020',
          label: 'Anterior a 31/12/2020 (Área já consolidada)',
          description: 'Todo o café destinado à exportação é colhido em áreas abertas antes da data de corte oficial do EUDR.',
          badgeHint: 'Conforme ao critério Desmatamento Zero da União Europeia',
        },
        {
          value: 'post_2020',
          label: 'Houve supressão de vegetação/desmatamento após 31/12/2020',
          description: 'Parte ou totalidade dos talhões foi implantada após conversão de vegetação nativa depois de 31/12/2020.',
          badgeHint: 'Incompatível com exportação para a União Europeia (bloqueio EUDR)',
        },
      ],
      geoType: [
        {
          value: 'single_point',
          label: 'Apenas 1 coordenada GPS central (ponto único)',
          description: 'Registro simplificado com latitude e longitude centrais (6 casas decimais) sem contorno completo.',
          badgeHint: 'EUDR permite apenas para áreas ≤ 4 hectares',
        },
        {
          value: 'polygon_geojson',
          label: 'Polígono perimetral completo (arquivo GeoJSON / KML)',
          description: 'Delimitação georreferenciada fechada em WGS 84 de todos os talhões de café.',
          badgeHint: 'Obrigatório para áreas > 4 ha (aceito em qualquer escala)',
        },
        {
          value: 'no_geo',
          label: 'Ainda não possuo levantamento georreferenciado',
          description: 'Será necessário realizar o mapeamento dos talhões antes da emissão da DDS no TRACES.',
          badgeHint: 'Incluir levantamento topográfico no plano de adequação',
        },
      ],
      inputs: [
        {
          value: 'synthetic_mip',
          label: 'Uso contínuo de defensivos químicos sintéticos (Convencional / MIP)',
          description: 'Utiliza fungicidas, herbicidas ou inseticidas químicos sintéticos com foco em Manejo Integrado de Pragas.',
          badgeHint: 'Exige banimento da Lista PML e carência LMR UE (incompatível com orgânico imediato)',
        },
        {
          value: 'organic_transition',
          label: 'Manejo livre de sintéticos / Em conversão com bioinsumos',
          description: 'Substituição de insumos químicos sintéticos por bioinsumos visando certificação orgânica.',
          badgeHint: 'Alinhado ao Reg. (UE) 2018/848 após período legal de conversão',
        },
      ],
      organicIntent: [
        {
          value: 'none',
          label: 'Foco em Certificação Convencional Sustentável (4C / Rainforest / Fairtrade)',
          description: 'Mantém MIP e LMR europeu sem pleitear selo orgânico nesta safra.',
          badgeHint: 'Sem carência de transição orgânica',
        },
        {
          value: 'transition_2_3y',
          label: 'Iniciar Plano de Transição Orgânica (2 a 3 anos)',
          description: 'Suspender sintéticos e cumprir 24 a 36 meses de conversão auditada antes da venda como orgânico.',
          badgeHint: 'Conforme Lei 10.831/2003 e Reg. (UE) 2018/848',
        },
        {
          value: 'immediate_no_transition',
          label: 'Certificação Orgânica imediata sem transição',
          description: 'Pretende exportar o lote atual como café orgânico certificado já na próxima safra sem período de conversão.',
          badgeHint: 'Proibido se houve uso contínuo de defensivos sintéticos',
        },
      ],
      postHarvest: [
        {
          value: 'complete',
          label: 'Completa: terreiro suspenso/asfalto, secador e tulhas separadas',
          description: 'Infraestrutura capaz de secar até 11–12% rapidamente e manter lotes certificados isolados.',
          badgeHint: 'Baixo risco de Ocratoxina A (OTA) e alta aderência à rastreabilidade',
        },
        {
          value: 'partial',
          label: 'Parcial: falta cobertura, secador ou separação física de tulhas',
          description: 'Possui área pavimentada ou suspensa, mas ainda divide tulhas/moegas ou terceiriza secagem.',
          badgeHint: 'Exige adequação de sinalização e placas de segregação física',
        },
        {
          value: 'basic_ground',
          label: 'Básica: secagem em terreiro de chão ou armazenamento conjunto',
          description: 'Secagem lenta em contato direto com solo e ausência de controle separado por talhão.',
          badgeHint: 'Alto risco de Ocratoxina A (> 3,0 µg/kg) e reprovação em auditoria',
        },
      ],
      salesChannel: [
        {
          value: 'via_coop',
          label: 'Exportação para a União Europeia via Cooperativa / Associação',
          description: 'Entrega a produção para beneficiamento e exportação coletiva para compradores europeus.',
          badgeHint: 'Sujeito ao EUDR · Dilui taxas de auditoria via SCI',
        },
        {
          value: 'trading',
          label: 'Exportação para a União Europeia via Trading / Corretora',
          description: 'Negocia sacas com exportadoras brasileiras destinando lotes aos portos europeus.',
          badgeHint: 'Sujeito ao EUDR · Requer entrega de GeoJSON/GPS e CAR',
        },
        {
          value: 'direct_export',
          label: 'Exportação Direta para Importadores/Torrefadores na União Europeia',
          description: 'Realiza despacho aduaneiro próprio (DU-E, ePhyto) enviando contêiner diretamente à Europa.',
          badgeHint: 'Sujeito ao EUDR · Exige DDS no TRACES, LMR e OTA',
        },
        {
          value: 'non_eu',
          label: 'Mercado Interno Brasileiro ou Destinos Fora da União Europeia',
          description: 'Comercialização doméstica ou para outros países sem exigência do Regulamento UE 2023/1115.',
          badgeHint: 'Não sujeito ao bloqueio alfandegário EUDR europeu',
        },
      ],
      desiredSeal: [
        {
          value: 'recommended',
          label: 'Sugestão Automática AgroCertifica (Melhor Aderência)',
          description: 'O sistema seleciona o selo mais viável de acordo com seu perfil jurídico e manejo.',
          badgeHint: 'Recomendação técnica neutra',
        },
        {
          value: 'fairtrade',
          label: 'Certificação Fairtrade (Comércio Justo — Preço Mínimo & Prêmio)',
          description: 'Busca acesso ao piso FOB de US$ 1,80/lb e Prêmio Social de US$ 0,20/lb.',
          badgeHint: 'Exclusivo para Cooperativas/Associações SPO no café',
        },
        {
          value: 'rainforest_4c',
          label: 'Rainforest Alliance ou 4C Services',
          description: 'Selo amplamente aceito por torradores e tradings para fazendas individuais ou grupos.',
          badgeHint: 'Compatível com fazendas patronais e cooperativas',
        },
        {
          value: 'organic_eu',
          label: 'Orgânico União Europeia (Reg. UE 2018/848)',
          description: 'Certificação orgânica com emissão eletrônica de COI no TRACES.',
          badgeHint: 'Exige manejo sem sintéticos + conversão legal',
        },
      ],
    },
    result: {
      eudrAlertBadge: 'Alerta Crítico · Impedimento Regulatório EUDR',
      recommendedBadge: 'Recomendação Principal de Certificação',
      alternativesLabel: 'Alternativas / Trilhas Complementares:',
      gotoCalcBtn: 'Simular na Calculadora Financeira',
      timeCardLabel: 'Tempo Estimado de Adequação',
      timeCardNote: 'Considera preparo documental, inspeção interna e auditoria externa inicial.',
      investmentCardLabel: 'Nível de Investimento Previsto',
      gpsCardLabel: 'Regra GPS / EUDR Aplicável',
      gpsPointShort: 'Ponto Único GPS',
      gpsPolygonShort: 'Polígono GeoJSON',
      actionPlanTitle: 'Plano Imediato de Execução em Campo',
      adjustAnswersBtn: 'Ajustar Respostas do Questionário',
      supportKicker: 'Apoio Técnico AgroCertifica',
      supportTitle: 'Quer validar este diagnóstico com um especialista EUDR / FLOCERT?',
      supportSubtitle: 'Suas respostas do simulador serão anexadas automaticamente ao pedido de consultoria.',
    },
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilidade de Perfil: Fairtrade Inelegível para Fazenda Patronal',
      fairtradeHiredMsg:
        'Incompatibilidade de Perfil: O padrão Fairtrade para café certifica exclusivamente organizações democráticas de pequenos produtores (cooperativas/associações). Fazendas individuais patronais devem optar por Rainforest Alliance ou 4C.',
      eudrEuTitle: 'Bloqueio Regulatório (EUDR - Reg. UE 2023/1115)',
      eudrEuMsg:
        'Bloqueio Regulatório (EUDR - Reg. UE 2023/1115): Lotes oriundos de áreas desmatadas após 31 de dezembro de 2020 são legalmente proibidos de entrar na União Europeia, independentemente de licença ambiental no Brasil.',
      organicImmediateTitle: 'Incompatibilidade Técnica (Lei 10.831/2003 e Reg. UE 2018/848)',
      organicImmediateMsg:
        'Incompatibilidade Técnica (Lei 10.831/2003 e Reg. UE 2018/848): A produção orgânica proíbe insumos químicos sintéticos e exige um período obrigatório de conversão (2 a 3 anos) antes da certificação.',
      areaOver4haPointTitle: 'Exigência de Geolocalização EUDR (> 4 hectares)',
      areaOver4haPointMsg:
        'Exigência de Geolocalização EUDR: Propriedades acima de 4 hectares exigem obrigatoriamente o polígono georreferenciado completo (arquivo GeoJSON/KML) de todos os talhões, e não apenas um ponto único.',
    },
  },
  en: {
    headerKicker: '6-Step Strategic Diagnostic · EUDR & Sustainability Seals',
    headerTitle: 'Export Certification & Compliance Simulator',
    headerSubtitle:
      'Answer the 6 questions below covering legal profile, coffee area, post-2020 history, input management, post-harvest, and sales channel to get tailored seal guidance and regulatory alerts.',
    resetBtnLabel: 'Clear / Restart Simulation',
    stepProgressLabel: 'Step {step} of 6',
    completedProgressLabel: 'Diagnostic Completed (6/6)',
    stepperHint: 'Click any step to review or change your selection',
    stepLabels: ['Profile', 'Coffee Area', '2020 History', 'Inputs', 'Post-Harvest', 'Sales Channel'],
    viewDiagnosticTab: 'View Diagnostic',
    prevBtn: 'Previous Question',
    nextBtn: 'Next Question',
    finishBtn: 'Generate Full Diagnostic',
    selectRequiredNotice: 'Please select an option in this step before proceeding.',
    incompleteBlockedNotice:
      'Please complete all 6 steps before generating the full diagnostic.',
    conflictBlockingHeader: 'Regulatory Incompatibility Detected — Diagnostic Blocked',
    conflictBlockingSub:
      'Resolve the conflicts below by adjusting your answers before generating a recommendation.',
    investmentLevels: { Baixo: 'Low', Moderado: 'Moderate', Elevado: 'High' },
    steps: {
      s1Kicker: 'Question 1 of 6 · Legal Structure',
      s1Title: 'What is the productive profile of the farm or organization?',
      s1Sub: 'Legal structure immediately determines eligible certifications (e.g., Fairtrade Coffee requires a democratic Small Producer Organization - SPO).',
      s2Kicker: 'Question 2 of 6 · Scale & EUDR Geolocation',
      s2Title: 'What is the planted coffee area per plot or property?',
      s2SubBefore: 'Regulation (EU) 2023/1115 (',
      s2EudrInline: 'EUDR',
      s2SubAfter: ') distinguishes GPS coordinate rules at the 4-hectare threshold.',
      s3Kicker: 'Question 3 of 6 · Environmental History & Cutoff Date',
      s3Title: 'When was the coffee plantation area cleared or established?',
      s3SubBefore: 'Any deforestation after',
      s3DateBold: 'December 31, 2020',
      s3SubAfter: 'blocks access to the European Union market, even if legally permitted in Brazil.',
      s3bTitle: '3b. Available EUDR Geolocation Format:',
      s4Kicker: 'Question 4 of 6 · Input Management & Residues',
      s4Title: 'How are agricultural inputs managed on the farm?',
      s4SubBefore: 'Assess your current spray program (',
      s4LmrInline: 'EU MRLs',
      s4SubMid: ') and organic interest (',
      s4OrgInline: 'Reg. EU 2018/848',
      s4SubAfter: ').',
      s4bTitle: '4b. Specific Organic Certification Objective:',
      s5Kicker: 'Question 5 of 6 · Post-Harvest & Moisture Infrastructure',
      s5Title: 'What drying and storage infrastructure is available?',
      s5SubBefore: 'Infrastructure determines sanitary risk of',
      s5OtaInline: 'Ochratoxin A',
      s5SubMid: 'and capacity for',
      s5SegInline: 'physical segregation',
      s5SubAfter: 'required in audits.',
      s6Kicker: 'Question 6 of 6 · Market Channel & Target Seal',
      s6Title: 'Through which channel do you plan to sell the coffee?',
      s6SubBefore: 'Target market drives EUDR compliance in',
      s6TracesInline: 'TRACES',
      s6SubAfter: 'and certification eligibility.',
      s6bTitle: '6b. Target Certification Seal:',
    },
    options: {
      profile: [
        {
          value: 'individual_family',
          label: 'Individual Producer (Family Farming)',
          description: 'Family-operated property, with or without deliveries to a regional cooperative.',
          badgeHint: 'Eligible for Fairtrade only through an SPO Cooperative',
        },
        {
          value: 'individual_hired',
          label: 'Individual Farm (Commercial / Hired-Labor Estate)',
          description: 'Commercial individual estate managed with permanent hired labor.',
          badgeHint: 'Direct access to Rainforest Alliance & 4C (ineligible for Fairtrade Coffee)',
        },
        {
          value: 'cooperative',
          label: 'Producer Cooperative or Association',
          description: 'Democratic collective organization (1 member = 1 vote) aggregating member lots.',
          badgeHint: 'Full eligibility for Fairtrade (SPO) + aggregated TRACES DDS',
        },
      ],
      area: [
        {
          value: 'up_to_4ha',
          label: 'Up to 4 hectares (≤ 4 ha)',
          description: 'Smallholder coffee plots of 4 hectares or less.',
          badgeHint: 'EUDR: Single GPS Point permitted',
        },
        {
          value: '4_to_50ha',
          label: 'From 4 to 50 hectares (4 – 50 ha)',
          description: 'Medium commercial plots requiring full boundary mapping.',
          badgeHint: 'EUDR: Complete GeoJSON polygon mandatory per plot',
        },
        {
          value: 'over_50ha',
          label: 'Over 50 hectares (> 50 ha)',
          description: 'Large commercial estates targeting volume exports.',
          badgeHint: 'EUDR: GeoJSON WGS 84 polygons + ISO 17025 MRL testing',
        },
      ],
      deforestation: [
        {
          value: 'pre_2020',
          label: 'Prior to Dec 31, 2020 (Consolidated land)',
          description: 'All export coffee is harvested from areas cleared before the official EUDR cutoff date.',
          badgeHint: 'Compliant with EU Zero-Deforestation rule',
        },
        {
          value: 'post_2020',
          label: 'Vegetation clearing / deforestation occurred after Dec 31, 2020',
          description: 'Part or all coffee plots were established after clearing native vegetation post-2020.',
          badgeHint: 'Incompatible with EU exports (mandatory EUDR customs block)',
        },
      ],
      geoType: [
        {
          value: 'single_point',
          label: 'Only 1 central GPS coordinate (single point)',
          description: 'Simplified single lat/lon point (6 decimal places) without full boundary contour.',
          badgeHint: 'Permitted by EUDR only for plots ≤ 4 hectares',
        },
        {
          value: 'polygon_geojson',
          label: 'Complete perimeter polygon (GeoJSON / KML file)',
          description: 'Closed WGS 84 boundary geometry covering every coffee plot.',
          badgeHint: 'Mandatory for plots > 4 ha (accepted at any scale)',
        },
        {
          value: 'no_geo',
          label: 'No geolocation mapping available yet',
          description: 'Plot boundaries must be surveyed prior to submitting the TRACES DDS.',
          badgeHint: 'Include GPS survey in readiness roadmap',
        },
      ],
      inputs: [
        {
          value: 'synthetic_mip',
          label: 'Continuous use of synthetic agrochemicals (Conventional / IPM)',
          description: 'Applies synthetic fungicides, herbicides, or insecticides under Integrated Pest Management.',
          badgeHint: 'Requires Fairtrade PML ban & EU MRL intervals (incompatible with immediate organic)',
        },
        {
          value: 'organic_transition',
          label: 'Synthetic-free / Bio-input management',
          description: 'Replaces synthetic inputs with biologicals aiming for organic certification.',
          badgeHint: 'Aligned with Reg. (EU) 2018/848 after conversion period',
        },
      ],
      organicIntent: [
        {
          value: 'none',
          label: 'Focus on Sustainable Conventional Seals (4C / Rainforest / Fairtrade)',
          description: 'Continues IPM with EU MRL compliance without seeking an organic seal now.',
          badgeHint: 'No organic conversion waiting period',
        },
        {
          value: 'transition_2_3y',
          label: 'Start Organic Conversion Plan (2 to 3 years)',
          description: 'Stop synthetic inputs and complete 24–36 months of audited transition.',
          badgeHint: 'Compliant with Law 10.831/2003 & Reg. (EU) 2018/848',
        },
        {
          value: 'immediate_no_transition',
          label: 'Immediate Organic Certification without transition',
          description: 'Aims to export the upcoming crop immediately as certified organic with zero transition period.',
          badgeHint: 'Prohibited if synthetic agrochemicals are still in use',
        },
      ],
      postHarvest: [
        {
          value: 'complete',
          label: 'Complete: raised/paved beds, mechanical dryer & segregated bins',
          description: 'Capable of drying rapidly to 11–12% while keeping certified lots physically isolated.',
          badgeHint: 'Low Ochratoxin A (OTA) risk & strong audit traceability',
        },
        {
          value: 'partial',
          label: 'Partial: missing roof cover, dryer, or physical bin segregation',
          description: 'Has paved/raised patio, but shares hoppers/bins or relies on third-party drying.',
          badgeHint: 'Requires signage upgrades and physical segregation records',
        },
        {
          value: 'basic_ground',
          label: 'Basic: dirt-floor drying or commingled storage',
          description: 'Slow drying directly on soil with no lot separation.',
          badgeHint: 'High Ochratoxin A risk (> 3.0 µg/kg) & audit failure risk',
        },
      ],
      salesChannel: [
        {
          value: 'via_coop',
          label: 'Export to European Union via Cooperative / Association',
          description: 'Delivers coffee for collective milling and shipment to EU buyers.',
          badgeHint: 'Subject to EUDR · Dilutes audit fees via ICS',
        },
        {
          value: 'trading',
          label: 'Export to European Union via Trading Company / Broker',
          description: 'Contracts bags with Brazilian exporters shipping to EU ports.',
          badgeHint: 'Subject to EUDR · Requires GeoJSON/GPS & CAR submission',
        },
        {
          value: 'direct_export',
          label: 'Direct Export to European Union Roasters / Importers',
          description: 'Executes direct customs clearance (DU-E, ePhyto) shipping containers straight to Europe.',
          badgeHint: 'Subject to EUDR · Requires TRACES DDS, EU MRL & OTA compliance',
        },
        {
          value: 'non_eu',
          label: 'Brazilian Domestic Market or Non-EU Destinations',
          description: 'Sales strictly inside Brazil or non-EU countries outside Reg. (EU) 2023/1115.',
          badgeHint: 'Outside EU EUDR border restrictions',
        },
      ],
      desiredSeal: [
        {
          value: 'recommended',
          label: 'Automatic AgroCertifica Match (Best Fit)',
          description: 'Automatically selects the most viable seal for your farm profile.',
          badgeHint: 'Neutral technical recommendation',
        },
        {
          value: 'fairtrade',
          label: 'Fairtrade Certification (Minimum Price & Social Premium)',
          description: 'Seeks US$ 1.80/lb FOB floor protection and US$ 0.20/lb Social Premium.',
          badgeHint: 'Restricted to Small Producer Cooperatives/Associations (SPO) in coffee',
        },
        {
          value: 'rainforest_4c',
          label: 'Rainforest Alliance or 4C Services',
          description: 'Widely recognized by EU roasters for both commercial estates and cooperatives.',
          badgeHint: 'Compatible with hired-labor estates and cooperatives',
        },
        {
          value: 'organic_eu',
          label: 'EU Organic Certification (Reg. EU 2018/848)',
          description: 'Organic certification with TRACES electronic COI issuance.',
          badgeHint: 'Requires synthetic-free inputs + mandatory conversion period',
        },
      ],
    },
    result: {
      eudrAlertBadge: 'Critical Alert · EUDR Regulatory Block',
      recommendedBadge: 'Primary Certification Recommendation',
      alternativesLabel: 'Alternatives / Complementary Paths:',
      gotoCalcBtn: 'Simulate in Financial Calculator',
      timeCardLabel: 'Estimated Readiness Timeline',
      timeCardNote: 'Includes documentation prep, internal inspection, and initial external audit.',
      investmentCardLabel: 'Expected Investment Level',
      gpsCardLabel: 'Applicable EUDR GPS Rule',
      gpsPointShort: 'Single GPS Point',
      gpsPolygonShort: 'GeoJSON Polygon',
      actionPlanTitle: 'Immediate Field Execution Plan',
      adjustAnswersBtn: 'Adjust Questionnaire Answers',
      supportKicker: 'AgroCertifica Technical Support',
      supportTitle: 'Want to validate this diagnostic with an EUDR / FLOCERT specialist?',
      supportSubtitle: 'Your simulator answers are automatically attached to your consultation request.',
    },
    conflicts: {
      fairtradeHiredTitle: 'Profile Incompatibility: Fairtrade Restricted to Small Producer Organizations',
      fairtradeHiredMsg:
        'Profile Incompatibility: For coffee, the Fairtrade standard certifies exclusively democratic small producer organizations (cooperatives/associations). Individual commercial/hired-labor estates must opt for Rainforest Alliance or 4C.',
      eudrEuTitle: 'Regulatory Block (EUDR - Reg. EU 2023/1115)',
      eudrEuMsg:
        'Regulatory Block (EUDR - Reg. EU 2023/1115): Lots originating from land deforested after December 31, 2020 are legally prohibited from entering the European Union, regardless of environmental permits in Brazil.',
      organicImmediateTitle: 'Technical Incompatibility (Law 10.831/2003 & Reg. EU 2018/848)',
      organicImmediateMsg:
        'Technical Incompatibility (Law 10.831/2003 & Reg. EU 2018/848): Organic production prohibits synthetic chemical inputs and requires a mandatory 2-to-3-year conversion period before certification.',
      areaOver4haPointTitle: 'EUDR Geolocation Requirement (> 4 hectares)',
      areaOver4haPointMsg:
        'EUDR Geolocation Requirement: Properties above 4 hectares must submit a complete georeferenced perimeter polygon (GeoJSON/KML file) for all coffee plots, rather than a single GPS point.',
    },
  },
  fr: {
    headerKicker: 'Diagnostic Stratégique en 6 Étapes · EUDR & Labels Durables',
    headerTitle: 'Simulateur de Certification et Conformité Export',
    headerSubtitle:
      'Répondez aux 6 questions ci-dessous (profil, surface, historique post-2020, intrants, post-récolte et canal de vente) pour obtenir la recommandation idéale et les alertes réglementaires.',
    resetBtnLabel: 'Effacer / Recommencer la Simulation',
    stepProgressLabel: 'Étape {step} sur 6',
    completedProgressLabel: 'Diagnostic Terminé (6/6)',
    stepperHint: 'Cliquez sur une étape pour revoir ou modifier votre réponse',
    stepLabels: ['Profil', 'Surface Café', 'Historique 2020', 'Intrants', 'Post-Récolte', 'Canal Vente'],
    viewDiagnosticTab: 'Voir Diagnostic',
    prevBtn: 'Question Précédente',
    nextBtn: 'Question Suivante',
    finishBtn: 'Générer le Diagnostic Complet',
    selectRequiredNotice: 'Veuillez sélectionner une option avant de passer à l’étape suivante.',
    incompleteBlockedNotice:
      'Veuillez compléter les 6 étapes avant de générer le diagnostic complet.',
    conflictBlockingHeader: 'Incompatibilité Réglementaire Détectée — Diagnostic Bloqué',
    conflictBlockingSub:
      'Résolvez les conflits ci-dessous en ajustant vos réponses avant de générer le diagnostic.',
    investmentLevels: { Baixo: 'Faible', Moderado: 'Modéré', Elevado: 'Élevé' },
    steps: {
      s1Kicker: 'Question 1 sur 6 · Structure Juridique',
      s1Title: 'Quel est le profil productif de l’exploitation ou de l’organisation ?',
      s1Sub: 'La forme juridique détermine immédiatement l’éligibilité aux labels (ex. : Fairtrade Café exige une organisation démocratique SPO).',
      s2Kicker: 'Question 2 sur 6 · Échelle & Géolocalisation EUDR',
      s2Title: 'Quelle est la surface plantée en café par parcelle ou domaine ?',
      s2SubBefore: 'Le Règlement UE 2023/1115 (',
      s2EudrInline: 'EUDR',
      s2SubAfter: ') distingue l’exigence GPS au seuil de 4 hectares.',
      s3Kicker: 'Question 3 sur 6 · Historique Environnemental',
      s3Title: 'Quand la surface caféière a-t-elle été ouverte ou implantée ?',
      s3SubBefore: 'Toute déforestation après le',
      s3DateBold: '31 décembre 2020',
      s3SubAfter: 'bloque l’accès au marché européen, même avec autorisation locale au Brésil.',
      s3bTitle: '3b. Format de Géolocalisation EUDR disponible :',
      s4Kicker: 'Question 4 sur 6 · Gestion des Intrants & Résidus',
      s4Title: 'Comment sont gérés les intrants sur la plantation ?',
      s4SubBefore: 'Évaluez votre conduite actuelle (',
      s4LmrInline: 'LMR UE',
      s4SubMid: ') et votre objectif biologique (',
      s4OrgInline: 'Règl. UE 2018/848',
      s4SubAfter: ').',
      s4bTitle: '4b. Objectif spécifique de Certification Biologique :',
      s5Kicker: 'Question 5 sur 6 · Infrastructure Post-Récolte',
      s5Title: 'Quelle infrastructure de séchage et de stockage est disponible ?',
      s5SubBefore: 'Elle conditionne le risque sanitaire d’',
      s5OtaInline: 'Ochratoxine A',
      s5SubMid: 'et la capacité de',
      s5SegInline: 'ségrégation physique',
      s5SubAfter: 'exigée en audit.',
      s6Kicker: 'Question 6 sur 6 · Stratégie Commerciale & Label Visé',
      s6Title: 'Par quel canal souhaitez-vous commercialiser le café ?',
      s6SubBefore: 'Le débouché détermine l’obligation EUDR dans',
      s6TracesInline: 'TRACES',
      s6SubAfter: 'et les labels accessibles.',
      s6bTitle: '6b. Label de Certification Souhaité :',
    },
    options: {
      profile: [
        { value: 'individual_family', label: 'Producteur Individuel (Agriculture Familiale)', description: 'Exploitation familiale livrant ou non à une coopérative régionale.', badgeHint: 'Éligible à Fairtrade uniquement via une Coopérative SPO' },
        { value: 'individual_hired', label: 'Exploitation Individuelle Patronale (Main-d’œuvre Salariée)', description: 'Domaine commercial employant de la main-d’œuvre salariée permanente.', badgeHint: 'Accès direct à Rainforest Alliance & 4C (inéligible Fairtrade Café)' },
        { value: 'cooperative', label: 'Coopérative ou Association de Producteurs', description: 'Organisation collective démocratique (1 membre = 1 voix).', badgeHint: 'Éligibilité complète Fairtrade (SPO) + DDS agrégée TRACES' },
      ],
      area: [
        { value: 'up_to_4ha', label: 'Jusqu’à 4 hectares (≤ 4 ha)', description: 'Petites parcelles caféières ≤ 4 hectares.', badgeHint: 'EUDR : Point GPS unique autorisé' },
        { value: '4_to_50ha', label: 'De 4 à 50 hectares (4 – 50 ha)', description: 'Parcelles commerciales nécessitant un contour périmétrique complet.', badgeHint: 'EUDR : Polygone GeoJSON obligatoire par parcelle' },
        { value: 'over_50ha', label: 'Plus de 50 hectares (> 50 ha)', description: 'Grands domaines commerciaux orientés exportation en volume.', badgeHint: 'EUDR : Polygones GeoJSON WGS 84 + analyses LMR ISO 17025' },
      ],
      deforestation: [
        { value: 'pre_2020', label: 'Antérieure au 31/12/2020 (Surface consolidée)', description: 'Tout le café exporté provient de terres ouvertes avant la date butoir EUDR.', badgeHint: 'Conforme au critère Zéro Déforestation de l’UE' },
        { value: 'post_2020', label: 'Suppression de végétation / déforestation après le 31/12/2020', description: 'Tout ou partie des parcelles résulte d’une conversion postérieure au 31/12/2020.', badgeHint: 'Incompatible avec l’exportation vers l’UE (blocage EUDR)' },
      ],
      geoType: [
        { value: 'single_point', label: 'Seulement 1 coordonnée GPS centrale (point unique)', description: 'Point lat/lon simplifié à 6 décimales sans polygone complet.', badgeHint: 'Autorisé par l’EUDR uniquement ≤ 4 hectares' },
        { value: 'polygon_geojson', label: 'Polygone périmétrique complet (fichier GeoJSON / KML)', description: 'Contour géoréférencé fermé WGS 84 de toutes les parcelles.', badgeHint: 'Obligatoire au-delà de 4 ha (valide à toute échelle)' },
        { value: 'no_geo', label: 'Pas encore de relevé géoréférencé', description: 'Le relevé GPS devra être réalisé avant la soumission DDS sur TRACES.', badgeHint: 'À intégrer au plan de mise en conformité' },
      ],
      inputs: [
        { value: 'synthetic_mip', label: 'Usage continu de pesticides chimiques de synthèse (Conventionnel / MIP)', description: 'Emploie fongicides, herbicides ou insecticides de synthèse en lutte raisonnée.', badgeHint: 'Exige respect PML & LMR UE (incompatible avec bio immédiat)' },
        { value: 'organic_transition', label: 'Conduite sans produits de synthèse / Bio-intrants', description: 'Remplacement complet par des bio-intrants pour la certification biologique.', badgeHint: 'Compatible Règl. (UE) 2018/848 après conversion' },
      ],
      organicIntent: [
        { value: 'none', label: 'Certification Durable Conventionnelle (4C / Rainforest / Fairtrade)', description: 'Maintient la lutte raisonnée conforme LMR UE sans viser le bio cette campagne.', badgeHint: 'Sans délai de conversion biologique' },
        { value: 'transition_2_3y', label: 'Lancer une Conversion Biologique (2 à 3 ans)', description: 'Arrêt des synthétiques et audit de conversion de 24 à 36 mois.', badgeHint: 'Conforme Loi 10.831/2003 & Règl. (UE) 2018/848' },
        { value: 'immediate_no_transition', label: 'Certification Biologique immédiate sans transition', description: 'Souhaite vendre la prochaine récolte comme bio certifié sans période de conversion.', badgeHint: 'Interdit en cas d’usage continu de produits de synthèse' },
      ],
      postHarvest: [
        { value: 'complete', label: 'Complète : lits surélevés/asphalte, séchoir et silos séparés', description: 'Séchage rapide à 11–12 % et isolement physique strict des lots.', badgeHint: 'Faible risque Ochratoxine A (OTA) & haute traçabilité' },
        { value: 'partial', label: 'Partielle : manque couverture, séchoir ou séparation des silos', description: 'Aire cimentée présente mais partage des silos ou séchage tiers.', badgeHint: 'Exige signalétique et procédures de séparation' },
        { value: 'basic_ground', label: 'Basique : séchage à même la terre ou stockage mélangé', description: 'Séchage lent au sol sans séparation par parcelle.', badgeHint: 'Risque élevé d’Ochratoxine A (> 3,0 µg/kg)' },
      ],
      salesChannel: [
        { value: 'via_coop', label: 'Export vers l’Union Européenne via Coopérative / Association', description: 'Livraison pour usinage et exportation collective vers l’Europe.', badgeHint: 'Soumis à l’EUDR · Mutualisation SCI' },
        { value: 'trading', label: 'Export vers l’Union Européenne via Trading / Courtier', description: 'Vente à des exportateurs expédiant vers les ports européens.', badgeHint: 'Soumis à l’EUDR · GeoJSON/GPS et CAR requis' },
        { value: 'direct_export', label: 'Export Direct vers Importateurs/Torréfacteurs de l’UE', description: 'Dédouanement propre (DU-E, ePhyto) vers l’Union européenne.', badgeHint: 'Soumis à l’EUDR · DDS TRACES, LMR & OTA requis' },
        { value: 'non_eu', label: 'Marché Intérieur Brésilien ou Destinations Hors UE', description: 'Ventes hors champ d’application du Règlement (UE) 2023/1115.', badgeHint: 'Hors restriction douanière EUDR' },
      ],
      desiredSeal: [
        { value: 'recommended', label: 'Suggestion Automatique AgroCertifica', description: 'Le simulateur recommande le label optimal selon votre profil.', badgeHint: 'Recommandation technique neutre' },
        { value: 'fairtrade', label: 'Certification Fairtrade (Prix Minimum & Prime Sociale)', description: 'Vise le plancher 1,80 US$/lb FOB et la Prime Sociale de 0,20 US$/lb.', badgeHint: 'Réservé aux Coopératives/Associations SPO pour le café' },
        { value: 'rainforest_4c', label: 'Rainforest Alliance ou 4C Services', description: 'Labels reconnus pour domaines commerciaux et groupes.', badgeHint: 'Compatible fermes patronales et coopératives' },
        { value: 'organic_eu', label: 'Biologique UE (Règl. UE 2018/848)', description: 'Certification biologique avec émission électronique de COI dans TRACES.', badgeHint: 'Exige zéro synthèse + période de conversion légale' },
      ],
    },
    result: {
      eudrAlertBadge: 'Alerte Critique · Blocage Réglementaire EUDR',
      recommendedBadge: 'Recommandation Principale de Certification',
      alternativesLabel: 'Alternatives / Parcours Complémentaires :',
      gotoCalcBtn: 'Simuler dans la Calculatrice ROI',
      timeCardLabel: 'Délai Estimé de Mise en Conformité',
      timeCardNote: 'Inclut préparation documentaire, contrôle interne et audit externe initial.',
      investmentCardLabel: 'Niveau d’Investissement Prévu',
      gpsCardLabel: 'Règle GPS / EUDR Applicable',
      gpsPointShort: 'Point GPS Unique',
      gpsPolygonShort: 'Polygone GeoJSON',
      actionPlanTitle: 'Plan d’Exécution Immédiate sur le Terrain',
      adjustAnswersBtn: 'Modifier les Réponses',
      supportKicker: 'Appui Technique AgroCertifica',
      supportTitle: 'Valider ce diagnostic avec un spécialiste EUDR / FLOCERT ?',
      supportSubtitle: 'Vos réponses au simulateur seront jointes automatiquement à votre demande.',
    },
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilité de Profil : Fairtrade Réservé aux Coopératives SPO',
      fairtradeHiredMsg:
        'Incompatibilité de Profil : Pour le café, Fairtrade certifie exclusivement des organisations démocratiques de petits producteurs (coopératives/associations). Les fermes patronales individuelles doivent opter pour Rainforest Alliance ou 4C.',
      eudrEuTitle: 'Blocage Réglementaire (EUDR - Règl. UE 2023/1115)',
      eudrEuMsg:
        'Blocage Réglementaire (EUDR - Règl. UE 2023/1115) : Les lots issus de terres déboisées après le 31 décembre 2020 sont légalement interdits d’entrée dans l’UE, quelle que soit l’autorisation environnementale au Brésil.',
      organicImmediateTitle: 'Incompatibilité Technique (Loi 10.831/2003 & Règl. UE 2018/848)',
      organicImmediateMsg:
        'Incompatibilité Technique (Loi 10.831/2003 & Règl. UE 2018/848) : L’agriculture biologique interdit les intrants chimiques de synthèse et impose 2 à 3 ans de conversion obligatoire avant la certification.',
      areaOver4haPointTitle: 'Exigence de Géolocalisation EUDR (> 4 hectares)',
      areaOver4haPointMsg:
        'Exigence de Géolocalisation EUDR : Les parcelles de plus de 4 hectares exigent obligatoirement un polygone géoréférencé complet (GeoJSON/KML) de toutes les parcelles, et non un point GPS unique.',
    },
  },
  de: {
    headerKicker: 'Strategische 6-Schritte-Diagnose · EUDR & Nachhaltigkeitssiegel',
    headerTitle: 'Zertifizierungs- & Export-Compliance-Simulator',
    headerSubtitle:
      'Beantworten Sie die 6 Fragen zu Profil, Fläche, Historie nach 2020, Pflanzenschutz, Nachernte und Vertriebskanal für Ihre optimale Zertifizierungsempfehlung.',
    resetBtnLabel: 'Zurücksetzen / Neu starten',
    stepProgressLabel: 'Schritt {step} von 6',
    completedProgressLabel: 'Diagnose Abgeschlossen (6/6)',
    stepperHint: 'Klicken Sie auf einen Schritt, um Ihre Antwort zu prüfen oder zu ändern',
    stepLabels: ['Profil', 'Fläche', 'Historie 2020', 'Pflanzenschutz', 'Nachernte', 'Vertrieb'],
    viewDiagnosticTab: 'Diagnose ansehen',
    prevBtn: 'Vorherige Frage',
    nextBtn: 'Nächste Frage',
    finishBtn: 'Vollständige Diagnose erstellen',
    selectRequiredNotice: 'Bitte wählen Sie eine Option aus, bevor Sie fortfahren.',
    incompleteBlockedNotice:
      'Bitte beantworten Sie alle 6 Schritte, bevor Sie die Diagnose erstellen.',
    conflictBlockingHeader: 'Regulatorischer Konflikt erkannt — Diagnose blockiert',
    conflictBlockingSub:
      'Beheben Sie die folgenden Konflikte in Ihren Antworten, bevor Sie eine Empfehlung erstellen.',
    investmentLevels: { Baixo: 'Niedrig', Moderado: 'Mittel', Elevado: 'Hoch' },
    steps: {
      s1Kicker: 'Frage 1 von 6 · Rechtsform',
      s1Title: 'Welches Betriebsprofil hat Ihr Betrieb oder Ihre Organisation?',
      s1Sub: 'Die Rechtsform entscheidet sofort über die Siegel-Zulassung (Fairtrade Kaffee erfordert eine demokratische SPO).',
      s2Kicker: 'Frage 2 von 6 · Fläche & EUDR-Geolokalisierung',
      s2Title: 'Wie groß ist die bepflanzte Kaffeefläche je Parzelle oder Betrieb?',
      s2SubBefore: 'Die EU-Verordnung 2023/1115 (',
      s2EudrInline: 'EUDR',
      s2SubAfter: ') unterscheidet GPS-Anforderungen an der 4-Hektar-Grenze.',
      s3Kicker: 'Frage 3 von 6 · Flächenhistorie & Stichtag',
      s3Title: 'Wann wurde die Kaffeefläche erschlossen bzw. angelegt?',
      s3SubBefore: 'Jede Entwaldung nach dem',
      s3DateBold: '31. Dezember 2020',
      s3SubAfter: 'sperrt den Zugang zum EU-Markt, selbst bei brasilianischer Genehmigung.',
      s3bTitle: '3b. Vorhandenes EUDR-Geolokalisierungsformat:',
      s4Kicker: 'Frage 4 von 6 · Betriebsmittel & Rückstände',
      s4Title: 'Wie erfolgt das Pflanzenschutz- und Düngemanagement?',
      s4SubBefore: 'Prüfen Sie Ihren Einsatz (',
      s4LmrInline: 'EU-RHG',
      s4SubMid: ') sowie das Ziel Bio-Kaffee (',
      s4OrgInline: 'VO EU 2018/848',
      s4SubAfter: ').',
      s4bTitle: '4b. Spezifisches Bio-Zertifizierungsziel:',
      s5Kicker: 'Frage 5 von 6 · Nachernte & Trocknung',
      s5Title: 'Welche Infrastruktur für Trocknung und Lagerung steht bereit?',
      s5SubBefore: 'Sie bestimmt das Risiko für',
      s5OtaInline: 'Ochratoxin A',
      s5SubMid: 'und die geforderte',
      s5SegInline: 'physische Trennung',
      s5SubAfter: '.',
      s6Kicker: 'Frage 6 von 6 · Vertriebsweg & Wunschsiegel',
      s6Title: 'Über welchen Kanal möchten Sie den Kaffee vermarkten?',
      s6SubBefore: 'Der Zielmarkt bestimmt die EUDR-Pflicht in',
      s6TracesInline: 'TRACES',
      s6SubAfter: 'und die Siegel-Eignung.',
      s6bTitle: '6b. Angestrebtes Zertifizierungssiegel:',
    },
    options: {
      profile: [
        { value: 'individual_family', label: 'Einzelbetrieb (Familienlandwirtschaft)', description: 'Familiengeführter Betrieb mit oder ohne Lieferung an eine Genossenschaft.', badgeHint: 'Fairtrade nur über eine SPO-Genossenschaft möglich' },
        { value: 'individual_hired', label: 'Einzelbetrieb (Arbeitgeber-Plantage)', description: 'Kommerzieller Einzelbetrieb mit festangestellten Arbeitskräften.', badgeHint: 'Direktzugang zu Rainforest Alliance & 4C (kein Fairtrade Kaffee)' },
        { value: 'cooperative', label: 'Kooperative oder Erzeugervereinigung', description: 'Demokratische Gemeinschaftsorganisation (1 Mitglied = 1 Stimme).', badgeHint: 'Volle Eignung für Fairtrade (SPO) + gebündelte TRACES-DDS' },
      ],
      area: [
        { value: 'up_to_4ha', label: 'Bis 4 Hektar (≤ 4 ha)', description: 'Kleinparzellen bis höchstens 4 Hektar.', badgeHint: 'EUDR: Einzelner GPS-Punkt zulässig' },
        { value: '4_to_50ha', label: '4 bis 50 Hektar (4 – 50 ha)', description: 'Mittlere Erwerbsflächen mit vollständiger Umfangskartierung.', badgeHint: 'EUDR: Geschlossenes GeoJSON-Polygon Pflicht' },
        { value: 'over_50ha', label: 'Über 50 Hektar (> 50 ha)', description: 'Großbetriebe für Exportmengen.', badgeHint: 'EUDR: GeoJSON-Polygone + ISO-17025-RHG-Analysen' },
      ],
      deforestation: [
        { value: 'pre_2020', label: 'Vor dem 31.12.2020 (Etablierte Fläche)', description: 'Gesamter Exportkaffee stammt von Flächen vor dem EUDR-Stichtag.', badgeHint: 'Konform mit EU-Entwaldungsfreiheit' },
        { value: 'post_2020', label: 'Vegetationsrodung / Entwaldung nach dem 31.12.2020', description: 'Teile oder alle Parzellen wurden nach dem 31.12.2020 gerodet.', badgeHint: 'Unvereinbar mit EU-Exporten (EUDR-Zollsperre)' },
      ],
      geoType: [
        { value: 'single_point', label: 'Nur 1 zentrale GPS-Koordinate (Einzelpunkt)', description: 'Vereinfachter Einzelpunkt (6 Dezimalstellen) ohne vollständigen Parzellenumriss.', badgeHint: 'Laut EUDR nur bis ≤ 4 Hektar zulässig' },
        { value: 'polygon_geojson', label: 'Vollständiges Umriss-Polygon (GeoJSON / KML-Datei)', description: 'Geschlossene WGS-84-Geometrie aller Kaffeeparzellen.', badgeHint: 'Pflicht über 4 ha (für jede Betriebsgröße gültig)' },
        { value: 'no_geo', label: 'Noch keine Georeferenzierung vorhanden', description: 'Vermessung muss vor der TRACES-DDS-Einreichung erfolgen.', badgeHint: 'In den Vorbereitungsplan aufnehmen' },
      ],
      inputs: [
        { value: 'synthetic_mip', label: 'Kontinuierlicher Einsatz synthetischer Pflanzenschutzmittel (Konventionell / IPM)', description: 'Einsatz synthetischer Fungizide, Herbizide oder Insektizide im IPM.', badgeHint: 'Erfordert PML-Verzicht & EU-RHG (kein sofortiges Bio)' },
        { value: 'organic_transition', label: 'Synthesefreier Anbau / Bio-Betriebsmittel', description: 'Verzicht auf synthetische Chemie für Bio-Zertifizierung.', badgeHint: 'Konform mit VO (EU) 2018/848 nach Umstellung' },
      ],
      organicIntent: [
        { value: 'none', label: 'Nachhaltiges konventionelles Siegel (4C / Rainforest / Fairtrade)', description: 'Beibehaltung des IPM nach EU-RHG ohne Bio-Antrag.', badgeHint: 'Keine Bio-Umstellungsfrist nötig' },
        { value: 'transition_2_3y', label: 'Bio-Umstellungsplan starten (2 bis 3 Jahre)', description: 'Absetzen synthetischer Mittel und 24–36 Monate auditierte Umstellung.', badgeHint: 'Konform mit Gesetz 10.831/2003 & VO (EU) 2018/848' },
        { value: 'immediate_no_transition', label: 'Sofortige Bio-Zertifizierung ohne Umstellungsfrist', description: 'Sofortiger Export der nächsten Ernte als zertifizierter Bio-Kaffee.', badgeHint: 'Unzulässig bei laufendem Einsatz synthetischer Mittel' },
      ],
      postHarvest: [
        { value: 'complete', label: 'Vollständig: Hochbeete/Asphalt, Trockner & getrennte Silos', description: 'Schnelle Trocknung auf 11–12 % bei strikter Chargentrennung.', badgeHint: 'Geringes OTA-Risiko & hohe Rückverfolgbarkeit' },
        { value: 'partial', label: 'Teilweise: Überdachung, Trockner oder Silotrennung fehlt', description: 'Befestigte Fläche vorhanden, aber geteilte Annahme/Silos.', badgeHint: 'Erfordert Beschilderung und Trennungsnachweise' },
        { value: 'basic_ground', label: 'Basis: Erdbodentrocknung oder gemischte Lagerung', description: 'Langsame Bodentrocknung ohne Chargenkontrolle.', badgeHint: 'Hohes Ochratoxin-A-Risiko (> 3,0 µg/kg)' },
      ],
      salesChannel: [
        { value: 'via_coop', label: 'Export in die Europäische Union über Kooperative / Vereinigung', description: 'Gemeinschaftliche Aufbereitung und EU-Export über die Genossenschaft.', badgeHint: 'EUDR-pflichtig · Kostenteilung via IKS' },
        { value: 'trading', label: 'Export in die Europäische Union über Handelshaus / Broker', description: 'Verkauf an Exporteure mit Zielhafen in Europa.', badgeHint: 'EUDR-pflichtig · GeoJSON/GPS & CAR nötig' },
        { value: 'direct_export', label: 'Direktexport an Importeure/Röstereien in der EU', description: 'Eigene Zollabfertigung direkt in die EU.', badgeHint: 'EUDR-pflichtig · TRACES-DDS, RHG & OTA nötig' },
        { value: 'non_eu', label: 'Brasilianischer Binnenmarkt oder Nicht-EU-Ziele', description: 'Vermarktung außerhalb des Geltungsbereichs der VO (EU) 2023/1115.', badgeHint: 'Kein EU-EUDR-Importverbot' },
      ],
      desiredSeal: [
        { value: 'recommended', label: 'Automatische AgroCertifica-Empfehlung', description: 'Wählt das passendste Siegel nach Rechtsform und Anbauweise.', badgeHint: 'Neutrale Fachempfehlung' },
        { value: 'fairtrade', label: 'Fairtrade-Zertifizierung (Mindestpreis & Sozialprämie)', description: 'Sichert 1,80 US$/lb FOB-Mindestpreis und 0,20 US$/lb Prämie.', badgeHint: 'Exklusiv für Kleinbauern-Kooperativen (SPO) bei Kaffee' },
        { value: 'rainforest_4c', label: 'Rainforest Alliance oder 4C Services', description: 'Für kommerzielle Plantagen und Kooperativen anerkannt.', badgeHint: 'Kompatibel mit Arbeitgeberbetrieben und Gruppen' },
        { value: 'organic_eu', label: 'EU-Bio-Zertifizierung (VO EU 2018/848)', description: 'Bio-Siegel inkl. elektronischem TRACES-COI.', badgeHint: 'Erfordert Verzicht auf Synthetik + Umstellungszeit' },
      ],
    },
    result: {
      eudrAlertBadge: 'Kritische Warnung · EUDR-Exportsperre',
      recommendedBadge: 'Zentrale Zertifizierungsempfehlung',
      alternativesLabel: 'Alternativen / Ergänzende Pfade:',
      gotoCalcBtn: 'Im Finanzrechner simulieren',
      timeCardLabel: 'Geschätzte Umsetzungsdauer',
      timeCardNote: 'Umfasst Dokumentation, interne Prüfung und Erstaudit.',
      investmentCardLabel: 'Erwartetes Investitionsniveau',
      gpsCardLabel: 'Anwendbare EUDR-GPS-Regel',
      gpsPointShort: 'Einzelner GPS-Punkt',
      gpsPolygonShort: 'GeoJSON-Polygon',
      actionPlanTitle: 'Sofortiger Maßnahmenplan im Feld',
      adjustAnswersBtn: 'Antworten anpassen',
      supportKicker: 'AgroCertifica Fachberatung',
      supportTitle: 'Diagnose mit einem EUDR-/FLOCERT-Experten prüfen?',
      supportSubtitle: 'Ihre Simulator-Antworten werden automatisch angehängt.',
    },
    conflicts: {
      fairtradeHiredTitle: 'Profilinkompatibilität: Fairtrade auf Kleinbauern-Kooperativen beschränkt',
      fairtradeHiredMsg:
        'Profilinkompatibilität: Der Fairtrade-Standard für Kaffee zertifiziert ausschließlich demokratische Kleinbauernorganisationen (Kooperativen/Vereinigungen). Einzelbetriebe mit Lohnarbeit müssen Rainforest Alliance oder 4C wählen.',
      eudrEuTitle: 'Regulatorische Sperre (EUDR - VO EU 2023/1115)',
      eudrEuMsg:
        'Regulatorische Sperre (EUDR - VO EU 2023/1115): Kaffeepartien von nach dem 31. Dezember 2020 entwaldeten Flächen dürfen unabhängig von brasilianischen Umweltgenehmigungen nicht in die EU eingeführt werden.',
      organicImmediateTitle: 'Technische Unvereinbarkeit (Gesetz 10.831/2003 & VO EU 2018/848)',
      organicImmediateMsg:
        'Technische Unvereinbarkeit (Gesetz 10.831/2003 & VO EU 2018/848): Der ökologische Landbau verbietet synthetische Chemie und verlangt vor der Zertifizierung eine Pflicht-Umstellungszeit (2 bis 3 Jahre).',
      areaOver4haPointTitle: 'EUDR-Geolokalisierungspflicht (> 4 Hektar)',
      areaOver4haPointMsg:
        'EUDR-Geolokalisierungspflicht: Betriebe über 4 Hektar erfordern zwingend ein vollständiges georeferenziertes Polygon (GeoJSON/KML-Datei) aller Parzellen statt nur eines einzelnen GPS-Punktes.',
    },
  },
  es: {
    headerKicker: 'Diagnóstico Estratégico en 6 Pasos · EUDR y Sellos Sostenibles',
    headerTitle: 'Simulador de Certificación y Conformidad de Exportación',
    headerSubtitle:
      'Responda las 6 preguntas sobre perfil, área, historial post-2020, insumos, poscosecha y canal de venta para recibir la recomendación ideal y alertas regulatorias.',
    resetBtnLabel: 'Limpiar / Reiniciar Simulación',
    stepProgressLabel: 'Paso {step} de 6',
    completedProgressLabel: 'Diagnóstico Completado (6/6)',
    stepperHint: 'Haga clic en cualquier paso para revisar o cambiar su respuesta',
    stepLabels: ['Perfil', 'Área Café', 'Historial 2020', 'Insumos', 'Poscosecha', 'Canal Venta'],
    viewDiagnosticTab: 'Ver Diagnóstico',
    prevBtn: 'Pregunta Anterior',
    nextBtn: 'Siguiente Pregunta',
    finishBtn: 'Generar Diagnóstico Completo',
    selectRequiredNotice: 'Seleccione una opción en este paso antes de avanzar.',
    incompleteBlockedNotice:
      'Complete los 6 pasos antes de generar el diagnóstico completo.',
    conflictBlockingHeader: 'Incompatibilidad Regulatoria Detectada — Diagnóstico Bloqueado',
    conflictBlockingSub:
      'Resuelva los conflictos abajo ajustando sus respuestas antes de generar la recomendación.',
    investmentLevels: { Baixo: 'Bajo', Moderado: 'Moderado', Elevado: 'Alto' },
    steps: {
      s1Kicker: 'Pregunta 1 de 6 · Estructura Jurídica',
      s1Title: '¿Cuál es el perfil productivo de la finca u organización?',
      s1Sub: 'La naturaleza jurídica define de inmediato los sellos elegibles (ej.: Fairtrade Café exige organización democrática SPO).',
      s2Kicker: 'Pregunta 2 de 6 · Escala y Geolocalización EUDR',
      s2Title: '¿Cuál es el área sembrada de café por parcela o finca?',
      s2SubBefore: 'El Reglamento UE 2023/1115 (',
      s2EudrInline: 'EUDR',
      s2SubAfter: ') diferencia las coordenadas GPS en el umbral de 4 hectáreas.',
      s3Kicker: 'Pregunta 3 de 6 · Historial Ambiental y Fecha de Corte',
      s3Title: '¿Cuándo ocurrió la apertura o implantación del cafetal?',
      s3SubBefore: 'Cualquier deforestación posterior al',
      s3DateBold: '31 de diciembre de 2020',
      s3SubAfter: 'bloquea el acceso al mercado europeo, incluso con permiso legal en Brasil.',
      s3bTitle: '3b. Tipo de Geolocalización EUDR disponible en la finca:',
      s4Kicker: 'Pregunta 4 de 6 · Manejo Agronómico y Residuos',
      s4Title: '¿Cómo es el manejo de insumos en el cultivo?',
      s4SubBefore: 'Evalúe su manejo actual (',
      s4LmrInline: 'LMR UE',
      s4SubMid: ') y su interés en certificación orgánica (',
      s4OrgInline: 'Reg. UE 2018/848',
      s4SubAfter: ').',
      s4bTitle: '4b. Objetivo específico de Certificación Orgánica:',
      s5Kicker: 'Pregunta 5 de 6 · Infraestructura Poscosecha y Humedad',
      s5Title: '¿Qué estructura dispone para secado y almacenamiento?',
      s5SubBefore: 'Define el riesgo sanitario de',
      s5OtaInline: 'Ocratoxina A',
      s5SubMid: 'y la capacidad de',
      s5SegInline: 'segregación física',
      s5SubAfter: 'exigida en auditoría.',
      s6Kicker: 'Pregunta 6 de 6 · Estrategia Comercial y Sello Deseado',
      s6Title: '¿Por qué canal planea comercializar el café?',
      s6SubBefore: 'El destino define el cumplimiento EUDR en',
      s6TracesInline: 'TRACES',
      s6SubAfter: 'y la elegibilidad de cada sello.',
      s6bTitle: '6b. Sello de Certificación Pretendido:',
    },
    options: {
      profile: [
        { value: 'individual_family', label: 'Productor Individual (Agricultura Familiar)', description: 'Finca familiar, con o sin entregas a una cooperativa regional.', badgeHint: 'Elegible a Fairtrade solo vía Cooperativa SPO' },
        { value: 'individual_hired', label: 'Productor Individual (Finca Patronal)', description: 'Finca empresarial con mano de obra contratada permanente.', badgeHint: 'Acceso directo a Rainforest Alliance y 4C (inelegible a Fairtrade Café)' },
        { value: 'cooperative', label: 'Cooperativa o Asociación de Productores', description: 'Organización colectiva democrática (1 socio = 1 voto).', badgeHint: 'Elegibilidad plena Fairtrade (SPO) + DDS conjunta en TRACES' },
      ],
      area: [
        { value: 'up_to_4ha', label: 'Hasta 4 hectáreas (≤ 4 ha)', description: 'Parcelas pequeñas de hasta 4 hectáreas.', badgeHint: 'EUDR: Punto único GPS permitido' },
        { value: '4_to_50ha', label: 'De 4 a 50 hectáreas (4 – 50 ha)', description: 'Lotes comerciales medianos que requieren contorno perimetral.', badgeHint: 'EUDR: Polígono GeoJSON obligatorio por parcela' },
        { value: 'over_50ha', label: 'Más de 50 hectáreas (> 50 ha)', description: 'Fincas comerciales orientadas a volumen de exportación.', badgeHint: 'EUDR: Polígonos GeoJSON WGS 84 + análisis LMR ISO 17025' },
      ],
      deforestation: [
        { value: 'pre_2020', label: 'Anterior al 31/12/2020 (Área consolidada)', description: 'Todo el café de exportación proviene de áreas abiertas antes de la fecha de corte EUDR.', badgeHint: 'Cumple criterio Cero Deforestación de la UE' },
        { value: 'post_2020', label: 'Hubo supresión de vegetación/deforestación tras el 31/12/2020', description: 'Parte o totalidad del café proviene de áreas desmontadas después del 31/12/2020.', badgeHint: 'Incompatible con exportación a la UE (bloqueo EUDR)' },
      ],
      geoType: [
        { value: 'single_point', label: 'Solo 1 coordenada GPS central (punto único)', description: 'Registro simplificado con latitud/longitud centrales (6 decimales) sin contorno completo.', badgeHint: 'Permitido por EUDR solo para áreas ≤ 4 hectáreas' },
        { value: 'polygon_geojson', label: 'Polígono perimetral completo (archivo GeoJSON / KML)', description: 'Delimitación georreferenciada cerrada en WGS 84 de todas las parcelas.', badgeHint: 'Obligatorio para > 4 ha (válido en cualquier escala)' },
        { value: 'no_geo', label: 'Aún no dispongo de georreferenciación', description: 'Será necesario mapear las parcelas antes de emitir la DDS en TRACES.', badgeHint: 'Incluir levantamiento topográfico en la adecuación' },
      ],
      inputs: [
        { value: 'synthetic_mip', label: 'Uso continuo de plaguicidas químicos sintéticos (Convencional / MIP)', description: 'Aplica fungicidas, herbicidas o insecticidas sintéticos bajo MIP.', badgeHint: 'Exige vetar Lista PML y cuidar carencia LMR UE (incompatible con orgánico inmediato)' },
        { value: 'organic_transition', label: 'Manejo libre de sintéticos / Bioinsumos', description: 'Sustitución total de sintéticos por bioinsumos hacia certificación orgánica.', badgeHint: 'Alineado al Reg. (UE) 2018/848 tras período de transición' },
      ],
      organicIntent: [
        { value: 'none', label: 'Enfoque en Certificación Sostenible Convencional (4C / Rainforest / Fairtrade)', description: 'Mantiene MIP y LMR europeo sin solicitar sello orgánico ahora.', badgeHint: 'Sin espera de conversión orgánica' },
        { value: 'transition_2_3y', label: 'Iniciar Plan de Transición Orgánica (2 a 3 años)', description: 'Suspender sintéticos y cumplir 24 a 36 meses de conversión auditada.', badgeHint: 'Conforme Ley 10.831/2003 y Reg. (UE) 2018/848' },
        { value: 'immediate_no_transition', label: 'Certificación Orgánica inmediata sin transición', description: 'Pretende exportar la próxima cosecha como orgánico certificado sin período de conversión.', badgeHint: 'Prohibido si hubo uso continuo de insumos sintéticos' },
      ],
      postHarvest: [
        { value: 'complete', label: 'Completa: camas elevadas/asfalto, secador y silos separados', description: 'Secado rápido al 11–12% manteniendo lotes certificados aislados.', badgeHint: 'Bajo riesgo de Ocratoxina A (OTA) y alta trazabilidad' },
        { value: 'partial', label: 'Parcial: falta techo, secador o separación física de silos', description: 'Patio pavimentado pero comparte silos o terceriza secado.', badgeHint: 'Exige señalización y registros de segregación física' },
        { value: 'basic_ground', label: 'Básica: secado en tierra o almacenamiento conjunto', description: 'Secado lento en suelo directo sin control por parcela.', badgeHint: 'Alto riesgo de Ocratoxina A (> 3,0 µg/kg)' },
      ],
      salesChannel: [
        { value: 'via_coop', label: 'Exportación a la Unión Europea vía Cooperativa / Asociación', description: 'Entrega para trilla y exportación colectiva hacia Europa.', badgeHint: 'Sujeto a EUDR · Diluye costos mediante SCI' },
        { value: 'trading', label: 'Exportación a la Unión Europea vía Trading / Exportadora', description: 'Venta a exportadoras brasileñas con destino a puertos europeos.', badgeHint: 'Sujeto a EUDR · Requiere GeoJSON/GPS y CAR' },
        { value: 'direct_export', label: 'Exportación Directa a Importadores/Tostadores en la UE', description: 'Despacho aduanero propio (DU-E, ePhyto) directo a Europa.', badgeHint: 'Sujeto a EUDR · Exige DDS TRACES, LMR y OTA' },
        { value: 'non_eu', label: 'Mercado Interno Brasileño o Destinos Fuera de la UE', description: 'Ventas excluidas del alcance del Reglamento (UE) 2023/1115.', badgeHint: 'Fuera del bloqueo aduanero EUDR' },
      ],
      desiredSeal: [
        { value: 'recommended', label: 'Sugerencia Automática AgroCertifica', description: 'El sistema selecciona el sello más viable según su perfil.', badgeHint: 'Recomendación técnica neutral' },
        { value: 'fairtrade', label: 'Certificación Fairtrade (Precio Mínimo y Prima Social)', description: 'Busca piso US$ 1,80/lb FOB y Prima Social de US$ 0,20/lb.', badgeHint: 'Exclusivo para Cooperativas/Asociaciones SPO en café' },
        { value: 'rainforest_4c', label: 'Rainforest Alliance o 4C Services', description: 'Aceptados por tostadores para fincas patronales y grupos.', badgeHint: 'Compatible con fincas patronales y cooperativas' },
        { value: 'organic_eu', label: 'Orgánico Unión Europea (Reg. UE 2018/848)', description: 'Certificación orgánica con emisión electrónica de COI en TRACES.', badgeHint: 'Exige manejo sin sintéticos + conversión legal' },
      ],
    },
    result: {
      eudrAlertBadge: 'Alerta Crítica · Impedimento Regulatorio EUDR',
      recommendedBadge: 'Recomendación Principal de Certificación',
      alternativesLabel: 'Alternativas / Rutas Complementarias:',
      gotoCalcBtn: 'Simular en Calculadora Financiera',
      timeCardLabel: 'Plazo Estimado de Adecuación',
      timeCardNote: 'Considera preparación documental, inspección interna y auditoría inicial.',
      investmentCardLabel: 'Nivel de Inversión Previsto',
      gpsCardLabel: 'Regla GPS / EUDR Aplicable',
      gpsPointShort: 'Punto Único GPS',
      gpsPolygonShort: 'Polígono GeoJSON',
      actionPlanTitle: 'Plan Inmediato de Ejecución en Campo',
      adjustAnswersBtn: 'Ajustar Respuestas del Cuestionario',
      supportKicker: 'Apoyo Técnico AgroCertifica',
      supportTitle: '¿Desea validar este diagnóstico con un especialista EUDR / FLOCERT?',
      supportSubtitle: 'Sus respuestas del simulador se adjuntarán automáticamente a su consulta.',
    },
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilidad de Perfil: Fairtrade Exclusivo para Cooperativas SPO',
      fairtradeHiredMsg:
        'Incompatibilidad de Perfil: El estándar Fairtrade para café certifica exclusivamente organizaciones democráticas de pequeños productores (cooperativas/asociaciones). Las fincas individuales patronales deben optar por Rainforest Alliance o 4C.',
      eudrEuTitle: 'Bloqueo Regulatorio (EUDR - Reg. UE 2023/1115)',
      eudrEuMsg:
        'Bloqueo Regulatorio (EUDR - Reg. UE 2023/1115): Los lotes procedentes de áreas deforestadas después del 31 de diciembre de 2020 tienen legalmente prohibido el ingreso a la Unión Europea, independientemente de permisos ambientales en Brasil.',
      organicImmediateTitle: 'Incompatibilidad Técnica (Ley 10.831/2003 y Reg. UE 2018/848)',
      organicImmediateMsg:
        'Incompatibilidad Técnica (Ley 10.831/2003 y Reg. UE 2018/848): La producción orgánica prohíbe insumos químicos sintéticos y exige un período obligatorio de conversión (2 a 3 años) antes de la certificación.',
      areaOver4haPointTitle: 'Exigencia de Geolocalización EUDR (> 4 hectáreas)',
      areaOver4haPointMsg:
        'Exigencia de Geolocalización EUDR: Las propiedades de más de 4 hectáreas exigen obligatoriamente el polígono georreferenciado completo (archivo GeoJSON/KML) de todas las parcelas, y no solo un punto único.',
    },
  },
  it: {
    headerKicker: 'Diagnostica Strategica in 6 Passi · EUDR e Marchi Sostenibili',
    headerTitle: 'Simulatore di Certificazione e Conformità Export',
    headerSubtitle:
      'Rispondi alle 6 domande seguenti su profilo, superficie, storico post-2020, fitofarmaci, post-raccolta e canale commerciale per ottenere la certificazione ideale e gli avvisi normativi.',
    resetBtnLabel: 'Cancella / Riavvia Simulazione',
    stepProgressLabel: 'Fase {step} di 6',
    completedProgressLabel: 'Diagnostica Completata (6/6)',
    stepperHint: 'Clicca su qualsiasi fase per rivedere o modificare la risposta',
    stepLabels: ['Profilo', 'Superficie', 'Storico 2020', 'Input', 'Post-Raccolta', 'Canale'],
    viewDiagnosticTab: 'Vedi Diagnostica',
    prevBtn: 'Domanda Precedente',
    nextBtn: 'Prossima Domanda',
    finishBtn: 'Genera Diagnostica Completa',
    selectRequiredNotice: 'Seleziona un’opzione in questa fase prima di proseguire.',
    incompleteBlockedNotice:
      'Completa tutte e 6 le fasi prima di generare la diagnostica completa.',
    conflictBlockingHeader: 'Incompatibilità Normativa Rilevata — Diagnostica Bloccata',
    conflictBlockingSub:
      'Risolvi i conflitti indicati modificando le risposte prima di generare la raccomandazione.',
    investmentLevels: { Baixo: 'Basso', Moderado: 'Moderato', Elevado: 'Elevato' },
    steps: {
      s1Kicker: 'Domanda 1 di 6 · Struttura Giuridica',
      s1Title: 'Qual è il profilo produttivo dell’azienda o organizzazione?',
      s1Sub: 'La forma giuridica determina subito i marchi accessibili (es.: Fairtrade Caffè richiede un’organizzazione democratica SPO).',
      s2Kicker: 'Domanda 2 di 6 · Scala e Geolocalizzazione EUDR',
      s2Title: 'Qual è la superficie coltivata a caffè per parcella o azienda?',
      s2SubBefore: 'Il Regolamento UE 2023/1115 (',
      s2EudrInline: 'EUDR',
      s2SubAfter: ') distingue i requisiti GPS alla soglia dei 4 ettari.',
      s3Kicker: 'Domanda 3 di 6 · Storico Ambientale e Data Limite',
      s3Title: 'Quando è avvenuta l’apertura o l’impianto della piantagione?',
      s3SubBefore: 'Qualsiasi deforestazione successiva al',
      s3DateBold: '31 dicembre 2020',
      s3SubAfter: 'blocca l’ingresso nell’Unione Europea, anche se autorizzata in Brasile.',
      s3bTitle: '3b. Tipo di Geolocalizzazione EUDR disponibile in azienda:',
      s4Kicker: 'Domanda 4 di 6 · Gestione Agronomica e Residui',
      s4Title: 'Come vengono gestiti gli input chimici o biologici in campo?',
      s4SubBefore: 'Valuta la gestione attuale (',
      s4LmrInline: 'LMR UE',
      s4SubMid: ') e l’interesse al biologico (',
      s4OrgInline: 'Reg. UE 2018/848',
      s4SubAfter: ').',
      s4bTitle: '4b. Obiettivo specifico di Certificazione Biologica:',
      s5Kicker: 'Domanda 5 di 6 · Post-Raccolta e Umidità',
      s5Title: 'Quale infrastruttura di essiccazione e stoccaggio è disponibile?',
      s5SubBefore: 'Determina il rischio sanitario di',
      s5OtaInline: 'Ocratossina A',
      s5SubMid: 'e la capacità di',
      s5SegInline: 'segregazione fisica',
      s5SubAfter: 'richiesta in audit.',
      s6Kicker: 'Domanda 6 di 6 · Canale di Vendita e Marchio Obiettivo',
      s6Title: 'Attraverso quale canale intendi commercializzare il caffè?',
      s6SubBefore: 'La destinazione determina gli obblighi EUDR su',
      s6TracesInline: 'TRACES',
      s6SubAfter: 'e l’idoneità dei marchi.',
      s6bTitle: '6b. Certificazione Obiettivo:',
    },
    options: {
      profile: [
        { value: 'individual_family', label: 'Produttore Individuale (Agricoltura Familiare)', description: 'Azienda a conduzione familiare, con o senza conferimento a cooperativa.', badgeHint: 'Idoneo a Fairtrade solo tramite Cooperativa SPO' },
        { value: 'individual_hired', label: 'Azienda Individuale Patronale (Manodopera Dipendente)', description: 'Tenuta commerciale gestita con personale dipendente fisso.', badgeHint: 'Accesso diretto a Rainforest Alliance e 4C (non idonea Fairtrade Caffè)' },
        { value: 'cooperative', label: 'Cooperativa o Associazione di Produttori', description: 'Organizzazione collettiva democratica (1 socio = 1 voto).', badgeHint: 'Piena idoneità Fairtrade (SPO) + DDS aggregata su TRACES' },
      ],
      area: [
        { value: 'up_to_4ha', label: 'Fino a 4 ettari (≤ 4 ha)', description: 'Piccole parcelle fino a 4 ettari.', badgeHint: 'EUDR: Punto GPS singolo consentito' },
        { value: '4_to_50ha', label: 'Da 4 a 50 ettari (4 – 50 ha)', description: 'Parcelle commerciali medie con delimitazione perimetrale completa.', badgeHint: 'EUDR: Poligono GeoJSON obbligatorio per parcella' },
        { value: 'over_50ha', label: 'Oltre 50 ettari (> 50 ha)', description: 'Grandi tenute commerciali orientate a volumi d’esportazione.', badgeHint: 'EUDR: Poligoni GeoJSON WGS 84 + test LMR ISO 17025' },
      ],
      deforestation: [
        { value: 'pre_2020', label: 'Anteriore al 31/12/2020 (Superficie consolidata)', description: 'Tutto il caffè da export proviene da terreni aperti prima della soglia EUDR.', badgeHint: 'Conforme al criterio Deforestazione Zero UE' },
        { value: 'post_2020', label: 'Soppressione vegetale / deforestazione dopo il 31/12/2020', description: 'Parte o tutte le parcelle sono state convertite dopo il 31/12/2020.', badgeHint: 'Incompatibile con export verso l’UE (blocco EUDR)' },
      ],
      geoType: [
        { value: 'single_point', label: 'Solo 1 coordinata GPS centrale (punto singolo)', description: 'Punto lat/lon semplificato (6 decimali) privo di contorno perimetrale completo.', badgeHint: 'Consentito dall’EUDR solo per parcelle ≤ 4 ettari' },
        { value: 'polygon_geojson', label: 'Poligono perimetrale completo (file GeoJSON / KML)', description: 'Geometria chiusa georeferenziata WGS 84 di tutte le parcelle di caffè.', badgeHint: 'Obbligatorio oltre 4 ha (valido per qualsiasi dimensione)' },
        { value: 'no_geo', label: 'Nessuna georeferenziazione ancora disponibile', description: 'Sarà necessario mappare le parcelle prima di inviare la DDS su TRACES.', badgeHint: 'Includere rilievo GPS nel piano di adeguamento' },
      ],
      inputs: [
        { value: 'synthetic_mip', label: 'Uso continuo di fitofarmaci chimici di sintesi (Convenzionale / MIP)', description: 'Impiega fungicidi, erbicidi o insetticidi di sintesi in difesa integrata.', badgeHint: 'Richiede divieto Lista PML e carenza LMR UE (incompatibile con bio immediato)' },
        { value: 'organic_transition', label: 'Gestione priva di sintesi / Bio-input', description: 'Sostituzione totale con bio-input per certificazione biologica.', badgeHint: 'Allineato al Reg. (UE) 2018/848 dopo periodo di conversione' },
      ],
      organicIntent: [
        { value: 'none', label: 'Certificazione Sostenibile Convenzionale (4C / Rainforest / Fairtrade)', description: 'Mantiene difesa integrata conforme LMR UE senza richiedere il biologico.', badgeHint: 'Nessun periodo di conversione biologica' },
        { value: 'transition_2_3y', label: 'Avviare Piano di Conversione Biologica (2–3 anni)', description: 'Sospendere i prodotti di sintesi e completare 24–36 mesi di conversione.', badgeHint: 'Conforme Legge 10.831/2003 e Reg. (UE) 2018/848' },
        { value: 'immediate_no_transition', label: 'Certificazione Biologica immediata senza transizione', description: 'Punta a esportare il prossimo raccolto come biologico certificato senza conversione.', badgeHint: 'Vietato se si utilizzano fitofarmaci chimici di sintesi' },
      ],
      postHarvest: [
        { value: 'complete', label: 'Completa: letti rialzati/asfalto, essiccatoio e silos separati', description: 'Essiccazione rapida all’11–12% con rigoroso isolamento dei lotti.', badgeHint: 'Basso rischio Ocratossina A (OTA) ed elevata tracciabilità' },
        { value: 'partial', label: 'Parziale: manca copertura, essiccatoio o separazione silos', description: 'Aia pavimentata ma condivisione di silos o essiccazione esterna.', badgeHint: 'Richiede segnaletica e registri di segregazione fisica' },
        { value: 'basic_ground', label: 'Base: essiccazione su terra o stoccaggio promiscuo', description: 'Essiccazione lenta a terra senza separazione per parcella.', badgeHint: 'Alto rischio Ocratossina A (> 3,0 µg/kg)' },
      ],
      salesChannel: [
        { value: 'via_coop', label: 'Export verso l’Unione Europea tramite Cooperativa / Associazione', description: 'Conferimento per lavorazione ed export collettivo verso l’Europa.', badgeHint: 'Soggetto a EUDR · Costi diluiti tramite SCI' },
        { value: 'trading', label: 'Export verso l’Unione Europea tramite Trading / Broker', description: 'Vendita a esportatori brasiliani diretti ai porti europei.', badgeHint: 'Soggetto a EUDR · Richiede GeoJSON/GPS e CAR' },
        { value: 'direct_export', label: 'Export Diretto a Importatori/Torrefattori nell’UE', description: 'Sdoganamento proprio (DU-E, ePhyto) diretto verso l’Europa.', badgeHint: 'Soggetto a EUDR · Richiede DDS TRACES, LMR e OTA' },
        { value: 'non_eu', label: 'Mercato Interno Brasiliano o Destinazioni Extra-UE', description: 'Vendite fuori dall’ambito del Regolamento (UE) 2023/1115.', badgeHint: 'Escluso dal blocco doganale EUDR' },
      ],
      desiredSeal: [
        { value: 'recommended', label: 'Suggerimento Automatico AgroCertifica', description: 'Seleziona il marchio più adatto al profilo aziendale.', badgeHint: 'Raccomandazione tecnica neutrale' },
        { value: 'fairtrade', label: 'Certificazione Fairtrade (Prezzo Minimo e Premio Sociale)', description: 'Mira alla soglia FOB di 1,80 US$/lb e al Premio di 0,20 US$/lb.', badgeHint: 'Esclusivo per Cooperative/Associazioni SPO nel caffè' },
        { value: 'rainforest_4c', label: 'Rainforest Alliance o 4C Services', description: 'Ampia accettazione tra torrefattori per aziende individuali e gruppi.', badgeHint: 'Compatibile con aziende patronali e cooperative' },
        { value: 'organic_eu', label: 'Biologico Unione Europea (Reg. UE 2018/848)', description: 'Certificazione biologica con emissione elettronica COI su TRACES.', badgeHint: 'Richiede zero sintesi + conversione legale' },
      ],
    },
    result: {
      eudrAlertBadge: 'Allerta Critica · Impedimento Normativo EUDR',
      recommendedBadge: 'Raccomandazione Principale di Certificazione',
      alternativesLabel: 'Alternative / Percorsi Complementari:',
      gotoCalcBtn: 'Simula nel Calcolatore Finanziario',
      timeCardLabel: 'Tempistica Stimata di Adeguamento',
      timeCardNote: 'Include preparazione documentale, verifica interna e audit esterno iniziale.',
      investmentCardLabel: 'Livello di Investimento Previsto',
      gpsCardLabel: 'Regola GPS / EUDR Applicabile',
      gpsPointShort: 'Punto GPS Singolo',
      gpsPolygonShort: 'Poligono GeoJSON',
      actionPlanTitle: 'Piano Immediato di Esecuzione in Campo',
      adjustAnswersBtn: 'Modifica le Risposte',
      supportKicker: 'Supporto Tecnico AgroCertifica',
      supportTitle: 'Vuoi validare questa diagnostica con un esperto EUDR / FLOCERT?',
      supportSubtitle: 'Le risposte del simulatore vengono allegate automaticamente alla richiesta.',
    },
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilità di Profilo: Fairtrade Solo per Organizzazioni SPO',
      fairtradeHiredMsg:
        'Incompatibilità di Profilo: Lo standard Fairtrade per il caffè certifica esclusivamente organizzazioni democratiche di piccoli produttori (cooperative/associazioni). Le aziende individuali patronali devono scegliere Rainforest Alliance o 4C.',
      eudrEuTitle: 'Blocco Normativo (EUDR - Reg. UE 2023/1115)',
      eudrEuMsg:
        'Blocco Normativo (EUDR - Reg. UE 2023/1115): I lotti provenienti da aree deforestate dopo il 31 dicembre 2020 sono legalmente vietati nell’Unione Europea, indipendentemente da eventuali autorizzazioni ambientali in Brasile.',
      organicImmediateTitle: 'Incompatibilità Tecnica (Legge 10.831/2003 e Reg. UE 2018/848)',
      organicImmediateMsg:
        'Incompatibilità Tecnica (Legge 10.831/2003 e Reg. UE 2018/848): La produzione biologica vieta gli input chimici di sintesi e impone un periodo obbligatorio di conversione (2–3 anni) prima della certificazione.',
      areaOver4haPointTitle: 'Obbligo di Geolocalizzazione EUDR (> 4 ettari)',
      areaOver4haPointMsg:
        'Obbligo di Geolocalizzazione EUDR: Le proprietà superiori a 4 ettari richiedono obbligatoriamente il poligono georeferenziato completo (file GeoJSON/KML) di tutte le parcelle, non un singolo punto GPS.',
    },
  },
};

export const CALC_I18N: Record<Locale, CalcLocaleBundle> = {
  pt: {
    headerKickerBefore: 'Viabilidade Econômica · Câmbio BCB PTAX & Formação de Preço',
    headerFobInline: 'FOB',
    headerTitle: 'Calculadora Financeira (ROI) — Convencional vs. Certificado & Orgânico',
    headerSubtitle:
      'Integre a taxa de câmbio oficial PTAX do Banco Central, converta cotações da Bolsa de NY (¢/lb) e compare a DRE anual, o Payback e o fluxo de caixa em 5 safras.',
    resetSimulationBtn: 'Limpar / Reiniciar Simulação',
    resetEmptyNotice:
      'Simulação limpa. Informe a área produtiva, produtividade e preço base da saca para recalcular o estudo.',
    exportCsvBtn: 'Exportar CSV',
    printPdfBtn: 'Exportar Estudo de Viabilidade (Imprimir / PDF)',
    ptax: {
      sourceBadge: 'Fonte: Banco Central do Brasil (PTAX)',
      officialPrefix: 'PTAX Oficial',
      quotedLabel: '',
      checkedLabel: 'Consulta:',
      offlineBadge: 'Referência offline · Consulta:',
      manualBadge: 'Taxa manual · Última consulta:',
      refreshTooltip: 'Atualizar cotação BCB',
      updatedToast: 'Cotação PTAX atualizada',
      title: 'Câmbio Oficial — Banco Central do Brasil (BRL ↔ USD ↔ EUR)',
      usdLabel: 'Dólar PTAX / Projetado (R$/US$)',
      usdHint: 'Editável para cenário futuro',
      eurLabel: 'Euro PTAX / Projetado (R$/€)',
      eurHint: 'Referência importadores UE',
      converterTitle: 'Conversor Rápido Bidirecional (Digite em qualquer moeda)',
      brlLabel: 'Real Brasileiro (BRL)',
      usdCurrencyLabel: 'Dólar Americano (USD)',
      eurCurrencyLabel: 'Euro (EUR)',
      offlineRef: 'Referência Offline',
      lastCloseFallback: 'Último fechamento BCB',
    },
    coffeePrice: {
      kicker: 'Referência de Mercado · CEPEA / CONAB / Bolsa de NY',
      title: 'Formação de Preço da Saca (60 kg)',
      cepeaLinkTitle: 'Indicador do Café Arábica e Robusta',
      conabLinkTitle: 'Preços Mínimos e Custos Agropecuários',
      icoLinkTitle: 'Preços Indicativos Mundiais',
      icoSourceName: 'Organização Internacional do Café (ICO)',
      speciesLabel: 'Espécie / Tipo de Café',
      basePriceLabel: 'Preço Base Convencional na Simulação (R$/saca 60 kg)',
      viewCepeaBtn: 'Ver Cotação do Dia (CEPEA)',
      viewCepeaTitle: 'Abrir indicador oficial do Café CEPEA / ESALQ-USP em nova aba',
      restoreDefaultBtn: 'Restaurar valor padrão',
      restoreDefaultTitle: 'Restaurar valor padrão de referência',
      ptaxEquivPrefix: 'Equivalente PTAX:',
      perBag: '/saca',
      defaultRefLabel: 'Ref. padrão:',
      nyTitle: 'Converter Cotação Internacional (Bolsa de NY ¢/lb → R$/saca)',
      nyFormula: 'Fórmula: (¢/lb ÷ 100 × 132,276 + dif.) × PTAX',
      nyCentsLabel: 'Cotação NY “C” (¢/lb — centavos de dólar)',
      nyDiffLabel: 'Diferencial / Deságio (US$/saca)',
      nyResultLabel: 'Valor Líquido Calculado da Saca (60 kg)',
      applyPriceBtn: 'Aplicar na Simulação',
      appliedBtn: 'Preço Aplicado!',
    },
    coffeeTypes: {
      arabica: 'Café Arábica',
      robusta: 'Conilon / Robusta',
    },
    scenarios: {
      '4c': { label: '4C Services (Conformidade + EUDR)', shortLabel: '4C' },
      rainforest: { label: 'Rainforest Alliance', shortLabel: 'Rainforest' },
      fairtrade: {
        label: 'Fairtrade International (SPO)',
        shortLabel: 'Fairtrade',
        coopNote: 'Para café, o selo Fairtrade requer comercialização via Cooperativa/Associação (SPO).',
      },
      organic: { label: 'Orgânico UE (Reg. 2018/848)', shortLabel: 'Orgânico' },
    },
    workspace: {
      title: 'Parâmetros da Propriedade e Cenário de Certificação',
      subtitle: 'Alterne entre preenchimento guiado para pequenos produtores ou engenharia financeira completa.',
      modeAria: 'Modo de preenchimento da calculadora',
      modeQuick: 'Modo Rápido (Pequeno Produtor)',
      modeAdvanced: 'Modo Avançado (Médios, Grandes e Cooperativas)',
      areaLabel: '1. Área Produtiva de Café (ha)',
      areaPlaceholder: 'Ex: 15',
      totalVolumePrefix: 'Volume total:',
      bagsPerYearSuffix: 'sacas/ano',
      yieldLabel: '2. Produtividade Média (sacas/ha)',
      yieldPlaceholder: 'Ex: 30',
      yieldHint: 'Sacas beneficiadas de 60 kg',
      calculateBtn: 'Calcular Viabilidade',
      calculateMissingNotice:
        'Preencha a Área Produtiva (ha) e a Produtividade Média (sacas/ha) com valores maiores que zero para gerar a simulação.',
      pendingResultsTitle: 'Aguardando os dados da sua propriedade',
      pendingResultsBody:
        'Informe a área produtiva de café (ha) e a produtividade média (sacas/ha) acima e clique em "Calcular Viabilidade" para visualizar a DRE comparativa e o fluxo de caixa de 5 safras.',
      coopLabel: '3. Vínculo com Cooperativa?',
      yes: 'Sim',
      no: 'Não',
      coopHint: 'Rateio de auditoria em grupo',
      scenarioLabel: '4. Cenário Alvo de Certificação',
      fairtradeWarningTitle: 'Elegibilidade Fairtrade International (SPO)',
      fairtradeWarningBody:
        'No café, o selo Fairtrade é restrito a Organizações de Pequenos Produtores (cooperativas/associações). A simulação projeta os ganhos de referência caso sua produção seja comercializada via cooperativa parceira.',
      quickFarmingCost: 'Custeio Agrícola Padrão',
      quickCapex: 'CAPEX Adequação Inicial',
      quickOpex: 'Auditoria Anual (OPEX)',
      quickLab: 'Análises ISO 17025',
      quickPremium: 'Prêmio Médio Projetado',
      perHa: '/ha',
      perYear: '/ano',
      perBagShort: '/sc',
      advHeaderPrefix: 'Premissas Técnicas & Custos Editáveis',
      advHeaderHint: 'Personalize custeio, CAPEX e auditoria ou restaure as médias técnicas mantendo área e produtividade.',
      assumptionsRestored: 'Premissas restauradas',
      restoreAssumptionsBtn: 'Restaurar Premissas Técnicas',
      advFarmingLabel: 'Custeio Agrícola (R$/ha)',
      advCapexLabel: 'CAPEX Inicial (GPS, Terreiro, NR-31)',
      advOpexLabel: 'OPEX Auditoria Anual (R$/ano)',
      advLabLabel: 'Análises Laboratoriais ISO 17025 (R$/ano)',
      sliderLabel: 'Sensibilidade de Prêmio Esperado por Saca (%)',
      sliderZero: '0% (Sem prêmio)',
      sliderFtRef: '+15% (Fairtrade ref.)',
      sliderOrgRef: '+25% (Orgânico ref.)',
      sliderMicroRef: '+50% (Microlote Especial)',
    },
    kpis: {
      paybackTitle: 'Payback do Investimento',
      paybackNote: 'CAPEX de {capex} compensado pelo ganho líquido acumulado.',
      bagPricePrefix: 'Preço Saca',
      gain5YrTitle: 'Ganho Líquido Acumulado (5 Anos)',
      aboveConvSuffix: 'acima do convencional',
      noSimulationDash: '—',
    },
    dre: {
      titlePrefix: 'DRE Comparativa Anual (Convencional vs.',
      vsLabel: ')',
      organicSubtitle:
        'Coluna Orgânico apresenta a safra plena (a partir do Ano 3 após conversão UE 2018/848). Os Anos 1 e 2 de transição estão detalhados no gráfico de 5 anos.',
      regularSubtitle:
        'Valores operacionais anuais estabilizados em Reais (R$), Dólares (US$) e Euros (€) pela taxa PTAX configurada.',
      annualDeltaLabel: 'Diferencial Anual no Lucro:',
      colIndicator: 'Indicador Financeiro (DRE)',
      colConventional: 'Café Convencional',
      colVariation: 'Variação',
      rows: {
        bagPrice: 'Preço Realizado por Saca (60 kg)',
        grossRevenue: 'Receita Bruta Anual',
        opexCosts: 'Custos Operacionais (Custeio + Auditoria + Lab ISO 17025)',
        netProfit: 'Lucro Líquido Anual Total',
        profitPerHa: 'Lucro Líquido por Hectare',
        marginPerBag: 'Margem Líquida por Saca (60 kg)',
      },
    },
    chart: {
      title: 'Fluxo de Caixa Acumulado em 5 Anos (5 Safras)',
      organicSub:
        'Anos 1 e 2 refletem transição orgânica (-15% produtividade, preço convencional); prêmio de +{pct}% a partir do Ano 3.',
      regularSub:
        'Comparação cumulativa descontando CAPEX inicial (Ano 1) e custos anuais de auditoria e análises.',
      conventionalLegend: 'Convencional',
      ariaLabel: 'Gráfico de Fluxo de Caixa Acumulado em 5 Anos comparando Cenário Certificado e Café Convencional',
      compactThousandSuffix: 'mil',
      convCumLabel: 'Acumulado Convencional',
      certCumPrefix: 'Acumulado',
      diffCumLabel: 'Diferença Líquida Acumulada',
      yearPrefix: 'Ano',
      phaseTransition: 'Transição Orgânica (-15% prod., preço conv.)',
      phaseOrganic: 'Orgânico Certificado (+{pct}%)',
      phaseCertified: 'Certificado {label} (+{pct}%)',
      paybackHarvestsUnit: 'safras',
      paybackOver5: 'Acima de 5 safras',
    },
    methodology: {
      title: 'Nota de Transparência Metodológica e Premissas Técnicas',
      p1Lead: '1. Câmbio e Bolsa de NY:',
      p1Body:
        'As conversões entre Real, Dólar e Euro utilizam a cotação PTAX oficial mais recente obtida via API aberta do Banco Central do Brasil (ou referência offline editável em fins de semana/feriados). A conversão da Bolsa de NY adota o fator técnico de 132,276 lb por saca de 60 kg acrescido do diferencial negociado.',
      p2Lead: '2. Transição Orgânica (Reg. UE 2018/848 e Lei 10.831/2003):',
      p2Body:
        'Quando o cenário Orgânico é selecionado, o modelo aplica automaticamente queda conservadora de -15% de produtividade nos Anos 1 e 2 com venda a preço convencional (café em conversão), liberando o prêmio orgânico a partir do Ano 3 com emissão do Certificado de Inspeção (COI).',
      p3Lead: '3. Custos de Conformidade e Auditoria:',
      p3Body:
        'Os valores de Modo Rápido refletem médias setoriais brasileiras (georreferenciamento EUDR, auditorias anuais 4C/RA/Fairtrade diluídas via cooperativa quando aplicável e laudos multirresíduos LMR/Ocratoxina A em laboratórios acreditados ISO/IEC 17025). Ajuste qualquer premissa no Modo Avançado para aderência exata ao seu talhão.',
    },
    support: {
      kicker: 'Viabilidade & Comercialização Internacional',
      title: 'Deseja revisar esta projeção de ROI e estruturar a certificação da safra?',
      subtitleTemplate:
        'Os valores da sua simulação atual ({scenario} · {area} ha) são enviados automaticamente para a consultoria.',
    },
    csv: {
      title: 'AgroCertifica - Estudo de Viabilidade Economica (ROI)',
      scenario: 'Cenario',
      species: 'Especie',
      area: 'Area (ha)',
      yield: 'Produtividade (sacas/ha)',
      coop: 'Vinculo Cooperativa',
      yes: 'Sim',
      no: 'Nao',
      usdFx: 'Cambio USD/BRL',
      eurFx: 'Cambio EUR/BRL',
      premiumPct: 'Premio Aplicado (%)',
      payback: 'Payback Estimado',
      dreHeader: 'DRE Comparativa Anual (BRL)',
      conventional: 'Convencional',
      grossRev: 'Receita Bruta (R$)',
      opCosts: 'Custos Totais Operacionais (R$)',
      netProfit: 'Lucro Liquido Anual (R$)',
      profitHa: 'Lucro por Hectare (R$/ha)',
      marginBag: 'Margem Liquida por Saca (R$/saca)',
      year: 'Ano',
      phase: 'Fase',
      cumConv: 'Acumulado Convencional (R$)',
      cumCertPrefix: 'Acumulado',
      netGainCum: 'Ganho Liquido Acumulado (R$)',
    },
  },
  en: {
    headerKickerBefore: 'Economic Feasibility · BCB PTAX FX & Price Formation',
    headerFobInline: 'FOB',
    headerTitle: 'Financial ROI Calculator — Conventional vs. Certified & Organic',
    headerSubtitle:
      'Integrate official Central Bank of Brazil PTAX FX rates, convert NY ICE futures (¢/lb), and compare annual P&L, Payback, and 5-harvest cashflow.',
    resetSimulationBtn: 'Clear / Restart Simulation',
    resetEmptyNotice:
      'Simulation cleared. Enter coffee area, yield, and base bag price to recalculate results.',
    exportCsvBtn: 'Export CSV',
    printPdfBtn: 'Export Feasibility Study (Print / PDF)',
    ptax: {
      sourceBadge: 'Source: Central Bank of Brazil (PTAX)',
      officialPrefix: 'Official PTAX',
      quotedLabel: '',
      checkedLabel: 'Checked:',
      offlineBadge: 'Offline reference · Checked:',
      manualBadge: 'Manual rate · Last checked:',
      refreshTooltip: 'Refresh BCB rate',
      updatedToast: 'PTAX rate updated',
      title: 'Official FX — Central Bank of Brazil (BRL ↔ USD ↔ EUR)',
      usdLabel: 'USD PTAX / Projected (R$/US$)',
      usdHint: 'Editable for future scenario',
      eurLabel: 'EUR PTAX / Projected (R$/€)',
      eurHint: 'EU importer reference',
      converterTitle: 'Quick Bidirectional Converter (Type in any currency)',
      brlLabel: 'Brazilian Real (BRL)',
      usdCurrencyLabel: 'US Dollar (USD)',
      eurCurrencyLabel: 'Euro (EUR)',
      offlineRef: 'Offline Reference',
      lastCloseFallback: 'Latest BCB close',
    },
    coffeePrice: {
      kicker: 'Market Reference · CEPEA / CONAB / NY Futures',
      title: '60 kg Bag Price Formation',
      cepeaLinkTitle: 'Arabica & Robusta Spot Indicator',
      conabLinkTitle: 'Minimum Prices & Farm Production Costs',
      icoLinkTitle: 'Global Indicative Coffee Prices',
      icoSourceName: 'International Coffee Organization (ICO)',
      speciesLabel: 'Coffee Species / Type',
      basePriceLabel: 'Conventional Base Bag Price (R$/60 kg bag)',
      viewCepeaBtn: 'View Today’s Quote (CEPEA)',
      viewCepeaTitle: 'Open official CEPEA / ESALQ-USP coffee indicator in new tab',
      restoreDefaultBtn: 'Restore default value',
      restoreDefaultTitle: 'Restore reference benchmark price',
      ptaxEquivPrefix: 'PTAX Equivalent:',
      perBag: '/bag',
      defaultRefLabel: 'Default ref.:',
      nyTitle: 'Convert International Quote (NY ICE ¢/lb → R$/bag)',
      nyFormula: 'Formula: (¢/lb ÷ 100 × 132.276 + diff.) × PTAX',
      nyCentsLabel: 'NY “C” Quote (US cents/lb)',
      nyDiffLabel: 'Differential / Discount (US$/bag)',
      nyResultLabel: 'Calculated Net Price per 60 kg Bag',
      applyPriceBtn: 'Apply to Simulation',
      appliedBtn: 'Price Applied!',
    },
    coffeeTypes: {
      arabica: 'Arabica Coffee',
      robusta: 'Conilon / Robusta',
    },
    scenarios: {
      '4c': { label: '4C Services (Compliance + EUDR)', shortLabel: '4C' },
      rainforest: { label: 'Rainforest Alliance', shortLabel: 'Rainforest' },
      fairtrade: {
        label: 'Fairtrade International (SPO)',
        shortLabel: 'Fairtrade',
        coopNote: 'For coffee, Fairtrade requires marketing through a Small Producer Cooperative/Association (SPO).',
      },
      organic: { label: 'EU Organic (Reg. 2018/848)', shortLabel: 'Organic' },
    },
    workspace: {
      title: 'Farm Parameters & Certification Scenario',
      subtitle: 'Switch between guided smallholder defaults or full financial engineering.',
      modeAria: 'Calculator input mode',
      modeQuick: 'Quick Mode (Smallholder)',
      modeAdvanced: 'Advanced Mode (Estates & Co-ops)',
      areaLabel: '1. Productive Coffee Area (ha)',
      areaPlaceholder: 'e.g. 15',
      totalVolumePrefix: 'Total volume:',
      bagsPerYearSuffix: 'bags/yr',
      yieldLabel: '2. Average Yield (bags/ha)',
      yieldPlaceholder: 'e.g. 30',
      yieldHint: '60 kg milled green bags',
      calculateBtn: 'Calculate Feasibility',
      calculateMissingNotice:
        'Enter both Productive Area (ha) and Average Yield (bags/ha) above zero to run the feasibility study.',
      pendingResultsTitle: 'Awaiting your farm parameters',
      pendingResultsBody:
        'Enter your planted coffee area (ha) and average yield (bags/ha) above, then click "Calculate Feasibility" to unlock the comparative P&L and 5-year cashflow chart.',
      coopLabel: '3. Cooperative Member?',
      yes: 'Yes',
      no: 'No',
      coopHint: 'Shared group audit cost',
      scenarioLabel: '4. Target Certification Seal',
      fairtradeWarningTitle: 'Fairtrade International Eligibility (SPO)',
      fairtradeWarningBody:
        'In coffee, Fairtrade is restricted to Small Producer Organizations (cooperatives/associations). The model shows benchmark returns assuming sales via a partner cooperative.',
      quickFarmingCost: 'Standard Crop Cost',
      quickCapex: 'Initial Readiness CAPEX',
      quickOpex: 'Annual Audit (OPEX)',
      quickLab: 'ISO 17025 Lab Tests',
      quickPremium: 'Projected Avg. Premium',
      perHa: '/ha',
      perYear: '/yr',
      perBagShort: '/bag',
      advHeaderPrefix: 'Editable Technical Assumptions & Costs',
      advHeaderHint: 'Customize crop cost, CAPEX, and audit fees or restore technical benchmarks.',
      assumptionsRestored: 'Assumptions restored',
      restoreAssumptionsBtn: 'Restore Technical Defaults',
      advFarmingLabel: 'Crop Operating Cost (R$/ha)',
      advCapexLabel: 'Initial CAPEX (GPS, Patio, NR-31)',
      advOpexLabel: 'Annual Audit OPEX (R$/yr)',
      advLabLabel: 'ISO 17025 Lab Analysis (R$/yr)',
      sliderLabel: 'Expected Quality/Seal Premium per Bag (%)',
      sliderZero: '0% (No premium)',
      sliderFtRef: '+15% (Fairtrade ref.)',
      sliderOrgRef: '+25% (Organic ref.)',
      sliderMicroRef: '+50% (Specialty Microlot)',
    },
    kpis: {
      paybackTitle: 'Investment Payback',
      paybackNote: 'CAPEX of {capex} offset by cumulative net gain.',
      bagPricePrefix: 'Bag Price',
      gain5YrTitle: '5-Year Cumulative Net Gain',
      aboveConvSuffix: 'above conventional',
      noSimulationDash: '—',
    },
    dre: {
      titlePrefix: 'Comparative Annual P&L (Conventional vs.',
      vsLabel: ')',
      organicSubtitle:
        'Organic column reflects full harvest from Year 3 (post EU 2018/848 conversion). Years 1–2 transition are plotted in the 5-year chart.',
      regularSubtitle:
        'Stabilized annual operating figures in BRL (R$), USD (US$), and EUR (€) at current PTAX.',
      annualDeltaLabel: 'Annual Profit Differential:',
      colIndicator: 'Financial Metric (P&L)',
      colConventional: 'Conventional Coffee',
      colVariation: 'Variance',
      rows: {
        bagPrice: 'Realized Price per 60 kg Bag',
        grossRevenue: 'Annual Gross Revenue',
        opexCosts: 'Operating Costs (Crop + Audit + ISO 17025 Lab)',
        netProfit: 'Total Annual Net Profit',
        profitPerHa: 'Net Profit per Hectare',
        marginPerBag: 'Net Margin per 60 kg Bag',
      },
    },
    chart: {
      title: '5-Year Cumulative Cashflow (5 Harvests)',
      organicSub:
        'Years 1–2 reflect organic transition (-15% yield, conventional price); +{pct}% premium from Year 3.',
      regularSub:
        'Cumulative comparison net of Year 1 CAPEX and recurring annual audit/lab costs.',
      conventionalLegend: 'Conventional',
      ariaLabel: '5-Year Cumulative Cashflow Chart comparing Certified vs Conventional Coffee',
      compactThousandSuffix: 'k',
      convCumLabel: 'Conventional Cumulative',
      certCumPrefix: 'Cumulative',
      diffCumLabel: 'Cumulative Net Difference',
      yearPrefix: 'Year',
      phaseTransition: 'Organic Transition (-15% yield, conv. price)',
      phaseOrganic: 'Certified Organic (+{pct}%)',
      phaseCertified: 'Certified {label} (+{pct}%)',
      paybackHarvestsUnit: 'harvests',
      paybackOver5: 'Over 5 harvests',
    },
    methodology: {
      title: 'Methodological Transparency & Technical Assumptions',
      p1Lead: '1. FX & NY Futures:',
      p1Body:
        'BRL, USD, and EUR conversions use the latest official Central Bank of Brazil PTAX quote via public API (or editable offline fallback on weekends/holidays). NY ICE conversion uses 132.276 lb per 60 kg bag plus negotiated differential.',
      p2Lead: '2. Organic Transition (Reg. EU 2018/848 & Law 10.831/2003):',
      p2Body:
        'When Organic is selected, the model applies a conservative -15% yield drop during Years 1–2 at conventional pricing (in-conversion coffee), unlocking the organic differential from Year 3 onward upon COI issuance.',
      p3Lead: '3. Compliance & Audit Costs:',
      p3Body:
        'Quick Mode benchmarks reflect Brazilian sector averages (EUDR mapping, group-diluted 4C/RA/Fairtrade audits, and ISO/IEC 17025 MRL/OTA testing). Fine-tune every cost in Advanced Mode.',
    },
    support: {
      kicker: 'Feasibility & International Trade',
      title: 'Want to review this ROI projection and structure harvest certification?',
      subtitleTemplate:
        'Your active simulation parameters ({scenario} · {area} ha) are automatically attached.',
    },
    csv: {
      title: 'AgroCertifica - Economic Feasibility Study (ROI)',
      scenario: 'Scenario',
      species: 'Coffee Type',
      area: 'Area (ha)',
      yield: 'Yield (bags/ha)',
      coop: 'Cooperative Member',
      yes: 'Yes',
      no: 'No',
      usdFx: 'USD/BRL FX',
      eurFx: 'EUR/BRL FX',
      premiumPct: 'Applied Premium (%)',
      payback: 'Estimated Payback',
      dreHeader: 'Annual Comparative P&L (BRL)',
      conventional: 'Conventional',
      grossRev: 'Gross Revenue (R$)',
      opCosts: 'Total Operating Costs (R$)',
      netProfit: 'Annual Net Profit (R$)',
      profitHa: 'Profit per Hectare (R$/ha)',
      marginBag: 'Net Margin per Bag (R$/bag)',
      year: 'Year',
      phase: 'Phase',
      cumConv: 'Cumulative Conventional (R$)',
      cumCertPrefix: 'Cumulative',
      netGainCum: 'Cumulative Net Gain (R$)',
    },
  },
  fr: {
    headerKickerBefore: 'Rentabilité Économique · Change BCB PTAX & Formation Prix',
    headerFobInline: 'FOB',
    headerTitle: 'Calculatrice Financière (ROI) — Conventionnel vs Certifié & Bio',
    headerSubtitle:
      'Intégrez le taux officiel PTAX de la Banque Centrale du Brésil, convertissez les cours NY (¢/lb) et comparez compte de résultat, retour sur investissement et trésorerie sur 5 récoltes.',
    resetSimulationBtn: 'Effacer / Recommencer la Simulation',
    resetEmptyNotice:
      'Simulation réinitialisée. Saisissez surface, rendement et prix de base pour recalculer.',
    exportCsvBtn: 'Exporter CSV',
    printPdfBtn: 'Exporter l’Étude (Imprimer / PDF)',
    ptax: {
      sourceBadge: 'Source : Banque Centrale du Brésil (PTAX)',
      officialPrefix: 'PTAX Officiel',
      quotedLabel: '',
      checkedLabel: 'Relevé :',
      offlineBadge: 'Référence hors ligne · Relevé :',
      manualBadge: 'Taux manuel · Dernier relevé :',
      refreshTooltip: 'Actualiser taux BCB',
      updatedToast: 'Taux PTAX actualisé',
      title: 'Change Officiel — Banque Centrale du Brésil (BRL ↔ USD ↔ EUR)',
      usdLabel: 'Dollar PTAX / Projeté (R$/US$)',
      usdHint: 'Modifiable pour scénario futur',
      eurLabel: 'Euro PTAX / Projeté (R$/€)',
      eurHint: 'Référence importateurs UE',
      converterTitle: 'Convertisseur Rapide Bidirectionnel (Saisissez dans toute devise)',
      brlLabel: 'Réal Brésilien (BRL)',
      usdCurrencyLabel: 'Dollar US (USD)',
      eurCurrencyLabel: 'Euro (EUR)',
      offlineRef: 'Référence Hors Ligne',
      lastCloseFallback: 'Dernière clôture BCB',
    },
    coffeePrice: {
      kicker: 'Référence Marché · CEPEA / CONAB / Bourse NY',
      title: 'Formation du Prix du Sac (60 kg)',
      cepeaLinkTitle: 'Indicateur Café Arabica et Robusta',
      conabLinkTitle: 'Prix Minimums et Coûts Agricoles',
      icoLinkTitle: 'Prix Indicatifs Mondiaux',
      icoSourceName: 'Organisation Internationale du Café (ICO)',
      speciesLabel: 'Espèce / Type de Café',
      basePriceLabel: 'Prix de Base Conventionnel (R$/sac 60 kg)',
      viewCepeaBtn: 'Voir Cours du Jour (CEPEA)',
      viewCepeaTitle: 'Ouvrir l’indicateur officiel CEPEA / ESALQ-USP',
      restoreDefaultBtn: 'Rétablir valeur par défaut',
      restoreDefaultTitle: 'Rétablir le prix de référence par défaut',
      ptaxEquivPrefix: 'Équivalent PTAX :',
      perBag: '/sac',
      defaultRefLabel: 'Réf. défaut :',
      nyTitle: 'Convertir Cours International (Bourse NY ¢/lb → R$/sac)',
      nyFormula: 'Formule : (¢/lb ÷ 100 × 132,276 + diff.) × PTAX',
      nyCentsLabel: 'Cours NY « C » (¢/lb)',
      nyDiffLabel: 'Différentiel / Décote (US$/sac)',
      nyResultLabel: 'Valeur Nette Calculée du Sac (60 kg)',
      applyPriceBtn: 'Appliquer à la Simulation',
      appliedBtn: 'Prix Appliqué !',
    },
    coffeeTypes: { arabica: 'Café Arabica', robusta: 'Conilon / Robusta' },
    scenarios: {
      '4c': { label: '4C Services (Conformité + EUDR)', shortLabel: '4C' },
      rainforest: { label: 'Rainforest Alliance', shortLabel: 'Rainforest' },
      fairtrade: {
        label: 'Fairtrade International (SPO)',
        shortLabel: 'Fairtrade',
        coopNote: 'Pour le café, Fairtrade exige la vente via une Coopérative/Association (SPO).',
      },
      organic: { label: 'Biologique UE (Règl. 2018/848)', shortLabel: 'Bio UE' },
    },
    workspace: {
      title: 'Paramètres de l’Exploitation & Scénario de Certification',
      subtitle: 'Basculez entre saisie guidée petits producteurs ou ingénierie financière complète.',
      modeAria: 'Mode de saisie de la calculatrice',
      modeQuick: 'Mode Rapide (Petit Producteur)',
      modeAdvanced: 'Mode Avancé (Moyens, Grands & Coopératives)',
      areaLabel: '1. Surface Productive de Café (ha)',
      areaPlaceholder: 'Ex : 15',
      totalVolumePrefix: 'Volume total :',
      bagsPerYearSuffix: 'sacs/an',
      yieldLabel: '2. Rendement Moyen (sacs/ha)',
      yieldPlaceholder: 'Ex : 30',
      yieldHint: 'Sacs usinés de 60 kg',
      calculateBtn: 'Calculer la Rentabilité',
      calculateMissingNotice:
        'Renseignez la surface productive (ha) et le rendement moyen (sacs/ha) pour lancer l’étude.',
      pendingResultsTitle: 'En attente des paramètres de l’exploitation',
      pendingResultsBody:
        'Saisissez la surface caféière (ha) et le rendement moyen (sacs/ha) ci-dessus puis cliquez sur « Calculer la Rentabilité » pour afficher le compte de résultat et le graphique 5 ans.',
      coopLabel: '3. Membre d’une Coopérative ?',
      yes: 'Oui',
      no: 'Non',
      coopHint: 'Mutualisation d’audit en groupe',
      scenarioLabel: '4. Label Cible',
      fairtradeWarningTitle: 'Éligibilité Fairtrade International (SPO)',
      fairtradeWarningBody:
        'Dans le café, Fairtrade est réservé aux Organisations de Petits Producteurs (coopératives/associations). La simulation projette les gains via une coopérative partenaire.',
      quickFarmingCost: 'Coût Cultural Standard',
      quickCapex: 'CAPEX Mise en Conformité',
      quickOpex: 'Audit Annuel (OPEX)',
      quickLab: 'Analyses ISO 17025',
      quickPremium: 'Prime Moyenne Projetée',
      perHa: '/ha',
      perYear: '/an',
      perBagShort: '/sac',
      advHeaderPrefix: 'Hypothèses Techniques & Coûts Modifiables',
      advHeaderHint: 'Ajustez coûts, CAPEX et audits ou rétablissez les références techniques.',
      assumptionsRestored: 'Hypothèses rétablies',
      restoreAssumptionsBtn: 'Rétablir Hypothèses Techniques',
      advFarmingLabel: 'Coût Cultural (R$/ha)',
      advCapexLabel: 'CAPEX Initial (GPS, Séchage, NR-31)',
      advOpexLabel: 'OPEX Audit Annuel (R$/an)',
      advLabLabel: 'Analyses Labo ISO 17025 (R$/an)',
      sliderLabel: 'Sensibilité de la Prime par Sac (%)',
      sliderZero: '0 % (Sans prime)',
      sliderFtRef: '+15 % (Réf. Fairtrade)',
      sliderOrgRef: '+25 % (Réf. Bio)',
      sliderMicroRef: '+50 % (Micro-lot Spécialité)',
    },
    kpis: {
      paybackTitle: 'Retour sur Investissement (Payback)',
      paybackNote: 'CAPEX de {capex} amorti par le gain net cumulé.',
      bagPricePrefix: 'Prix Sac',
      gain5YrTitle: 'Gain Net Cumulé (5 Ans)',
      aboveConvSuffix: 'au-dessus du conventionnel',
      noSimulationDash: '—',
    },
    dre: {
      titlePrefix: 'Compte de Résultat Comparatif Annuel (Conventionnel vs',
      vsLabel: ')',
      organicSubtitle:
        'La colonne Bio reflète la pleine récolte dès l’An 3 (après conversion UE 2018/848). Les Ans 1 et 2 figurent sur le graphique 5 ans.',
      regularSubtitle:
        'Chiffres opérationnels stabilisés en BRL (R$), USD (US$) et EUR (€) au taux PTAX configuré.',
      annualDeltaLabel: 'Écart Annuel de Résultat :',
      colIndicator: 'Indicateur Financier',
      colConventional: 'Café Conventionnel',
      colVariation: 'Écart',
      rows: {
        bagPrice: 'Prix Réalisé par Sac (60 kg)',
        grossRevenue: 'Chiffre d’Affaires Brut Annuel',
        opexCosts: 'Charges Opérationnelles (Culture + Audit + Labo ISO 17025)',
        netProfit: 'Résultat Net Annuel Total',
        profitPerHa: 'Résultat Net par Hectare',
        marginPerBag: 'Marge Nette par Sac (60 kg)',
      },
    },
    chart: {
      title: 'Flux de Trésorerie Cumulé sur 5 Ans (5 Récoltes)',
      organicSub:
        'Ans 1 et 2 en conversion bio (-15 % rendement, prix conventionnel) ; prime de +{pct} % dès l’An 3.',
      regularSub:
        'Comparaison cumulée déduisant le CAPEX initial (An 1) et les frais annuels d’audit et laboratoire.',
      conventionalLegend: 'Conventionnel',
      ariaLabel: 'Graphique de flux de trésorerie cumulé sur 5 ans comparant Certifié et Conventionnel',
      compactThousandSuffix: 'k',
      convCumLabel: 'Cumul Conventionnel',
      certCumPrefix: 'Cumul',
      diffCumLabel: 'Écart Net Cumulé',
      yearPrefix: 'An',
      phaseTransition: 'Conversion Bio (-15 % rend., prix conv.)',
      phaseOrganic: 'Bio Certifié (+{pct} %)',
      phaseCertified: 'Certifié {label} (+{pct} %)',
      paybackHarvestsUnit: 'récoltes',
      paybackOver5: 'Plus de 5 récoltes',
    },
    methodology: {
      title: 'Note de Transparence Méthodologique & Hypothèses',
      p1Lead: '1. Change & Bourse NY :',
      p1Body:
        'Les conversions BRL/USD/EUR utilisent la dernière cote PTAX officielle via l’API de la Banque Centrale du Brésil (ou référence hors ligne). La Bourse NY utilise le facteur 132,276 lb/sac plus différentiel.',
      p2Lead: '2. Conversion Biologique (Règl. UE 2018/848 & Loi 10.831/2003) :',
      p2Body:
        'En scénario Bio, le modèle applique -15 % de rendement aux Ans 1 et 2 au tarif conventionnel, puis débloque la prime bio à l’An 3 avec certificat COI.',
      p3Lead: '3. Coûts de Conformité & Audit :',
      p3Body:
        'Le Mode Rapide reflète les moyennes sectorielles brésiliennes (cartographie EUDR, audits mutualisés en coopérative, analyses ISO 17025). Ajustez tout paramètre en Mode Avancé.',
    },
    support: {
      kicker: 'Rentabilité & Exportation',
      title: 'Valider cette projection ROI et structurer la certification de la récolte ?',
      subtitleTemplate:
        'Les paramètres actuels ({scenario} · {area} ha) sont transmis automatiquement au conseiller.',
    },
    csv: {
      title: 'AgroCertifica - Etude de Rentabilite Economique (ROI)',
      scenario: 'Scenario',
      species: 'Espece',
      area: 'Surface (ha)',
      yield: 'Rendement (sacs/ha)',
      coop: 'Membre Cooperative',
      yes: 'Oui',
      no: 'Non',
      usdFx: 'Change USD/BRL',
      eurFx: 'Change EUR/BRL',
      premiumPct: 'Prime Appliquee (%)',
      payback: 'Payback Estime',
      dreHeader: 'Compte de Resultat Annuel (BRL)',
      conventional: 'Conventionnel',
      grossRev: 'Recette Brute (R$)',
      opCosts: 'Charges Operationnelles (R$)',
      netProfit: 'Benefice Net Annuel (R$)',
      profitHa: 'Benefice par Hectare (R$/ha)',
      marginBag: 'Marge Nette par Sac (R$/sac)',
      year: 'Annee',
      phase: 'Phase',
      cumConv: 'Cumul Conventionnel (R$)',
      cumCertPrefix: 'Cumul',
      netGainCum: 'Gain Net Cumule (R$)',
    },
  },
  de: {
    headerKickerBefore: 'Wirtschaftlichkeit · BCB-PTAX-Kurs & Preisbildung',
    headerFobInline: 'FOB',
    headerTitle: 'Finanzrechner (ROI) — Konventionell vs. Zertifiziert & Bio',
    headerSubtitle:
      'Integrieren Sie den offiziellen BCB-PTAX-Wechselkurs, rechnen Sie NY-Börsennotierungen (¢/lb) um und vergleichen Sie Jahres-GuV, Payback und 5-Jahres-Cashflow.',
    resetSimulationBtn: 'Zurücksetzen / Neu starten',
    resetEmptyNotice:
      'Simulation zurückgesetzt. Geben Sie Fläche, Ertrag und Sackpreis ein, um neu zu berechnen.',
    exportCsvBtn: 'CSV exportieren',
    printPdfBtn: 'Machbarkeitsstudie exportieren (Druck / PDF)',
    ptax: {
      sourceBadge: 'Quelle: Brasilianische Zentralbank (PTAX)',
      officialPrefix: 'Offiziell PTAX',
      quotedLabel: '',
      checkedLabel: 'Abruf:',
      offlineBadge: 'Offline-Referenz · Abruf:',
      manualBadge: 'Manueller Kurs · Letzter Abruf:',
      refreshTooltip: 'BCB-Kurs aktualisieren',
      updatedToast: 'PTAX-Kurs aktualisiert',
      title: 'Offizieller Wechselkurs — Banco Central do Brasil (BRL ↔ USD ↔ EUR)',
      usdLabel: 'USD PTAX / Prognose (R$/US$)',
      usdHint: 'Für Zukunftsszenarien editierbar',
      eurLabel: 'EUR PTAX / Prognose (R$/€)',
      eurHint: 'Referenz für EU-Importeure',
      converterTitle: 'Schneller Zwei-Wege-Währungsrechner',
      brlLabel: 'Brasilianischer Real (BRL)',
      usdCurrencyLabel: 'US-Dollar (USD)',
      eurCurrencyLabel: 'Euro (EUR)',
      offlineRef: 'Offline-Referenz',
      lastCloseFallback: 'Letzter BCB-Schlusskurs',
    },
    coffeePrice: {
      kicker: 'Marktreferenz · CEPEA / CONAB / NY-Börse',
      title: 'Preisbildung pro 60-kg-Sack',
      cepeaLinkTitle: 'Arabica- & Robusta-Indikator',
      conabLinkTitle: 'Mindestpreise & Produktionskosten',
      icoLinkTitle: 'Globale Richtpreise',
      icoSourceName: 'Internationale Kaffeeorganisation (ICO)',
      speciesLabel: 'Kaffeeart / Sorte',
      basePriceLabel: 'Konventioneller Basispreis (R$/60-kg-Sack)',
      viewCepeaBtn: 'Tageskurs ansehen (CEPEA)',
      viewCepeaTitle: 'Offiziellen CEPEA/ESALQ-USP-Indikator öffnen',
      restoreDefaultBtn: 'Standardwert wiederherstellen',
      restoreDefaultTitle: 'Referenz-Standardpreis wiederherstellen',
      ptaxEquivPrefix: 'PTAX-Gegenwert:',
      perBag: '/Sack',
      defaultRefLabel: 'Standardref.:',
      nyTitle: 'Weltmarktpreis umrechnen (NY-Börse ¢/lb → R$/Sack)',
      nyFormula: 'Formel: (¢/lb ÷ 100 × 132,276 + Diff.) × PTAX',
      nyCentsLabel: 'NY „C“ Notierung (¢/lb)',
      nyDiffLabel: 'Differenzial / Abschlag (US$/Sack)',
      nyResultLabel: 'Berechneter Netto-Sackpreis (60 kg)',
      applyPriceBtn: 'In Simulation übernehmen',
      appliedBtn: 'Preis übernommen!',
    },
    coffeeTypes: { arabica: 'Arabica-Kaffee', robusta: 'Conilon / Robusta' },
    scenarios: {
      '4c': { label: '4C Services (Compliance + EUDR)', shortLabel: '4C' },
      rainforest: { label: 'Rainforest Alliance', shortLabel: 'Rainforest' },
      fairtrade: {
        label: 'Fairtrade International (SPO)',
        shortLabel: 'Fairtrade',
        coopNote: 'Bei Kaffee setzt Fairtrade die Vermarktung über eine Kooperative (SPO) voraus.',
      },
      organic: { label: 'EU-Bio (VO 2018/848)', shortLabel: 'EU-Bio' },
    },
    workspace: {
      title: 'Betriebsdaten & Zertifizierungsszenario',
      subtitle: 'Wechseln Sie zwischen geführten Richtwerten für Kleinbauern und voller Finanzplanung.',
      modeAria: 'Eingabemodus des Rechners',
      modeQuick: 'Schnellmodus (Kleinbauer)',
      modeAdvanced: 'Profimodus (Plantagen & Kooperativen)',
      areaLabel: '1. Produktive Kaffeefläche (ha)',
      areaPlaceholder: 'z. B. 15',
      totalVolumePrefix: 'Gesamtmenge:',
      bagsPerYearSuffix: 'Säcke/Jahr',
      yieldLabel: '2. Durchschnittsertrag (Säcke/ha)',
      yieldPlaceholder: 'z. B. 30',
      yieldHint: 'Aufbereitete 60-kg-Säcke',
      calculateBtn: 'Wirtschaftlichkeit berechnen',
      calculateMissingNotice:
        'Bitte geben Sie Kaffeefläche (ha) und Durchschnittsertrag (Säcke/ha) größer als Null ein.',
      pendingResultsTitle: 'Eingabe Ihrer Betriebsdaten erforderlich',
      pendingResultsBody:
        'Tragen Sie oben die Kaffeefläche (ha) und den Durchschnittsertrag (Säcke/ha) ein und klicken Sie auf „Wirtschaftlichkeit berechnen“, um GuV-Vergleich und 5-Jahres-Cashflow anzuzeigen.',
      coopLabel: '3. Mitglied einer Kooperative?',
      yes: 'Ja',
      no: 'Nein',
      coopHint: 'Geteilte Gruppenauditkosten',
      scenarioLabel: '4. Zielsiegel',
      fairtradeWarningTitle: 'Fairtrade-Eignung (SPO)',
      fairtradeWarningBody:
        'Fairtrade ist im Kaffeesektor auf Kleinbauern-Organisationen (Kooperativen) beschränkt. Die Kalkulation zeigt den Ertrag bei Absatz über eine Partnerkooperative.',
      quickFarmingCost: 'Standard-Anbaukosten',
      quickCapex: 'Anfangs-CAPEX',
      quickOpex: 'Jährl. Audit (OPEX)',
      quickLab: 'ISO-17025-Analysen',
      quickPremium: 'Prognostizierter Aufschlag',
      perHa: '/ha',
      perYear: '/Jahr',
      perBagShort: '/Sack',
      advHeaderPrefix: 'Editierbare Fachannahmen & Kosten',
      advHeaderHint: 'Passen Sie Anbau-, CAPEX- und Auditkosten individuell an.',
      assumptionsRestored: 'Annahmen zurückgesetzt',
      restoreAssumptionsBtn: 'Standardannahmen herstellen',
      advFarmingLabel: 'Anbaukosten (R$/ha)',
      advCapexLabel: 'Anfangs-CAPEX (GPS, Trocknung, NR-31)',
      advOpexLabel: 'Jährl. Audit-OPEX (R$/Jahr)',
      advLabLabel: 'ISO-17025-Laboranalysen (R$/Jahr)',
      sliderLabel: 'Erwarteter Preisaufschlag je Sack (%)',
      sliderZero: '0 % (Kein Aufschlag)',
      sliderFtRef: '+15 % (Fairtrade-Ref.)',
      sliderOrgRef: '+25 % (Bio-Ref.)',
      sliderMicroRef: '+50 % (Mikrolot)',
    },
    kpis: {
      paybackTitle: 'Amortisation (Payback)',
      paybackNote: 'CAPEX von {capex} durch kumulierten Nettomehrertrag gedeckt.',
      bagPricePrefix: 'Sackpreis',
      gain5YrTitle: 'Kumulierter Nettogewinn (5 Jahre)',
      aboveConvSuffix: 'über konventionell',
      noSimulationDash: '—',
    },
    dre: {
      titlePrefix: 'Jährliche Vergleichs-GuV (Konventionell vs.',
      vsLabel: ')',
      organicSubtitle:
        'Die Bio-Spalte zeigt die Vollernte ab Jahr 3 (nach EU-Umstellung 2018/848). Jahre 1–2 stehen im 5-Jahres-Diagramm.',
      regularSubtitle:
        'Stabilisierte Jahreswerte in BRL (R$), USD (US$) und EUR (€) zum eingestellten PTAX-Kurs.',
      annualDeltaLabel: 'Jährliche Gewinndifferenz:',
      colIndicator: 'Finanzkennzahl',
      colConventional: 'Konventioneller Kaffee',
      colVariation: 'Differenz',
      rows: {
        bagPrice: 'Erzielter Preis pro 60-kg-Sack',
        grossRevenue: 'Jährlicher Bruttoerlös',
        opexCosts: 'Betriebskosten (Anbau + Audit + ISO-Labor)',
        netProfit: 'Jährlicher Nettogewinn Gesamt',
        profitPerHa: 'Nettogewinn pro Hektar',
        marginPerBag: 'Nettomarge pro 60-kg-Sack',
      },
    },
    chart: {
      title: 'Kumulierter 5-Jahres-Cashflow (5 Ernten)',
      organicSub:
        'Jahre 1–2 zeigen Bio-Umstellung (-15 % Ertrag, konv. Preis); +{pct} % Aufschlag ab Jahr 3.',
      regularSub:
        'Kumulierter Vergleich abzüglich Anfangs-CAPEX (Jahr 1) sowie jährlichen Audit-/Laborkosten.',
      conventionalLegend: 'Konventionell',
      ariaLabel: '5-Jahres-Cashflow-Diagramm: Zertifiziert vs. Konventionell',
      compactThousandSuffix: 'Tsd.',
      convCumLabel: 'Kumuliert Konventionell',
      certCumPrefix: 'Kumuliert',
      diffCumLabel: 'Kumulierte Nettodifferenz',
      yearPrefix: 'Jahr',
      phaseTransition: 'Bio-Umstellung (-15 % Ertrag, konv. Preis)',
      phaseOrganic: 'Bio-Zertifiziert (+{pct} %)',
      phaseCertified: 'Zertifiziert {label} (+{pct} %)',
      paybackHarvestsUnit: 'Ernten',
      paybackOver5: 'Über 5 Ernten',
    },
    methodology: {
      title: 'Methodische Transparenz & Technische Annahmen',
      p1Lead: '1. Wechselkurs & NY-Börse:',
      p1Body:
        'Umrechnungen nutzen den aktuellsten offiziellen PTAX-Kurs der Zentralbank Brasiliens (oder editierbare Offline-Referenz). NY-Notierungen rechnen mit 132,276 lb pro 60-kg-Sack.',
      p2Lead: '2. Bio-Umstellung (VO EU 2018/848 & Gesetz 10.831/2003):',
      p2Body:
        'Im Bio-Szenario kalkuliert das Modell konservativ -15 % Ertrag in den Jahren 1–2 zum konventionellen Preis und gewährt die Bio-Prämie ab Jahr 3 mit COI-Zertifikat.',
      p3Lead: '3. Compliance- & Auditkosten:',
      p3Body:
        'Der Schnellmodus nutzt brasilianische Branchendurchschnitte (EUDR-Kartierung, genossenschaftliche Gruppenaudits, ISO-17025-Labortests). Im Profimodus frei anpassbar.',
    },
    support: {
      kicker: 'Rentabilität & Internationaler Handel',
      title: 'ROI-Projektion prüfen und Zertifizierung für die Ernte strukturieren?',
      subtitleTemplate:
        'Ihre aktuellen Simulationswerte ({scenario} · {area} ha) werden automatisch übermittelt.',
    },
    csv: {
      title: 'AgroCertifica - Wirtschaftlichkeitsanalyse (ROI)',
      scenario: 'Szenario',
      species: 'Kaffeeart',
      area: 'Flaeche (ha)',
      yield: 'Ertrag (Saecke/ha)',
      coop: 'Kooperative',
      yes: 'Ja',
      no: 'Nein',
      usdFx: 'Kurs USD/BRL',
      eurFx: 'Kurs EUR/BRL',
      premiumPct: 'Aufschlag (%)',
      payback: 'Geschaetzter Payback',
      dreHeader: 'Jaehrliche Vergleichs-GuV (BRL)',
      conventional: 'Konventionell',
      grossRev: 'Bruttoerloes (R$)',
      opCosts: 'Betriebskosten (R$)',
      netProfit: 'Jahresnettogewinn (R$)',
      profitHa: 'Gewinn pro Hektar (R$/ha)',
      marginBag: 'Nettomarge je Sack (R$/Sack)',
      year: 'Jahr',
      phase: 'Phase',
      cumConv: 'Kumuliert Konventionell (R$)',
      cumCertPrefix: 'Kumuliert',
      netGainCum: 'Kumulierter Nettogewinn (R$)',
    },
  },
  es: {
    headerKickerBefore: 'Viabilidad Económica · Cambio BCB PTAX y Formación de Precio',
    headerFobInline: 'FOB',
    headerTitle: 'Calculadora Financiera (ROI) — Convencional vs. Certificado y Orgánico',
    headerSubtitle:
      'Integre el tipo de cambio oficial PTAX del Banco Central de Brasil, convierta cotizaciones de Bolsa de NY (¢/lb) y compare estado de resultados, Payback y flujo de caja a 5 cosechas.',
    resetSimulationBtn: 'Limpiar / Reiniciar Simulación',
    resetEmptyNotice:
      'Simulación reiniciada. Ingrese área, productividad y precio base por saco para recalcular.',
    exportCsvBtn: 'Exportar CSV',
    printPdfBtn: 'Exportar Estudio de Viabilidad (Imprimir / PDF)',
    ptax: {
      sourceBadge: 'Fuente: Banco Central de Brasil (PTAX)',
      officialPrefix: 'PTAX Oficial',
      quotedLabel: '',
      checkedLabel: 'Consulta:',
      offlineBadge: 'Referencia offline · Consulta:',
      manualBadge: 'Tasa manual · Última consulta:',
      refreshTooltip: 'Actualizar cotización BCB',
      updatedToast: 'Cotización PTAX actualizada',
      title: 'Cambio Oficial — Banco Central de Brasil (BRL ↔ USD ↔ EUR)',
      usdLabel: 'Dólar PTAX / Proyectado (R$/US$)',
      usdHint: 'Editable para escenario futuro',
      eurLabel: 'Euro PTAX / Proyectado (R$/€)',
      eurHint: 'Referencia importadores UE',
      converterTitle: 'Conversor Rápido Bidireccional (Escriba en cualquier moneda)',
      brlLabel: 'Real Brasileño (BRL)',
      usdCurrencyLabel: 'Dólar Estadounidense (USD)',
      eurCurrencyLabel: 'Euro (EUR)',
      offlineRef: 'Referencia Offline',
      lastCloseFallback: 'Último cierre BCB',
    },
    coffeePrice: {
      kicker: 'Referencia de Mercado · CEPEA / CONAB / Bolsa NY',
      title: 'Formación de Precio del Saco (60 kg)',
      cepeaLinkTitle: 'Indicador de Café Arábica y Robusta',
      conabLinkTitle: 'Precios Mínimos y Costos Agropecuarios',
      icoLinkTitle: 'Precios Indicativos Mundiales',
      icoSourceName: 'Organización Internacional del Café (ICO)',
      speciesLabel: 'Especie / Tipo de Café',
      basePriceLabel: 'Precio Base Convencional (R$/saco 60 kg)',
      viewCepeaBtn: 'Ver Cotización del Día (CEPEA)',
      viewCepeaTitle: 'Abrir indicador oficial CEPEA / ESALQ-USP en nueva pestaña',
      restoreDefaultBtn: 'Restaurar valor predeterminado',
      restoreDefaultTitle: 'Restaurar precio de referencia predeterminado',
      ptaxEquivPrefix: 'Equivalente PTAX:',
      perBag: '/saco',
      defaultRefLabel: 'Ref. base:',
      nyTitle: 'Convertir Cotización Internacional (Bolsa NY ¢/lb → R$/saco)',
      nyFormula: 'Fórmula: (¢/lb ÷ 100 × 132,276 + dif.) × PTAX',
      nyCentsLabel: 'Cotización NY “C” (¢/lb)',
      nyDiffLabel: 'Diferencial / Descuento (US$/saco)',
      nyResultLabel: 'Valor Neto Calculado del Saco (60 kg)',
      applyPriceBtn: 'Aplicar a la Simulación',
      appliedBtn: '¡Precio Aplicado!',
    },
    coffeeTypes: { arabica: 'Café Arábica', robusta: 'Conilon / Robusta' },
    scenarios: {
      '4c': { label: '4C Services (Conformidad + EUDR)', shortLabel: '4C' },
      rainforest: { label: 'Rainforest Alliance', shortLabel: 'Rainforest' },
      fairtrade: {
        label: 'Fairtrade International (SPO)',
        shortLabel: 'Fairtrade',
        coopNote: 'En café, Fairtrade exige comercialización vía Cooperativa/Asociación (SPO).',
      },
      organic: { label: 'Orgánico UE (Reg. 2018/848)', shortLabel: 'Orgánico' },
    },
    workspace: {
      title: 'Parámetros de la Finca y Escenario de Certificación',
      subtitle: 'Alterne entre modo guiado para pequeños productores o ingeniería financiera completa.',
      modeAria: 'Modo de llenado de la calculadora',
      modeQuick: 'Modo Rápido (Pequeño Productor)',
      modeAdvanced: 'Modo Avanzado (Medianos, Grandes y Cooperativas)',
      areaLabel: '1. Área Productiva de Café (ha)',
      areaPlaceholder: 'Ej: 15',
      totalVolumePrefix: 'Volumen total:',
      bagsPerYearSuffix: 'sacos/año',
      yieldLabel: '2. Productividad Promedio (sacos/ha)',
      yieldPlaceholder: 'Ej: 30',
      yieldHint: 'Sacos trillados de 60 kg',
      calculateBtn: 'Calcular Viabilidad',
      calculateMissingNotice:
        'Ingrese el Área Productiva (ha) y la Productividad Promedio (sacos/ha) con valores mayores a cero para generar el cálculo.',
      pendingResultsTitle: 'Esperando los datos de su finca',
      pendingResultsBody:
        'Indique el área productiva de café (ha) y la productividad promedio (sacos/ha) arriba y haga clic en "Calcular Viabilidad" para ver el estado de resultados comparativo y el flujo de caja de 5 cosechas.',
      coopLabel: '3. ¿Vínculo con Cooperativa?',
      yes: 'Sí',
      no: 'No',
      coopHint: 'Prorrateo de auditoría grupal',
      scenarioLabel: '4. Escenario de Certificación',
      fairtradeWarningTitle: 'Elegibilidad Fairtrade International (SPO)',
      fairtradeWarningBody:
        'En café, Fairtrade se limita a Organizaciones de Pequeños Productores (cooperativas/asociaciones). El cálculo proyecta ganancias comercializando vía cooperativa.',
      quickFarmingCost: 'Costo Agrícola Base',
      quickCapex: 'CAPEX Adecuación Inicial',
      quickOpex: 'Auditoría Anual (OPEX)',
      quickLab: 'Análisis ISO 17025',
      quickPremium: 'Prima Media Proyectada',
      perHa: '/ha',
      perYear: '/año',
      perBagShort: '/sc',
      advHeaderPrefix: 'Premisas Técnicas y Costos Editables',
      advHeaderHint: 'Personalice costos, CAPEX y auditoría o restaure las medias técnicas de referencia.',
      assumptionsRestored: 'Premisas restauradas',
      restoreAssumptionsBtn: 'Restaurar Premisas Técnicas',
      advFarmingLabel: 'Costo Agrícola (R$/ha)',
      advCapexLabel: 'CAPEX Inicial (GPS, Patio, NR-31)',
      advOpexLabel: 'OPEX Auditoría Anual (R$/año)',
      advLabLabel: 'Análisis de Laboratorio ISO 17025 (R$/año)',
      sliderLabel: 'Sensibilidad de Prima Esperada por Saco (%)',
      sliderZero: '0% (Sin prima)',
      sliderFtRef: '+15% (Ref. Fairtrade)',
      sliderOrgRef: '+25% (Ref. Orgánico)',
      sliderMicroRef: '+50% (Microlote Especial)',
    },
    kpis: {
      paybackTitle: 'Payback de la Inversión',
      paybackNote: 'CAPEX de {capex} recuperado por la ganancia neta acumulada.',
      bagPricePrefix: 'Precio Saco',
      gain5YrTitle: 'Ganancia Neta Acumulada (5 Años)',
      aboveConvSuffix: 'sobre el convencional',
      noSimulationDash: '—',
    },
    dre: {
      titlePrefix: 'Estado de Resultados Anual (Convencional vs.',
      vsLabel: ')',
      organicSubtitle:
        'La columna Orgánico refleja cosecha plena desde el Año 3 (tras conversión UE 2018/848). Los Años 1 y 2 figuran en el gráfico.',
      regularSubtitle:
        'Valores operativos anuales estabilizados en Reales (R$), Dólares (US$) y Euros (€) según PTAX.',
      annualDeltaLabel: 'Diferencial Anual en Utilidad:',
      colIndicator: 'Indicador Financiero',
      colConventional: 'Café Convencional',
      colVariation: 'Variación',
      rows: {
        bagPrice: 'Precio Realizado por Saco (60 kg)',
        grossRevenue: 'Ingreso Bruto Anual',
        opexCosts: 'Costos Operativos (Cultivo + Auditoría + Lab ISO 17025)',
        netProfit: 'Utilidad Neta Anual Total',
        profitPerHa: 'Utilidad Neta por Hectárea',
        marginPerBag: 'Margen Neto por Saco (60 kg)',
      },
    },
    chart: {
      title: 'Flujo de Caja Acumulado a 5 Años (5 Cosechas)',
      organicSub:
        'Años 1 y 2 reflejan transición orgánica (-15% productividad, precio convencional); prima de +{pct}% desde el Año 3.',
      regularSub:
        'Comparación acumulada descontando CAPEX inicial (Año 1) y costos anuales de auditoría y laboratorio.',
      conventionalLegend: 'Convencional',
      ariaLabel: 'Gráfico de flujo de caja acumulado a 5 años comparando Certificado vs Convencional',
      compactThousandSuffix: 'mil',
      convCumLabel: 'Acumulado Convencional',
      certCumPrefix: 'Acumulado',
      diffCumLabel: 'Diferencia Neta Acumulada',
      yearPrefix: 'Año',
      phaseTransition: 'Transición Orgánica (-15% prod., precio conv.)',
      phaseOrganic: 'Orgánico Certificado (+{pct}%)',
      phaseCertified: 'Certificado {label} (+{pct}%)',
      paybackHarvestsUnit: 'cosechas',
      paybackOver5: 'Más de 5 cosechas',
    },
    methodology: {
      title: 'Nota de Transparencia Metodológica y Premisas Técnicas',
      p1Lead: '1. Tipo de Cambio y Bolsa de NY:',
      p1Body:
        'Las conversiones usan la última cotización oficial PTAX del Banco Central de Brasil vía API pública (o referencia offline editable). Bolsa de NY usa 132,276 lb por saco de 60 kg más diferencial.',
      p2Lead: '2. Transición Orgánica (Reg. UE 2018/848 y Ley 10.831/2003):',
      p2Body:
        'En escenario Orgánico, se aplica -15% de productividad en Años 1 y 2 a precio convencional, habilitando la prima orgánica desde el Año 3 con emisión de COI.',
      p3Lead: '3. Costos de Conformidad y Auditoría:',
      p3Body:
        'El Modo Rápido usa promedios sectoriales brasileños (georreferenciación EUDR, auditorías diluidas en cooperativa, análisis ISO 17025). Ajuste cada valor en Modo Avanzado.',
    },
    support: {
      kicker: 'Viabilidad y Comercialización Internacional',
      title: '¿Desea revisar esta proyección de ROI y estructurar la certificación?',
      subtitleTemplate:
        'Sus valores actuales ({scenario} · {area} ha) se envían automáticamente a la consultoría.',
    },
    csv: {
      title: 'AgroCertifica - Estudio de Viabilidad Economica (ROI)',
      scenario: 'Escenario',
      species: 'Especie',
      area: 'Area (ha)',
      yield: 'Productividad (sacos/ha)',
      coop: 'Vinculo Cooperativa',
      yes: 'Si',
      no: 'No',
      usdFx: 'Cambio USD/BRL',
      eurFx: 'Cambio EUR/BRL',
      premiumPct: 'Prima Aplicada (%)',
      payback: 'Payback Estimado',
      dreHeader: 'Estado de Resultados Anual (BRL)',
      conventional: 'Convencional',
      grossRev: 'Ingreso Bruto (R$)',
      opCosts: 'Costos Operativos Totales (R$)',
      netProfit: 'Utilidad Neta Anual (R$)',
      profitHa: 'Utilidad por Hectarea (R$/ha)',
      marginBag: 'Margen Neto por Saco (R$/saco)',
      year: 'Año',
      phase: 'Fase',
      cumConv: 'Acumulado Convencional (R$)',
      cumCertPrefix: 'Acumulado',
      netGainCum: 'Ganancia Neta Acumulada (R$)',
    },
  },
  it: {
    headerKickerBefore: 'Sostenibilità Economica · Cambio BCB PTAX e Formazione Prezzo',
    headerFobInline: 'FOB',
    headerTitle: 'Calcolatore Finanziario (ROI) — Convenzionale vs. Certificato e Bio',
    headerSubtitle:
      'Integra il tasso ufficiale PTAX della Banca Centrale del Brasile, converti le quotazioni di Borsa NY (¢/lb) e confronta conto economico annuale, Payback e flusso di cassa su 5 raccolti.',
    resetSimulationBtn: 'Cancella / Riavvia Simulazione',
    resetEmptyNotice:
      'Simulazione azzerata. Inserisci superficie, resa e prezzo base del sacco per ricalcolare.',
    exportCsvBtn: 'Esporta CSV',
    printPdfBtn: 'Esporta Studio di Fattibilità (Stampa / PDF)',
    ptax: {
      sourceBadge: 'Fonte: Banca Centrale del Brasile (PTAX)',
      officialPrefix: 'PTAX Ufficiale',
      quotedLabel: '',
      checkedLabel: 'Aggiornato:',
      offlineBadge: 'Riferimento offline · Aggiornato:',
      manualBadge: 'Tasso manuale · Ultimo controllo:',
      refreshTooltip: 'Aggiorna cambio BCB',
      updatedToast: 'Cambio PTAX aggiornato',
      title: 'Cambio Ufficiale — Banca Centrale del Brasile (BRL ↔ USD ↔ EUR)',
      usdLabel: 'Dollaro PTAX / Stimato (R$/US$)',
      usdHint: 'Modificabile per scenari futuri',
      eurLabel: 'Euro PTAX / Stimato (R$/€)',
      eurHint: 'Riferimento importatori UE',
      converterTitle: 'Convertitore Rapido Bidirezionale (Digita in qualsiasi valuta)',
      brlLabel: 'Real Brasiliano (BRL)',
      usdCurrencyLabel: 'Dollaro USA (USD)',
      eurCurrencyLabel: 'Euro (EUR)',
      offlineRef: 'Riferimento Offline',
      lastCloseFallback: 'Ultima chiusura BCB',
    },
    coffeePrice: {
      kicker: 'Riferimento di Mercato · CEPEA / CONAB / Borsa NY',
      title: 'Formazione del Prezzo per Sacco (60 kg)',
      cepeaLinkTitle: 'Indicatore Caffè Arabica e Robusta',
      conabLinkTitle: 'Prezzi Minimi e Costi Agricoli',
      icoLinkTitle: 'Prezzi Indicativi Mondiali',
      icoSourceName: 'Organizzazione Internazionale del Caffè (ICO)',
      speciesLabel: 'Specie / Tipo di Caffè',
      basePriceLabel: 'Prezzo Base Convenzionale (R$/sacco 60 kg)',
      viewCepeaBtn: 'Vedi Quotazione del Giorno (CEPEA)',
      viewCepeaTitle: 'Apri indicatore ufficiale CEPEA / ESALQ-USP in nuova scheda',
      restoreDefaultBtn: 'Ripristina valore predefinito',
      restoreDefaultTitle: 'Ripristina prezzo di riferimento predefinito',
      ptaxEquivPrefix: 'Equivalente PTAX:',
      perBag: '/sacco',
      defaultRefLabel: 'Rif. base:',
      nyTitle: 'Converti Quotazione Internazionale (Borsa NY ¢/lb → R$/sacco)',
      nyFormula: 'Formula: (¢/lb ÷ 100 × 132,276 + diff.) × PTAX',
      nyCentsLabel: 'Quotazione NY “C” (¢/lb)',
      nyDiffLabel: 'Differenziale / Sconto (US$/sacco)',
      nyResultLabel: 'Valore Netto Calcolato del Sacco (60 kg)',
      applyPriceBtn: 'Applica alla Simulazione',
      appliedBtn: 'Prezzo Applicato!',
    },
    coffeeTypes: { arabica: 'Caffè Arabica', robusta: 'Conilon / Robusta' },
    scenarios: {
      '4c': { label: '4C Services (Conformità + EUDR)', shortLabel: '4C' },
      rainforest: { label: 'Rainforest Alliance', shortLabel: 'Rainforest' },
      fairtrade: {
        label: 'Fairtrade International (SPO)',
        shortLabel: 'Fairtrade',
        coopNote: 'Nel caffè, Fairtrade richiede la vendita tramite Cooperativa/Associazione (SPO).',
      },
      organic: { label: 'Biologico UE (Reg. 2018/848)', shortLabel: 'Biologico' },
    },
    workspace: {
      title: 'Parametri Aziendali e Scenario di Certificazione',
      subtitle: 'Alterna tra compilazione guidata per piccoli produttori o analisi finanziaria avanzata.',
      modeAria: 'Modalità di compilazione del calcolatore',
      modeQuick: 'Modalità Rapida (Piccolo Produttore)',
      modeAdvanced: 'Modalità Avanzata (Aziende & Cooperative)',
      areaLabel: '1. Superficie Produttiva a Caffè (ha)',
      areaPlaceholder: 'Es: 15',
      totalVolumePrefix: 'Volume totale:',
      bagsPerYearSuffix: 'sacchi/anno',
      yieldLabel: '2. Resa Media (sacchi/ha)',
      yieldPlaceholder: 'Es: 30',
      yieldHint: 'Sacchi lavorati da 60 kg',
      calculateBtn: 'Calcola Fattibilità',
      calculateMissingNotice:
        'Inserisci Superficie Produttiva (ha) e Resa Media (sacchi/ha) superiori a zero per avviare la simulazione.',
      pendingResultsTitle: 'In attesa dei dati della tua azienda',
      pendingResultsBody:
        'Inserisci la superficie a caffè (ha) e la resa media (sacchi/ha) qui sopra e clicca su "Calcola Fattibilità" per visualizzare il conto economico comparato e il flusso di cassa su 5 raccolti.',
      coopLabel: '3. Socio di Cooperativa?',
      yes: 'Sì',
      no: 'No',
      coopHint: 'Ripartizione costi audit di gruppo',
      scenarioLabel: '4. Certificazione Obiettivo',
      fairtradeWarningTitle: 'Idoneità Fairtrade International (SPO)',
      fairtradeWarningBody:
        'Nel caffè, Fairtrade è riservato alle Organizzazioni di Piccoli Produttori (cooperative/associazioni). La simulazione proietta i rendimenti tramite cooperativa partner.',
      quickFarmingCost: 'Costo Coltivazione Standard',
      quickCapex: 'CAPEX Adeguamento Iniziale',
      quickOpex: 'Audit Annuale (OPEX)',
      quickLab: 'Analisi ISO 17025',
      quickPremium: 'Premio Medio Stimato',
      perHa: '/ha',
      perYear: '/anno',
      perBagShort: '/sacco',
      advHeaderPrefix: 'Ipotesi Tecniche e Costi Modificabili',
      advHeaderHint: 'Personalizza costi colturali, CAPEX e audit oppure ripristina i valori tecnici di riferimento.',
      assumptionsRestored: 'Ipotesi ripristinate',
      restoreAssumptionsBtn: 'Ripristina Ipotesi Tecniche',
      advFarmingLabel: 'Costo Coltivazione (R$/ha)',
      advCapexLabel: 'CAPEX Iniziale (GPS, Aia, NR-31)',
      advOpexLabel: 'OPEX Audit Annuale (R$/anno)',
      advLabLabel: 'Analisi di Laboratorio ISO 17025 (R$/anno)',
      sliderLabel: 'Sensibilità Premio Atteso per Sacco (%)',
      sliderZero: '0% (Senza premio)',
      sliderFtRef: '+15% (Rif. Fairtrade)',
      sliderOrgRef: '+25% (Rif. Bio)',
      sliderMicroRef: '+50% (Microlotto Specialty)',
    },
    kpis: {
      paybackTitle: 'Payback dell’Investimento',
      paybackNote: 'CAPEX di {capex} recuperato dal margine netto cumulato.',
      bagPricePrefix: 'Prezzo Sacco',
      gain5YrTitle: 'Guadagno Netto Cumulato (5 Anni)',
      aboveConvSuffix: 'rispetto al convenzionale',
      noSimulationDash: '—',
    },
    dre: {
      titlePrefix: 'Conto Economico Annuale Comparato (Convenzionale vs.',
      vsLabel: ')',
      organicSubtitle:
        'La colonna Biologico mostra il raccolto a regime dall’Anno 3 (dopo conversione UE 2018/848). Gli Anni 1–2 sono nel grafico a 5 anni.',
      regularSubtitle:
        'Valori operativi annui stabilizzati in Real (R$), Dollari (US$) ed Euro (€) al cambio PTAX.',
      annualDeltaLabel: 'Differenziale Annuo di Utile:',
      colIndicator: 'Indicatore Finanziario',
      colConventional: 'Caffè Convenzionale',
      colVariation: 'Variazione',
      rows: {
        bagPrice: 'Prezzo Realizzato per Sacco (60 kg)',
        grossRevenue: 'Ricavo Lordo Annuale',
        opexCosts: 'Costi Operativi (Coltura + Audit + Lab ISO 17025)',
        netProfit: 'Utile Netto Annuale Totale',
        profitPerHa: 'Utile Netto per Ettaro',
        marginPerBag: 'Margine Netto per Sacco (60 kg)',
      },
    },
    chart: {
      title: 'Flusso di Cassa Cumulato su 5 Anni (5 Raccolti)',
      organicSub:
        'Anni 1–2 riflettono la conversione biologica (-15% resa, prezzo convenzionale); premio +{pct}% dall’Anno 3.',
      regularSub:
        'Confronto cumulato al netto del CAPEX iniziale (Anno 1) e dei costi annui di audit e laboratorio.',
      conventionalLegend: 'Convenzionale',
      ariaLabel: 'Grafico del flusso di cassa cumulato a 5 anni: Certificato vs Convenzionale',
      compactThousandSuffix: 'mila',
      convCumLabel: 'Cumulato Convenzionale',
      certCumPrefix: 'Cumulato',
      diffCumLabel: 'Differenza Netta Cumulata',
      yearPrefix: 'Anno',
      phaseTransition: 'Conversione Bio (-15% resa, prezzo conv.)',
      phaseOrganic: 'Biologico Certificato (+{pct}%)',
      phaseCertified: 'Certificato {label} (+{pct}%)',
      paybackHarvestsUnit: 'raccolti',
      paybackOver5: 'Oltre 5 raccolti',
    },
    methodology: {
      title: 'Nota di Trasparenza Metodologica e Ipotesi Tecniche',
      p1Lead: '1. Cambio e Borsa di NY:',
      p1Body:
        'Le conversioni utilizzano l’ultima quotazione ufficiale PTAX della Banca Centrale del Brasile tramite API pubblica (o riferimento offline modificabile). La Borsa NY adotta 132,276 lb per sacco da 60 kg.',
      p2Lead: '2. Conversione Biologica (Reg. UE 2018/848 e Legge 10.831/2003):',
      p2Body:
        'Nello scenario Biologico si applica un calo prudenziale del -15% di resa negli Anni 1–2 a prezzo convenzionale, sbloccando il differenziale biologico dall’Anno 3 con certificato COI.',
      p3Lead: '3. Costi di Conformità e Audit:',
      p3Body:
        'La Modalità Rapida riflette medie settoriali brasiliane (mappatura EUDR, audit di gruppo, test ISO 17025). Personalizza ogni voce in Modalità Avanzata.',
    },
    support: {
      kicker: 'Redditività e Commercio Internazionale',
      title: 'Vuoi rivedere questa proiezione ROI e pianificare la certificazione?',
      subtitleTemplate:
        'I parametri della simulazione ({scenario} · {area} ha) vengono allegati automaticamente.',
    },
    csv: {
      title: 'AgroCertifica - Studio di Fattibilita Economica (ROI)',
      scenario: 'Scenario',
      species: 'Specie',
      area: 'Superficie (ha)',
      yield: 'Resa (sacchi/ha)',
      coop: 'Socio Cooperativa',
      yes: 'Si',
      no: 'No',
      usdFx: 'Cambio USD/BRL',
      eurFx: 'Cambio EUR/BRL',
      premiumPct: 'Premio Applicato (%)',
      payback: 'Payback Stimato',
      dreHeader: 'Conto Economico Annuale (BRL)',
      conventional: 'Convenzionale',
      grossRev: 'Ricavo Lordo (R$)',
      opCosts: 'Costi Operativi Totali (R$)',
      netProfit: 'Utile Netto Annuale (R$)',
      profitHa: 'Utile per Ettaro (R$/ha)',
      marginBag: 'Margine Netto per Sacco (R$/sacco)',
      year: 'Anno',
      phase: 'Fase',
      cumConv: 'Cumulato Convenzionale (R$)',
      cumCertPrefix: 'Cumulato',
      netGainCum: 'Guadagno Netto Cumulato (R$)',
    },
  },
};
