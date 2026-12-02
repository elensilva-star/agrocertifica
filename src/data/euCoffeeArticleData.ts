import type { ProducerProfileId } from '../i18n/translations';

export interface LawCardItem {
  code: string;
  title: string;
  agency: string;
  summary: string;
  practicalRequirement: string;
}

export const BRAZIL_LAWS: LawCardItem[] = [
  {
    code: 'IN MAPA nº 8/2003',
    title: 'Classificação Oficial Brasileira (COB) de Café Cru',
    agency: 'MAPA',
    summary:
      'Regulamento técnico de identidade e qualidade do café beneficiado grão cru. Define a contagem de defeitos em amostra de 300 g (Tipos 2 a 8), peneiras e limite de umidade.',
    practicalRequirement:
      'Para embarques à UE, mantenha umidade entre 11,0% e 12,0% e classificação COB Tipo 2/3 a 3/4 com laudo de classificador credenciado.',
  },
  {
    code: 'Portaria SDA nº 570/2022',
    title: 'Padrão Oficial de Café Torrado',
    agency: 'MAPA / SDA',
    summary:
      'Substituiu normas antigas estabelecendo limites rígidos de impurezas (máx. 1%), matérias estranhas e umidade para café torrado em grão ou moído.',
    practicalRequirement:
      'Fundamental para torrefações que exportam café torrado em embalagens de varejo, exigindo rastreabilidade de lote e rotulagem fidedigna.',
  },
  {
    code: 'CAR (Lei nº 12.651/2012)',
    title: 'Cadastro Ambiental Rural & Código Florestal',
    agency: 'SFB / Estados',
    summary:
      'Registro público eletrônico nacional obrigatório que mapeia perímetro do imóvel, Áreas de Preservação Permanente (APPs) e Reserva Legal.',
    practicalRequirement:
      'Base documental exigida pelos importadores europeus para comprovar legalidade fundiária e ausência de desmatamento dentro do pacote EUDR.',
  },
  {
    code: 'Norma Regulamentadora NR-31',
    title: 'Segurança e Saúde no Trabalho Rural',
    agency: 'MTE',
    summary:
      'Regulamenta registro formal de safristas, fornecimento de EPIs, áreas de vivência na lavoura, transporte seguro e proibição absoluta de trabalho infantil ou análogo à escravidão.',
    practicalRequirement:
      'A conformidade com a NR-31 atende tanto à legislação brasileira quanto ao critério de "legalidade trabalhista" exigido pelo Regulamento EUDR e Fairtrade.',
  },
  {
    code: 'ePhyto & DU-E (Siscomex)',
    title: 'Certificação Fitossanitária Eletrônica e Despacho Aduaneiro',
    agency: 'MAPA / Receita Federal',
    summary:
      'O ePhyto transmite eletronicamente a conformidade fitossanitária (ausência de pragas quarentenárias) diretamente às autoridades europeias, vinculado à Declaração Única de Exportação (DU-E).',
    practicalRequirement:
      'Emitir LPCO e ePhyto antes da atracação do navio para evitar retenção do contêiner em Roterdã, Hamburgo ou Antuérpia.',
  },
];

