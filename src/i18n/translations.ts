export type Locale = 'pt' | 'en' | 'fr' | 'de' | 'es' | 'it';

export const LOCALE_OPTIONS: { code: Locale; shortLabel: string; nativeName: string }[] = [
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español' },
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano' },
];

export type ProducerProfileId = 'small' | 'medium_large' | 'cooperative';

export interface TranslationBundle {
  nav: {
    home: string;
    homeShort: string;
    simulator: string;
    simulatorShort: string;
    calculator: string;
    calculatorShort: string;
    checklist: string;
    checklistShort: string;
    sources: string;
    sourcesShort: string;
    menu: string;
    closeMenu: string;
    languageAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    mobileBottomNavAria: string;
  };
  common: {
    regulatoryGovernanceBadge: string;
    glossaryKicker: string;
    learnMore: string;
    technicalNote: string;
    tooltipAria: string;
    tooltipInlineAria: string;
    closeAria: string;
  };
  hero: {
    credibilityBadge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    imageCaption: string;
    kpi1Title: string;
    kpi1Value: string;
    kpi1Sub: string;
    kpi2Title: string;
    kpi2Value: string;
    kpi2Sub: string;
    kpi3Title: string;
    kpi3Value: string;
    kpi3Sub: string;
    kpi4Title: string;
    kpi4Value: string;
    kpi4Sub: string;
  };
  profiles: {
    sectionKicker: string;
    sectionTitle: string;
    sectionSubtitle: string;
    activeTag: string;
    tipPrefix: string;
    items: Record<
      ProducerProfileId,
      {
        title: string;
        scale: string;
        summary: string;
        eudrRule: string;
      }
    >;
  };
  article: {
    tocTitle: string;
    tocSubtitle: string;
    ctaMidTitle: string;
    ctaMidBody: string;
    ctaSimBtn: string;
    ctaCalcBtn: string;
    chapters: {
      c1Nav: string;
      c2Nav: string;
      c3Nav: string;
      c4Nav: string;
    };
  };
  tabs: {
    simulatorIntro: string;
    calculatorIntro: string;
    checklistIntro: string;
    sourcesIntro: string;
    backToGuide: string;
  };
  footer: {
    consultancyTitle: string;
    consultancySubtitle: string;
    disclaimer: string;
    legalDisclaimer: string;
    researchNote: string;
    quickNav: string;
    referenceStandardsTitle: string;
  };
  consultation: {
    floatingBtn: string;
    floatingBtnShort: string;
    roiConsultCta: string;
    simConsultCta: string;
    modal: {
      kicker: string;
      title: string;
      closeAria: string;
      summaryTitle: string;
      attachSummary: string;
      simLabel: string;
      calcLabel: string;
      sealLabel: string;
      profileAreaLabel: string;
      estTimelineLabel: string;
      selectedProfilePrefix: string;
      simPendingNote: string;
      scenarioLabel: string;
      scaleLabel: string;
      payback5yrLabel: string;
      roiPendingNote: string;
      bagsPerHaUnit: string;
      validationError: string;
      confirmedBadgePrefix: string;
      confirmedTitle: string;
      confirmedBodyPrefix: string;
      confirmedBodySuffix: string;
      copiedBtn: string;
      copyBtn: string;
      newRequestBtn: string;
      doneBtn: string;
      formNameLabel: string;
      formNamePlaceholder: string;
      formContactLabel: string;
      formContactPlaceholder: string;
      formRegionLabel: string;
      formRegionPlaceholder: string;
      formFocusLabel: string;
      formNotesLabel: string;
      formNotesPlaceholder: string;
      cancelBtn: string;
      submitBtn: string;
      demoNoticeTitle: string;
      demoNoticeBody: string;
      focusOptions: [string, string, string, string];
    };
  };
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  pt: {
    nav: {
      home: 'Início (Guia Completo)',
      homeShort: 'Início',
      simulator: 'Simulador de Certificação',
      simulatorShort: 'Simulador',
      calculator: 'Calculadora Financeira (ROI)',
      calculatorShort: 'Calc. ROI',
      checklist: 'Checklist & Defensivos (LMR)',
      checklistShort: 'Checklist',
      sources: 'Fontes Oficiais',
      sourcesShort: 'Fontes',
      menu: 'Menu',
      closeMenu: 'Fechar',
      languageAria: 'Selecionar idioma',
      mainNavAria: 'Navegação principal',
      mobileNavAria: 'Menu de navegação móvel',
      mobileBottomNavAria: 'Navegação rápida mobile',
    },
    common: {
      regulatoryGovernanceBadge:
        'Base Regulatória e LMRs verificados: Dezembro/2026 • Consulte sempre a base oficial antes do embarque',
      glossaryKicker: 'Glossário Técnico',
      learnMore: 'Saiba mais',
      technicalNote: 'Nota Técnica',
      tooltipAria: 'Explicação técnica:',
      tooltipInlineAria: 'Explicação técnica sobre',
      closeAria: 'Fechar explicação sobre',
    },
    hero: {
      credibilityBadge: 'Baseado nas normas oficiais MAPA, Regulamento UE 2023/1115 e ISO 17025',
      title: 'Exportação de Café para a União Europeia: O Guia Definitivo das Leis, EUDR e Certificações',
      subtitle:
        'Manual técnico de campo para cafeicultores, agrônomos e cooperativas brasileiras: domine as exigências sanitárias do MAPA, geolocalização EUDR, limites de Ocratoxina A, LMR de defensivos e certificação Fair Trade e Orgânica.',
      primaryCta: 'Diagnosticar Minha Propriedade',
      secondaryCta: 'Ler o Guia Completo ↓',
      imageAlt: 'Lavoura de café Arábica em altitude no Brasil sob luz solar',
      imageCaption:
        'Fig. 1 — Cafeicultura de altitude no Brasil: rastreabilidade por talhão e colheita seletiva como base para conformidade com a União Europeia.',
      kpi1Title: 'Corte EUDR Desmatamento Zero',
      kpi1Value: '31/12/2020',
      kpi1Sub: 'Obrigatório para todo lote embarcado à UE',
      kpi2Title: 'Prazos EUDR Aplicáveis',
      kpi2Value: '30/Dez/2026',
      kpi2Sub: 'Médias/Grandes · 30/Jun/2027 Micro/Pequenas',
      kpi3Title: 'Ocratoxina A (Reg. UE 2023/915)',
      kpi3Value: '≤ 3,0 µg/kg',
      kpi3Sub: 'Café torrado · ≤ 5,0 µg/kg café solúvel',
      kpi4Title: 'Piso Fair Trade (Lavado FOB)',
      kpi4Value: 'US$ 1,80 / lb',
      kpi4Sub: '+US$ 0,20 Prêmio Social · +US$ 0,30 Orgânico',
    },
    profiles: {
      sectionKicker: 'Personalização Técnica por Escala Produtiva',
      sectionTitle: 'Selecione seu Perfil na Cafeicultura',
      sectionSubtitle:
        'Escolha sua estrutura produtiva para destacar orientações práticas de geolocalização EUDR, auditoria e retorno financeiro ao longo do guia.',
      activeTag: 'Perfil Selecionado',
      tipPrefix: 'Recomendação para seu perfil',
      items: {
        small: {
          title: 'Pequeno Produtor',
          scale: 'Até 4 hectares de café ou agricultura familiar',
          summary: 'Foco em ponto único de GPS, venda via cooperativa SPO e redução de custos de auditoria.',
          eudrRule: 'Polígono simplificado: ponto único de coordenada (latitude/longitude) para talhões ≤ 4 ha.',
        },
        medium_large: {
          title: 'Médio e Grande Produtor',
          scale: 'Talhões acima de 4 hectares ou exportação direta',
          summary: 'Foco em polígonos GeoJSON, conformidade LMR UE, ePhyto/DU-E e certificações 4C/Rainforest.',
          eudrRule: 'Polígono completo obrigatório (GeoJSON com mínimo de 4 vértices) para áreas > 4 ha.',
        },
        cooperative: {
          title: 'Cooperativas e Associações',
          scale: 'Gestão coletiva de lotes e Sistema de Controle Interno',
          summary: 'Foco em segregação física, rastreabilidade agregada no TRACES, selo Fairtrade SPO e Prêmio Social.',
          eudrRule: 'Declaração de Devida Diligência (DDS) consolidando múltiplos polígonos e pontos dos cooperados.',
        },
      },
    },
    article: {
      tocTitle: 'Sumário Técnico do Guia',
      tocSubtitle: 'Navegue pelos 4 capítulos normativos da exportação de café Brasil–União Europeia:',
      ctaMidTitle: 'Sua propriedade ou cooperativa já está pronta para os prazos da União Europeia?',
      ctaMidBody:
        'Utilize nossas ferramentas interativas para diagnosticar sua elegibilidade Fair Trade/EUDR e simular a margem líquida de exportação por saca.',
      ctaSimBtn: 'Abrir Simulador de Certificação',
      ctaCalcBtn: 'Calcular ROI de Exportação',
      chapters: {
        c1Nav: '01. Legislação no Brasil',
        c2Nav: '02. Legislação na União Europeia',
        c3Nav: '03. Comparativo Brasil vs. UE',
        c4Nav: '04. Certificações & Orgânicos',
      },
    },
    tabs: {
      simulatorIntro: 'Diagnóstico interativo de elegibilidade normativa, prazos e custos de certificação.',
      calculatorIntro: 'Simulação financeira FOB em USD/BRL com proteção de piso Fair Trade e ROI.',
      checklistIntro: 'Verificação pré-auditoria FLOCERT e consulta rápida de Lista Proibida (PML) e LMR.',
      sourcesIntro: 'Documentação primária do MAPA, União Europeia, Fairtrade International, Cecafé e Embrapa.',
      backToGuide: 'Voltar ao Guia Completo',
    },
    footer: {
      consultancyTitle: 'Consultoria Especializada em Cafeicultura e Conformidade Internacional',
      consultancySubtitle: 'AgroCertifica — Inteligência Regulatória, Rastreabilidade EUDR e Certificações Sustentáveis',
      disclaimer:
        'Conteúdo técnico alinhado às normas MAPA (IN 8/2003 e Portaria SDA 570/2022), Regulamento UE 2023/1115 (EUDR), Reg. UE 2023/915 (OTA), Reg. CE 396/2005 (LMR) e ISO/IEC 17025.',
      legalDisclaimer:
        'Aviso Legal / Disclaimer: Esta plataforma digital é um projeto acadêmico internacional (COIL) sem fins lucrativos, desenvolvido colaborativamente por estudantes da Haute École Condorcet (Bélgica) e da ESEG — Faculdade do Grupo Etapa (Brasil). O conteúdo e os simuladores têm caráter estritamente educacional e de pesquisa, não possuindo qualquer vínculo comercial, societário ou institucional com empresas, consultorias ou marcas registradas homônimas.',
      researchNote:
        'Nota de Projeto: Esta plataforma integra pesquisa aplicada sobre sistemas agroalimentares sustentáveis, comércio justo e conformidade regulatória internacional.',
      quickNav: 'Acesso Rápido',
      referenceStandardsTitle: 'Normas de Referência',
    },
    consultation: {
      floatingBtn: 'Falar com Consultor',
      floatingBtnShort: 'Consultor',
      roiConsultCta: 'Falar com Consultor sobre ROI',
      simConsultCta: 'Agendar Diagnóstico Técnico',
      modal: {
        kicker: 'Consultoria Especializada em Cafeicultura & Exportação UE',
        title: 'Agendar Diagnóstico Personalizado',
        closeAria: 'Fechar modal de agendamento',
        summaryTitle: 'Resumo Automático Puxado das Ferramentas',
        attachSummary: 'Anexar ao diagnóstico',
        simLabel: 'Simulador de Certificação',
        calcLabel: 'Calculadora Financeira (ROI)',
        sealLabel: 'Selo',
        profileAreaLabel: 'Perfil/Área',
        estTimelineLabel: 'Prazo Est.',
        selectedProfilePrefix: 'Perfil selecionado:',
        simPendingNote: '(Preencha a aba Simulador para detalhamento completo.)',
        scenarioLabel: 'Cenário',
        scaleLabel: 'Escala',
        payback5yrLabel: 'Payback / 5 anos',
        roiPendingNote: 'Simulação financeira ainda não iniciada nesta sessão.',
        bagsPerHaUnit: 'sc/ha',
        validationError: 'Informe seu nome (ou cooperativa) e um telefone/e-mail para retorno.',
        confirmedBadgePrefix: 'Solicitação Registrada · Protocolo',
        confirmedTitle: 'Diagnóstico encaminhado para a equipe técnica AgroCertifica',
        confirmedBodyPrefix:
          'Um especialista em conformidade EUDR, LMR e certificações de café analisará os parâmetros informados e retornará pelo contato',
        confirmedBodySuffix: 'em até 1 dia útil.',
        copiedBtn: 'Protocolo e Resumo Copiados',
        copyBtn: 'Copiar Protocolo e Resumo',
        newRequestBtn: 'Nova Solicitação',
        doneBtn: 'Concluir e Voltar',
        formNameLabel: 'Nome Completo ou Cooperativa *',
        formNamePlaceholder: 'Ex.: Fazenda Boa Esperança / Cooxupé',
        formContactLabel: 'WhatsApp ou E-mail Corporativo *',
        formContactPlaceholder: '(35) 99999-0000 ou nome@cooperativa.com.br',
        formRegionLabel: 'Região Cafeeira / Município - UF',
        formRegionPlaceholder: 'Ex.: Sul de Minas, Cerrado Mineiro, Matas de MG',
        formFocusLabel: 'Foco Principal da Consultoria',
        formNotesLabel: 'Detalhes Adicionais (opcional)',
        formNotesPlaceholder:
          'Informe dúvidas sobre embarque previsto, número de talhões ou necessidade de análise laboratorial...',
        cancelBtn: 'Cancelar',
        submitBtn: 'Solicitar Diagnóstico Especializado',
        demoNoticeTitle: 'Finalidade Exclusivamente Educacional e Demonstrativa',
        demoNoticeBody:
          'Este formulário é uma demonstração acadêmica do projeto COIL (Haute École Condorcet & ESEG) e não realiza contratação comercial nem envia dados a consultorias homônimas.',
        focusOptions: [
          'Adequação EUDR (Polígonos GeoJSON / Sistema TRACES)',
          'Certificação Fairtrade (SPO), Rainforest Alliance ou 4C',
          'Transição para Café Orgânico UE (Reg. 2018/848 e COI)',
          'Conformidade LMR, Ocratoxina A e Exportação Direta (ePhyto / DU-E)',
        ],
      },
    },
  },

