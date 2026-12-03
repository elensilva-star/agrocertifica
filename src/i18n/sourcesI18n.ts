import {
  OFFICIAL_SOURCES_CATALOG,
  type OfficialSourceEntry,
  type SourceCategory,
} from '../data/officialSourcesData';
import type { Locale } from './translations';

export interface SourcesUi {
  kickerPrefix: string;
  verifiedSourcesSuffix: string;
  title: string;
  subtitle: string;
  showingCount: string;
  searchLabel: string;
  searchPlaceholder: string;
  clearSearchAria: string;
  filterGroupAria: string;
  categoryPrefix: string;
  allCategories: string;
  emptyTitle: string;
  emptySubtitle: string;
  clearFiltersBtn: string;
  colTopic: string;
  colAuthority: string;
  colReference: string;
  colLink: string;
  accessBtn: string;
  mobileAuthorityLabel: string;
  mobileReferenceLabel: string;
  mobileOpenDocBtn: string;
  openAriaTemplate: string;
  categories: Record<SourceCategory, string>;
}

type EntryOverride = Record<string, { topic: string; authority: string; reference: string }>;

function buildEntries(overrides: EntryOverride): OfficialSourceEntry[] {
  return OFFICIAL_SOURCES_CATALOG.map((item) => {
    const tr = overrides[item.id];
    if (!tr) return item;
    return {
      ...item,
      topic: tr.topic,
      authority: tr.authority,
      reference: tr.reference,
    };
  });
}