export const EU_LAWS: LawCardItem[] = [
  {
    code: 'Regulamento (UE) 2023/1115 — EUDR',
    title: 'Café Livre de Desmatamento Pós-31/12/2020',
    agency: 'Comissão Europeia',
    summary:
      'Proíbe a entrada na UE de café oriundo de áreas desmatadas ou degradadas após 31 de dezembro de 2020. Exige Declaração de Devida Diligência (DDS) com geolocalização exata da lavoura.',
    practicalRequirement:
      'Polígono completo (GeoJSON) obrigatório para talhões > 4 ha; ponto único GPS permitido para talhões ≤ 4 ha. Prazos: 30/12/2026 (médias/grandes) e 30/06/2027 (micro/pequenas).',
  },
  {
    code: 'Regulamento (UE) 2023/915',
    title: 'Limites Máximos de Ocratoxina A (OTA)',
    agency: 'EFSA / União Europeia',
    summary:
      'Estabelece teto sanitário rigoroso para a micotoxina Ocratoxina A produzida por fungos durante secagem lenta ou armazenagem úmida: máx. 3,0 µg/kg em café torrado e 5,0 µg/kg em solúvel.',
    practicalRequirement:
      'Monitorar secagem em terreiro/secador para atingir 11–12% de umidade e realizar análises laboratoriais acreditadas ISO/IEC 17025 em lotes suscetíveis.',
  },
  {
    code: 'Regulamento (CE) nº 396/2005',
    title: 'Limites Máximos de Resíduos de Pesticidas (LMR)',
    agency: 'União Europeia',
    summary:
      'Define concentrações máximas permitidas (mg/kg) no grão verde importado. Moléculas não aprovadas na UE caem para o limite analítico padrão de 0,01 mg/kg.',
    practicalRequirement:
      'Banir moléculas críticas (Clorpirifós, Paraquat, Carbendazim) e respeitar períodos de carência estritos para triazóis e neonicotinoides.',
  },
  {
    code: 'Plataforma TRACES NT',
    title: 'Trade Control and Expert System & Número DDS',
    agency: 'DG SANTE / Alfândegas UE',
    summary:
      'Portal europeu que recebe as Declarações de Devida Diligência (DDS) do EUDR, os Certificados de Inspeção Orgânica (COI) e os certificados fitossanitários eletrônicos.',
    practicalRequirement:
      'Sem o número de referência DDS gerado no TRACES, o despachante europeu não consegue liberar a importação do café na alfândega.',
  },
];

export interface ComparisonRow {
  topic: string;
  brazilDomestic: string;
  europeanUnionExport: string;
  riskIfIgnored: string;
}

export const BR_VS_EU_COMPARISON: ComparisonRow[] = [
  {
    topic: 'Geolocalização por Talhão (EUDR)',
    brazilDomestic: 'Exigido apenas o perímetro geral no CAR; não há bloqueio comercial por talhão.',
    europeanUnionExport: 'Obrigatório GPS por parcela (polígono > 4 ha ou ponto ≤ 4 ha) com corte 31/12/2020.',
    riskIfIgnored: 'Bloqueio imediato na alfândega da UE e multas de até 4% do faturamento do importador.',
  },
  {
    topic: 'Ocratoxina A (Micotoxinas)',
    brazilDomestic: 'RDC ANVISA prevê 10 µg/kg para café torrado/solúvel (fiscalização amostral).',
    europeanUnionExport: 'Reg. UE 2023/915 reduz o teto para 3,0 µg/kg (torrado) e 5,0 µg/kg (solúvel).',
    riskIfIgnored: 'Rejeição ou destruição do lote no porto europeu e alerta no sistema RASFF.',
  },
  {
    topic: 'Resíduos de Defensivos (LMR)',
    brazilDomestic: 'Segue monografias da ANVISA (ex.: Clorpirifós/Tiametoxam com tetos mais altos).',
    europeanUnionExport: 'Reg. CE 396/2005 aplica LMR UE (0,01–0,10 mg/kg) com rastreio multirresíduo.',
    riskIfIgnored: 'Devolução do contêiner com custos de frete e demurrage ao exportador brasileiro.',
  },
  {
    topic: 'Certificação Orgânica',
    brazilDomestic: 'Selo SisOrg (Lei 10.831/2003) suficiente para venda nacional.',
    europeanUnionExport: 'Não há equivalência Brasil–UE: exige auditoria Reg. UE 2018/848 + COI no TRACES.',
    riskIfIgnored: 'Café perde o status orgânico na chegada e é nacionalizado como convencional.',
  },
  {
    topic: 'Documentação de Embarque',
    brazilDomestic: 'Nota Fiscal eletrônica (NF-e) e romaneio simples entre armazéns.',
    europeanUnionExport: 'DU-E Siscomex + LPCO + ePhyto + DDS TRACES + laudo COB/ISO 17025.',
    riskIfIgnored: 'Retenção aduaneira no Brasil ou no porto europeu de destino.',
  },
];

export interface VoluntaryStandardItem {
  name: string;
  focus: string;
  structure: string;
  marketBenefit: string;
}