  en: {
    nav: {
      home: 'Home (Full Guide)',
      homeShort: 'Home',
      simulator: 'Certification Simulator',
      simulatorShort: 'Simulator',
      calculator: 'Financial Calculator (ROI)',
      calculatorShort: 'ROI Calc',
      checklist: 'Checklist & Pesticides (MRL)',
      checklistShort: 'Checklist',
      sources: 'Official Sources',
      sourcesShort: 'Sources',
      menu: 'Menu',
      closeMenu: 'Close',
      languageAria: 'Select language',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation menu',
      mobileBottomNavAria: 'Mobile quick navigation',
    },
    common: {
      regulatoryGovernanceBadge:
        'Regulatory Base & MRLs verified: December/2026 • Always check the official database before shipment',
      glossaryKicker: 'Technical Glossary',
      learnMore: 'Learn more',
      technicalNote: 'Technical Note',
      tooltipAria: 'Technical explanation:',
      tooltipInlineAria: 'Technical explanation about',
      closeAria: 'Close explanation about',
    },
    hero: {
      credibilityBadge: 'Based on official MAPA standards, EU Regulation 2023/1115 and ISO 17025',
      title: 'Coffee Exports to the European Union: The Definitive Guide to Laws, EUDR and Certifications',
      subtitle:
        'Field technical manual for coffee growers, agronomists and cooperatives: master Brazilian export laws, EUDR deforestation-free geolocation, Ochratoxin A limits, pesticide MRLs and Fair Trade & Organic compliance.',
      primaryCta: 'Diagnose My Farm',
      secondaryCta: 'Read the Full Guide ↓',
      imageAlt: 'High-altitude Brazilian Arabica coffee plantation in sunlight',
      imageCaption:
        'Fig. 1 — High-altitude Brazilian Arabica farm: plot-level traceability and selective harvesting as the foundation for EU market access.',
      kpi1Title: 'EUDR Zero-Deforestation Cutoff',
      kpi1Value: '31 Dec 2020',
      kpi1Sub: 'Mandatory for all coffee shipments to the EU',
      kpi2Title: 'EUDR Enforcement Deadlines',
      kpi2Value: '30 Dec 2026',
      kpi2Sub: 'Medium/Large · 30 Jun 2027 Micro/Small',
      kpi3Title: 'Ochratoxin A (Reg. EU 2023/915)',
      kpi3Value: '≤ 3.0 µg/kg',
      kpi3Sub: 'Roasted coffee · ≤ 5.0 µg/kg soluble coffee',
      kpi4Title: 'Fair Trade Floor (Washed FOB)',
      kpi4Value: 'US$ 1.80 / lb',
      kpi4Sub: '+US$ 0.20 Social Premium · +US$ 0.30 Organic',
    },
    profiles: {
      sectionKicker: 'Technical Tailoring by Production Scale',
      sectionTitle: 'Select Your Coffee Producer Profile',
      sectionSubtitle:
        'Choose your operational structure to highlight tailored guidance on EUDR geolocation, audits and export returns across the guide.',
      activeTag: 'Selected Profile',
      tipPrefix: 'Tailored guidance for your profile',
      items: {
        small: {
          title: 'Smallholder Grower',
          scale: 'Up to 4 hectares of coffee or family farm',
          summary: 'Focus on single GPS point, cooperative SPO aggregation and low-cost audit compliance.',
          eudrRule: 'Simplified geolocation: single GPS coordinate point (lat/lon) allowed for plots ≤ 4 ha.',
        },
        medium_large: {
          title: 'Medium & Large Estate',
          scale: 'Plots larger than 4 hectares or direct export',
          summary: 'Focus on GeoJSON polygons, EU MRL compliance, ePhyto/DU-E and 4C/Rainforest standards.',
          eudrRule: 'Full boundary polygon (GeoJSON with at least 4 vertices) mandatory for areas > 4 ha.',
        },
        cooperative: {
          title: 'Cooperatives & Associations',
          scale: 'Collective lot management & Internal Control System',
          summary: 'Focus on physical segregation, aggregated TRACES DDS filings, Fairtrade SPO & Premium.',
          eudrRule: 'Due Diligence Statement (DDS) aggregating multiple member polygons and single points.',
        },
      },
    },
    article: {
      tocTitle: 'Technical Guide Table of Contents',
      tocSubtitle: 'Navigate the 4 regulatory chapters for Brazil–EU coffee exports:',
      ctaMidTitle: 'Is your farm or cooperative ready for the European Union deadlines?',
      ctaMidBody:
        'Use our interactive tools to diagnose your Fair Trade/EUDR eligibility and simulate net export margins per 60 kg bag.',
      ctaSimBtn: 'Open Certification Simulator',
      ctaCalcBtn: 'Calculate Export ROI',
      chapters: {
        c1Nav: '01. Brazilian Legislation',
        c2Nav: '02. European Union Legislation',
        c3Nav: '03. Brazil vs. EU Comparison',
        c4Nav: '04. Certifications & Organics',
      },
    },
    tabs: {
      simulatorIntro: 'Interactive eligibility diagnostics, timelines and certification cost estimates.',
      calculatorIntro: 'FOB financial simulation in USD/BRL with Fair Trade floor protection and ROI.',
      checklistIntro: 'FLOCERT pre-audit checklist and Prohibited Materials (PML) & MRL lookup.',
      sourcesIntro: 'Primary documentation from MAPA, European Union, Fairtrade International, Cecafé and Embrapa.',
      backToGuide: 'Back to Full Guide',
    },
    footer: {
      consultancyTitle: 'Specialized Consultancy in Coffee Farming and International Compliance',
      consultancySubtitle: 'AgroCertifica — Regulatory Intelligence, EUDR Traceability & Sustainable Certifications',
      disclaimer:
        'Technical guide aligned with MAPA standards (IN 8/2003 & Ordinance SDA 570/2022), EU Regulation 2023/1115 (EUDR), Reg. EU 2023/915 (OTA), Reg. EC 396/2005 (MRL) and ISO/IEC 17025.',
      legalDisclaimer:
        'Legal Notice / Disclaimer: This digital platform is a non-profit international academic project (COIL) collaboratively developed by students from Haute École Condorcet (Belgium) and ESEG — Faculdade do Grupo Etapa (Brazil). All content and simulation tools are strictly for educational and research purposes, with no commercial, corporate, or institutional affiliation with any homonymous companies, consultancies, or registered trademarks.',
      researchNote:
        'Project Note: This platform integrates applied research on sustainable agrifood systems, fair trade, and international regulatory compliance.',
      quickNav: 'Quick Navigation',
      referenceStandardsTitle: 'Reference Standards',
    },
    consultation: {
      floatingBtn: 'Talk to a Consultant',
      floatingBtnShort: 'Consultant',
      roiConsultCta: 'Talk to a Consultant about ROI',
      simConsultCta: 'Schedule Technical Assessment',
      modal: {
        kicker: 'Specialized Consultancy in Coffee Farming & EU Exports',
        title: 'Schedule Personalized Assessment',
        closeAria: 'Close assessment modal',
        summaryTitle: 'Automatic Summary from Your Tools',
        attachSummary: 'Attach to assessment',
        simLabel: 'Certification Simulator',
        calcLabel: 'Financial Calculator (ROI)',
        sealLabel: 'Label',
        profileAreaLabel: 'Profile/Area',
        estTimelineLabel: 'Est. Timeline',
        selectedProfilePrefix: 'Selected profile:',
        simPendingNote: '(Complete the Simulator tab for full details.)',
        scenarioLabel: 'Scenario',
        scaleLabel: 'Scale',
        payback5yrLabel: 'Payback / 5 years',
        roiPendingNote: 'Financial simulation not yet started in this session.',
        bagsPerHaUnit: 'bags/ha',
        validationError: 'Please enter your name (or cooperative) and a phone number or email.',
        confirmedBadgePrefix: 'Request Registered · Protocol',
        confirmedTitle: 'Assessment forwarded to the AgroCertifica technical team',
        confirmedBodyPrefix:
          'A specialist in EUDR, MRL compliance and coffee certifications will review your parameters and reply via',
        confirmedBodySuffix: 'within 1 business day.',
        copiedBtn: 'Protocol and Summary Copied',
        copyBtn: 'Copy Protocol & Summary',
        newRequestBtn: 'New Request',
        doneBtn: 'Done & Close',
        formNameLabel: 'Full Name or Cooperative *',
        formNamePlaceholder: 'e.g. Fazenda Boa Esperança / Cooxupé',
        formContactLabel: 'WhatsApp or Corporate Email *',
        formContactPlaceholder: '+55 35 99999-0000 or name@cooperative.com',
        formRegionLabel: 'Coffee Region / Municipality - State',
        formRegionPlaceholder: 'e.g. Sul de Minas, Cerrado Mineiro, Matas de MG',
        formFocusLabel: 'Primary Consultancy Focus',
        formNotesLabel: 'Additional Details (optional)',
        formNotesPlaceholder:
          'Share details on planned shipments, number of plots or lab testing needs...',
        cancelBtn: 'Cancel',
        submitBtn: 'Request Technical Assessment',
        demoNoticeTitle: 'Strictly Educational & Demonstration Purpose',
        demoNoticeBody:
          'This form is an academic demonstration within the COIL project (Haute École Condorcet & ESEG) and does not initiate commercial engagement or transmit data to homonymous companies.',
        focusOptions: [
          'EUDR Compliance (GeoJSON Polygons / TRACES System)',
          'Fairtrade (SPO), Rainforest Alliance or 4C Certification',
          'EU Organic Coffee Transition (Reg. 2018/848 & COI)',
          'MRL, Ochratoxin A Compliance & Direct Export (ePhyto / DU-E)',
        ],
      },
    },
  },

