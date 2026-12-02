export type SourceCategory =
  | 'União Europeia'
  | 'Brasil - MAPA/Siscomex'
  | 'Preços e Câmbio'
  | 'Certificadoras Voluntárias'
  | 'Organismos Internacionais (OIT, FAO e OIC)';

export interface OfficialSourceEntry {
  id: string;
  category: SourceCategory;
  topic: string;
  authority: string;
  reference: string;
  url: string;
}

export const SOURCE_CATEGORIES: SourceCategory[] = [
  'União Europeia',
  'Brasil - MAPA/Siscomex',
  'Preços e Câmbio',
  'Certificadoras Voluntárias',
  'Organismos Internacionais (OIT, FAO e OIC)',
];

export const OFFICIAL_SOURCES_CATALOG: OfficialSourceEntry[] = [
  // União Europeia (8)
  {
    id: 'ue-eudr-reg',
    category: 'União Europeia',
    topic: 'Regulamento Antidesmatamento EUDR',
    authority: 'EUR-Lex (União Europeia)',
    reference: 'Regulamento (UE) 2023/1115',
    url: 'https://eur-lex.europa.eu/eli/reg/2023/1115/oj/eng',
  },
  {
    id: 'ue-eudr-summary',
    category: 'União Europeia',
    topic: 'Resumo Oficial EUDR e Devida Diligência',
    authority: 'EUR-Lex',
    reference: 'Síntese Legislativa EUDR (Desmatamento Zero)',
    url: 'https://eur-lex.europa.eu/EN/legal-content/summary/fighting-deforestation-and-forest-degradation.html',
  },
  {
    id: 'ue-eudr-traces',
    category: 'União Europeia',
    topic: 'Portal Implementação EUDR e Sistema TRACES',
    authority: 'Comissão Europeia',
    reference: 'Portal EUDR / Sistema TRACES NT (DDS)',
    url: 'https://green-business.ec.europa.eu/deforestation-regulation-implementation_en',
  },
  {
    id: 'ue-ota-reg',
    category: 'União Europeia',
    topic: 'Regulamento Contaminantes / Ocratoxina A',
    authority: 'EUR-Lex (União Europeia)',
    reference: 'Regulamento (UE) 2023/915',
    url: 'https://eur-lex.europa.eu/eli/reg/2023/915/oj/eng',
  },
  {
    id: 'ue-ota-guidance',
    category: 'União Europeia',
    topic: 'Diretrizes sobre Ocratoxina A em Café',
    authority: 'Comissão Europeia (DG SANTE)',
    reference: 'Catálogo de Contaminantes — Ocratoxina A',
    url: 'https://food.ec.europa.eu/food-safety/chemical-safety/contaminants/catalogue/ochratoxin_en',
  },
  {
    id: 'ue-pesticides-lmr',
    category: 'União Europeia',
    topic: 'Base de Dados de Pesticidas UE - LMR',
    authority: 'Comissão Europeia',
    reference: 'Regulamento (CE) nº 396/2005 — EU Pesticides Database',
    url: 'https://food.ec.europa.eu/plants/pesticides/eu-pesticides-database_en',
  },
  {
    id: 'ue-organic-reg',
    category: 'União Europeia',
    topic: 'Agricultura Orgânica na UE',
    authority: 'Comissão Europeia',
    reference: 'Regulamento (UE) 2018/848 e COI',
    url: 'https://agriculture.ec.europa.eu/farming/organic-farming_pt',
  },
  {
    id: 'ue-access2markets',
    category: 'União Europeia',
    topic: 'Requisitos Gerais de Importação UE',
    authority: 'Comissão Europeia (DG Trade)',
    reference: 'Access2Markets — Tarifas e Regras Aduaneiras',
    url: 'https://trade.ec.europa.eu/access-to-markets/en/home',
  },

  // Brasil - MAPA/Siscomex (6)
  {
    id: 'br-mapa-padroes',
    category: 'Brasil - MAPA/Siscomex',
    topic: 'Padrões Oficiais de Café no Brasil',
    authority: 'MAPA',
    reference: 'IN MAPA nº 8/2003 e Portaria SDA nº 570/2022',
    url: 'https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-vegetal/registro-importacao-e-exportacao-1/registro/registro-de-estabelecimentos/padroes-aplicaveis-as-bebidas',
  },
  {
    id: 'br-mapa-torrado-faq',
    category: 'Brasil - MAPA/Siscomex',
    topic: 'Perguntas e Respostas Café Torrado',
    authority: 'MAPA / DIPOV',
    reference: 'Portaria SDA nº 570/2022 (PDF Técnico)',
    url: 'https://www.gov.br/agricultura/pt-br/assuntos/inspecao/produtos-vegetal/dipov-1/duvidas-da-inspecao-vegetal/perguntas-e-respostas-cafe-torrado.pdf',
  },
  {
    id: 'br-ephyto',
    category: 'Brasil - MAPA/Siscomex',
    topic: 'Certificado Fitossanitário Eletrônico ePhyto',
    authority: 'MAPA / VIGIAGRO',
    reference: 'Protocolo Internacional ePhyto / IPPC',
    url: 'https://www.gov.br/agricultura/pt-br/assuntos/vigilancia-agropecuaria/tratamento-administrativo/certificado-fitossanitario-eletronico',
  },
  {
    id: 'br-siscomex',
    category: 'Brasil - MAPA/Siscomex',
    topic: 'Portal Único Siscomex',
    authority: 'MDIC / Receita Federal',
    reference: 'Comércio Exterior, LPCO e DU-E',
    url: 'https://www.gov.br/siscomex/pt-br',
  },
  {
    id: 'br-organicos-lei',
    category: 'Brasil - MAPA/Siscomex',
    topic: 'Legislação de Orgânicos no Brasil',
    authority: 'MAPA',
    reference: 'Lei nº 10.831/2003 (SisOrg)',
    url: 'https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/organicos/legislacao',
  },
  {
    id: 'br-cnpo',
    category: 'Brasil - MAPA/Siscomex',
    topic: 'Cadastro Nacional de Produtores Orgânicos - CNPO',
    authority: 'MAPA',
    reference: 'Base Pública Oficial CNPO',
    url: 'https://www.gov.br/agricultura/pt-br/assuntos/sustentabilidade/organicos/cadastro-nacional-de-produtores-organicos-cnpo',
  },

  // Preços e Câmbio (4)
  {
    id: 'mkt-bcb-ptax',
    category: 'Preços e Câmbio',
    topic: 'Cotações e Conversor de Moedas Oficial',
    authority: 'Banco Central do Brasil (BCB)',
    reference: 'Boletim PTAX Oficial (USD / EUR / BRL)',
    url: 'https://www.bcb.gov.br/conversao',
  },
  {
    id: 'mkt-cepea',
    category: 'Preços e Câmbio',
    topic: 'Indicador do Café Arábica e Robusta',
    authority: 'CEPEA / ESALQ-USP',
    reference: 'Indicador Diário de Preço Físico (R$/saca)',
    url: 'https://www.cepea.esalq.usp.br/br/indicador/cafe.aspx',
  },
  {
    id: 'mkt-conab',
    category: 'Preços e Câmbio',
    topic: 'Preços Mínimos e Custos de Produção',
    authority: 'CONAB',
    reference: 'PGPM e Planilhas de Custo Cafeicultura',
    url: 'https://www.gov.br/conab/pt-br/atuacao/informacoes-agropecuarias/precos-minimos',
  },
  {
    id: 'mkt-ico',
    category: 'Preços e Câmbio',
    topic: 'Preços Indicativos Mundiais do Café',
    authority: 'Organização Internacional do Café (ICO)',
    reference: 'ICO Composite & Group Indicator Prices',
    url: 'https://www.ico.org/coffee_prices.asp',
  },

  // Certificadoras Voluntárias (3)
  {
    id: 'cert-rainforest',
    category: 'Certificadoras Voluntárias',
    topic: 'Rainforest Alliance Coffee',
    authority: 'Rainforest Alliance',
    reference: 'Sustainable Agriculture Standard (Café)',
    url: 'https://www.rainforest-alliance.org/coffee/',
  },
  {
    id: 'cert-fairtrade',
    category: 'Certificadoras Voluntárias',
    topic: 'Fairtrade Coffee Standard',
    authority: 'Fairtrade International',
    reference: 'Padrão SPO Café, Preço Mínimo & Prêmio Social',
    url: 'https://www.fairtrade.net/en/why-fairtrade/how-we-do-it/standards/who-we-have-standards-for/standards-for-small-scale-producer-organisations/coffee.html',
  },
  {
    id: 'cert-4c',
    category: 'Certificadoras Voluntárias',
    topic: '4C Services System',
    authority: '4C Services',
    reference: 'Código de Conduta 4C & Add-on EUDR',
    url: 'https://www.4c-services.org/4c-system/',
  },

  // Organismos Internacionais (OIT, FAO e OIC) (4)
  {
    id: 'intl-oit-vzf',
    category: 'Organismos Internacionais (OIT, FAO e OIC)',
    topic: 'Trabalho Decente e Direitos na Cadeia do Café no Brasil',
    authority: 'Organização Internacional do Trabalho (OIT) / Vision Zero Fund',
    reference: 'Princípios Fundamentais e Direitos no Trabalho (Café)',
    url: 'https://www.ilo.org/resource/news/countries-unite-promote-fundamental-principles-and-rights-work-coffee',
  },
  {
    id: 'intl-oit-recruitment',
    category: 'Organismos Internacionais (OIT, FAO e OIC)',
    topic: 'Recrutamento Justo e Proteção de Trabalhadores no Café',
    authority: 'Organização Internacional do Trabalho (OIT)',
    reference: 'Projeto Regional Brasil, Colômbia e México',
    url: 'https://www.ilo.org/projects-and-partnerships/projects/fair-recruitment-worker-protection-coffee-supply-chains',
  },
  {
    id: 'intl-fao-agroforestry',
    category: 'Organismos Internacionais (OIT, FAO e OIC)',
    topic: 'Sistemas Agroflorestais e Resiliência Climática na Cafeicultura',
    authority: 'FAO — Organização das Nações Unidas para Alimentação e Agricultura',
    reference: 'FAO Forestry · Adaptação Climática e Café Sombreado',
    url: 'https://www.fao.org/forestry/newsroom/news-detail/how-agroforestry-can-help-mountain-coffee-producers-build-resilience/en',
  },
  {
    id: 'intl-ico-cdr',
    category: 'Organismos Internacionais (OIT, FAO e OIC)',
    topic: 'Relatório Global: Sustentabilidade, Inclusão e Resiliência na Cadeia de Valor do Café',
    authority: 'Organização Internacional do Café (ICO)',
    reference: 'Coffee Development Report (CDR PDF Oficial)',
    url: 'https://www.icocoffee.org/wp-content/uploads/2022/11/CDR2020.pdf',
  },
];