export const SOURCES_UI_BY_LOCALE: Record<Locale, SourcesUi> = {
  pt: {
    kickerPrefix: 'Repositório Regulatório Primário ·',
    verifiedSourcesSuffix: 'Fontes Verificadas',
    title: 'Fontes Oficiais — União Europeia, MAPA, Cotações & Certificadoras',
    subtitle:
      'Consulte diretamente os regulamentos oficiais no EUR-Lex, portais do MAPA/Siscomex, indicadores BCB/CEPEA/CONAB/ICO e padrões técnicos internacionais.',
    showingCount: 'Exibindo {shown} de {total} fontes oficiais',
    searchLabel: 'Buscar por tema, órgão ou norma oficial',
    searchPlaceholder: 'Pesquisar tema, órgão ou norma (EUDR, LMR, MAPA)...',
    clearSearchAria: 'Limpar busca de fontes oficiais',
    filterGroupAria: 'Filtrar fontes por categoria',
    categoryPrefix: 'Categoria:',
    allCategories: 'Todas',
    emptyTitle: 'Nenhuma fonte oficial encontrada para "{query}".',
    emptySubtitle:
      'Tente outro termo normativo (como "EUDR", "MAPA", "Rainforest") ou selecione Todas as categorias.',
    clearFiltersBtn: 'Limpar Filtros',
    colTopic: 'Tema',
    colAuthority: 'Órgão Responsável',
    colReference: 'Norma / Referência',
    colLink: 'Link Oficial',
    accessBtn: 'Acessar',
    mobileAuthorityLabel: 'Órgão:',
    mobileReferenceLabel: 'Norma:',
    mobileOpenDocBtn: 'Abrir Documento Oficial',
    openAriaTemplate: 'Abrir fonte oficial: {topic} (abre em nova aba)',
    categories: {
      'União Europeia': 'União Europeia',
      'Brasil - MAPA/Siscomex': 'Brasil - MAPA/Siscomex',
      'Preços e Câmbio': 'Preços e Câmbio',
      'Certificadoras Voluntárias': 'Certificadoras Voluntárias',
      'Organismos Internacionais (OIT, FAO e OIC)': 'Organismos Internacionais (OIT, FAO e OIC)',
    },
  },
  en: {
    kickerPrefix: 'Primary Regulatory Repository ·',
    verifiedSourcesSuffix: 'Verified Sources',
    title: 'Official Sources — European Union, MAPA, Prices & Certifiers',
    subtitle:
      'Directly consult official regulations on EUR-Lex, MAPA/Siscomex portals, BCB/CEPEA/CONAB/ICO market indicators, and international technical standards.',
    showingCount: 'Showing {shown} of {total} official sources',
    searchLabel: 'Search by topic, authority, or official regulation',
    searchPlaceholder: 'Search topic, authority, or regulation (EUDR, MRL, MAPA)...',
    clearSearchAria: 'Clear official sources search',
    filterGroupAria: 'Filter sources by category',
    categoryPrefix: 'Category:',
    allCategories: 'All',
    emptyTitle: 'No official sources found for "{query}".',
    emptySubtitle:
      'Try another regulatory keyword (such as "EUDR", "MAPA", "Rainforest") or select All categories.',
    clearFiltersBtn: 'Clear Filters',
    colTopic: 'Topic',
    colAuthority: 'Responsible Authority',
    colReference: 'Regulation / Reference',
    colLink: 'Official Link',
    accessBtn: 'Open',
    mobileAuthorityLabel: 'Authority:',
    mobileReferenceLabel: 'Standard:',
    mobileOpenDocBtn: 'Open Official Document',
    openAriaTemplate: 'Open official source: {topic} (opens in a new tab)',
    categories: {
      'União Europeia': 'European Union',
      'Brasil - MAPA/Siscomex': 'Brazil - MAPA/Siscomex',
      'Preços e Câmbio': 'Prices & FX',
      'Certificadoras Voluntárias': 'Voluntary Certifiers',
      'Organismos Internacionais (OIT, FAO e OIC)': 'International Bodies (ILO, FAO & ICO)',
    },
  },
  fr: {
    kickerPrefix: 'Référentiel Réglementaire Primaire ·',
    verifiedSourcesSuffix: 'Sources Vérifiées',
    title: 'Sources Officielles — Union Européenne, MAPA, Cours & Certificateurs',
    subtitle:
      'Consultez directement les règlements officiels sur EUR-Lex, les portails MAPA/Siscomex, les indicateurs BCB/CEPEA/CONAB/ICO et les référentiels techniques internationaux.',
    showingCount: 'Affichage de {shown} sur {total} sources officielles',
    searchLabel: 'Rechercher par thème, autorité ou norme officielle',
    searchPlaceholder: 'Rechercher thème, autorité ou norme (RDUE, LMR, MAPA)...',
    clearSearchAria: 'Effacer la recherche de sources officielles',
    filterGroupAria: 'Filtrer les sources par catégorie',
    categoryPrefix: 'Catégorie :',
    allCategories: 'Toutes',
    emptyTitle: 'Aucune source officielle trouvée pour « {query} ».',
    emptySubtitle:
      'Essayez un autre terme réglementaire (« EUDR », « MAPA », « Rainforest ») ou sélectionnez Toutes les catégories.',
    clearFiltersBtn: 'Réinitialiser les filtres',
    colTopic: 'Thème',
    colAuthority: 'Autorité Compétente',
    colReference: 'Norme / Référence',
    colLink: 'Lien Officiel',
    accessBtn: 'Accéder',
    mobileAuthorityLabel: 'Autorité :',
    mobileReferenceLabel: 'Norme :',
    mobileOpenDocBtn: 'Ouvrir le Document Officiel',
    openAriaTemplate: 'Ouvrir la source officielle : {topic} (nouvel onglet)',
    categories: {
      'União Europeia': 'Union Européenne',
      'Brasil - MAPA/Siscomex': 'Brésil - MAPA/Siscomex',
      'Preços e Câmbio': 'Cours & Change',
      'Certificadoras Voluntárias': 'Certificateurs Volontaires',
      'Organismos Internacionais (OIT, FAO e OIC)': 'Organismes Internationaux (OIT, FAO & OIC)',
    },
  },
  de: {
    kickerPrefix: 'Primäres Vorschriften-Archiv ·',
    verifiedSourcesSuffix: 'Geprüfte Quellen',
    title: 'Offizielle Quellen — Europäische Union, MAPA, Kurse & Zertifizierer',
    subtitle:
      'Direktzugriff auf EU-Verordnungen im EUR-Lex, brasilianische MAPA/Siscomex-Portale, BCB/CEPEA/CONAB/ICO-Indikatoren und internationale Standards.',
    showingCount: '{shown} von {total} offiziellen Quellen angezeigt',
    searchLabel: 'Nach Thema, Behörde oder Vorschrift suchen',
    searchPlaceholder: 'Thema, Behörde oder Vorschrift suchen (EUDR, MRL, MAPA)...',
    clearSearchAria: 'Suche in offiziellen Quellen löschen',
    filterGroupAria: 'Quellen nach Kategorie filtern',
    categoryPrefix: 'Kategorie:',
    allCategories: 'Alle',
    emptyTitle: 'Keine offiziellen Quellen für „{query}“ gefunden.',
    emptySubtitle:
      'Versuchen Sie einen anderen Suchbegriff (z. B. „EUDR“, „MAPA“, „Rainforest“) oder wählen Sie Alle Kategorien.',
    clearFiltersBtn: 'Filter zurücksetzen',
    colTopic: 'Thema',
    colAuthority: 'Zuständige Stelle',
    colReference: 'Norm / Referenz',
    colLink: 'Offizieller Link',
    accessBtn: 'Öffnen',
    mobileAuthorityLabel: 'Stelle:',
    mobileReferenceLabel: 'Norm:',
    mobileOpenDocBtn: 'Offizielles Dokument öffnen',
    openAriaTemplate: 'Offizielle Quelle öffnen: {topic} (neuer Tab)',
    categories: {
      'União Europeia': 'Europäische Union',
      'Brasil - MAPA/Siscomex': 'Brasilien - MAPA/Siscomex',
      'Preços e Câmbio': 'Preise & Wechselkurs',
      'Certificadoras Voluntárias': 'Freiwillige Zertifizierer',
      'Organismos Internacionais (OIT, FAO e OIC)': 'Internationale Organisationen (ILO, FAO & ICO)',
    },
  },
  es: {
    kickerPrefix: 'Repositorio Regulatorio Primario ·',
    verifiedSourcesSuffix: 'Fuentes Verificadas',
    title: 'Fuentes Oficiales — Unión Europea, MAPA, Cotizaciones y Certificadoras',
    subtitle:
      'Consulte directamente los reglamentos oficiales en EUR-Lex, portales del MAPA/Siscomex, indicadores BCB/CEPEA/CONAB/ICO y estándares técnicos internacionales.',
    showingCount: 'Mostrando {shown} de {total} fuentes oficiales',
    searchLabel: 'Buscar por tema, organismo o norma oficial',
    searchPlaceholder: 'Buscar tema, organismo o norma (EUDR, LMR, MAPA)...',
    clearSearchAria: 'Limpiar búsqueda de fuentes oficiales',
    filterGroupAria: 'Filtrar fuentes por categoría',
    categoryPrefix: 'Categoría:',
    allCategories: 'Todas',
    emptyTitle: 'No se encontraron fuentes oficiales para "{query}".',
    emptySubtitle:
      'Pruebe con otro término normativo (como "EUDR", "MAPA", "Rainforest") o seleccione Todas las categorías.',
    clearFiltersBtn: 'Limpiar Filtros',
    colTopic: 'Tema',
    colAuthority: 'Organismo Responsable',
    colReference: 'Norma / Referencia',
    colLink: 'Enlace Oficial',
    accessBtn: 'Acceder',
    mobileAuthorityLabel: 'Organismo:',
    mobileReferenceLabel: 'Norma:',
    mobileOpenDocBtn: 'Abrir Documento Oficial',
    openAriaTemplate: 'Abrir fuente oficial: {topic} (abre en nueva pestaña)',
    categories: {
      'União Europeia': 'Unión Europea',
      'Brasil - MAPA/Siscomex': 'Brasil - MAPA/Siscomex',
      'Preços e Câmbio': 'Precios y Tipo de Cambio',
      'Certificadoras Voluntárias': 'Certificadoras Voluntarias',
      'Organismos Internacionais (OIT, FAO e OIC)': 'Organismos Internacionales (OIT, FAO y OIC)',
    },
  },
  it: {
    kickerPrefix: 'Archivio Normativo Primario ·',
    verifiedSourcesSuffix: 'Fonti Verificate',
    title: 'Fonti Ufficiali — Unione Europea, MAPA, Quotazioni e Certificatori',
    subtitle:
      'Consulta direttamente i regolamenti ufficiali su EUR-Lex, i portali MAPA/Siscomex, gli indicatori BCB/CEPEA/CONAB/ICO e gli standard tecnici internazionali.',
    showingCount: 'Visualizzate {shown} di {total} fonti ufficiali',
    searchLabel: 'Cerca per tema, ente o norma ufficiale',
    searchPlaceholder: 'Cerca tema, ente o norma (EUDR, LMR, MAPA)...',
    clearSearchAria: 'Cancella ricerca fonti ufficiali',
    filterGroupAria: 'Filtra fonti per categoria',
    categoryPrefix: 'Categoria:',
    allCategories: 'Tutte',
    emptyTitle: 'Nessuna fonte ufficiale trovata per "{query}".',
    emptySubtitle:
      'Prova un altro termine normativo (es. "EUDR", "MAPA", "Rainforest") o seleziona Tutte le categorie.',
    clearFiltersBtn: 'Azzera Filtri',
    colTopic: 'Tema',
    colAuthority: 'Ente Responsabile',
    colReference: 'Norma / Riferimento',
    colLink: 'Link Ufficiale',
    accessBtn: 'Accedi',
    mobileAuthorityLabel: 'Ente:',
    mobileReferenceLabel: 'Norma:',
    mobileOpenDocBtn: 'Apri Documento Ufficiale',
    openAriaTemplate: 'Apri fonte ufficiale: {topic} (nuova scheda)',
    categories: {
      'União Europeia': 'Unione Europea',
      'Brasil - MAPA/Siscomex': 'Brasile - MAPA/Siscomex',
      'Preços e Câmbio': 'Prezzi e Cambio',
      'Certificadoras Voluntárias': 'Enti di Certificazione Volontaria',
      'Organismos Internacionais (OIT, FAO e OIC)': 'Organismi Internazionali (OIL, FAO e OIC)',
    },
  },
};

