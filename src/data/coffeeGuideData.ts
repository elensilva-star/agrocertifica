import type { AuditCategoryId, AuditCriterion } from '../utils/auditLogic';

export interface TooltipDefinition {
  term: string;
  title: string;
  summary: string;
  technicalNote: string;
}

export const GLOSSARY_TOOLTIPS: Record<string, TooltipDefinition> = {
  floor_price: {
    term: 'Preço Mínimo Fair Trade',
    title: 'Fair Trade Minimum Price (Piso)',
    summary:
      'Valor mínimo garantido ao produtor cooperado no porto de embarque (FOB) para cobrir custos sustentáveis de produção.',
    technicalNote:
      'Se a cotação da Bolsa de NY ("C") cair abaixo de US$ 1,80/lb (Arábica Lavado), o comprador é obrigado contratualmente a pagar o piso.',
  },
  social_premium: {
    term: 'Prêmio Social',
    title: 'Fair Trade Premium (+US$ 0,20/lb)',
    summary:
      'Valor adicional pago acima do preço comercial do café, depositado em conta exclusiva gerida democraticamente pelos cooperados.',
    technicalNote:
      'Pelo regulamento Fairtrade International, no mínimo 25% (US$ 0,05/lb) deve ir para melhoria de produtividade e qualidade.',
  },
  organic_diff: {
    term: 'Diferencial Orgânico',
    title: 'Organic Differential (+US$ 0,30/lb)',
    summary:
      'Adicional obrigatório sobre o Preço Mínimo ou cotação de mercado para lotes com certificação orgânica válida (BR/NOP/EU).',
    technicalNote:
      'Cumulativo com o Prêmio Social de US$ 0,20/lb, elevando o piso efetivo de Arábica Lavado Orgânico para US$ 2,30/lb.',
  },
  fob: {
    term: 'FOB',
    title: 'Free On Board (Porto de Origem)',
    summary:
      'Modalidade logística em que o preço acordado cobre o café beneficiado, ensacado e entregue a bordo do navio no porto exportador.',
    technicalNote:
      'Os valores de referência da tabela Fair Trade para café verde são padronizados em base FOB.',
  },
  saca_60kg: {
    term: 'Saca 60 kg',
    title: 'Unidade Padrão Brasileira (132,28 lb)',
    summary:
      'Medida comercial oficial no Brasil equivalente a 60 quilogramas líquidos de café verde beneficiado.',
    technicalNote:
      'Para converter centavos/US$ por libra-peso (lb) para saca de 60 kg, multiplica-se por 132,2774.',
  },
  cob_defeitos: {
    term: 'COB / Defeitos',
    title: 'Classificação Oficial Brasileira',
    summary:
      'Sistema nacional (IN MAPA nº 8/2003) que avalia uma amostra de 300g contando defeitos intrínsecos e extrínsecos.',
    technicalNote:
      'Tipo 2 aceita até 4 defeitos; Tipo 3 até 12 defeitos; Tipo 6 até 86 defeitos na tabela de equivalência.',
  },
  umidade: {
    term: 'Umidade 11–12%',
    title: 'Teor de Umidade de Exportação',
    summary:
      'Faixa ideal de umidade do grão verde beneficiado para preservar atributos sensoriais e impedir proliferação de fungos (OTA).',
    technicalNote:
      'Acima de 12,5% há risco de branqueamento acelerado e Ocratoxina A; abaixo de 10% o grão fica quebradiço na torra.',
  },
  sca_score: {
    term: 'Pontuação SCA',
    title: 'Protocolo Sensorial Specialty Coffee Association',
    summary:
      'Escala técnica de 0 a 100 pontos aplicada por Q-Graders avaliando fragrância, acidez, corpo, doçura, uniformidade e finalização.',
    technicalNote:
      'Cafés com pontuação igual ou superior a 80,0 pontos são classificados oficialmente como Especiais.',
  },
  rastreabilidade: {
    term: 'Segregação Física',
    title: 'Rastreabilidade & Separação de Lote',
    summary:
      'Controle documental e físico que impede a mistura de café certificado Fair Trade com café convencional no armazém.',
    technicalNote:
      'Exige identificação por talhão/produtor, guia de entrada, romaneio de benefício e marcação de sacaria ou big bag.',
  },
  peneira: {
    term: 'Peneira 16+',
    title: 'Granulometria (Crivo de Classificação)',
    summary:
      'Tamanho dos grãos medido em frações de 1/64 de polegada. Peneira 16 acima retém grãos chatos maiores e mais uniformes.',
    technicalNote:
      'Lotes com peneira uniforme permitem transferência térmica homogênea na torrefação e alcançam melhores diferenciais.',
  },
  lmr: {
    term: 'LMR (Limite Máximo de Resíduos)',
    title: 'Limite Máximo de Resíduos em Grão Verde',
    summary:
      'Concentração máxima legal de resíduo de defensivo (em mg/kg ou ppm) permitida no café exportado pelo país comprador.',
    technicalNote:
      'A União Europeia adota limites mais restritos (muitas vezes 0,05 ou 0,10 mg/kg) que os da ANVISA no Brasil; respeite sempre a carência para exportação.',
  },
  pml: {
    term: 'PML (Lista Proibida)',
    title: 'Fairtrade Prohibited Materials List',
    summary:
      'Lista oficial da Fairtrade International de princípios ativos banidos em qualquer propriedade certificada.',
    technicalNote:
      'A presença de moléculas da Lista Vermelha (ex.: Paraquat ou Clorpirifós) em estoque ou aplicação gera não conformidade crítica.',
  },
  sci: {
    term: 'SCI (Controle Interno)',
    title: 'Sistema de Controle Interno da Cooperativa',
    summary:
      'Equipe e protocolo próprio da cooperativa que inspeciona 100% dos produtores associados antes da auditoria externa por amostragem.',
    technicalNote:
      'Reduz o custo da auditoria FLOCERT ao permitir inspeção amostral baseada na raiz quadrada do número de sócios.',
  },
  flocert: {
    term: 'FLOCERT',
    title: 'Organismo Certificador Independente Fairtrade',
    summary:
      'Entidade internacional acreditada (ISO 17065) responsável por auditar cooperativas, exportadores e compradores Fair Trade.',
    technicalNote:
      'A certificação inclui auditoria documental e visitas de campo para emissão da Permissão para Comércio.',
  },
  eudr: {
    term: 'EUDR (Reg. UE 2023/1115)',
    title: 'Regulamento Europeu de Produtos Livres de Desmatamento',
    summary:
      'Lei da União Europeia que exige comprovação geolocalizada de que o café não foi produzido em áreas desmatadas após 31 de dezembro de 2020.',
    technicalNote:
      'Talhões > 4 ha exigem polígono completo (GeoJSON); talhões ≤ 4 ha podem usar ponto GPS único. Prazos: 30/12/2026 (médias/grandes) e 30/06/2027 (micro/pequenas).',
  },
  car: {
    term: 'CAR',
    title: 'Cadastro Ambiental Rural (Lei 12.651/2012)',
    summary:
      'Registro eletrônico obrigatório de imóveis rurais no Brasil contendo o perímetro da fazenda, APPs e Reserva Legal.',
    technicalNote:
      'Embora não substitua os polígonos por talhão de café exigidos pelo EUDR, o CAR é peça-chave para comprovar legalidade fundiária.',
  },
  ephyto: {
    term: 'ePhyto',
    title: 'Certificado Fitossanitário Eletrônico (MAPA / IPPC)',
    summary:
      'Documento digital emitido pelo MAPA que atesta que o lote de café verde está livre de pragas quarentenárias exigidas pela UE.',
    technicalNote:
      'Transmitido eletronicamente para agilizar a inspeção fitossanitária na entrada dos portos europeus.',
  },
  due: {
    term: 'DU-E (Siscomex)',
    title: 'Declaração Única de Exportação',
    summary:
      'Documento eletrônico brasileiro que unifica o despacho aduaneiro, fiscal (NF-e) e administrativo (LPCO) na exportação de café.',
    technicalNote:
      'Substituiu o antigo Registro de Exportação (RE) e vincula o embarque diretamente ao porto de destino.',
  },
  traces: {
    term: 'Sistema TRACES',
    title: 'Trade Control and Expert System (Comissão Europeia)',
    summary:
      'Plataforma digital europeia onde são registradas as Declarações de Devida Diligência (DDS) do EUDR e os Certificados de Inspeção Orgânica (COI).',
    technicalNote:
      'O número de referência DDS gerado no TRACES deve constar na declaração aduaneira de importação na Europa.',
  },
  ota: {
    term: 'Ocratoxina A (OTA)',
    title: 'Micotoxina Fúngica (Reg. UE 2023/915)',
    summary:
      'Toxina produzida por fungos em grãos mal secos ou armazenados com excesso de umidade, severamente controlada na Europa.',
    technicalNote:
      'O Regulamento UE 2023/915 fixa o limite em 3,0 µg/kg para café torrado e 5,0 µg/kg para café solúvel.',
  },
  coi: {
    term: 'COI',
    title: 'Certificate of Inspection (Certificado de Inspeção Orgânica)',
    summary:
      'Documento obrigatório emitido via sistema TRACES para cada lote de café orgânico exportado para a União Europeia.',
    technicalNote:
      'Deve ser validado pela certificadora acreditada antes que a mercadoria deixe o Brasil.',
  },
  sisorg: {
    term: 'SisOrg (Lei 10.831/2003)',
    title: 'Sistema Brasileiro de Avaliação da Conformidade Orgânica',
    summary:
      'Arcabouço legal brasileiro que regula o selo Produto Orgânico Brasil para comercialização em território nacional.',
    technicalNote:
      'Por não haver acordo de equivalência Brasil–UE, o selo SisOrg não basta para exportar à Europa como orgânico; exige certificação Reg. UE 2018/848.',
  },
};

