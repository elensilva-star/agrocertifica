export type Locale = 'pt' | 'en' | 'fr' | 'de' | 'es';

export const LOCALE_OPTIONS: { code: Locale; shortLabel: string; nativeName: string }[] = [
  { code: 'pt', shortLabel: 'PT', nativeName: 'Português' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch' },
  { code: 'es', shortLabel: 'ES', nativeName: 'Español' },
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
  };
  hero: {
    credibilityBadge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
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
    researchNote: string;
    quickNav: string;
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
    },
    hero: {
      credibilityBadge: 'Baseado nas normas oficiais MAPA, Regulamento UE 2023/1115 e ISO 17025',
      title: 'Exportação de Café para a União Europeia: O Guia Definitivo das Leis, EUDR e Certificações',
      subtitle:
        'Manual técnico de campo para cafeicultores, agrônomos e cooperativas brasileiras: domine as exigências sanitárias do MAPA, geolocalização EUDR, limites de Ocratoxina A, LMR de defensivos e certificação Fair Trade e Orgânica.',
      primaryCta: 'Diagnosticar Minha Propriedade',
      secondaryCta: 'Ler o Guia Completo ↓',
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
      researchNote:
        'Nota de Projeto: Esta plataforma integra pesquisa aplicada sobre sistemas agroalimentares sustentáveis, comércio justo e conformidade regulatória internacional.',
      quickNav: 'Acesso Rápido',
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
    },
    hero: {
      credibilityBadge: 'Based on official MAPA standards, EU Regulation 2023/1115 and ISO 17025',
      title: 'Coffee Exports to the European Union: The Definitive Guide to Laws, EUDR and Certifications',
      subtitle:
        'Field technical manual for coffee growers, agronomists and cooperatives: master Brazilian export laws, EUDR deforestation-free geolocation, Ochratoxin A limits, pesticide MRLs and Fair Trade & Organic compliance.',
      primaryCta: 'Diagnose My Farm',
      secondaryCta: 'Read the Full Guide ↓',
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
      researchNote:
        'Project Note: This platform integrates applied research on sustainable agrifood systems, fair trade, and international regulatory compliance.',
      quickNav: 'Quick Navigation',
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
    },
    hero: {
      credibilityBadge: 'Basé sur les normes officielles MAPA, Règlement UE 2023/1115 et ISO 17025',
      title: 'Exportation de Café vers l’Union Européenne : Le Guide Définitif des Lois, EUDR et Certifications',
      subtitle:
        'Manuel technique de terrain pour caféiculteurs, agronomes et coopératives : maîtrisez les normes MAPA, la géolocalisation EUDR, les seuils d’Ochratoxine A, les LMR et les certifications Fair Trade et Biologique.',
      primaryCta: 'Diagnostiquer Ma Propriété',
      secondaryCta: 'Lire le Guide Complet ↓',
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
      researchNote:
        'Note de projet : Cette plateforme intègre des recherches appliquées sur les systèmes agroalimentaires durables, le commerce équitable et la conformité réglementaire internationale.',
      quickNav: 'Accès Rapide',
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
    },
    hero: {
      credibilityBadge: 'Basierend auf MAPA-Normen, EU-Verordnung 2023/1115 und ISO 17025',
      title: 'Kaffeeexport in die Europäische Union: Der Definitive Leitfaden zu Gesetzen, EUDR und Zertifizierungen',
      subtitle:
        'Praxishandbuch für Kaffeebauern, Agronomen und Kooperativen: Beherrschen Sie brasilianische Exportgesetze, EUDR-Geolokalisierung, Ochratoxin-A-Grenzwerte, Pestizid-RHG sowie Fairtrade- und Bio-Standards.',
      primaryCta: 'Meinen Betrieb Diagnostizieren',
      secondaryCta: 'Leitfaden Lesen ↓',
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
      researchNote:
        'Projekthinweis: Diese Plattform integriert angewandte Forschung zu nachhaltigen Agrar- und Ernährungssystemen, fairem Handel und internationaler Compliance.',
      quickNav: 'Direktzugriff',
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
    },
    hero: {
      credibilityBadge: 'Basado en normas oficiales MAPA, Reglamento UE 2023/1115 e ISO 17025',
      title: 'Exportación de Café a la Unión Europea: La Guía Definitiva de Leyes, EUDR y Certificaciones',
      subtitle:
        'Manual técnico de campo para caficultores, agrónomos y cooperativas: domine las leyes brasileñas de exportación, geolocalización EUDR, límites de Ocratoxina A, LMR de pesticidas y certificación Fair Trade y Orgánica.',
      primaryCta: 'Diagnosticar Mi Finca',
      secondaryCta: 'Leer la Guía Completa ↓',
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
      researchNote:
        'Nota del proyecto: Esta plataforma integra investigación aplicada sobre sistemas agroalimentarios sostenibles, comercio justo y cumplimiento normativo internacional.',
      quickNav: 'Acceso Rápido',
    },
  },
};