const EN_OVERRIDES: EntryOverride = {
  'ue-eudr-reg': {
    topic: 'EU Deforestation Regulation (EUDR)',
    authority: 'EUR-Lex (European Union)',
    reference: 'Regulation (EU) 2023/1115',
  },
  'ue-eudr-summary': {
    topic: 'Official EUDR & Due Diligence Summary',
    authority: 'EUR-Lex',
    reference: 'EUDR Legislative Summary (Zero Deforestation)',
  },
  'ue-eudr-traces': {
    topic: 'EUDR Implementation Portal & TRACES System',
    authority: 'European Commission',
    reference: 'EUDR Portal / TRACES NT System (DDS)',
  },
  'ue-ota-reg': {
    topic: 'Contaminants Regulation / Ochratoxin A',
    authority: 'EUR-Lex (European Union)',
    reference: 'Regulation (EU) 2023/915',
  },
  'ue-ota-guidance': {
    topic: 'Guidance on Ochratoxin A in Coffee',
    authority: 'European Commission (DG SANTE)',
    reference: 'Contaminants Catalogue — Ochratoxin A',
  },
  'ue-pesticides-lmr': {
    topic: 'EU Pesticides Database — MRLs',
    authority: 'European Commission',
    reference: 'Regulation (EC) No 396/2005 — EU Pesticides Database',
  },
  'ue-organic-reg': {
    topic: 'Organic Farming in the EU',
    authority: 'European Commission',
    reference: 'Regulation (EU) 2018/848 & COI',
  },
  'ue-access2markets': {
    topic: 'General EU Import Requirements',
    authority: 'European Commission (DG Trade)',
    reference: 'Access2Markets — Tariffs & Customs Rules',
  },
  'br-mapa-padroes': {
    topic: 'Official Brazilian Coffee Standards',
    authority: 'MAPA (Brazil)',
    reference: 'IN MAPA No. 8/2003 & Ordinance SDA No. 570/2022',
  },
  'br-mapa-torrado-faq': {
    topic: 'Roasted Coffee Inspection Q&A',
    authority: 'MAPA / DIPOV',
    reference: 'Ordinance SDA No. 570/2022 (Technical PDF)',
  },
  'br-ephyto': {
    topic: 'Electronic Phytosanitary Certificate (ePhyto)',
    authority: 'MAPA / VIGIAGRO',
    reference: 'International ePhyto / IPPC Protocol',
  },
  'br-siscomex': {
    topic: 'Siscomex Single Export Portal',
    authority: 'MDIC / Brazilian Federal Revenue',
    reference: 'Foreign Trade, LPCO & DU-E',
  },
  'br-organicos-lei': {
    topic: 'Organic Agriculture Legislation in Brazil',
    authority: 'MAPA',
    reference: 'Law No. 10.831/2003 (SisOrg)',
  },
  'br-cnpo': {
    topic: 'National Registry of Organic Producers (CNPO)',
    authority: 'MAPA',
    reference: 'Official CNPO Public Database',
  },
  'mkt-bcb-ptax': {
    topic: 'Official Exchange Rates & Currency Converter',
    authority: 'Central Bank of Brazil (BCB)',
    reference: 'Official PTAX Bulletin (USD / EUR / BRL)',
  },
  'mkt-cepea': {
    topic: 'Arabica & Robusta Coffee Price Indicator',
    authority: 'CEPEA / ESALQ-USP',
    reference: 'Daily Physical Spot Indicator (BRL/60 kg bag)',
  },
  'mkt-conab': {
    topic: 'Minimum Prices & Coffee Production Costs',
    authority: 'CONAB',
    reference: 'PGPM & Coffee Cost Worksheets',
  },
  'mkt-ico': {
    topic: 'World Coffee Indicator Prices',
    authority: 'International Coffee Organization (ICO)',
    reference: 'ICO Composite & Group Indicator Prices',
  },
  'cert-rainforest': {
    topic: 'Rainforest Alliance Coffee',
    authority: 'Rainforest Alliance',
    reference: 'Sustainable Agriculture Standard (Coffee)',
  },
  'cert-fairtrade': {
    topic: 'Fairtrade Coffee Standard',
    authority: 'Fairtrade International',
    reference: 'SPO Coffee Standard, Minimum Price & Premium',
  },
  'cert-4c': {
    topic: '4C Services System',
    authority: '4C Services',
    reference: '4C Code of Conduct & EUDR Add-on',
  },
  'intl-oit-vzf': {
    topic: 'Decent Work & Rights in Brazil’s Coffee Supply Chain',
    authority: 'International Labour Organization (ILO) / Vision Zero Fund',
    reference: 'Fundamental Principles and Rights at Work (Coffee)',
  },
  'intl-oit-recruitment': {
    topic: 'Fair Recruitment & Worker Protection in Coffee',
    authority: 'International Labour Organization (ILO)',
    reference: 'Regional Project: Brazil, Colombia & Mexico',
  },
  'intl-fao-agroforestry': {
    topic: 'Agroforestry Systems & Climate Resilience in Coffee',
    authority: 'FAO — Food and Agriculture Organization of the UN',
    reference: 'FAO Forestry · Climate Adaptation & Shade Coffee',
  },
  'intl-ico-cdr': {
    topic: 'Global Report: Sustainability, Inclusion & Coffee Value Chains',
    authority: 'International Coffee Organization (ICO)',
    reference: 'Coffee Development Report (Official CDR PDF)',
  },
};