export interface PillarItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  keyRules: string[];
  auditFocus: string;
  tooltipKey: keyof typeof GLOSSARY_TOOLTIPS;
}

export const FAIR_TRADE_PILLARS: PillarItem[] = [
  {
    id: 'economic',
    index: '01',
    title: 'Pilar Econômico & Preço Justo',
    subtitle: 'Proteção contra volatilidade da Bolsa de NY',
    summary:
      'Assegura que o produtor não venda abaixo do custo sustentável em ciclos de baixa e garante capital coletivo para modernização da cooperativa.',
    keyRules: [
      'Aplicação automática do Preço Mínimo Fair Trade (US$ 1,80/lb Lavado | US$ 1,75/lb Natural).',
      'Repasse integral do Prêmio Social de US$ 0,20/lb à organização de produtores.',
      'Pré-financiamento de até 60% do valor do contrato quando solicitado pela cooperativa.',
    ],
    auditFocus: 'Contratos de exportação FOB, notas fiscais de liquidação ao cooperado e ata do plano de uso do Prêmio.',
    tooltipKey: 'floor_price',
  },
  {
    id: 'governance',
    index: '02',
    title: 'Governança Democrática & Trabalho',
    subtitle: 'Decisão coletiva e trabalho decente no campo',
    summary:
      'Organizações de pequenos produtores (SPO) devem ser administradas pelos próprios agricultores com transparência financeira e conformidade trabalhista.',
    keyRules: [
      'Assembleia Geral anual soberana para aprovar o Plano de Desenvolvimento Fairtrade.',
      'Tolerância zero a trabalho infantil, trabalho análogo à escravidão e discriminação.',
      'Uso obrigatório de EPIs na aplicação de defensivos e cumprimento da NR-31.',
    ],
    auditFocus: 'Estatuto social, atas assinadas da assembleia, fichas de entrega de EPI e registros de eSocial/safristas.',
    tooltipKey: 'social_premium',
  },
  {
    id: 'environment',
    index: '03',
    title: 'Manejo Ambiental & Proteção Hídrica',
    subtitle: 'Conservação do solo e banimento de moléculas proibidas',
    summary:
      'Preserva a biodiversidade das áreas cafeeiras, protege nascentes e restringe ingredientes ativos de alta toxicidade listados pela Fairtrade.',
    keyRules: [
      'Proibição rigorosa da Lista de Materiais Proibidos (PML - Red List) sem exceções.',
      'Tratamento de águas residuárias do despolpamento antes de retorno ao meio ambiente.',
      'Preservação de Áreas de Preservação Permanente (APP) e ausência de desmatamento pós-2014.',
    ],
    auditFocus: 'Receituário agronômico, inventário de estoque de defensivos, CAR (Cadastro Ambiental Rural) e outorga hídrica.',
    tooltipKey: 'organic_diff',
  },
  {
    id: 'traceability',
    index: '04',
    title: 'Rastreabilidade & Qualidade Física',
    subtitle: 'Do talhão certificado ao contêiner de exportação',
    summary:
      'Garante integridade física do grão desde a colheita até o embarque, protegendo a reputação da cooperativa perante importadores e torradores.',
    keyRules: [
      'Identificação única de lote certificado em moegas, tulhas, máquinas de benefício e sacarias.',
      'Controle rigoroso de umidade entre 11,0% e 12,0% para evitar Ocratoxina A.',
      'Conciliação de balanço de massa (entradas certificadas vs. vendas Fair Trade).',
    ],
    auditFocus: 'Romaneios de entrada, laudos de umidade/COB, fichas de rastreabilidade e inventário mensal de estoque.',
    tooltipKey: 'rastreabilidade',
  },
];