  fr: {
    nav: {
      home: 'Accueil (Guide Complet)',
      homeShort: 'Accueil',
      simulator: 'Simulateur de Certification',
      simulatorShort: 'Simulateur',
      calculator: 'Calculateur Financier (ROI)',
      calculatorShort: 'Calc. ROI',
      checklist: 'Checklist & Pesticides (LMR)',
      checklistShort: 'Checklist',
      sources: 'Sources Officielles',
      sourcesShort: 'Sources',
      menu: 'Menu',
      closeMenu: 'Fermer',
      languageAria: 'Choisir la langue',
      mainNavAria: 'Navigation principale',
      mobileNavAria: 'Menu de navigation mobile',
      mobileBottomNavAria: 'Navigation rapide mobile',
    },
    common: {
      regulatoryGovernanceBadge:
        'Base réglementaire et LMR vérifiées : Décembre/2026 • Consultez toujours la base officielle avant l’expédition',
      glossaryKicker: 'Glossaire Technique',
      learnMore: 'En savoir plus',
      technicalNote: 'Note Technique',
      tooltipAria: 'Explication technique :',
      tooltipInlineAria: 'Explication technique sur',
      closeAria: 'Fermer l’explication sur',
    },
    hero: {
      credibilityBadge: 'Basé sur les normes officielles MAPA, Règlement UE 2023/1115 et ISO 17025',
      title: 'Exportation de Café vers l’Union Européenne : Le Guide Définitif des Lois, EUDR et Certifications',
      subtitle:
        'Manuel technique de terrain pour caféiculteurs, agronomes et coopératives : maîtrisez les normes MAPA, la géolocalisation EUDR, les seuils d’Ochratoxine A, les LMR et les certifications Fair Trade et Biologique.',
      primaryCta: 'Diagnostiquer Ma Propriété',
      secondaryCta: 'Lire le Guide Complet ↓',
      imageAlt: 'Plantation brésilienne de café Arabica d’altitude au soleil',
      imageCaption:
        'Fig. 1 — Caféiculture d’altitude au Brésil : traçabilité parcellaire et récolte sélective comme socle de conformité européenne.',
      kpi1Title: 'Date butoir Zéro Déforestation EUDR',
      kpi1Value: '31/12/2020',
      kpi1Sub: 'Obligatoire pour tout lot exporté vers l’UE',
      kpi2Title: 'Échéances d’application EUDR',
      kpi2Value: '30 Déc 2026',
      kpi2Sub: 'Moyennes/Grandes · 30 Juin 2027 Micro/PME',
      kpi3Title: 'Ochratoxine A (Règl. UE 2023/915)',
      kpi3Value: '≤ 3,0 µg/kg',
      kpi3Sub: 'Café torréfié · ≤ 5,0 µg/kg café soluble',
      kpi4Title: 'Prix Minimum Fair Trade (Lavé FOB)',
      kpi4Value: '1,80 US$ / lb',
      kpi4Sub: '+0,20 US$ Prime Sociale · +0,30 US$ Bio',
    },
    profiles: {
      sectionKicker: 'Personnalisation Technique par Échelle',
      sectionTitle: 'Sélectionnez votre Profil Caféicole',
      sectionSubtitle:
        'Choisissez votre structure pour afficher des recommandations ciblées sur la géolocalisation EUDR, l’audit et la rentabilité.',
      activeTag: 'Profil Sélectionné',
      tipPrefix: 'Recommandation pour votre profil',
      items: {
        small: {
          title: 'Petit Producteur',
          scale: 'Jusqu’à 4 hectares de café ou agriculture familiale',
          summary: 'Priorité au point GPS unique, à la coopérative SPO et à la maîtrise des coûts d’audit.',
          eudrRule: 'Géolocalisation simplifiée : point GPS unique (latitude/longitude) pour parcelles ≤ 4 ha.',
        },
        medium_large: {
          title: 'Moyen et Grand Producteur',
          scale: 'Parcelles > 4 hectares ou exportation directe',
          summary: 'Priorité aux polygones GeoJSON, conformité LMR UE, ePhyto/DU-E et labels 4C/Rainforest.',
          eudrRule: 'Polygone complet obligatoire (GeoJSON avec au moins 4 sommets) pour surfaces > 4 ha.',
        },
        cooperative: {
          title: 'Coopératives et Associations',
          scale: 'Gestion collective et Système de Contrôle Interne',
          summary: 'Priorité à la ségrégation physique, déclarations TRACES agrégées, Fairtrade SPO et Prime.',
          eudrRule: 'Déclaration de diligence raisonnée (DDS) agrégeant polygones et points des membres.',
        },
      },
    },
    article: {
      tocTitle: 'Sommaire Technique du Guide',
      tocSubtitle: 'Parcourez les 4 chapitres réglementaires de l’exportation Brésil–UE :',
      ctaMidTitle: 'Votre exploitation ou coopérative est-elle prête pour les échéances européennes ?',
      ctaMidBody:
        'Utilisez nos outils interactifs pour évaluer votre éligibilité Fair Trade/EUDR et simuler votre marge nette par sac de 60 kg.',
      ctaSimBtn: 'Ouvrir le Simulateur',
      ctaCalcBtn: 'Calculer le ROI Export',
      chapters: {
        c1Nav: '01. Législation au Brésil',
        c2Nav: '02. Législation Européenne',
        c3Nav: '03. Comparatif Brésil vs UE',
        c4Nav: '04. Certifications & Bio',
      },
    },
    tabs: {
      simulatorIntro: 'Diagnostic d’éligibilité réglementaire, délais et estimation des frais de certification.',
      calculatorIntro: 'Simulation financière FOB en USD/BRL avec prix plancher Fair Trade et ROI.',
      checklistIntro: 'Checklist pré-audit FLOCERT et base de consultation Liste Interdite (PML) et LMR.',
      sourcesIntro: 'Sources officielles MAPA, Union Européenne, Fairtrade International, Cecafé et Embrapa.',
      backToGuide: 'Retour au Guide Complet',
    },
    footer: {
      consultancyTitle: 'Conseil Spécialisé en Caféiculture et Conformité Internationale',
      consultancySubtitle: 'AgroCertifica — Veille Réglementaire, Traçabilité EUDR et Certifications Durables',
      disclaimer:
        'Guide aligné sur les normes MAPA (IN 8/2003 et Arrêté SDA 570/2022), Règlement UE 2023/1115 (EUDR), Règl. UE 2023/915 (OTA), Règl. CE 396/2005 (LMR) et ISO/IEC 17025.',
      legalDisclaimer:
        'Mentions Légales / Clause de Non-Responsabilité : Cette plateforme numérique est un projet académique international (COIL) à but non lucratif, développé conjointement par des étudiants de la Haute École Condorcet (Belgique) et de l’ESEG — Faculdade do Grupo Etapa (Brésil). Les contenus et simulateurs ont un caractère strictement éducatif et de recherche, sans aucun lien commercial, sociétaire ou institutionnel avec des entreprises, cabinets de conseil ou marques homonymes.',
      researchNote:
        'Note de projet : Cette plateforme intègre des recherches appliquées sur les systèmes agroalimentaires durables, le commerce équitable et la conformité réglementaire internationale.',
      quickNav: 'Accès Rapide',
      referenceStandardsTitle: 'Normes de Référence',
    },
    consultation: {
      floatingBtn: 'Parler à un Consultant',
      floatingBtnShort: 'Consultant',
      roiConsultCta: 'Parler du ROI avec un Consultant',
      simConsultCta: 'Planifier un Diagnostic Technique',
      modal: {
        kicker: 'Conseil Spécialisé en Caféiculture & Export UE',
        title: 'Planifier un Diagnostic Personnalisé',
        closeAria: 'Fermer la fenêtre de rendez-vous',
        summaryTitle: 'Résumé Automatique Issu de Vos Outils',
        attachSummary: 'Joindre au diagnostic',
        simLabel: 'Simulateur de Certification',
        calcLabel: 'Calculateur Financier (ROI)',
        sealLabel: 'Label',
        profileAreaLabel: 'Profil/Surface',
        estTimelineLabel: 'Délai est.',
        selectedProfilePrefix: 'Profil sélectionné :',
        simPendingNote: '(Remplissez l’onglet Simulateur pour plus de détails.)',
        scenarioLabel: 'Scénario',
        scaleLabel: 'Échelle',
        payback5yrLabel: 'Retour / 5 ans',
        roiPendingNote: 'Simulation financière non démarrée dans cette session.',
        bagsPerHaUnit: 'sacs/ha',
        validationError: 'Veuillez saisir votre nom (ou coopérative) ainsi qu’un téléphone ou e-mail.',
        confirmedBadgePrefix: 'Demande Enregistrée · Protocole',
        confirmedTitle: 'Diagnostic transmis à l’équipe technique AgroCertifica',
        confirmedBodyPrefix:
          'Un spécialiste EUDR, LMR et certifications café analysera vos paramètres et vous répondra via',
        confirmedBodySuffix: 'sous 1 jour ouvré.',
        copiedBtn: 'Protocole et Résumé Copiés',
        copyBtn: 'Copier Protocole et Résumé',
        newRequestBtn: 'Nouvelle Demande',
        doneBtn: 'Terminer et Fermer',
        formNameLabel: 'Nom Complet ou Coopérative *',
        formNamePlaceholder: 'Ex. : Fazenda Boa Esperança / Cooxupé',
        formContactLabel: 'WhatsApp ou E-mail Professionnel *',
        formContactPlaceholder: '+55 35 99999-0000 ou nom@cooperative.com',
        formRegionLabel: 'Région Caféicole / Commune - État',
        formRegionPlaceholder: 'Ex. : Sul de Minas, Cerrado Mineiro, Matas de MG',
        formFocusLabel: 'Objectif Principal du Conseil',
        formNotesLabel: 'Détails Complémentaires (optionnel)',
        formNotesPlaceholder:
          'Précisez vos questions sur l’expédition prévue, le nombre de parcelles ou les analyses...',
        cancelBtn: 'Annuler',
        submitBtn: 'Demander un Diagnostic Technique',
        demoNoticeTitle: 'Usage Exclusivement Éducatif et Démonstratif',
        demoNoticeBody:
          'Ce formulaire est une démonstration académique du projet COIL (Haute École Condorcet & ESEG) et n’établit aucune prestation commerciale ni lien avec des sociétés homonymes.',
        focusOptions: [
          'Conformité EUDR (Polygones GeoJSON / Système TRACES)',
          'Certification Fairtrade (SPO), Rainforest Alliance ou 4C',
          'Transition vers le Café Biologique UE (Règl. 2018/848 et COI)',
          'Conformité LMR, Ochratoxine A et Export Direct (ePhyto / DU-E)',
        ],
      },
    },
  },