const FR_OVERRIDES: EntryOverride = {
  'ue-eudr-reg': {
    topic: 'Règlement Européen contre la Déforestation (RDUE / EUDR)',
    authority: 'EUR-Lex (Union Européenne)',
    reference: 'Règlement (UE) 2023/1115',
  },
  'ue-eudr-summary': {
    topic: 'Synthèse Officielle RDUE et Diligence Raisonnée',
    authority: 'EUR-Lex',
    reference: 'Synthèse Législative RDUE (Zéro Déforestation)',
  },
  'ue-eudr-traces': {
    topic: 'Portail de Mise en Œuvre RDUE et Système TRACES',
    authority: 'Commission Européenne',
    reference: 'Portail EUDR / Système TRACES NT (DDS)',
  },
  'ue-ota-reg': {
    topic: 'Règlement Contaminants / Ochratoxine A',
    authority: 'EUR-Lex (Union Européenne)',
    reference: 'Règlement (UE) 2023/915',
  },
  'ue-ota-guidance': {
    topic: 'Lignes Directrices sur l’Ochratoxine A dans le Café',
    authority: 'Commission Européenne (DG SANTE)',
    reference: 'Catalogue des Contaminants — Ochratoxine A',
  },
  'ue-pesticides-lmr': {
    topic: 'Base de Données Pesticides UE — LMR',
    authority: 'Commission Européenne',
    reference: 'Règlement (CE) n° 396/2005 — EU Pesticides Database',
  },
  'ue-organic-reg': {
    topic: 'Agriculture Biologique dans l’UE',
    authority: 'Commission Européenne',
    reference: 'Règlement (UE) 2018/848 et COI',
  },
  'ue-access2markets': {
    topic: 'Exigences Générales d’Importation dans l’UE',
    authority: 'Commission Européenne (DG Commerce)',
    reference: 'Access2Markets — Droits de Douane et Règles',
  },
  'br-mapa-padroes': {
    topic: 'Normes Officielles du Café au Brésil',
    authority: 'MAPA (Brésil)',
    reference: 'IN MAPA n° 8/2003 et Arrêté SDA n° 570/2022',
  },
  'br-mapa-torrado-faq': {
    topic: 'FAQ Technique Café Torréfié',
    authority: 'MAPA / DIPOV',
    reference: 'Arrêté SDA n° 570/2022 (PDF Technique)',
  },
  'br-ephyto': {
    topic: 'Certificat Phytosanitaire Électronique ePhyto',
    authority: 'MAPA / VIGIAGRO',
    reference: 'Protocole International ePhyto / CIPV',
  },
  'br-siscomex': {
    topic: 'Portail Unique Siscomex',
    authority: 'MDIC / Administration Fiscale Brésilienne',
    reference: 'Commerce Extérieur, LPCO et DU-E',
  },
  'br-organicos-lei': {
    topic: 'Législation sur l’Agriculture Biologique au Brésil',
    authority: 'MAPA',
    reference: 'Loi n° 10.831/2003 (SisOrg)',
  },
  'br-cnpo': {
    topic: 'Registre National des Producteurs Biologiques (CNPO)',
    authority: 'MAPA',
    reference: 'Base Publique Officielle CNPO',
  },
  'mkt-bcb-ptax': {
    topic: 'Taux de Change et Convertisseur Officiel',
    authority: 'Banque Centrale du Brésil (BCB)',
    reference: 'Bulletin PTAX Officiel (USD / EUR / BRL)',
  },
  'mkt-cepea': {
    topic: 'Indicateur du Café Arabica et Robusta',
    authority: 'CEPEA / ESALQ-USP',
    reference: 'Indicateur Quotidien du Marché Physique (BRL/sac 60 kg)',
  },
  'mkt-conab': {
    topic: 'Prix Minimums et Coûts de Production',
    authority: 'CONAB',
    reference: 'PGPM et Coûts de Production Café',
  },
  'mkt-ico': {
    topic: 'Prix Indicatifs Mondiaux du Café',
    authority: 'Organisation Internationale du Café (OIC)',
    reference: 'ICO Composite & Group Indicator Prices',
  },
  'cert-rainforest': {
    topic: 'Rainforest Alliance Coffee',
    authority: 'Rainforest Alliance',
    reference: 'Norme d’Agriculture Durable (Café)',
  },
  'cert-fairtrade': {
    topic: 'Fairtrade Coffee Standard',
    authority: 'Fairtrade International',
    reference: 'Standard SPO Café, Prix Minimum et Prime Sociale',
  },
  'cert-4c': {
    topic: 'Système 4C Services',
    authority: '4C Services',
    reference: 'Code de Conduite 4C & Add-on RDUE',
  },
  'intl-oit-vzf': {
    topic: 'Travail Décent et Droits dans la Filière Café au Brésil',
    authority: 'Organisation Internationale du Travail (OIT) / Vision Zero Fund',
    reference: 'Principes et Droits Fondamentaux au Travail (Café)',
  },
  'intl-oit-recruitment': {
    topic: 'Recrutement Équitable et Protection des Travailleurs',
    authority: 'Organisation Internationale du Travail (OIT)',
    reference: 'Projet Régional Brésil, Colombie et Mexique',
  },
  'intl-fao-agroforestry': {
    topic: 'Systèmes Agroforestiers et Résilience Climatique',
    authority: 'FAO — Organisation des Nations Unies pour l’Alimentation et l’Agriculture',
    reference: 'FAO Forestry · Adaptation Climatique et Café sous Ombrage',
  },
  'intl-ico-cdr': {
    topic: 'Rapport Mondial : Durabilité, Inclusion et Chaîne de Valeur Café',
    authority: 'Organisation Internationale du Café (OIC)',
    reference: 'Coffee Development Report (PDF Officiel CDR)',
  },
};