export const AUDIT_CATEGORIES: { id: AuditCategoryId; label: string }[] = [
  { id: 'eudr_land', label: 'Documentação Fundiária / GPS EUDR' },
  { id: 'agronomy_lmr', label: 'Manejo Agronômico / LMR' },
  { id: 'postharvest_ota', label: 'Pós-Colheita / Ocratoxina A' },
  { id: 'labor_nr31', label: 'Segurança do Trabalho NR-31' },
];

export const AUDIT_CRITERIA: AuditCriterion[] = [
  // Pilar 1: Documentação Fundiária / GPS EUDR
  {
    id: 'eudr-1',
    category: 'eudr_land',
    title: 'Geolocalização GPS por talhão (Ponto ≤ 4 ha / Polígono > 4 ha)',
    severity: 'critical',
    requirement:
      'Mapeamento georreferenciado (WGS 84) de todos os talhões de café: ponto único de GPS para áreas até 4 ha ou polígono GeoJSON fechado para parcelas acima de 4 ha.',
    evidenceExample: 'Arquivo GeoJSON/KML validado por talhão e vinculado à matrícula do imóvel.',
    tooltipTerm: 'EUDR (Reg. UE 2023/1115)',
    tooltipText: GLOSSARY_TOOLTIPS.eudr.summary,
  },
  {
    id: 'eudr-2',
    category: 'eudr_land',
    title: 'Comprovação de Desmatamento Zero pós-31/12/2020 e CAR Ativo',
    severity: 'critical',
    requirement:
      'Cadastro Ambiental Rural (CAR) regularizado, APPs e Reserva Legal preservadas, e prova documental/satélite de que a lavoura é anterior à data de corte 31/12/2020.',
    evidenceExample: 'Recibo oficial do CAR no SICAR e laudo histórico de cobertura do solo (2020–atual).',
    tooltipTerm: 'CAR',
    tooltipText: GLOSSARY_TOOLTIPS.car.summary,
  },
  {
    id: 'eudr-3',
    category: 'eudr_land',
    title: 'Pacote Aduaneiro DU-E (Siscomex), ePhyto e Número DDS TRACES',
    severity: 'major',
    requirement:
      'Integração pré-embarque entre nota fiscal de origem, LPCO, certificado fitossanitário eletrônico (ePhyto) e referência DDS gerada no portal europeu TRACES.',
    evidenceExample: 'Extrato da DU-E vinculada, ePhyto emitido pelo MAPA e número DDS do importador.',
    tooltipTerm: 'Sistema TRACES',
    tooltipText: GLOSSARY_TOOLTIPS.traces.summary,
  },

  // Pilar 2: Manejo Agronômico / LMR
  {
    id: 'agro-1',
    category: 'agronomy_lmr',
    title: 'Banimento de Moléculas Proibidas na UE e Lista PML',
    severity: 'critical',
    requirement:
      'Ausência absoluta em campo e no depósito de princípios ativos banidos na União Europeia ou na Lista Vermelha Fairtrade (Clorpirifós, Carbendazim, Epoxiconazol, Paraquat).',
    evidenceExample: 'Inventário atualizado do depósito de defensivos e notas fiscais das últimas duas safras.',
    tooltipTerm: 'PML (Lista Proibida)',
    tooltipText: GLOSSARY_TOOLTIPS.pml.summary,
  },
  {
    id: 'agro-2',
    category: 'agronomy_lmr',
    title: 'Receituário Agronômico e Respeito à Carência (LMR Europeu)',
    severity: 'critical',
    requirement:
      'Caderno de campo registrando dose, data de aplicação e intervalo de segurança ajustado aos limites máximos de resíduos (Reg. CE 396/2005), geralmente inferiores aos da ANVISA.',
    evidenceExample: 'Caderno de campo assinado, receituários agronômicos e laudo multirresíduo ISO 17025.',
    tooltipTerm: 'LMR (Limite Máximo de Resíduos)',
    tooltipText: GLOSSARY_TOOLTIPS.lmr.summary,
  },
  {
    id: 'agro-3',
    category: 'agronomy_lmr',
    title: 'Depósito trancado, tríplice lavagem e devolução de embalagens (inpEV)',
    severity: 'major',
    requirement:
      'Armazenamento ventilado, impermeabilizado e trancado para agroquímicos, com devolução comprovada de embalagens vazias em posto credenciado.',
    evidenceExample: 'Recibos de devolução de embalagens vazias e croqui de contenção do depósito.',
  },

  // Pilar 3: Pós-Colheita / Ocratoxina A
  {
    id: 'pos-1',
    category: 'postharvest_ota',
    title: 'Secagem controlada e Umidade de Exportação (11,0% – 12,0%)',
    severity: 'critical',
    requirement:
      'Evitar secagem direta em chão de terra ou camadas espessas sem revolvimento, mantendo umidade final entre 11,0% e 12,0% para impedir fungos produtores de Ocratoxina A (≤ 3,0 µg/kg UE).',
    evidenceExample: 'Planilha diária de secagem, aferição de umidade calibrada e laudo laboratorial OTA.',
    tooltipTerm: 'Ocratoxina A (OTA)',
    tooltipText: GLOSSARY_TOOLTIPS.ota.summary,
  },
  {
    id: 'pos-2',
    category: 'postharvest_ota',
    title: 'Segregação Física de Lotes (Terreiro, Secador, Tulhas e Sacaria)',
    severity: 'critical',
    requirement:
      'Separação visual e documental rigorosa impedindo mistura entre lotes pré-2020/certificados e lotes convencionais ou em conversão orgânica.',
    evidenceExample: 'Placas de identificação em tulhas, romaneios de entrada e registro de limpeza de máquinas.',
    tooltipTerm: 'Segregação Física',
    tooltipText: GLOSSARY_TOOLTIPS.rastreabilidade.summary,
  },
  {
    id: 'pos-3',
    category: 'postharvest_ota',
    title: 'Classificação Física COB (IN MAPA 8/2003) e Higienização de Armazém',
    severity: 'recommended',
    requirement:
      'Classificação em amostra de 300 g atendendo ao tipo contratado (COB Tipo 2/3 a 3/4), estrados limpos longe de umidade e controle preventivo de pragas de grãos armazenados.',
    evidenceExample: 'Laudo de classificador oficial e registro de inspeção de limpeza do armazém.',
    tooltipTerm: 'COB / Defeitos',
    tooltipText: GLOSSARY_TOOLTIPS.cob_defeitos.summary,
  },

  // Pilar 4: Segurança do Trabalho NR-31
  {
    id: 'nr31-1',
    category: 'labor_nr31',
    title: 'Registro Formal de Safristas e Proibição de Trabalho Infantil/Análogo',
    severity: 'critical',
    requirement:
      'Contratação regular via eSocial/CTPS com conferência documental de idade e observância integral dos direitos trabalhistas (requisito de legalidade do EUDR e Fairtrade).',
    evidenceExample: 'Folha de pagamento, comprovantes do eSocial e política trabalhista assinada.',
  },
  {
    id: 'nr31-2',
    category: 'labor_nr31',
    title: 'Fornecimento de EPIs, Treinamento de Aplicação e Exames (PCMSO/PGRTR)',
    severity: 'critical',
    requirement:
      'Entrega gratuita e reposição de EPIs adequados aos aplicadores e colhedores, treinamento anual de defensivos e cumprimento do PGRTR conforme NR-31.',
    evidenceExample: 'Fichas individuais de EPI assinadas, certificados de capacitação e ASOs.',
  },
  {
    id: 'nr31-3',
    category: 'labor_nr31',
    title: 'Áreas de Vivência, Água Potável e Transporte Rural Seguro na Lavoura',
    severity: 'major',
    requirement:
      'Disponibilização de abrigo contra sol/chuva, sanitários adequados nas frentes de colheita, água potável fresca e veículos regularizados para deslocamento.',
    evidenceExample: 'Checklist fotográfico pré-safra das frentes de colheita e documentação dos veículos.',
  },
];