  de: {
    nav: {
      home: 'Startseite (Leitfaden)',
      homeShort: 'Start',
      simulator: 'Zertifizierungs-Simulator',
      simulatorShort: 'Simulator',
      calculator: 'Finanzrechner (ROI)',
      calculatorShort: 'ROI-Rechner',
      checklist: 'Checkliste & Pestizide (RHG)',
      checklistShort: 'Checkliste',
      sources: 'Offizielle Quellen',
      sourcesShort: 'Quellen',
      menu: 'Menü',
      closeMenu: 'Schließen',
      languageAria: 'Sprache wählen',
      mainNavAria: 'Hauptnavigation',
      mobileNavAria: 'Mobiles Navigationsmenü',
      mobileBottomNavAria: 'Mobile Schnellnavigation',
    },
    common: {
      regulatoryGovernanceBadge:
        'Rechtsgrundlage & RHG geprüft: Dezember/2026 • Vor dem Versand stets die offizielle Datenbank prüfen',
      glossaryKicker: 'Fachglossar',
      learnMore: 'Mehr erfahren',
      technicalNote: 'Technischer Hinweis',
      tooltipAria: 'Technische Erklärung:',
      tooltipInlineAria: 'Technische Erklärung zu',
      closeAria: 'Erklärung schließen zu',
    },
    hero: {
      credibilityBadge: 'Basierend auf MAPA-Normen, EU-Verordnung 2023/1115 und ISO 17025',
      title: 'Kaffeeexport in die Europäische Union: Der Definitive Leitfaden zu Gesetzen, EUDR und Zertifizierungen',
      subtitle:
        'Praxishandbuch für Kaffeebauern, Agronomen und Kooperativen: Beherrschen Sie brasilianische Exportgesetze, EUDR-Geolokalisierung, Ochratoxin-A-Grenzwerte, Pestizid-RHG sowie Fairtrade- und Bio-Standards.',
      primaryCta: 'Meinen Betrieb Diagnostizieren',
      secondaryCta: 'Leitfaden Lesen ↓',
      imageAlt: 'Brasilianische Hochland-Arabica-Kaffeeplantage im Sonnenlicht',
      imageCaption:
        'Abb. 1 — Brasilianischer Hochland-Kaffeeanbau: Parzellen-Rückverfolgbarkeit und selektive Ernte als Basis für EU-Konformität.',
      kpi1Title: 'EUDR Entwaldungsfrei-Stichtag',
      kpi1Value: '31.12.2020',
      kpi1Sub: 'Verpflichtend für jede EU-Kaffeelieferung',
      kpi2Title: 'EUDR-Anwendungsfristen',
      kpi2Value: '30. Dez 2026',
      kpi2Sub: 'Groß/Mittel · 30. Jun 2027 KMU/Kleinstbetriebe',
      kpi3Title: 'Ochratoxin A (VO EU 2023/915)',
      kpi3Value: '≤ 3,0 µg/kg',
      kpi3Sub: 'Röstkaffee · ≤ 5,0 µg/kg löslicher Kaffee',
      kpi4Title: 'Fairtrade-Mindestpreis (Gewaschen FOB)',
      kpi4Value: '1,80 US$ / lb',
      kpi4Sub: '+0,20 US$ Sozialprämie · +0,30 US$ Bio',
    },
    profiles: {
      sectionKicker: 'Technische Anpassung nach Betriebsgröße',
      sectionTitle: 'Wählen Sie Ihr Betriebsprofil',
      sectionSubtitle:
        'Wählen Sie Ihre Betriebsstruktur, um gezielte Hinweise zu EUDR-Geodaten, Audits und Exporterlösen hervorzuheben.',
      activeTag: 'Aktives Profil',
      tipPrefix: 'Empfehlung für Ihr Profil',
      items: {
        small: {
          title: 'Kleinbauer',
          scale: 'Bis zu 4 Hektar Kaffeeanbau oder Familienbetrieb',
          summary: 'Fokus auf Einzel-GPS-Punkt, SPO-Genossenschaft und geringe Auditkosten.',
          eudrRule: 'Vereinfachte Geodaten: Ein einzelner GPS-Punkt genügt für Parzellen ≤ 4 ha.',
        },
        medium_large: {
          title: 'Mittlerer & Großer Betrieb',
          scale: 'Parzellen über 4 Hektar oder Direktexport',
          summary: 'Fokus auf GeoJSON-Polygone, EU-RHG-Einhaltung, ePhyto/DU-E und 4C/Rainforest.',
          eudrRule: 'Vollständiges Polygon (GeoJSON mit mind. 4 Eckpunkten) verpflichtend für Flächen > 4 ha.',
        },
        cooperative: {
          title: 'Kooperativen & Verbände',
          scale: 'Kollektive Partieverwaltung & Internes Kontrollsystem',
          summary: 'Fokus auf physische Trennung, aggregierte TRACES-DDS-Meldungen und Fairtrade-Prämie.',
          eudrRule: 'Sorgfaltserklärung (DDS) bündelt Polygone und Einzelpunkte aller Mitglieder.',
        },
      },
    },
    article: {
      tocTitle: 'Inhaltsverzeichnis des Leitfadens',
      tocSubtitle: 'Navigieren Sie durch die 4 Regelwerk-Kapitel für Kaffeeexporte nach Europa:',
      ctaMidTitle: 'Ist Ihr Betrieb oder Ihre Kooperative bereit für die EU-Fristen?',
      ctaMidBody:
        'Nutzen Sie unsere interaktiven Werkzeuge zur Fairtrade/EUDR-Prüfung und ROI-Simulation pro 60-kg-Sack.',
      ctaSimBtn: 'Zertifizierungs-Simulator öffnen',
      ctaCalcBtn: 'Export-ROI berechnen',
      chapters: {
        c1Nav: '01. Recht in Brasilien',
        c2Nav: '02. EU-Gesetzgebung',
        c3Nav: '03. Vergleich Brasilien vs. EU',
        c4Nav: '04. Zertifizierungen & Bio',
      },
    },
    tabs: {
      simulatorIntro: 'Interaktive Prüfung von Förderfähigkeit, Zeitplan und Zertifizierungskosten.',
      calculatorIntro: 'FOB-Finanzsimulation in USD/BRL mit Fairtrade-Mindestpreis und ROI.',
      checklistIntro: 'FLOCERT-Audit-Checkliste sowie Verbotsliste (PML) und RHG-Datenbank.',
      sourcesIntro: 'Primärquellen von MAPA, Europäischer Union, Fairtrade International, Cecafé und Embrapa.',
      backToGuide: 'Zurück zum Leitfaden',
    },
    footer: {
      consultancyTitle: 'Fachberatung für Kaffeewirtschaft und Internationale Compliance',
      consultancySubtitle: 'AgroCertifica — Regulatorische Intelligenz, EUDR-Rückverfolgbarkeit & Nachhaltigkeit',
      disclaimer:
        'Technischer Leitfaden gemäß MAPA (IN 8/2003 & SDA 570/2022), EU-VO 2023/1115 (EUDR), EU-VO 2023/915 (OTA), EG-VO 396/2005 (RHG) und ISO/IEC 17025.',
      legalDisclaimer:
        'Rechtlicher Hinweis / Haftungsausschluss: Diese digitale Plattform ist ein gemeinnütziges internationales akademisches Projekt (COIL), das gemeinschaftlich von Studierenden der Haute École Condorcet (Belgien) und der ESEG — Faculdade do Grupo Etapa (Brasilien) entwickelt wurde. Alle Inhalte und Simulationstools dienen ausschließlich Bildungs- und Forschungszwecken und stehen in keinerlei kommerzieller, gesellschaftsrechtlicher oder institutioneller Verbindung zu gleichnamigen Unternehmen, Beratungsfirmen oder eingetragenen Marken.',
      researchNote:
        'Projekthinweis: Diese Plattform integriert angewandte Forschung zu nachhaltigen Agrar- und Ernährungssystemen, fairem Handel und internationaler Compliance.',
      quickNav: 'Direktzugriff',
      referenceStandardsTitle: 'Referenznormen',
    },
    consultation: {
      floatingBtn: 'Berater Kontaktieren',
      floatingBtnShort: 'Berater',
      roiConsultCta: 'ROI mit Berater besprechen',
      simConsultCta: 'Technische Beratung buchen',
      modal: {
        kicker: 'Fachberatung für Kaffeewirtschaft & EU-Export',
        title: 'Individuelle Diagnose Buchen',
        closeAria: 'Beratungsfenster schließen',
        summaryTitle: 'Automatische Zusammenfassung aus Ihren Tools',
        attachSummary: 'An Anfrage anhängen',
        simLabel: 'Zertifizierungs-Simulator',
        calcLabel: 'Finanzrechner (ROI)',
        sealLabel: 'Siegel',
        profileAreaLabel: 'Profil/Fläche',
        estTimelineLabel: 'Gesch. Dauer',
        selectedProfilePrefix: 'Aktives Profil:',
        simPendingNote: '(Füllen Sie den Simulator-Tab für vollständige Details aus.)',
        scenarioLabel: 'Szenario',
        scaleLabel: 'Größe',
        payback5yrLabel: 'Amortisation / 5 J.',
        roiPendingNote: 'Finanzsimulation in dieser Sitzung noch nicht gestartet.',
        bagsPerHaUnit: 'Säcke/ha',
        validationError: 'Bitte geben Sie Ihren Namen (oder Kooperative) sowie Telefon oder E-Mail an.',
        confirmedBadgePrefix: 'Anfrage Registriert · Vorgang',
        confirmedTitle: 'Diagnose an das Fachteam von AgroCertifica weitergeleitet',
        confirmedBodyPrefix:
          'Ein Experte für EUDR, RHG-Compliance und Kaffeezertifizierungen prüft Ihre Angaben und meldet sich über',
        confirmedBodySuffix: 'innerhalb von 1 Werktag.',
        copiedBtn: 'Vorgang & Zusammenfassung Kopiert',
        copyBtn: 'Vorgang & Zusammenfassung Kopieren',
        newRequestBtn: 'Neue Anfrage',
        doneBtn: 'Abschließen & Schließen',
        formNameLabel: 'Vollständiger Name oder Kooperative *',
        formNamePlaceholder: 'z. B. Fazenda Boa Esperança / Cooxupé',
        formContactLabel: 'WhatsApp oder Geschäfts-E-Mail *',
        formContactPlaceholder: '+55 35 99999-0000 oder name@kooperative.de',
        formRegionLabel: 'Kaffeeregion / Gemeinde - Bundesstaat',
        formRegionPlaceholder: 'z. B. Sul de Minas, Cerrado Mineiro, Matas de MG',
        formFocusLabel: 'Schwerpunkt der Beratung',
        formNotesLabel: 'Zusätzliche Hinweise (optional)',
        formNotesPlaceholder:
          'Nennen Sie geplante Verschiffungen, Parzellenanzahl oder Bedarf an Laboranalysen...',
        cancelBtn: 'Abbrechen',
        submitBtn: 'Fachberatung Anfordern',
        demoNoticeTitle: 'Ausschließlich zu Bildungs- und Demonstrationszwecken',
        demoNoticeBody:
          'Dieses Formular ist eine akademische Demonstration im Rahmen des COIL-Projekts (Haute École Condorcet & ESEG) ohne kommerziellen Auftrag oder Verbindung zu gleichnamigen Beratungsfirmen.',
        focusOptions: [
          'EUDR-Konformität (GeoJSON-Polygone / TRACES-System)',
          'Fairtrade (SPO), Rainforest Alliance oder 4C-Zertifizierung',
          'Umstellung auf EU-Bio-Kaffee (VO 2018/848 & COI)',
          'RHG, Ochratoxin A & Direktexport (ePhyto / DU-E)',
        ],
      },
    },
  },