const DE_OVERRIDES: EntryOverride = {
  'ue-eudr-reg': {
    topic: 'EU-Entwaldungsverordnung (EUDR)',
    authority: 'EUR-Lex (Europäische Union)',
    reference: 'Verordnung (EU) 2023/1115',
  },
  'ue-eudr-summary': {
    topic: 'Offizielle EUDR-Zusammenfassung & Sorgfaltspflicht',
    authority: 'EUR-Lex',
    reference: 'EUDR-Rechtsübersicht (Entwaldungsfrei)',
  },
  'ue-eudr-traces': {
    topic: 'EUDR-Umsetzungsportal & TRACES-System',
    authority: 'Europäische Kommission',
    reference: 'EUDR-Portal / TRACES-NT-System (DDS)',
  },
  'ue-ota-reg': {
    topic: 'Kontaminanten-Verordnung / Ochratoxin A',
    authority: 'EUR-Lex (Europäische Union)',
    reference: 'Verordnung (EU) 2023/915',
  },
  'ue-ota-guidance': {
    topic: 'Leitlinien zu Ochratoxin A in Kaffee',
    authority: 'Europäische Kommission (DG SANTE)',
    reference: 'Kontaminanten-Katalog — Ochratoxin A',
  },
  'ue-pesticides-lmr': {
    topic: 'EU-Pestiziddatenbank — Höchstgehalte (MRL)',
    authority: 'Europäische Kommission',
    reference: 'Verordnung (EG) Nr. 396/2005 — EU Pesticides Database',
  },
  'ue-organic-reg': {
    topic: 'Ökologischer Landbau in der EU',
    authority: 'Europäische Kommission',
    reference: 'Verordnung (EU) 2018/848 & COI',
  },
  'ue-access2markets': {
    topic: 'Allgemeine EU-Importanforderungen',
    authority: 'Europäische Kommission (DG Trade)',
    reference: 'Access2Markets — Zölle & Einfuhrregeln',
  },
  'br-mapa-padroes': {
    topic: 'Offizielle Kaffeenormen in Brasilien',
    authority: 'MAPA (Brasilien)',
    reference: 'IN MAPA Nr. 8/2003 & Verordnung SDA Nr. 570/2022',
  },
  'br-mapa-torrado-faq': {
    topic: 'FAQ zur Inspektion von Röstkaffee',
    authority: 'MAPA / DIPOV',
    reference: 'Verordnung SDA Nr. 570/2022 (Technisches PDF)',
  },
  'br-ephyto': {
    topic: 'Elektronisches Pflanzengesundheitszeugnis (ePhyto)',
    authority: 'MAPA / VIGIAGRO',
    reference: 'Internationales ePhyto- / IPPC-Protokoll',
  },
  'br-siscomex': {
    topic: 'Außenhandelsportal Siscomex',
    authority: 'MDIC / Brasilianische Steuerbehörde',
    reference: 'Außenhandel, LPCO & DU-E',
  },
  'br-organicos-lei': {
    topic: 'Bio-Gesetzgebung in Brasilien',
    authority: 'MAPA',
    reference: 'Gesetz Nr. 10.831/2003 (SisOrg)',
  },
  'br-cnpo': {
    topic: 'Nationales Bio-Erzeugerregister (CNPO)',
    authority: 'MAPA',
    reference: 'Offizielle Öffentliche CNPO-Datenbank',
  },
  'mkt-bcb-ptax': {
    topic: 'Offizielle Wechselkurse & Währungsrechner',
    authority: 'Zentralbank von Brasilien (BCB)',
    reference: 'Offizielles PTAX-Bulletin (USD / EUR / BRL)',
  },
  'mkt-cepea': {
    topic: 'Arabica- & Robusta-Preisindikator',
    authority: 'CEPEA / ESALQ-USP',
    reference: 'Täglicher Spot-Indikator (BRL/60-kg-Sack)',
  },
  'mkt-conab': {
    topic: 'Mindestpreise & Kaffeeproduktionskosten',
    authority: 'CONAB',
    reference: 'PGPM & Kostenblätter Kaffeeanbau',
  },
  'mkt-ico': {
    topic: 'Weltweite Kaffee-Richtpreise',
    authority: 'Internationale Kaffeeorganisation (ICO)',
    reference: 'ICO Composite & Group Indicator Prices',
  },
  'cert-rainforest': {
    topic: 'Rainforest Alliance Coffee',
    authority: 'Rainforest Alliance',
    reference: 'Standard für Nachhaltige Landwirtschaft (Kaffee)',
  },
  'cert-fairtrade': {
    topic: 'Fairtrade-Kaffeestandard',
    authority: 'Fairtrade International',
    reference: 'SPO-Kaffeestandard, Mindestpreis & Sozialprämie',
  },
  'cert-4c': {
    topic: '4C-Services-System',
    authority: '4C Services',
    reference: '4C-Verhaltenskodex & EUDR-Add-on',
  },
  'intl-oit-vzf': {
    topic: 'Menschenwürdige Arbeit in Brasiliens Kaffeekette',
    authority: 'Internationale Arbeitsorganisation (ILO) / Vision Zero Fund',
    reference: 'Grundlegende Prinzipien und Rechte bei der Arbeit (Kaffee)',
  },
  'intl-oit-recruitment': {
    topic: 'Faire Anwerbung & Arbeitnehmerschutz im Kaffee',
    authority: 'Internationale Arbeitsorganisation (ILO)',
    reference: 'Regionalprojekt Brasilien, Kolumbien & Mexiko',
  },
  'intl-fao-agroforestry': {
    topic: 'Agroforstsysteme & Klimaresilienz im Kaffeeanbau',
    authority: 'FAO — Ernährungs- und Landwirtschaftsorganisation der UN',
    reference: 'FAO Forestry · Klimaanpassung & Schattenkaffee',
  },
  'intl-ico-cdr': {
    topic: 'Weltbericht: Nachhaltigkeit & Inklusion in Kaffeeketten',
    authority: 'Internationale Kaffeeorganisation (ICO)',
    reference: 'Coffee Development Report (Offizielles CDR-PDF)',
  },
};