export interface ProcessingMethod {
  id: string;
  name: string;
  ftCategory: string;
  floorPriceUsd: string;
  waterDemand: string;
  dryingTarget: string;
  sensoryProfile: string;
  fieldRisk: string;
}

export const PROCESSING_METHODS: ProcessingMethod[] = [
  {
    id: 'washed',
    name: 'Cereja Descascado / Lavado (Via Úmida)',
    ftCategory: 'Arábica Lavado',
    floorPriceUsd: 'US$ 1,80 / lb',
    waterDemand: 'Moderada a Alta (reuso recomendado)',
    dryingTarget: '11,0% – 11,8% (8 a 14 dias)',
    sensoryProfile: 'Acidez cítrica brilhante, xícara limpa, alta uniformidade.',
    fieldRisk: 'Sobre-fermentação no tanque se atrasar a lavagem; exige gestão de efluentes.',
  },
  {
    id: 'natural',
    name: 'Natural (Via Seca Integral)',
    ftCategory: 'Arábica Natural',
    floorPriceUsd: 'US$ 1,75 / lb',
    waterDemand: 'Mínima (apenas lavador separador)',
    dryingTarget: '11,2% – 12,0% (14 a 22 dias)',
    sensoryProfile: 'Corpo licoroso, doçura elevada, notas de frutas maduras e chocolate.',
    fieldRisk: 'Risco de ardidos e mofo (OTA) se camada no terreiro exceder 3 cm sem revolvimento.',
  },
  {
    id: 'honey',
    name: 'Cereja Descascado sem Desmucilagem (Honey)',
    ftCategory: 'Arábica Lavado / Especial',
    floorPriceUsd: 'US$ 1,80 / lb*',
    waterDemand: 'Baixa (despolpamento a seco)',
    dryingTarget: '11,0% – 11,5% (12 a 18 dias)',
    sensoryProfile: 'Equilíbrio entre doçura caramelizada e acidez limpa.',
    fieldRisk: 'Aderência de mucilagem em terreiros suspensos exige mexedura frequente nas primeiras 72h.',
  },
  {
    id: 'conilon',
    name: 'Conilon / Robusta Selecionado',
    ftCategory: 'Robusta',
    floorPriceUsd: 'US$ 1,20 / lb',
    waterDemand: 'Baixa a Moderada',
    dryingTarget: '11,5% – 12,5% (10 a 16 dias)',
    sensoryProfile: 'Corpo denso, notas de cacau amargo e castanhas; alta cafeína.',
    fieldRisk: 'Colheita precoce com excesso de grãos verdes eleva adstringência e defeitos COB.',
  },
];