  es: {
    nav: {
      home: 'Inicio (Guía Completa)',
      homeShort: 'Inicio',
      simulator: 'Simulador de Certificación',
      simulatorShort: 'Simulador',
      calculator: 'Calculadora Financiera (ROI)',
      calculatorShort: 'Calc. ROI',
      checklist: 'Checklist y Plaguicidas (LMR)',
      checklistShort: 'Checklist',
      sources: 'Fuentes Oficiales',
      sourcesShort: 'Fuentes',
      menu: 'Menú',
      closeMenu: 'Cerrar',
      languageAria: 'Seleccionar idioma',
      mainNavAria: 'Navegación principal',
      mobileNavAria: 'Menú de navegación móvil',
      mobileBottomNavAria: 'Navegación rápida móvil',
    },
    common: {
      regulatoryGovernanceBadge:
        'Base Regulatoria y LMR verificados: Diciembre/2026 • Consulte siempre la base oficial antes del embarque',
      glossaryKicker: 'Glosario Técnico',
      learnMore: 'Saber más',
      technicalNote: 'Nota Técnica',
      tooltipAria: 'Explicación técnica:',
      tooltipInlineAria: 'Explicación técnica sobre',
      closeAria: 'Cerrar explicación sobre',
    },
    hero: {
      credibilityBadge: 'Basado en normas oficiales MAPA, Reglamento UE 2023/1115 e ISO 17025',
      title: 'Exportación de Café a la Unión Europea: La Guía Definitiva de Leyes, EUDR y Certificaciones',
      subtitle:
        'Manual técnico de campo para caficultores, agrónomos y cooperativas: domine las leyes brasileñas de exportación, geolocalización EUDR, límites de Ocratoxina A, LMR de pesticidas y certificación Fair Trade y Orgánica.',
      primaryCta: 'Diagnosticar Mi Finca',
      secondaryCta: 'Leer la Guía Completa ↓',
      imageAlt: 'Cultivo de café Arábica de altura en Brasil bajo luz solar',
      imageCaption:
        'Fig. 1 — Caficultura de altura en Brasil: trazabilidad por lote y cosecha selectiva como base para el acceso al mercado europeo.',
      kpi1Title: 'Corte EUDR Cero Deforestación',
      kpi1Value: '31/12/2020',
      kpi1Sub: 'Obligatorio para todo lote enviado a la UE',
      kpi2Title: 'Plazos de Aplicación EUDR',
      kpi2Value: '30/Dic/2026',
      kpi2Sub: 'Medianas/Grandes · 30/Jun/2027 Micro/Pequeñas',
      kpi3Title: 'Ocratoxina A (Reg. UE 2023/915)',
      kpi3Value: '≤ 3,0 µg/kg',
      kpi3Sub: 'Café tostado · ≤ 5,0 µg/kg café soluble',
      kpi4Title: 'Piso Fair Trade (Lavado FOB)',
      kpi4Value: 'US$ 1,80 / lb',
      kpi4Sub: '+US$ 0,20 Prima Social · +US$ 0,30 Orgánico',
    },
    profiles: {
      sectionKicker: 'Personalización Técnica por Escala',
      sectionTitle: 'Seleccione su Perfil Cafetalero',
      sectionSubtitle:
        'Elija su estructura productiva para destacar orientaciones prácticas de geolocalización EUDR, auditoría y retorno por saco.',
      activeTag: 'Perfil Activo',
      tipPrefix: 'Recomendación para su perfil',
      items: {
        small: {
          title: 'Pequeño Productor',
          scale: 'Hasta 4 hectáreas de café o agricultura familiar',
          summary: 'Enfoque en punto único GPS, cooperativa SPO y reducción de costos de auditoría.',
          eudrRule: 'Geolocalización simplificada: punto único de GPS (lat/lon) válido para parcelas ≤ 4 ha.',
        },
        medium_large: {
          title: 'Mediano y Gran Productor',
          scale: 'Parcelas mayores a 4 hectáreas o exportación directa',
          summary: 'Enfoque en polígonos GeoJSON, cumplimiento LMR UE, ePhyto/DU-E y sellos 4C/Rainforest.',
          eudrRule: 'Polígono completo obligatorio (GeoJSON con mínimo 4 vértices) para áreas > 4 ha.',
        },
        cooperative: {
          title: 'Cooperativas y Asociaciones',
          scale: 'Gestión colectiva y Sistema de Control Interno',
          summary: 'Enfoque en segregación física, declaraciones TRACES agregadas, Fairtrade SPO y Prima.',
          eudrRule: 'Declaración de Diligencia Debida (DDS) consolidando polígonos y puntos de socios.',
        },
      },
    },
    article: {
      tocTitle: 'Índice Técnico de la Guía',
      tocSubtitle: 'Navegue por los 4 capítulos normativos de exportación Brasil–Unión Europea:',
      ctaMidTitle: '¿Su finca o cooperativa ya está lista para los plazos de la Unión Europea?',
      ctaMidBody:
        'Utilice nuestras herramientas interactivas para diagnosticar su elegibilidad Fair Trade/EUDR y simular el margen neto por saco de 60 kg.',
      ctaSimBtn: 'Abrir Simulador de Certificación',
      ctaCalcBtn: 'Calcular ROI de Exportación',
      chapters: {
        c1Nav: '01. Legislación en Brasil',
        c2Nav: '02. Legislación de la UE',
        c3Nav: '03. Comparativo Brasil vs. UE',
        c4Nav: '04. Certificaciones y Orgánicos',
      },
    },
    tabs: {
      simulatorIntro: 'Diagnóstico interactivo de elegibilidad normativa, plazos y costos de certificación.',
      calculatorIntro: 'Simulación financiera FOB en USD/BRL con protección de piso Fair Trade y ROI.',
      checklistIntro: 'Checklist pre-auditoría FLOCERT y consulta de Lista Prohibida (PML) y LMR.',
      sourcesIntro: 'Documentación primaria de MAPA, Unión Europea, Fairtrade International, Cecafé y Embrapa.',
      backToGuide: 'Volver a la Guía Completa',
    },
    footer: {
      consultancyTitle: 'Consultoría Especializada en Caficultura y Cumplimiento Internacional',
      consultancySubtitle: 'AgroCertifica — Inteligencia Regulatoria, Trazabilidad EUDR y Certificaciones Sostenibles',
      disclaimer:
        'Contenido técnico alineado a normas MAPA (IN 8/2003 y SDA 570/2022), Reglamento UE 2023/1115 (EUDR), Reg. UE 2023/915 (OTA), Reg. CE 396/2005 (LMR) e ISO/IEC 17025.',
      legalDisclaimer:
        'Aviso Legal / Descargo de Responsabilidad: Esta plataforma digital es un proyecto académico internacional (COIL) sin fines de lucro, desarrollado colaborativamente por estudiantes de la Haute École Condorcet (Bélgica) y de la ESEG — Faculdade do Grupo Etapa (Brasil). El contenido y los simuladores tienen fines estrictamente educativos y de investigación, sin ningún vínculo comercial, societario o institucional con empresas, consultoras o marcas registradas homónimas.',
      researchNote:
        'Nota del proyecto: Esta plataforma integra investigación aplicada sobre sistemas agroalimentarios sostenibles, comercio justo y cumplimiento normativo internacional.',
      quickNav: 'Acceso Rápido',
      referenceStandardsTitle: 'Normas de Referencia',
    },
    consultation: {
      floatingBtn: 'Hablar con un Consultor',
      floatingBtnShort: 'Consultor',
      roiConsultCta: 'Hablar con Consultor sobre ROI',
      simConsultCta: 'Agendar Diagnóstico Técnico',
      modal: {
        kicker: 'Consultoría Especializada en Caficultura y Exportación UE',
        title: 'Agendar Diagnóstico Personalizado',
        closeAria: 'Cerrar modal de consulta',
        summaryTitle: 'Resumen Automático de las Herramientas',
        attachSummary: 'Adjuntar al diagnóstico',
        simLabel: 'Simulador de Certificación',
        calcLabel: 'Calculadora Financiera (ROI)',
        sealLabel: 'Sello',
        profileAreaLabel: 'Perfil/Área',
        estTimelineLabel: 'Plazo Est.',
        selectedProfilePrefix: 'Perfil seleccionado:',
        simPendingNote: '(Complete la pestaña Simulador para ver el detalle completo.)',
        scenarioLabel: 'Escenario',
        scaleLabel: 'Escala',
        payback5yrLabel: 'Payback / 5 años',
        roiPendingNote: 'Simulación financiera aún no iniciada en esta sesión.',
        bagsPerHaUnit: 'sc/ha',
        validationError: 'Ingrese su nombre (o cooperativa) y un teléfono o correo para respuesta.',
        confirmedBadgePrefix: 'Solicitud Registrada · Protocolo',
        confirmedTitle: 'Diagnóstico enviado al equipo técnico de AgroCertifica',
        confirmedBodyPrefix:
          'Un especialista en cumplimiento EUDR, LMR y certificaciones de café revisará sus parámetros y responderá por',
        confirmedBodySuffix: 'en hasta 1 día hábil.',
        copiedBtn: 'Protocolo y Resumen Copiados',
        copyBtn: 'Copiar Protocolo y Resumen',
        newRequestBtn: 'Nueva Solicitud',
        doneBtn: 'Finalizar y Cerrar',
        formNameLabel: 'Nombre Completo o Cooperativa *',
        formNamePlaceholder: 'Ej.: Fazenda Boa Esperança / Cooxupé',
        formContactLabel: 'WhatsApp o Correo Corporativo *',
        formContactPlaceholder: '(35) 99999-0000 o nombre@cooperativa.com',
        formRegionLabel: 'Región Cafetalera / Municipio - Estado',
        formRegionPlaceholder: 'Ej.: Sul de Minas, Cerrado Mineiro, Matas de MG',
        formFocusLabel: 'Enfoque Principal de la Consultoría',
        formNotesLabel: 'Detalles Adicionales (opcional)',
        formNotesPlaceholder:
          'Indique dudas sobre embarque previsto, número de parcelas o análisis de laboratorio...',
        cancelBtn: 'Cancelar',
        submitBtn: 'Solicitar Diagnóstico Especializado',
        demoNoticeTitle: 'Finalidad Exclusivamente Educativa y Demostrativa',
        demoNoticeBody:
          'Este formulario tiene fines académicos y demostrativos dentro del proyecto COIL (Haute École Condorcet & ESEG), sin contratación comercial ni vínculo con consultoras homónimas.',
        focusOptions: [
          'Adecuación EUDR (Polígonos GeoJSON / Sistema TRACES)',
          'Certificación Fairtrade (SPO), Rainforest Alliance o 4C',
          'Transición a Café Orgánico UE (Reg. 2018/848 y COI)',
          'Cumplimiento LMR, Ocratoxina A y Exportación Directa (ePhyto / DU-E)',
        ],
      },
    },
  },