const ES_OVERRIDES: EntryOverride = {
  'ue-eudr-reg': {
    topic: 'Reglamento Antideforestación EUDR',
    authority: 'EUR-Lex (Unión Europea)',
    reference: 'Reglamento (UE) 2023/1115',
  },
  'ue-eudr-summary': {
    topic: 'Resumen Oficial EUDR y Debida Diligencia',
    authority: 'EUR-Lex',
    reference: 'Síntesis Legislativa EUDR (Deforestación Cero)',
  },
  'ue-eudr-traces': {
    topic: 'Portal de Implementación EUDR y Sistema TRACES',
    authority: 'Comisión Europea',
    reference: 'Portal EUDR / Sistema TRACES NT (DDS)',
  },
  'ue-ota-reg': {
    topic: 'Reglamento Contaminantes / Ocratoxina A',
    authority: 'EUR-Lex (Unión Europea)',
    reference: 'Reglamento (UE) 2023/915',
  },
  'ue-ota-guidance': {
    topic: 'Directrices sobre Ocratoxina A en Café',
    authority: 'Comisión Europea (DG SANTE)',
    reference: 'Catálogo de Contaminantes — Ocratoxina A',
  },
  'ue-pesticides-lmr': {
    topic: 'Base de Datos de Plaguicidas UE — LMR',
    authority: 'Comisión Europea',
    reference: 'Reglamento (CE) nº 396/2005 — EU Pesticides Database',
  },
  'ue-organic-reg': {
    topic: 'Agricultura Ecológica en la UE',
    authority: 'Comisión Europea',
    reference: 'Reglamento (UE) 2018/848 y COI',
  },
  'ue-access2markets': {
    topic: 'Requisitos Generales de Importación UE',
    authority: 'Comisión Europea (DG Trade)',
    reference: 'Access2Markets — Aranceles y Reglas Aduaneras',
  },
  'br-mapa-padroes': {
    topic: 'Estándares Oficiales de Café en Brasil',
    authority: 'MAPA (Brasil)',
    reference: 'IN MAPA nº 8/2003 y Ordenanza SDA nº 570/2022',
  },
  'br-mapa-torrado-faq': {
    topic: 'Preguntas Frecuentes sobre Café Tostado',
    authority: 'MAPA / DIPOV',
    reference: 'Ordenanza SDA nº 570/2022 (PDF Técnico)',
  },
  'br-ephyto': {
    topic: 'Certificado Fitosanitario Electrónico ePhyto',
    authority: 'MAPA / VIGIAGRO',
    reference: 'Protocolo Internacional ePhyto / CIPF',
  },
  'br-siscomex': {
    topic: 'Portal Único Siscomex',
    authority: 'MDIC / Hacienda Federal de Brasil',
    reference: 'Comercio Exterior, LPCO y DU-E',
  },
  'br-organicos-lei': {
    topic: 'Legislación de Orgánicos en Brasil',
    authority: 'MAPA',
    reference: 'Ley nº 10.831/2003 (SisOrg)',
  },
  'br-cnpo': {
    topic: 'Registro Nacional de Productores Orgánicos (CNPO)',
    authority: 'MAPA',
    reference: 'Base Pública Oficial CNPO',
  },
  'mkt-bcb-ptax': {
    topic: 'Cotizaciones y Conversor Oficial de Divisas',
    authority: 'Banco Central de Brasil (BCB)',
    reference: 'Boletín PTAX Oficial (USD / EUR / BRL)',
  },
  'mkt-cepea': {
    topic: 'Indicador de Café Arábica y Robusta',
    authority: 'CEPEA / ESALQ-USP',
    reference: 'Indicador Diario de Precio Físico (BRL/saco 60 kg)',
  },
  'mkt-conab': {
    topic: 'Precios Mínimos y Costos de Producción',
    authority: 'CONAB',
    reference: 'PGPM y Hojas de Costo Caficultura',
  },
  'mkt-ico': {
    topic: 'Precios Indicativos Mundiales del Café',
    authority: 'Organización Internacional del Café (OIC)',
    reference: 'ICO Composite & Group Indicator Prices',
  },
  'cert-rainforest': {
    topic: 'Rainforest Alliance Coffee',
    authority: 'Rainforest Alliance',
    reference: 'Norma de Agricultura Sostenible (Café)',
  },
  'cert-fairtrade': {
    topic: 'Estándar Fairtrade de Café',
    authority: 'Fairtrade International',
    reference: 'Estándar SPO Café, Precio Mínimo y Prima Social',
  },
  'cert-4c': {
    topic: 'Sistema 4C Services',
    authority: '4C Services',
    reference: 'Código de Conducta 4C y Add-on EUDR',
  },
  'intl-oit-vzf': {
    topic: 'Trabajo Decente y Derechos en la Cadena del Café en Brasil',
    authority: 'Organización Internacional del Trabajo (OIT) / Vision Zero Fund',
    reference: 'Principios y Derechos Fundamentales en el Trabajo (Café)',
  },
  'intl-oit-recruitment': {
    topic: 'Contratación Justa y Protección Laboral en el Café',
    authority: 'Organización Internacional del Trabajo (OIT)',
    reference: 'Proyecto Regional Brasil, Colombia y México',
  },
  'intl-fao-agroforestry': {
    topic: 'Sistemas Agroforestales y Resiliencia Climática en Café',
    authority: 'FAO — Organización de las Naciones Unidas para la Alimentación y la Agricultura',
    reference: 'FAO Forestry · Adaptación Climática y Café de Sombra',
  },
  'intl-ico-cdr': {
    topic: 'Informe Global: Sostenibilidad, Inclusión y Cadena de Valor del Café',
    authority: 'Organización Internacional del Café (OIC)',
    reference: 'Coffee Development Report (PDF Oficial CDR)',
  },
};