export interface CobDefectRow {
  typeLabel: string;
  maxDefects300g: number;
  exportGrade: string;
  typicalScreen: string;
  marketNote: string;
}

export const COB_DEFECTS_TABLE: CobDefectRow[] = [
  {
    typeLabel: 'Tipo 2',
    maxDefects300g: 4,
    exportGrade: 'Especial / Micro-lote',
    typicalScreen: 'Peneira 16 acima (Strict Soft)',
    marketNote: 'Padrão exigido para diferenciais de qualidade ≥ 84 pts SCA.',
  },
  {
    typeLabel: 'Tipo 2/3 (NY 2/3)',
    maxDefects300g: 8,
    exportGrade: 'Exportação Premium',
    typicalScreen: 'Peneira 16/17/18',
    marketNote: 'Referência padrão de contratos Fair Trade Arábica brasileiro.',
  },
  {
    typeLabel: 'Tipo 3/4',
    maxDefects300g: 19,
    exportGrade: 'Exportação Standard',
    typicalScreen: 'Peneira 15/16',
    marketNote: 'Aceito na maioria dos embarques comerciais Fair Trade FOB.',
  },
  {
    typeLabel: 'Tipo 4/5',
    maxDefects300g: 36,
    exportGrade: 'Comercial / Bica Corrida Limpa',
    typicalScreen: 'Peneira 14 acima',
    marketNote: 'Pode sofrer deságio se houver defeitos graves (preto, ardido, broca).',
  },
  {
    typeLabel: 'Tipo 6 (Base)',
    maxDefects300g: 86,
    exportGrade: 'Limite mínimo exportável',
    typicalScreen: 'Peneira 13/14',
    marketNote: 'Limite operacional; exige rebenefício eletrônico para mercados especiais.',
  },
];

export interface ScaAttributeRow {
  attribute: string;
  weight: string;
  targetSpecialty: string;
  whatGradersCheck: string;
}