  it: {
    nav: {
      home: 'Home (Guida Completa)',
      homeShort: 'Home',
      simulator: 'Simulatore di Certificazione',
      simulatorShort: 'Simulatore',
      calculator: 'Calcolatore Finanziario (ROI)',
      calculatorShort: 'Calc. ROI',
      checklist: 'Checklist & Fitofarmaci (LMR)',
      checklistShort: 'Checklist',
      sources: 'Fonti Ufficiali',
      sourcesShort: 'Fonti',
      menu: 'Menu',
      closeMenu: 'Chiudi',
      languageAria: 'Seleziona lingua',
      mainNavAria: 'Navigazione principale',
      mobileNavAria: 'Menu di navigazione mobile',
      mobileBottomNavAria: 'Navigazione rapida mobile',
    },
    common: {
      regulatoryGovernanceBadge:
        'Base Normativa e LMR verificati: Dicembre/2026 • Consultare sempre il database ufficiale prima della spedizione',
      glossaryKicker: 'Glossario Tecnico',
      learnMore: 'Scopri di più',
      technicalNote: 'Nota Tecnica',
      tooltipAria: 'Spiegazione tecnica:',
      tooltipInlineAria: 'Spiegazione tecnica su',
      closeAria: 'Chiudi spiegazione su',
    },
    hero: {
      credibilityBadge: 'Basato sulle norme ufficiali MAPA, Regolamento UE 2023/1115 e ISO 17025',
      title: 'Esportazione di Caffè verso l’Unione Europea: La Guida Definitiva a Leggi, EUDR e Certificazioni',
      subtitle:
        'Manuale tecnico sul campo per caffeicoltori, agronomi e cooperative: padroneggia le norme MAPA, la geolocalizzazione EUDR, i limiti di Ocratossina A, i LMR dei fitofarmaci e le certificazioni Fair Trade e Biologica.',
      primaryCta: 'Diagnostica la Mia Azienda',
      secondaryCta: 'Leggi la Guida Completa ↓',
      imageAlt: 'Piantagione brasiliana di caffè Arabica d’alta quota alla luce del sole',
      imageCaption:
        'Fig. 1 — Caffeicoltura d’alta quota in Brasile: tracciabilità per parcella e raccolta selettiva come base per l’accesso al mercato UE.',
      kpi1Title: 'Soglia EUDR Deforestazione Zero',
      kpi1Value: '31/12/2020',
      kpi1Sub: 'Obbligatorio per ogni lotto spedito nell’UE',
      kpi2Title: 'Scadenze Applicative EUDR',
      kpi2Value: '30 Dic 2026',
      kpi2Sub: 'Medie/Grandi · 30 Giu 2027 Micro/Piccole',
      kpi3Title: 'Ocratossina A (Reg. UE 2023/915)',
      kpi3Value: '≤ 3,0 µg/kg',
      kpi3Sub: 'Caffè torrefatto · ≤ 5,0 µg/kg caffè solubile',
      kpi4Title: 'Prezzo Minimo Fair Trade (Lavato FOB)',
      kpi4Value: 'US$ 1,80 / lb',
      kpi4Sub: '+US$ 0,20 Premio Sociale · +US$ 0,30 Bio',
    },
    profiles: {
      sectionKicker: 'Personalizzazione Tecnica per Scala Produttiva',
      sectionTitle: 'Seleziona il Tuo Profilo nella Caffeicoltura',
      sectionSubtitle:
        'Scegli la tua struttura produttiva per evidenziare indicazioni pratiche su geolocalizzazione EUDR, audit e ritorno economico lungo tutta la guida.',
      activeTag: 'Profilo Selezionato',
      tipPrefix: 'Raccomandazione per il tuo profilo',
      items: {
        small: {
          title: 'Piccolo Produttore',
          scale: 'Fino a 4 ettari di caffè o agricoltura familiare',
          summary: 'Focus su punto GPS singolo, conferimento via cooperativa SPO e riduzione costi di audit.',
          eudrRule: 'Geolocalizzazione semplificata: un singolo punto GPS (lat/lon) per parcelle ≤ 4 ha.',
        },
        medium_large: {
          title: 'Medio e Grande Produttore',
          scale: 'Parcelle superiori a 4 ettari o esportazione diretta',
          summary: 'Focus su poligoni GeoJSON, conformità LMR UE, ePhyto/DU-E e standard 4C/Rainforest.',
          eudrRule: 'Poligono perimetrale completo obbligatorio (GeoJSON con almeno 4 vertici) per aree > 4 ha.',
        },
        cooperative: {
          title: 'Cooperative e Associazioni',
          scale: 'Gestione collettiva dei lotti e Sistema di Controllo Interno',
          summary: 'Focus su segregazione fisica, dichiarazioni TRACES aggregate, Fairtrade SPO e Premio.',
          eudrRule: 'Dichiarazione di Dovuta Diligenza (DDS) che consolida poligoni e punti dei soci.',
        },
      },
    },
    article: {
      tocTitle: 'Sommario Tecnico della Guida',
      tocSubtitle: 'Esplora i 4 capitoli normativi sull’esportazione di caffè Brasile–Unione Europea:',
      ctaMidTitle: 'La tua azienda o cooperativa è pronta per le scadenze dell’Unione Europea?',
      ctaMidBody:
        'Usa i nostri strumenti interattivi per diagnosticare l’idoneità Fair Trade/EUDR e simulare il margine netto per sacco da 60 kg.',
      ctaSimBtn: 'Apri Simulatore di Certificazione',
      ctaCalcBtn: 'Calcola ROI di Esportazione',
      chapters: {
        c1Nav: '01. Legislazione in Brasile',
        c2Nav: '02. Legislazione nell’UE',
        c3Nav: '03. Confronto Brasile vs. UE',
        c4Nav: '04. Certificazioni & Biologico',
      },
    },
    tabs: {
      simulatorIntro: 'Diagnostica interattiva di idoneità normativa, tempistiche e stima costi di certificazione.',
      calculatorIntro: 'Simulazione finanziaria FOB in USD/BRL con tutela del prezzo minimo Fair Trade e ROI.',
      checklistIntro: 'Checklist pre-audit FLOCERT e ricerca rapida Lista Proibita (PML) e LMR.',
      sourcesIntro: 'Documentazione primaria MAPA, Unione Europea, Fairtrade International, Cecafé ed Embrapa.',
      backToGuide: 'Torna alla Guida Completa',
    },
    footer: {
      consultancyTitle: 'Consulenza Specializzata in Caffeicoltura e Conformità Internazionale',
      consultancySubtitle: 'AgroCertifica — Intelligence Normativa, Tracciabilità EUDR e Certificazioni Sostenibili',
      disclaimer:
        'Contenuto tecnico allineato alle norme MAPA (IN 8/2003 e Decreto SDA 570/2022), Regolamento UE 2023/1115 (EUDR), Reg. UE 2023/915 (OTA), Reg. CE 396/2005 (LMR) e ISO/IEC 17025.',
      legalDisclaimer:
        'Note Legali / Esclusione di Responsabilità: Questa piattaforma digitale è un progetto accademico internazionale (COIL) senza scopo di lucro, sviluppato in collaborazione dagli studenti della Haute École Condorcet (Belgio) e della ESEG — Faculdade do Grupo Etapa (Brasile). Tutti i contenuti e gli strumenti di simulazione hanno finalità esclusivamente didattiche e di ricerca, senza alcun legame commerciale, societario o istituzionale con aziende, società di consulenza o marchi registrati omonimi.',
      researchNote:
        'Nota di progetto: Questa piattaforma integra la ricerca applicata su sistemi agroalimentari sostenibili, commercio equo e solidale e conformità normativa internazionale.',
      quickNav: 'Accesso Rapido',
      referenceStandardsTitle: 'Norme di Riferimento',
    },
    consultation: {
      floatingBtn: 'Parla con un Consulente',
      floatingBtnShort: 'Consulente',
      roiConsultCta: 'Parla del ROI con un Consulente',
      simConsultCta: 'Prenota Diagnosi Tecnica',
      modal: {
        kicker: 'Consulenza Specializzata in Caffeicoltura ed Export UE',
        title: 'Prenota una Diagnosi Personalizzata',
        closeAria: 'Chiudi finestra di prenotazione',
        summaryTitle: 'Riepilogo Automatico dagli Strumenti',
        attachSummary: 'Allega alla diagnosi',
        simLabel: 'Simulatore di Certificazione',
        calcLabel: 'Calcolatore Finanziario (ROI)',
        sealLabel: 'Marchio',
        profileAreaLabel: 'Profilo/Area',
        estTimelineLabel: 'Tempo St.',
        selectedProfilePrefix: 'Profilo selezionato:',
        simPendingNote: '(Completa la scheda Simulatore per i dettagli completi.)',
        scenarioLabel: 'Scenario',
        scaleLabel: 'Scala',
        payback5yrLabel: 'Payback / 5 anni',
        roiPendingNote: 'Simulazione finanziaria non ancora avviata in questa sessione.',
        bagsPerHaUnit: 'sacchi/ha',
        validationError: 'Inserisci il tuo nome (o cooperativa) e un recapito telefonico o email.',
        confirmedBadgePrefix: 'Richiesta Registrata · Protocollo',
        confirmedTitle: 'Diagnosi inoltrata al team tecnico AgroCertifica',
        confirmedBodyPrefix:
          'Uno specialista in conformità EUDR, LMR e certificazioni caffè esaminerà i parametri e risponderà tramite',
        confirmedBodySuffix: 'entro 1 giorno lavorativo.',
        copiedBtn: 'Protocollo e Riepilogo Copiati',
        copyBtn: 'Copia Protocollo e Riepilogo',
        newRequestBtn: 'Nuova Richiesta',
        doneBtn: 'Concludi e Chiudi',
        formNameLabel: 'Nome Completo o Cooperativa *',
        formNamePlaceholder: 'Es.: Fazenda Boa Esperança / Cooxupé',
        formContactLabel: 'WhatsApp o Email Aziendale *',
        formContactPlaceholder: '+55 35 99999-0000 o nome@cooperativa.it',
        formRegionLabel: 'Regione Caffeicola / Comune - Stato',
        formRegionPlaceholder: 'Es.: Sul de Minas, Cerrado Mineiro, Matas de MG',
        formFocusLabel: 'Focus Principale della Consulenza',
        formNotesLabel: 'Dettagli Aggiuntivi (opzionale)',
        formNotesPlaceholder:
          'Indica domande su spedizioni previste, numero di parcelle o necessità di analisi di laboratorio...',
        cancelBtn: 'Annulla',
        submitBtn: 'Richiedi Diagnosi Specializzata',
        demoNoticeTitle: 'Finalità Esclusivamente Didattica e Dimostrativa',
        demoNoticeBody:
          'Questo modulo ha scopo puramente accademico e dimostrativo nell’ambito del progetto COIL (Haute École Condorcet & ESEG), senza alcun servizio commerciale o legame con realtà omonime.',
        focusOptions: [
          'Conformità EUDR (Poligoni GeoJSON / Sistema TRACES)',
          'Certificazione Fairtrade (SPO), Rainforest Alliance o 4C',
          'Transizione al Caffè Biologico UE (Reg. 2018/848 e COI)',
          'Conformità LMR, Ocratossina A ed Esportazione Diretta (ePhyto / DU-E)',
        ],
      },
    },
  },
};