const IT_OVERRIDES: EntryOverride = {
  'ue-eudr-reg': {
    topic: 'Regolamento UE Antideforestazione (EUDR)',
    authority: 'EUR-Lex (Unione Europea)',
    reference: 'Regolamento (UE) 2023/1115',
  },
  'ue-eudr-summary': {
    topic: 'Sintesi Ufficiale EUDR e Dovuta Diligenza',
    authority: 'EUR-Lex',
    reference: 'Sintesi Legislativa EUDR (Deforestazione Zero)',
  },
  'ue-eudr-traces': {
    topic: 'Portale Attuazione EUDR e Sistema TRACES',
    authority: 'Commissione Europea',
    reference: 'Portale EUDR / Sistema TRACES NT (DDS)',
  },
  'ue-ota-reg': {
    topic: 'Regolamento Contaminanti / Ocratossina A',
    authority: 'EUR-Lex (Unione Europea)',
    reference: 'Regolamento (UE) 2023/915',
  },
  'ue-ota-guidance': {
    topic: 'Linee Guida su Ocratossina A nel Caffè',
    authority: 'Commissione Europea (DG SANTE)',
    reference: 'Catalogo dei Contaminanti — Ocratossina A',
  },
  'ue-pesticides-lmr': {
    topic: 'Banca Dati Pesticidi UE — LMR',
    authority: 'Commissione Europea',
    reference: 'Regolamento (CE) n. 396/2005 — EU Pesticides Database',
  },
  'ue-organic-reg': {
    topic: 'Agricoltura Biologica nell’UE',
    authority: 'Commissione Europea',
    reference: 'Regolamento (UE) 2018/848 e COI',
  },
  'ue-access2markets': {
    topic: 'Requisiti Generali di Importazione nell’UE',
    authority: 'Commissione Europea (DG Trade)',
    reference: 'Access2Markets — Dazi e Regole Doganali',
  },
  'br-mapa-padroes': {
    topic: 'Standard Ufficiali del Caffè in Brasile',
    authority: 'MAPA (Brasile)',
    reference: 'IN MAPA n. 8/2003 e Ordinanza SDA n. 570/2022',
  },
  'br-mapa-torrado-faq': {
    topic: 'FAQ Tecniche sul Caffè Torrefatto',
    authority: 'MAPA / DIPOV',
    reference: 'Ordinanza SDA n. 570/2022 (PDF Tecnico)',
  },
  'br-ephyto': {
    topic: 'Certificato Fitosanitario Elettronico ePhyto',
    authority: 'MAPA / VIGIAGRO',
    reference: 'Protocollo Internazionale ePhyto / IPPC',
  },
  'br-siscomex': {
    topic: 'Portale Unico Siscomex',
    authority: 'MDIC / Agenzia delle Entrate Brasiliana',
    reference: 'Commercio Estero, LPCO e DU-E',
  },
  'br-organicos-lei': {
    topic: 'Normativa sul Biologico in Brasile',
    authority: 'MAPA',
    reference: 'Legge n. 10.831/2003 (SisOrg)',
  },
  'br-cnpo': {
    topic: 'Registro Nazionale Produttori Biologici (CNPO)',
    authority: 'MAPA',
    reference: 'Banca Dati Pubblica Ufficiale CNPO',
  },
  'mkt-bcb-ptax': {
    topic: 'Tassi di Cambio e Convertitore Ufficiale',
    authority: 'Banca Centrale del Brasile (BCB)',
    reference: 'Bollettino PTAX Ufficiale (USD / EUR / BRL)',
  },
  'mkt-cepea': {
    topic: 'Indicatore del Caffè Arabica e Robusta',
    authority: 'CEPEA / ESALQ-USP',
    reference: 'Indicatore Giornaliero Spot (BRL/sacco 60 kg)',
  },
  'mkt-conab': {
    topic: 'Prezzi Minimi e Costi di Produzione',
    authority: 'CONAB',
    reference: 'PGPM e Tabelle Costi Caffeicoltura',
  },
  'mkt-ico': {
    topic: 'Prezzi Indicativi Mondiali del Caffè',
    authority: 'Organizzazione Internazionale del Caffè (OIC)',
    reference: 'ICO Composite & Group Indicator Prices',
  },
  'cert-rainforest': {
    topic: 'Rainforest Alliance Coffee',
    authority: 'Rainforest Alliance',
    reference: 'Standard per l’Agricoltura Sostenibile (Caffè)',
  },
  'cert-fairtrade': {
    topic: 'Standard Fairtrade per il Caffè',
    authority: 'Fairtrade International',
    reference: 'Standard SPO Caffè, Prezzo Minimo e Premio Sociale',
  },
  'cert-4c': {
    topic: 'Sistema 4C Services',
    authority: '4C Services',
    reference: 'Codice di Condotta 4C e Add-on EUDR',
  },
  'intl-oit-vzf': {
    topic: 'Lavoro Dignitoso e Diritti nella Filiera del Caffè in Brasile',
    authority: 'Organizzazione Internazionale del Lavoro (OIL) / Vision Zero Fund',
    reference: 'Principi e Diritti Fondamentali sul Lavoro (Caffè)',
  },
  'intl-oit-recruitment': {
    topic: 'Reclutamento Equo e Tutela dei Lavoratori nel Caffè',
    authority: 'Organizzazione Internazionale del Lavoro (OIL)',
    reference: 'Progetto Regionale Brasile, Colombia e Messico',
  },
  'intl-fao-agroforestry': {
    topic: 'Sistemi Agroforestali e Resilienza Climatica nel Caffè',
    authority: 'FAO — Organizzazione delle Nazioni Unite per l’Alimentazione e l’Agricoltura',
    reference: 'FAO Forestry · Adattamento Climatico e Caffè all’Ombra',
  },
  'intl-ico-cdr': {
    topic: 'Rapporto Globale: Sostenibilità e Inclusione nella Filiera del Caffè',
    authority: 'Organizzazione Internazionale del Caffè (OIC)',
    reference: 'Coffee Development Report (PDF Ufficiale CDR)',
  },
};

export const SOURCES_ENTRIES_BY_LOCALE: Record<Locale, OfficialSourceEntry[]> = {
  pt: OFFICIAL_SOURCES_CATALOG,
  en: buildEntries(EN_OVERRIDES),
  fr: buildEntries(FR_OVERRIDES),
  de: buildEntries(DE_OVERRIDES),
  es: buildEntries(ES_OVERRIDES),
  it: buildEntries(IT_OVERRIDES),
};