export const SCA_ATTRIBUTES_TABLE: ScaAttributeRow[] = [
  {
    attribute: 'Fragrância & Aroma',
    weight: '10 pts',
    targetSpecialty: '≥ 7,75 pts',
    whatGradersCheck: 'Intensidade e limpeza do pó seco e da infusão na quebra da crosta.',
  },
  {
    attribute: 'Sabor & Finalização',
    weight: '20 pts (10+10)',
    targetSpecialty: '≥ 7,75 pts cada',
    whatGradersCheck: 'Complexidade de notas sensoriais e persistência agradável pós-gole.',
  },
  {
    attribute: 'Acidez & Corpo',
    weight: '20 pts (10+10)',
    targetSpecialty: '≥ 7,50 pts cada',
    whatGradersCheck: 'Vivacidade cítrica/málica equilibrada (não avinagrada) e textura tátil.',
  },
  {
    attribute: 'Doçura, Uniformidade & Xícara Limpa',
    weight: '30 pts (10×3)',
    targetSpecialty: '10,0 pts (5 xícaras limpas)',
    whatGradersCheck: 'Ausência de defeitos sensoriais (riado, fermentado, mofo) nas 5 xícaras.',
  },
  {
    attribute: 'Equilíbrio & Nota Geral',
    weight: '20 pts (10+10)',
    targetSpecialty: '≥ 7,75 pts cada',
    whatGradersCheck: 'Harmonia estrutural e impressão holística do avaliador Q-Grader.',
  },
];

export type PesticideStatus = 'prohibited' | 'restricted' | 'permitted';

export interface PesticideLmrItem {
  id: string;
  activeIngredient: string;
  targetClass: string;
  fairtradeStatus: PesticideStatus;
  statusLabel: string;
  lmrBrAnvisa: string;
  lmrUeExport: string;
  safetyInterval: string;
  fieldGuidance: string;
}