export const VOLUNTARY_STANDARDS: VoluntaryStandardItem[] = [
  {
    name: '4C (Common Code for the Coffee Community)',
    focus: 'Sustentabilidade de base e rastreabilidade em larga escala',
    structure: 'Verificação periódica por unidade gerenciadora (grupos, fazendas ou cooperativas).',
    marketBenefit: 'Porta de entrada para grandes torrefações europeias e módulo adicional compatível com EUDR.',
  },
  {
    name: 'Rainforest Alliance',
    focus: 'Biodiversidade, conservação de ecossistemas e direitos trabalhistas',
    structure: 'Auditoria anual rigorosa com foco em agricultura regenerativa e gestão de propriedade.',
    marketBenefit: 'Alta demanda no varejo europeu e ferramenta integrada de mapeamento geoespacial para EUDR.',
  },
  {
    name: 'Fairtrade (Comércio Justo)',
    focus: 'Cooperativas de pequenos produtores (SPO), preço mínimo e prêmio social',
    structure: 'Auditoria independente FLOCERT com exigência de governança democrática e SCI.',
    marketBenefit: 'Piso garantido (US$ 1,80/lb lavado), +US$ 0,20/lb Prêmio Social e +US$ 0,30/lb Orgânico.',
  },
];

export const PROFILE_CHAPTER_TIPS: Record<
  ProducerProfileId,
  {
    c1: string;
    c2: string;
    c3: string;
    c4: string;
  }
> = {
  small: {
    c1: 'Mantenha o CAR da propriedade ativo e utilize o modelo simplificado de emissão de NF-e de produtor rural junto à sua cooperativa para compor a DU-E de exportação.',
    c2: 'Boa notícia para sua escala: se todos os seus talhões de café tiverem até 4 hectares, o EUDR permite informar apenas 1 ponto único de coordenada GPS por parcela, sem custo de levantamento topográfico complexo.',
    c3: 'Ao entregar café na cooperativa, nunca misture lotes secos em terreiro de chão com lotes de terreiro suspenso, evitando elevação de Ocratoxina A acima dos 3,0 µg/kg europeus.',
    c4: 'Para pequenos produtores, ingressar em uma cooperativa certificada Fairtrade SPO reduz drasticamente a taxa anual de auditoria e garante o piso de US$ 1,80/lb (lavado) + Prêmio Social.',
  },
  medium_large: {
    c1: 'Audite anualmente o cumprimento da NR-31 com registros de EPIs e safristas, além de solicitar laudos físicos COB e análises laboratoriais acreditadas ISO/IEC 17025 antes de fechar contrato FOB.',
    c2: 'Atenção redobrada: qualquer talhão acima de 4 hectares exige obrigatoriamente o polígono completo em GeoJSON (com pelo menos 4 vértices). Além disso, médias/grandes empresas devem cumprir o prazo de 30/12/2026.',
    c3: 'Implemente controle rigoroso de carência dos defensivos antes da derriça: o LMR europeu (Reg. CE 396/2005) costuma ser 5× a 10× mais restrito do que o limite brasileiro da ANVISA.',
    c4: 'Se você opera fazenda individual com mão de obra contratada, avalie Rainforest Alliance ou 4C (já que o Fairtrade para café é exclusivo de cooperativas SPO) e considere certificação orgânica UE 2018/848.',
  },
  cooperative: {
    c1: 'Centralize os recibos do CAR, documentos de NR-31 e ePhyto no Sistema de Controle Interno (SCI) para agilizar a emissão das DU-Es de exportação coletiva no Siscomex.',
    c2: 'Estruture um banco de dados geoespacial consolidando pontos (≤ 4 ha) e polígonos (> 4 ha) de 100% dos cooperados entregadores, garantindo segregação física para envio da DDS no portal TRACES.',
    c3: 'Crie lotes homogêneos por umidade (11–12%) e execute análises multirresíduo LMR e Ocratoxina A por amostragem de lote composto antes do estufamento do contêiner.',
    c4: 'Como cooperativa SPO, combine Fairtrade + Orgânico UE 2018/848 para somar US$ 0,30/lb de diferencial orgânico ao piso de US$ 1,80/lb e gerir o COI orgânico diretamente no TRACES.',
  },
};