export const PESTICIDE_LMR_LIST: PesticideLmrItem[] = [
  {
    id: 'clorpirifos',
    activeIngredient: 'Clorpirifós',
    targetClass: 'Inseticida Organofosforado',
    fairtradeStatus: 'prohibited',
    statusLabel: 'Proibido na UE - Risco de Bloqueio na Alfândega',
    lmrBrAnvisa: '0,05 mg/kg',
    lmrUeExport: '0,01 mg/kg (LOQ)',
    safetyInterval: 'Uso proibido para exportação UE',
    fieldGuidance:
      'Não aprovado na UE e vetado pela Lista PML Fairtrade. Qualquer traço acima de 0,01 mg/kg causa retenção ou devolução do contêiner.',
  },
  {
    id: 'carbendazim',
    activeIngredient: 'Carbendazim',
    targetClass: 'Fungicida Benzimidazol',
    fairtradeStatus: 'prohibited',
    statusLabel: 'Proibido na UE - Risco de Bloqueio na Alfândega',
    lmrBrAnvisa: 'Banido (ANVISA 2022)',
    lmrUeExport: '0,01–0,10 mg/kg (Banido)',
    safetyInterval: 'Uso proibido no Brasil e UE',
    fieldGuidance:
      'Banido pela ANVISA e não autorizado na União Europeia. Retirar imediatamente de depósitos e substituir por manejo integrado.',
  },
  {
    id: 'epoxiconazol',
    activeIngredient: 'Epoxiconazol',
    targetClass: 'Fungicida Triazol (Ferrugem)',
    fairtradeStatus: 'prohibited',
    statusLabel: 'Proibido na UE - Risco de Bloqueio na Alfândega',
    lmrBrAnvisa: '0,20 mg/kg',
    lmrUeExport: '0,01 mg/kg (Não renovado)',
    safetyInterval: 'Evitar em lotes destinados à UE',
    fieldGuidance:
      'Registro não renovado na União Europeia por critérios toxicológicos. Uso tardio no Brasil pode inviabilizar aprovação multirresíduo europeia.',
  },
  {
    id: 'tiametoxam',
    activeIngredient: 'Tiametoxam',
    targetClass: 'Inseticida Neonicotinoide (Bicho-mineiro/Cigarra)',
    fairtradeStatus: 'prohibited',
    statusLabel: 'Proibido na UE - Risco de Bloqueio na Alfândega',
    lmrBrAnvisa: '0,50 mg/kg',
    lmrUeExport: '0,01–0,05 mg/kg (Restrição crítica)',
    safetyInterval: 'Evitar / Substituir (risco polinizadores e LMR)',
    fieldGuidance:
      'Neonicotinoide banido em campo aberto na UE e com redução severa de tolerância de importação; alto risco de reprovação em lotes Fairtrade e Rainforest.',
  },
  {
    id: 'imidacloprido',
    activeIngredient: 'Imidacloprido',
    targetClass: 'Inseticida Neonicotinoide (Solo/Foliar)',
    fairtradeStatus: 'prohibited',
    statusLabel: 'Proibido na UE - Risco de Bloqueio na Alfândega',
    lmrBrAnvisa: '0,50 mg/kg',
    lmrUeExport: '0,01 mg/kg (LOQ UE)',
    safetyInterval: 'Evitar em cafezais exportadores para a UE',
    fieldGuidance:
      'Autorização revogada na União Europeia com LMR reduzido ao limite analítico de detecção (0,01 mg/kg). Substituir por controle biológico ou alternativas MIP.',
  },
  {
    id: 'glifosato',
    activeIngredient: 'Glifosato',
    targetClass: 'Herbicida Sistêmico (Manejo de Mato)',
    fairtradeStatus: 'restricted',
    statusLabel: 'Restrição Severa / LMR Baixo - Atenção à Carência',
    lmrBrAnvisa: '1,00 mg/kg',
    lmrUeExport: '0,10 mg/kg',
    safetyInterval: '15–30 dias (aplicação estritamente dirigida)',
    fieldGuidance:
      'LMR europeu é 10x menor que o brasileiro. Aplicar exclusivamente dirigido nas entrelinhas evitando contato com saia do cafeeiro ou grãos caídos.',
  },
  {
    id: 'ciproconazol',
    activeIngredient: 'Ciproconazol',
    targetClass: 'Fungicida Triazol (Ferrugem / Cercosporiose)',
    fairtradeStatus: 'restricted',
    statusLabel: 'Restrição Severa / LMR Baixo - Atenção à Carência',
    lmrBrAnvisa: '0,10 mg/kg',
    lmrUeExport: '0,05–0,10 mg/kg (Sob revisão UE)',
    safetyInterval: '30–45 dias antes da colheita',
    fieldGuidance:
      'Exige atenção redobrada em selos como Rainforest/Fairtrade e controle rigoroso de carência antes da derriça para não deixar resíduo no grão.',
  },
  {
    id: 'mancozebe',
    activeIngredient: 'Mancozebe',
    targetClass: 'Fungicida Ditiocarbamato (Protetor)',
    fairtradeStatus: 'restricted',
    statusLabel: 'Restrição Severa / LMR Baixo - Atenção à Carência',
    lmrBrAnvisa: '0,50 mg/kg',
    lmrUeExport: '0,05 mg/kg (CS2)',
    safetyInterval: '30 dias (não aplicar próximo à maturação)',
    fieldGuidance:
      'Molécula não renovada na UE e monitorada em exames de ditiocarbamatos (CS2). Evitar aplicações próximas à colheita e priorizar cúpricos.',
  },
  {
    id: 'flutriafol',
    activeIngredient: 'Flutriafol',
    targetClass: 'Fungicida Triazol',
    fairtradeStatus: 'restricted',
    statusLabel: 'Restrição Severa / LMR Baixo - Atenção à Carência',
    lmrBrAnvisa: '0,50 mg/kg',
    lmrUeExport: '0,15 mg/kg',
    safetyInterval: '30 dias antes da derriça',
    fieldGuidance:
      'LMR europeu inferior ao limite ANVISA. Não realizar aplicações tardias após início da granação sem acompanhamento do agrônomo.',
  },
  {
    id: 'cipermetrina',
    activeIngredient: 'Cipermetrina',
    targetClass: 'Inseticida Piretroide',
    fairtradeStatus: 'restricted',
    statusLabel: 'Restrição Severa / LMR Baixo - Atenção à Carência',
    lmrBrAnvisa: '0,50 mg/kg',
    lmrUeExport: '0,05 mg/kg',
    safetyInterval: '14–30 dias (atenção à lista Amber)',
    fieldGuidance:
      'LMR europeu 10x menor que o padrão brasileiro. Evitar uso indiscriminado em pré-colheita devido ao impacto sobre insetos benéficos.',
  },
  {
    id: 'lambda-cialotrina',
    activeIngredient: 'Lambda-cialotrina',
    targetClass: 'Inseticida Piretroide',
    fairtradeStatus: 'restricted',
    statusLabel: 'Restrição Severa / LMR Baixo - Atenção à Carência',
    lmrBrAnvisa: '0,20 mg/kg',
    lmrUeExport: '0,05 mg/kg',
    safetyInterval: '21–30 dias (carência ampliada exportação)',
    fieldGuidance:
      'Permitido na UE com limite estreito (0,05 mg/kg). Cumprir rigorosamente o intervalo pré-colheita e preferir rotação MIP.',
  },
  {
    id: 'azoxistrobina',
    activeIngredient: 'Azoxistrobina',
    targetClass: 'Fungicida Estrobilurina',
    fairtradeStatus: 'permitted',
    statusLabel: 'Permitido na UE - Respeitar LMR',
    lmrBrAnvisa: '0,05 mg/kg',
    lmrUeExport: '0,05 mg/kg',
    safetyInterval: '30 dias',
    fieldGuidance:
      'LMR alinhado entre Brasil e União Europeia (0,05 mg/kg). Respeitar dose de bula, receituário agronômico e intervalo de carência.',
  },
  {
    id: 'piraclostrobina',
    activeIngredient: 'Piraclostrobina',
    targetClass: 'Fungicida Estrobilurina',
    fairtradeStatus: 'permitted',
    statusLabel: 'Permitido na UE - Respeitar LMR',
    lmrBrAnvisa: '0,30 mg/kg',
    lmrUeExport: '0,30 mg/kg',
    safetyInterval: '45 dias',
    fieldGuidance:
      'Amplamente aceito no comércio europeu com LMR harmonizado (0,30 mg/kg), desde que respeitada a carência de 45 dias antes da colheita.',
  },
  {
    id: 'oxido-cuproso',
    activeIngredient: 'Óxido Cuproso',
    targetClass: 'Fungicida Cúprico Protetor',
    fairtradeStatus: 'permitted',
    statusLabel: 'Permitido na UE - Respeitar LMR',
    lmrBrAnvisa: 'Isento / Limite Técnico',
    lmrUeExport: '20,0 mg/kg (teto 4–6 kg Cu/ha·ano)',
    safetyInterval: '7 dias',
    fieldGuidance:
      'Autorizado inclusive na cafeicultura orgânica (Reg. UE 2018/848) respeitando o limite anual de cobre metálico acumulado por hectare.',
  },
  {
    id: 'spinosad',
    activeIngredient: 'Spinosad',
    targetClass: 'Inseticida Biológico / Espinosina',
    fairtradeStatus: 'permitted',
    statusLabel: 'Permitido na UE - Respeitar LMR',
    lmrBrAnvisa: '0,05 mg/kg',
    lmrUeExport: '0,02 mg/kg (ou isenção MIP)',
    safetyInterval: '7 dias',
    fieldGuidance:
      'Inseticida de origem biológica compatível com programas MIP e aceito sob regras específicas em certificação orgânica (evitar aplicação na florada).',
  },
];

export interface OfficialSourceItem {
  id: string;
  institution: string;
  documentTitle: string;
  codeOrYear: string;
  scope: string;
  description: string;
  url: string;
  linkLabel: string;
}

export const OFFICIAL_SOURCES: OfficialSourceItem[] = [
  {
    id: 'fairtrade-std',
    institution: 'Fairtrade International',
    documentTitle: 'Fairtrade Standard for Small-scale Producer Organizations (SPO) & Coffee Price Table',
    codeOrYear: 'Atualização 2023/2026',
    scope: 'Norma Internacional · Preço Mínimo & Prêmio',
    description:
      'Define o piso de US$ 1,80/lb para Arábica Lavado, US$ 1,75/lb para Natural, Prêmio Social de US$ 0,20/lb (mín. 25% em qualidade) e Diferencial Orgânico de US$ 0,30/lb.',
    url: 'https://www.fairtrade.net/standard/spo',
    linkLabel: 'Acessar Fairtrade Standards',
  },
  {
    id: 'flocert',
    institution: 'FLOCERT',
    documentTitle: 'Guia de Certificação, Auditoria Independente e Tabela de Taxas SPO',
    codeOrYear: 'ISO/IEC 17065',
    scope: 'Auditoria & Conformidade',
    description:
      'Manual de procedimentos para inscrição de cooperativas, implantação de Sistema de Controle Interno (SCI), cálculo de taxas anuais e resolução de não conformidades.',
    url: 'https://www.flocert.net/solutions/fairtrade/',
    linkLabel: 'Consultar Portal FLOCERT',
  },
  {
    id: 'fairtrade-pml',
    institution: 'Fairtrade International',
    documentTitle: 'Hazardous Materials List (HML / Prohibited Materials List)',
    codeOrYear: 'Red & Amber Lists',
    scope: 'Defensivos & Segurança Química',
    description:
      'Relação oficial de ingredientes ativos banidos (Lista Vermelha) e sob restrição/monitoramento (Lista Âmbar) aplicável a todas as lavouras certificadas.',
    url: 'https://www.fairtrade.net/standard/hml',
    linkLabel: 'Ver Lista Oficial HML/PML',
  },
  {
    id: 'cecafe',
    institution: 'Cecafé — Conselho dos Exportadores de Café do Brasil',
    documentTitle: 'Relatórios Mensais de Exportação, Qualidade e Sustentabilidade Cafeeira',
    codeOrYear: 'Série Histórica 2024–2026',
    scope: 'Exportação FOB & Mercado Brasileiro',
    description:
      'Estatísticas de embarques brasileiros em sacas de 60 kg, diferenciais de cafés sustentáveis/certificados e boas práticas de conformidade socioambiental.',
    url: 'https://www.cecafe.com.br/',
    linkLabel: 'Visitar Portal Cecafé',
  },
  {
    id: 'mapa-cob',
    institution: 'MAPA — Ministério da Agricultura e Pecuária',
    documentTitle: 'Instrução Normativa nº 8/2003 — Regulamento Técnico do Café Beneficiado Grão Cru',
    codeOrYear: 'IN MAPA 08/2003',
    scope: 'Classificação Física COB & Umidade',
    description:
      'Estabelece a tabela oficial brasileira de equivalência de defeitos em amostra de 300g (Tipos 2 a 8), peneiras e limite máximo de umidade para comercialização.',
    url: 'https://www.gov.br/agricultura/pt-br',
    linkLabel: 'Consultar Normas MAPA',
  },
  {
    id: 'embrapa-anvisa',
    institution: 'Embrapa Café & ANVISA / EU Pesticides Database',
    documentTitle: 'Consórcio Pesquisa Café e Monografias de Limites Máximos de Resíduos (LMR)',
    codeOrYear: 'Referência LMR BR/UE',
    scope: 'Agronomia & Resíduos de Exportação',
    description:
      'Base técnica para Manejo Integrado de Pragas (MIP), pós-colheita sustentável e comparação de Limites Máximos de Resíduos exigidos pelo mercado europeu e nacional.',
    url: 'https://www.embrapa.br/cafe',
    linkLabel: 'Acessar Embrapa Café',
  },
];

