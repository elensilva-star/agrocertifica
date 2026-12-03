import type { Locale } from './translations';

export interface SimDiagnosticLocaleText {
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
  geoSmall: string;
  geoLarge: string;
  alerts: {
    eudrBlockTitle: string;
    eudrBlockMsg: string;
    eudrOkTitle: string;
    eudrOkSuffix: string;
    ftBlockedTitle: string;
    ftBlockedMsg: string;
    ftCoopReqTitle: string;
    ftCoopReqMsg: string;
    organicDualTitle: string;
    organicDualMsg: string;
    otaRiskTitle: string;
    otaRiskMsg: string;
    postHarvestUpgradeTitle: string;
    postHarvestUpgradeMsg: string;
    nonEuTitle: string;
    nonEuMsg: string;
  };
  seals: {
    eudrBlockedSeal: string;
    eudrBlockedSec1: string;
    eudrBlockedSec2: string;
    eudrBlockedHeadline: string;
    coopOrgSeal: string;
    coopConvSeal: string;
    coopSec1: string;
    coopSec2: string;
    coopOrgHeadline: string;
    coopConvHeadline: string;
    hiredOrgSeal: string;
    hiredOrgSec2: string;
    hiredOrgHeadline: string;
    hiredLargeSeal: string;
    hiredLargeSec2: string;
    hiredLargeHeadline: string;
    hired4cSeal: string;
    hired4cSec1: string;
    hired4cHeadline: string;
    famCoopOrgSeal: string;
    famCoopConvSeal: string;
    famCoopHeadline: string;
    famDirectOrgSeal: string;
    famDirectConvSeal: string;
    famDirectSec: string;
    famDirectHeadline: string;
    nonEuSeal: string;
    nonEuSec: string;
    nonEuHeadline: string;
  };
  times: {
    base: string;
    blocked: string;
    organic: string;
    basicGround: string;
    famCoop: string;
    largeDirect: string;
  };
  invest: {
    baseSummary: string;
    blockedSummary: string;
    organicSummary: string;
    basicGroundSummary: string;
    famCoopSummary: string;
    largeDirectSummary: string;
  };
  steps: {
    gpsSmall: string;
    gpsLarge: string;
    inputsOrg: string;
    inputsConv: string;
    phComplete: string;
    phIncomplete: string;
    salesDirect: string;
    salesNonEu: string;
    salesPartner: string;
  };
}

export const SIM_DIAGNOSTIC_I18N: Record<Locale, SimDiagnosticLocaleText> = {
  pt: {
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
    geoSmall: 'Ponto único de GPS (1 coordenada lat/lon com 6 casas decimais) permitido pelo EUDR para talhões ≤ 4 ha.',
    geoLarge: 'Polígono perimetral completo obrigatório (formato GeoJSON WGS 84) delimitando cada talhão acima de 4 ha.',
    alerts: {
      eudrBlockTitle: 'Alerta Crítico de Bloqueio EUDR (Reg. UE 2023/1115)',
      eudrBlockMsg: 'Café oriundo de áreas abertas ou desmatadas após 31/12/2020 é legalmente proibido na União Europeia, independentemente de possuir autorização ambiental no Brasil (CAR/ASV). Segregue imediatamente talhões consolidados antes de 2020 ou direcione esse lote para outros mercados.',
      eudrOkTitle: 'Elegível ao Corte Desmatamento Zero (Pré-31/12/2020)',
      eudrOkSuffix: 'Mantenha o recibo do CAR atualizado para gerar a Declaração de Devida Diligência (DDS) no portal TRACES.',
      ftBlockedTitle: 'Fairtrade Indisponível para Fazenda Individual Patronal',
      ftBlockedMsg: 'Para a cultura do café, a norma Fairtrade International aplica-se exclusivamente a Organizações de Pequenos Produtores (SPO) com gestão democrática. Recomendamos focar em Rainforest Alliance ou 4C, que aceitam propriedades patronais individuais.',
      ftCoopReqTitle: 'Acesso ao Fairtrade exige Venda via Cooperativa/Associação',
      ftCoopReqMsg: 'Produtores familiares individuais não são auditados isoladamente pelo selo Fairtrade; para acessar o piso de US$ 1,80/lb e o Prêmio Social, comercialize os lotes por meio de uma cooperativa certificada SPO.',
      organicDualTitle: 'Dupla Certificação & Período de Conversão Orgânica (24 a 36 meses)',
      organicDualMsg: 'Como não há acordo de equivalência orgânica entre Brasil (SisOrg) e União Europeia, é necessária auditoria direta no Regulamento (UE) 2018/848 (em dupla certificação com Fairtrade ou Rainforest) e emissão do COI no TRACES. Lavouras perenes exigem 2 a 3 anos de conversão livre de sintéticos.',
      otaRiskTitle: 'Risco Alto de Ocratoxina A (OTA) & Contaminação Cruzada',
      otaRiskMsg: 'Secagem em terreiro de chão e ausência de tulhas separadas elevam o risco de ultrapassar o teto europeu de 3,0 µg/kg de Ocratoxina A e inviabilizam a rastreabilidade exigida pelas auditorias.',
      postHarvestUpgradeTitle: 'Ajuste Necessário em Segregação Física',
      postHarvestUpgradeMsg: 'Antes da auditoria externa, implante sinalização fixa em moegas, secadores e tulhas e garanta registro calibrado de umidade (11,0% – 12,0%).',
      nonEuTitle: 'Canal Fora da União Europeia (Sem Bloqueio EUDR Europeu)',
      nonEuMsg: 'Lotes destinados exclusivamente ao mercado interno brasileiro ou destinos fora da UE não dependem de DDS no TRACES, embora o mapeamento pré-2020 valorize o ativo da fazenda.',
    },
    seals: {
      eudrBlockedSeal: 'Bloqueio na União Europeia (Exige Segregação de Talhões)',
      eudrBlockedSec1: 'Auditoria Fundiária Pré-2020',
      eudrBlockedSec2: 'Mercado Interno / Destinos Não-UE',
      eudrBlockedHeadline: 'A propriedade possui impedimento regulatório para embarque à União Europeia caso inclua café de áreas abertas após 31/12/2020. Isole exclusivamente talhões consolidados pré-2020 antes de contratar qualquer selo.',
      coopOrgSeal: 'Dupla Certificação: Fairtrade (SPO) + Orgânico UE (Reg. 2018/848)',
      coopConvSeal: 'Fairtrade International (Padrão SPO) + Pacote EUDR TRACES',
      coopSec1: 'Rainforest Alliance (Grupo)',
      coopSec2: '4C Services',
      coopOrgHeadline: 'Cenário de maior valor agregado na Europa: combina o piso Fairtrade (+US$ 0,20/lb Prêmio Social) com o Diferencial Orgânico (+US$ 0,30/lb) auditado sob o Reg. (UE) 2018/848.',
      coopConvHeadline: 'Perfil ideal para o selo Fairtrade SPO: permite proteger a margem da cooperativa com preço mínimo FOB, captar o Prêmio Social coletivo e consolidar as coordenadas EUDR dos cooperados.',
      hiredOrgSeal: 'Dupla Certificação: Rainforest Alliance + Orgânico UE (Reg. 2018/848)',
      hiredOrgSec2: 'Certificado EUDR Verificado',
      hiredOrgHeadline: 'Como fazenda patronal individual não acessa Fairtrade no café, a combinação Rainforest Alliance + Orgânico UE maximiza o acesso a torradores europeus de nicho com rastreabilidade EUDR nativa.',
      hiredLargeSeal: 'Rainforest Alliance (Certificação de Fazenda Individual)',
      hiredLargeSec2: 'Conformidade LMR & EUDR Direta',
      hiredLargeHeadline: 'Selo mais reconhecido por importadores europeus para médias e grandes propriedades patronais, integrando mapeamento GeoJSON de polígonos, NR-31 e gestão rigorosa de defensivos LMR.',
      hired4cSeal: '4C Services (Entrada Rápida & EUDR)',
      hired4cSec1: 'Rainforest Alliance',
      hired4cHeadline: 'Excelente porta de entrada para propriedades patronais focadas em trading exportadora, validando legalidade ambiental pré-2020, NR-31 e rastreabilidade com menor custo inicial.',
      famCoopOrgSeal: 'Fairtrade (via Cooperativa SPO) + Orgânico UE (Reg. 2018/848)',
      famCoopConvSeal: 'Fairtrade (via Cooperativa SPO) + EUDR Ponto Único',
      famCoopHeadline: 'Ao entregar sua produção por meio de uma cooperativa certificada, você dilui o custo de auditoria, usa ponto GPS simplificado (se ≤ 4 ha) e acessa proteção de preço mínimo e Prêmio Social.',
      famDirectOrgSeal: 'Orgânico UE (Reg. 2018/848) + Rainforest Alliance',
      famDirectConvSeal: 'Rainforest Alliance ou 4C (ou Adesão a Cooperativa SPO)',
      famDirectSec: 'Fairtrade via Cooperativa',
      famDirectHeadline: 'Para venda individual direta a tradings sem cooperativa, Rainforest Alliance ou 4C são viáveis de imediato; caso deseje acessar o selo Fairtrade, avalie associar-se a uma cooperativa SPO regional.',
      nonEuSeal: 'Certificação Brasil / Destinos Não-UE (SisOrg, 4C ou Rainforest)',
      nonEuSec: 'Auditoria Pré-2020 (Opcional para Futura Exportação UE)',
      nonEuHeadline: 'Para o mercado brasileiro ou países fora da União Europeia, não há bloqueio EUDR nem necessidade de COI europeu, permitindo atuar com SisOrg nacional ou selos comerciais conforme demanda.',
    },
    times: {
      base: '6 a 9 meses',
      blocked: 'Bloqueado (Requer segregação de talhões)',
      organic: '24 a 36 meses (Conversão Orgânica)',
      basicGround: '9 a 14 meses',
      famCoop: '4 a 7 meses',
      largeDirect: '7 a 11 meses',
    },
    invest: {
      baseSummary: 'Inclui taxa de auditoria externa, adequação documental (CAR/NR-31) e análises multirresíduo LMR.',
      blockedSummary: 'Exige auditoria geoespacial retrospectiva (imagens de satélite pré-31/12/2020) e isolamento físico completo de lotes.',
      organicSummary: 'Durante os 2 a 3 anos de conversão ao Reg. (UE) 2018/848, os custos envolvem bioinsumos, auditoria dupla e emissão de COI no TRACES.',
      basicGroundSummary: 'Requer investimento em terreiro suspenso/pavimentado, secador ou contratação de armazém terceirizado para evitar Ocratoxina A.',
      famCoopSummary: 'Custo diluído no Sistema de Controle Interno (SCI) da cooperativa, com geolocalização simplificada e baixa barreira de entrada.',
      largeDirectSummary: 'Contempla levantamento topográfico GeoJSON, análises laboratoriais ISO 17025 (OTA/LMR) e despacho aduaneiro ePhyto/DU-E.',
    },
    steps: {
      gpsSmall: 'Coletar coordenada GPS única (6 casas decimais) de cada talhão e vincular ao recibo do CAR.',
      gpsLarge: 'Gerar arquivos GeoJSON fechados (WGS 84) para todos os talhões acima de 4 hectares.',
      inputsOrg: 'Registrar diário de campo sem sintéticos proibidos e contratar certificadora acreditada no Reg. (UE) 2018/848 para futura emissão de COI.',
      inputsConv: 'Auditar depósito de defensivos contra a Lista Proibida (PML) e ajustar carência para cumprir LMRs da União Europeia.',
      phComplete: 'Padronizar placas de segregação física em tulhas e emitir laudo de umidade entre 11,0% e 12,0%.',
      phIncomplete: 'Implementar separação física de lotes em armazém e eliminar secagem direta no chão de terra para prevenir Ocratoxina A.',
      salesDirect: 'Estruturar emissão de DU-E/LPCO no Siscomex, ePhyto eletrônico e envio do número DDS no portal TRACES ao importador europeu.',
      salesNonEu: 'Manter rastreabilidade básica por talhão caso decida segregar áreas pré-2020 para futuras janelas na União Europeia.',
      salesPartner: 'Alinhar cronograma de entrega segregada e pacote documental EUDR junto à sua cooperativa ou trading parceira.',
    },
  },
  en: {
    conflicts: {
      fairtradeHiredTitle: 'Profile Incompatibility: Fairtrade Restricted to Small Producer Organizations',
      fairtradeHiredMsg: 'Profile Incompatibility: For coffee, the Fairtrade standard certifies exclusively democratic small producer organizations (cooperatives/associations). Individual commercial/hired-labor estates must opt for Rainforest Alliance or 4C.',
      eudrEuTitle: 'Regulatory Block (EUDR - Reg. EU 2023/1115)',
      eudrEuMsg: 'Regulatory Block (EUDR - Reg. EU 2023/1115): Lots originating from land deforested after December 31, 2020 are legally prohibited from entering the European Union, regardless of environmental permits in Brazil.',
      organicImmediateTitle: 'Technical Incompatibility (Law 10.831/2003 & Reg. EU 2018/848)',
      organicImmediateMsg: 'Technical Incompatibility (Law 10.831/2003 & Reg. EU 2018/848): Organic production prohibits synthetic chemical inputs and requires a mandatory 2-to-3-year conversion period before certification.',
      areaOver4haPointTitle: 'EUDR Geolocation Requirement (> 4 hectares)',
      areaOver4haPointMsg: 'EUDR Geolocation Requirement: Properties above 4 hectares must submit a complete georeferenced perimeter polygon (GeoJSON/KML file) for all coffee plots, rather than a single GPS point.',
    },
    geoSmall: 'Single GPS point (1 lat/lon coordinate with 6 decimal places) allowed by EUDR for plots ≤ 4 ha.',
    geoLarge: 'Full closed perimeter polygon (GeoJSON WGS 84) mandatory for every coffee plot over 4 ha.',
    alerts: {
      eudrBlockTitle: 'Critical EUDR Block Alert (Reg. EU 2023/1115)',
      eudrBlockMsg: 'Coffee from land cleared or deforested after Dec 31, 2020 is legally banned from the European Union regardless of Brazilian environmental permits. Segregate pre-2020 plots or route this lot to non-EU markets.',
      eudrOkTitle: 'Eligible for Zero-Deforestation Cutoff (Pre-Dec 31, 2020)',
      eudrOkSuffix: 'Keep your CAR receipt updated to generate the Due Diligence Statement (DDS) in TRACES.',
      ftBlockedTitle: 'Fairtrade Unavailable for Individual Commercial Estates',
      ftBlockedMsg: 'In coffee, Fairtrade International applies exclusively to democratic Small Producer Organizations (SPO). Focus on Rainforest Alliance or 4C, which accept individual commercial estates.',
      ftCoopReqTitle: 'Fairtrade Access Requires Selling via Cooperative/Association',
      ftCoopReqMsg: 'Individual family growers are not audited alone under Fairtrade; to access the US$ 1.80/lb floor and Social Premium, sell through a certified SPO cooperative.',
      organicDualTitle: 'Dual Certification & Organic Conversion Period (24–36 Months)',
      organicDualMsg: 'Because Brazil (SisOrg) and the EU lack organic equivalence, direct auditing under Reg. (EU) 2018/848 (paired with Fairtrade/Rainforest) and TRACES COI issuance are required after 2–3 years free of synthetics.',
      otaRiskTitle: 'High Ochratoxin A (OTA) & Cross-Contamination Risk',
      otaRiskMsg: 'Dirt-floor drying and shared storage bins heighten the risk of breaching the 3.0 µg/kg EU OTA limit and breaking audit traceability.',
      postHarvestUpgradeTitle: 'Physical Segregation Upgrades Needed',
      postHarvestUpgradeMsg: 'Before external audit, install permanent signage on hoppers, dryers, and bins and log calibrated moisture readings (11.0%–12.0%).',
      nonEuTitle: 'Non-EU Sales Channel (Outside EU EUDR Customs Scope)',
      nonEuMsg: 'Sales limited to Brazil or non-EU countries do not require a TRACES DDS, though pre-2020 plot mapping preserves future EU export optionality.',
    },
    seals: {
      eudrBlockedSeal: 'Blocked from EU Entry (Requires Plot Segregation)',
      eudrBlockedSec1: 'Pre-2020 Land Audit',
      eudrBlockedSec2: 'Domestic / Non-EU Destinations',
      eudrBlockedHeadline: 'The property faces regulatory exclusion in the EU if any post-2020 cleared coffee is mixed in. Isolate strictly pre-2020 plots before applying for any export seal.',
      coopOrgSeal: 'Dual Certification: Fairtrade (SPO) + EU Organic (Reg. 2018/848)',
      coopConvSeal: 'Fairtrade International (SPO Standard) + EUDR TRACES Pack',
      coopSec1: 'Rainforest Alliance (Group)',
      coopSec2: '4C Services',
      coopOrgHeadline: 'Highest European value proposition: combines the Fairtrade floor (+US$ 0.20/lb Social Premium) with the Organic Differential (+US$ 0.30/lb) audited under Reg. (EU) 2018/848.',
      coopConvHeadline: 'Ideal match for Fairtrade SPO: protects cooperative margins with FOB floor pricing, captures the Social Premium, and aggregates member EUDR geolocation.',
      hiredOrgSeal: 'Dual Certification: Rainforest Alliance + EU Organic (Reg. 2018/848)',
      hiredOrgSec2: 'Verified EUDR Readiness',
      hiredOrgHeadline: 'Since commercial estates cannot hold Fairtrade Coffee, pairing Rainforest Alliance + EU Organic maximizes niche EU roaster access with native EUDR traceability.',
      hiredLargeSeal: 'Rainforest Alliance (Individual Farm Certification)',
      hiredLargeSec2: 'Direct EU MRL & EUDR Compliance',
      hiredLargeHeadline: 'Top EU roaster benchmark for medium/large commercial estates, integrating GeoJSON polygons, NR-31 labor rules, and strict MRL control.',
      hired4cSeal: '4C Services (Fast Entry & EUDR)',
      hired4cSec1: 'Rainforest Alliance',
      hired4cHeadline: 'Efficient entry-level standard for commercial estates selling through exporters, validating pre-2020 legality, NR-31, and traceability at lower upfront cost.',
      famCoopOrgSeal: 'Fairtrade (via SPO Cooperative) + EU Organic (Reg. 2018/848)',
      famCoopConvSeal: 'Fairtrade (via SPO Cooperative) + EUDR Single Point',
      famCoopHeadline: 'Delivering through a certified cooperative dilutes audit costs, qualifies ≤ 4 ha plots for single GPS points, and unlocks Fairtrade floor & Social Premium.',
      famDirectOrgSeal: 'EU Organic (Reg. 2018/848) + Rainforest Alliance',
      famDirectConvSeal: 'Rainforest Alliance or 4C (or Join SPO Cooperative)',
      famDirectSec: 'Fairtrade via Cooperative',
      famDirectHeadline: 'For direct sales to exporters without a cooperative, Rainforest Alliance or 4C are immediately viable; join a regional SPO cooperative to unlock Fairtrade.',
      nonEuSeal: 'Brazil Domestic / Non-EU Certification (SisOrg, 4C or Rainforest)',
      nonEuSec: 'Pre-2020 Land Audit (Optional for Future EU Access)',
      nonEuHeadline: 'For domestic Brazilian or non-EU sales, neither EUDR border rules nor EU COIs apply, allowing national SisOrg or commercial programs.',
    },
    times: {
      base: '6 to 9 months',
      blocked: 'Blocked (Requires plot segregation)',
      organic: '24 to 36 months (Organic Conversion)',
      basicGround: '9 to 14 months',
      famCoop: '4 to 7 months',
      largeDirect: '7 to 11 months',
    },
    invest: {
      baseSummary: 'Covers external audit fees, documentation updates (CAR/NR-31), and multi-residue MRL testing.',
      blockedSummary: 'Requires retrospective satellite land-cover auditing (pre-Dec 31, 2020) and full physical lot isolation.',
      organicSummary: 'During the 2–3 year conversion to Reg. (EU) 2018/848, costs include bio-inputs, dual audits, and TRACES COI issuance.',
      basicGroundSummary: 'Requires capital investment in raised/paved drying patios, mechanical dryers, or third-party warehouses to prevent OTA.',
      famCoopSummary: 'Auditing is diluted via the cooperative Internal Control System (ICS) with simplified GPS rules.',
      largeDirectSummary: 'Includes GeoJSON boundary surveys, ISO 17025 lab testing (OTA/MRL), and DU-E/ePhyto export clearance.',
    },
    steps: {
      gpsSmall: 'Collect a single GPS coordinate (6 decimal places) for each plot and link it to the CAR receipt.',
      gpsLarge: 'Generate closed GeoJSON polygons (WGS 84) for all coffee plots exceeding 4 hectares.',
      inputsOrg: 'Maintain a spray log free of banned synthetics and contract a Reg. (EU) 2018/848 certifier for future COI issuance.',
      inputsConv: 'Audit chemical storage against Fairtrade PML and calibrate pre-harvest intervals to EU MRL limits.',
      phComplete: 'Standardize physical segregation signs on storage bins and record moisture certificates at 11.0%–12.0%.',
      phIncomplete: 'Establish physical lot separation in storage and eliminate dirt-floor drying to prevent Ochratoxin A.',
      salesDirect: 'Set up Siscomex DU-E/LPCO, electronic ePhyto, and TRACES DDS reference transmission to your EU importer.',
      salesNonEu: 'Keep basic plot-level traceability so pre-2020 lots can be segregated later if targeting EU buyers.',
      salesPartner: 'Align segregated delivery schedules and your EUDR data package with your partner cooperative or exporter.',
    },
  },
  fr: {
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilité de Profil : Fairtrade Réservé aux Coopératives SPO',
      fairtradeHiredMsg: 'Incompatibilité de Profil : Pour le café, Fairtrade certifie exclusivement des organisations démocratiques de petits producteurs (coopératives/associations). Les fermes patronales individuelles doivent opter pour Rainforest Alliance ou 4C.',
      eudrEuTitle: 'Blocage Réglementaire (EUDR - Règl. UE 2023/1115)',
      eudrEuMsg: 'Blocage Réglementaire (EUDR - Règl. UE 2023/1115) : Les lots issus de terres déboisées après le 31 décembre 2020 sont légalement interdits d’entrée dans l’UE, quelle que soit l’autorisation environnementale au Brésil.',
      organicImmediateTitle: 'Incompatibilité Technique (Loi 10.831/2003 & Règl. UE 2018/848)',
      organicImmediateMsg: 'Incompatibilité Technique (Loi 10.831/2003 & Règl. UE 2018/848) : L’agriculture biologique interdit les intrants chimiques de synthèse et impose 2 à 3 ans de conversion obligatoire avant la certification.',
      areaOver4haPointTitle: 'Exigence de Géolocalisation EUDR (> 4 hectares)',
      areaOver4haPointMsg: 'Exigence de Géolocalisation EUDR : Les parcelles de plus de 4 hectares exigent obligatoirement un polygone géoréférencé complet (GeoJSON/KML) de toutes les parcelles, et non un point GPS unique.',
    },
    geoSmall: 'Point GPS unique (1 coordonnée lat/lon à 6 décimales) autorisé par l’EUDR pour les parcelles ≤ 4 ha.',
    geoLarge: 'Polygone périmétrique complet obligatoire (GeoJSON WGS 84) pour chaque parcelle > 4 ha.',
    alerts: {
      eudrBlockTitle: 'Alerte Critique Blocage EUDR (Règl. UE 2023/1115)',
      eudrBlockMsg: 'Le café provenant de terres déboisées après le 31/12/2020 est légalement interdit dans l’UE, même avec autorisation brésilienne. Isolez les parcelles antérieures à 2020 ou vendez hors UE.',
      eudrOkTitle: 'Éligible au Seuil Zéro Déforestation (Pré-31/12/2020)',
      eudrOkSuffix: 'Gardez le récépissé CAR à jour pour établir la Déclaration de Diligence Raisonnée (DDS) dans TRACES.',
      ftBlockedTitle: 'Fairtrade Indisponible pour Ferme Patronale Individuelle',
      ftBlockedMsg: 'Pour le café, Fairtrade vise uniquement les Organisations de Petits Producteurs (SPO). Privilégiez Rainforest Alliance ou 4C.',
      ftCoopReqTitle: 'L’accès Fairtrade exige une Vente via Coopérative/Association',
      ftCoopReqMsg: 'Les exploitations familiales isolées ne sont pas auditées seules par Fairtrade ; vendez via une coopérative certifiée SPO.',
      organicDualTitle: 'Double Certification & Conversion Biologique (24 à 36 mois)',
      organicDualMsg: 'Faute d’équivalence Brésil–UE, un audit direct Règl. (UE) 2018/848 et un COI dans TRACES sont exigés après 2 à 3 ans sans intrants de synthèse.',
      otaRiskTitle: 'Risque Élevé d’Ochratoxine A (OTA) & Mélange',
      otaRiskMsg: 'Le séchage sur terre battue et l’absence de silos dédiés augmentent le risque de dépasser 3,0 µg/kg d’OTA.',
      postHarvestUpgradeTitle: 'Mise à Niveau Requise en Ségrégation Physique',
      postHarvestUpgradeMsg: 'Avant audit, installez une signalétique fixe sur trémies, séchoirs et silos avec suivi calibré d’humidité (11,0–12,0 %).',
      nonEuTitle: 'Débouché Hors Union Européenne (Hors Blocage EUDR)',
      nonEuMsg: 'Les ventes limitées au marché brésilien ou hors UE ne nécessitent pas de DDS TRACES.',
    },
    seals: {
      eudrBlockedSeal: 'Blocage Douanier UE (Ségrégation de Parcelles Requise)',
      eudrBlockedSec1: 'Audit Foncier Pré-2020',
      eudrBlockedSec2: 'Marché Brésilien / Hors UE',
      eudrBlockedHeadline: 'Risque de rejet dans l’UE si du café issu de parcelles post-2020 est inclus. Isolez les parcelles pré-2020 avant toute démarche.',
      coopOrgSeal: 'Double Certification : Fairtrade (SPO) + Bio UE (Règl. 2018/848)',
      coopConvSeal: 'Fairtrade International (Standard SPO) + Dossier EUDR TRACES',
      coopSec1: 'Rainforest Alliance (Groupe)',
      coopSec2: '4C Services',
      coopOrgHeadline: 'Valorisation maximale en Europe : combine prix minimum Fairtrade (+0,20 US$/lb Prime) et différentiel bio (+0,30 US$/lb) selon le Règl. (UE) 2018/848.',
      coopConvHeadline: 'Profil idéal Fairtrade SPO : protège les marges coopératives par le prix plancher FOB et mutualise les données EUDR.',
      hiredOrgSeal: 'Double Certification : Rainforest Alliance + Bio UE (Règl. 2018/848)',
      hiredOrgSec2: 'Conformité EUDR Vérifiée',
      hiredOrgHeadline: 'L’alliance Rainforest Alliance + Bio UE optimise l’accès aux torréfacteurs européens avec traçabilité EUDR native.',
      hiredLargeSeal: 'Rainforest Alliance (Certification Exploitation Individuelle)',
      hiredLargeSec2: 'Conformité LMR & EUDR Directe',
      hiredLargeHeadline: 'Référence privilégiée pour grands domaines commerciaux intégrant polygones GeoJSON, NR-31 et maîtrise LMR.',
      hired4cSeal: '4C Services (Accès Rapide & EUDR)',
      hired4cSec1: 'Rainforest Alliance',
      hired4cHeadline: 'Porte d’entrée efficace vers les négociants à moindre coût initial.',
      famCoopOrgSeal: 'Fairtrade (via Coopérative SPO) + Bio UE (Règl. 2018/848)',
      famCoopConvSeal: 'Fairtrade (via Coopérative SPO) + EUDR Point Unique',
      famCoopHeadline: 'Livrer via une coopérative certifiée mutualise les frais d’audit et ouvre l’accès au prix plancher et à la Prime Sociale.',
      famDirectOrgSeal: 'Bio UE (Règl. 2018/848) + Rainforest Alliance',
      famDirectConvSeal: 'Rainforest Alliance ou 4C (ou Adhésion Coopérative SPO)',
      famDirectSec: 'Fairtrade via Coopérative',
      famDirectHeadline: 'Rainforest Alliance ou 4C conviennent aux ventes directes aux exportateurs ; adhérez à une coopérative SPO pour Fairtrade.',
      nonEuSeal: 'Certification Brésil / Hors UE (SisOrg, 4C ou Rainforest)',
      nonEuSec: 'Audit Pré-2020 (Optionnel Export UE)',
      nonEuHeadline: 'Hors Union européenne, aucune DDS EUDR ni COI européen n’est requis.',
    },
    times: { base: '6 à 9 mois', blocked: 'Bloqué (Ségrégation requise)', organic: '24 à 36 mois (Conversion Bio)', basicGround: '9 à 14 mois', famCoop: '4 à 7 mois', largeDirect: '7 à 11 mois' },
    invest: {
      baseSummary: 'Inclut frais d’audit externe, mise en conformité CAR/NR-31 et analyses LMR.',
      blockedSummary: 'Exige audit géospatial rétrospectif pré-31/12/2020 et isolement strict des lots.',
      organicSummary: 'Pendant les 2 à 3 ans de conversion, coûts liés aux bio-intrants, double audit et COI TRACES.',
      basicGroundSummary: 'Nécessite investissement en lits surélevés/asphalte, séchoir ou entrepôt tiers contre l’OTA.',
      famCoopSummary: 'Frais mutualisés via le Contrôle Interne (SCI) coopératif.',
      largeDirectSummary: 'Inclut relevés GeoJSON, analyses ISO 17025 (OTA/LMR) et formalités DU-E/ePhyto.',
    },
    steps: {
      gpsSmall: 'Relever un point GPS unique (6 décimales) par parcelle et l’associer au CAR.',
      gpsLarge: 'Générer des polygones GeoJSON fermés (WGS 84) pour toute parcelle > 4 hectares.',
      inputsOrg: 'Tenir un cahier parcellaire sans synthétiques interdits et engager un organisme Règl. (UE) 2018/848.',
      inputsConv: 'Vérifier le dépôt phyto face à la liste PML et ajuster les délais de carence LMR UE.',
      phComplete: 'Standardiser le marquage physique des silos et contrôler l’humidité à 11,0–12,0 %.',
      phIncomplete: 'Séparer physiquement les lots et proscrire le séchage à même la terre contre l’OTA.',
      salesDirect: 'Organiser DU-E/LPCO Siscomex, ePhyto et transmission du numéro DDS TRACES à l’importateur UE.',
      salesNonEu: 'Conserver une traçabilité parcellaire basique en vue d’éventuelles exportations futures vers l’UE.',
      salesPartner: 'Aligner le calendrier de livraison ségréguée et le dossier EUDR avec votre coopérative ou négociant.',
    },
  },
  de: {
    conflicts: {
      fairtradeHiredTitle: 'Profilinkompatibilität: Fairtrade auf Kleinbauern-Kooperativen beschränkt',
      fairtradeHiredMsg: 'Profilinkompatibilität: Der Fairtrade-Standard für Kaffee zertifiziert ausschließlich demokratische Kleinbauernorganisationen (Kooperativen/Vereinigungen). Einzelbetriebe mit Lohnarbeit müssen Rainforest Alliance oder 4C wählen.',
      eudrEuTitle: 'Regulatorische Sperre (EUDR - VO EU 2023/1115)',
      eudrEuMsg: 'Regulatorische Sperre (EUDR - VO EU 2023/1115): Kaffeepartien von nach dem 31. Dezember 2020 entwaldeten Flächen dürfen unabhängig von brasilianischen Umweltgenehmigungen nicht in die EU eingeführt werden.',
      organicImmediateTitle: 'Technische Unvereinbarkeit (Gesetz 10.831/2003 & VO EU 2018/848)',
      organicImmediateMsg: 'Technische Unvereinbarkeit (Gesetz 10.831/2003 & VO EU 2018/848): Der ökologische Landbau verbietet synthetische Chemie und verlangt vor der Zertifizierung eine Pflicht-Umstellungszeit (2 bis 3 Jahre).',
      areaOver4haPointTitle: 'EUDR-Geolokalisierungspflicht (> 4 Hektar)',
      areaOver4haPointMsg: 'EUDR-Geolokalisierungspflicht: Betriebe über 4 Hektar erfordern zwingend ein vollständiges georeferenziertes Polygon (GeoJSON/KML-Datei) aller Parzellen statt nur eines einzelnen GPS-Punktes.',
    },
    geoSmall: 'Einzelner GPS-Punkt (6 Dezimalstellen) laut EUDR für Parzellen ≤ 4 ha zulässig.',
    geoLarge: 'Vollständiges geschlossenes GeoJSON-Polygon (WGS 84) für alle Parzellen > 4 ha Pflicht.',
    alerts: {
      eudrBlockTitle: 'Kritische EUDR-Sperrwarnung (VO EU 2023/1115)',
      eudrBlockMsg: 'Kaffee von nach dem 31.12.2020 entwaldeten Flächen ist in der EU verboten. Trennen Sie Flächen vor 2020 strikt ab oder beliefern Sie Nicht-EU-Märkte.',
      eudrOkTitle: 'Konform zum Null-Entwaldungs-Stichtag (vor 31.12.2020)',
      eudrOkSuffix: 'Halten Sie den CAR-Beleg für die TRACES-Sorgfaltserklärung (DDS) aktuell.',
      ftBlockedTitle: 'Fairtrade für Arbeitgeber-Einzelbetrieb nicht verfügbar',
      ftBlockedMsg: 'Fairtrade Kaffee ist auf Kleinbauern-Organisationen (SPO) beschränkt. Fokus auf Rainforest Alliance oder 4C empfohlen.',
      ftCoopReqTitle: 'Fairtrade setzt Absatz über Kooperative/Vereinigung voraus',
      ftCoopReqMsg: 'Einzelne Familienbetriebe werden nicht isoliert zertifiziert; liefern Sie über eine SPO-Kooperative.',
      organicDualTitle: 'Doppelzertifizierung & Bio-Umstellungsfrist (24–36 Monate)',
      organicDualMsg: 'Ohne Gleichwertigkeitsabkommen Brasilien–EU sind ein direktes Audit nach VO (EU) 2018/848 und ein TRACES-COI nach 2–3 Jahren nötig.',
      otaRiskTitle: 'Hohes Ochratoxin-A-Risiko & Vermischungsgefahr',
      otaRiskMsg: 'Bodentrocknung und gemischte Silos gefährden das EU-Limit von 3,0 µg/kg OTA und die Rückverfolgbarkeit.',
      postHarvestUpgradeTitle: 'Anpassung bei physischer Trennung erforderlich',
      postHarvestUpgradeMsg: 'Vor Audit Beschilderung an Annahme/Silos anbringen und Feuchte zwischen 11,0 % und 12,0 % dokumentieren.',
      nonEuTitle: 'Nicht-EU-Vertriebsweg (Keine EU-EUDR-Zollsperre)',
      nonEuMsg: 'Lieferungen außerhalb der EU erfordern keine TRACES-DDS.',
    },
    seals: {
      eudrBlockedSeal: 'EU-Einfuhrsperre (Parzellentrennung erforderlich)',
      eudrBlockedSec1: 'Flächenaudit vor 2020',
      eudrBlockedSec2: 'Inlandsmarkt / Nicht-EU',
      eudrBlockedHeadline: 'Bei Einschluss von Flächen nach 2020 droht EU-Verbot. Isolieren Sie vor 2020 etablierte Parzellen.',
      coopOrgSeal: 'Doppelzertifizierung: Fairtrade (SPO) + EU-Bio (VO 2018/848)',
      coopConvSeal: 'Fairtrade International (SPO) + EUDR TRACES-Paket',
      coopSec1: 'Rainforest Alliance (Gruppe)',
      coopSec2: '4C Services',
      coopOrgHeadline: 'Höchste Wertschöpfung in Europa: Fairtrade-Mindestpreis (+0,20 US$/lb Prämie) plus Bio-Aufschlag (+0,30 US$/lb).',
      coopConvHeadline: 'Ideal für SPO-Kooperativen mit FOB-Mindestpreis und gebündelten EUDR-Koordinaten.',
      hiredOrgSeal: 'Doppelzertifizierung: Rainforest Alliance + EU-Bio (VO 2018/848)',
      hiredOrgSec2: 'EUDR-Konformität',
      hiredOrgHeadline: 'Die Kombination Rainforest Alliance + EU-Bio maximiert Marktzugang für kommerzielle Betriebe.',
      hiredLargeSeal: 'Rainforest Alliance (Einzelbetrieb)',
      hiredLargeSec2: 'Direkte EU-RHG- & EUDR-Konformität',
      hiredLargeHeadline: 'Führender Standard für größere Arbeitgeberbetriebe mit GeoJSON-Polygonen und NR-31.',
      hired4cSeal: '4C Services (Schnelleinstieg & EUDR)',
      hired4cSec1: 'Rainforest Alliance',
      hired4cHeadline: 'Kosteneffizienter Einstieg für Exporte über Handelshäuser.',
      famCoopOrgSeal: 'Fairtrade (via SPO-Kooperative) + EU-Bio (VO 2018/848)',
      famCoopConvSeal: 'Fairtrade (via SPO-Kooperative) + EUDR Einzelpunkt',
      famCoopHeadline: 'Mitgliedschaft in einer Kooperative senkt Auditkosten und erschließt Mindestpreis & Sozialprämie.',
      famDirectOrgSeal: 'EU-Bio (VO 2018/848) + Rainforest Alliance',
      famDirectConvSeal: 'Rainforest Alliance oder 4C (bzw. Beitritt SPO-Kooperative)',
      famDirectSec: 'Fairtrade via Kooperative',
      famDirectHeadline: 'Rainforest oder 4C passen bei Direktverkauf; für Fairtrade empfiehlt sich eine Kooperative.',
      nonEuSeal: 'Zertifizierung Brasilien / Nicht-EU (SisOrg, 4C oder Rainforest)',
      nonEuSec: 'Vor-2020-Check (Optional für künftigen EU-Export)',
      nonEuHeadline: 'Außerhalb der EU greifen weder EUDR noch EU-COI-Pflichten.',
    },
    times: { base: '6 bis 9 Monate', blocked: 'Blockiert (Trennung erforderlich)', organic: '24 bis 36 Monate (Bio-Umstellung)', basicGround: '9 bis 14 Monate', famCoop: '4 bis 7 Monate', largeDirect: '7 bis 11 Monate' },
    invest: {
      baseSummary: 'Umfasst externe Auditgebühren, CAR/NR-31-Unterlagen und LMR-Labortests.',
      blockedSummary: 'Erfordert rückwirkende Satellitenprüfung (vor 31.12.2020) und strikte Chargentrennung.',
      organicSummary: 'Während 2–3 Jahre Umstellung fallen Kosten für Bio-Input, Doppelaudits und TRACES-COI an.',
      basicGroundSummary: 'Investitionen in Hochbeete/Asphalt, Trockner oder Fremdlager gegen OTA nötig.',
      famCoopSummary: 'Kosten durch genossenschaftliches IKS und vereinfachte GPS-Regeln niedrig.',
      largeDirectSummary: 'Beinhaltet GeoJSON-Vermessung, ISO-17025-Analysen (OTA/RHG) und DU-E/ePhyto.',
    },
    steps: {
      gpsSmall: 'Einzelnen GPS-Punkt (6 Dezimalstellen) je Parzelle erfassen und mit CAR verknüpfen.',
      gpsLarge: 'Geschlossene GeoJSON-Polygone (WGS 84) für alle Flächen > 4 ha erstellen.',
      inputsOrg: 'Spritzbuch ohne synthetische Mittel führen und nach VO (EU) 2018/848 zertifizieren.',
      inputsConv: 'Pflanzenschutzlager gegen PML prüfen und Wartezeiten auf EU-RHG abstimmen.',
      phComplete: 'Silo-Beschilderung standardisieren und Feuchtemessung 11,0–12,0 % dokumentieren.',
      phIncomplete: 'Physische Chargentrennung umsetzen und Bodentrocknung gegen OTA beenden.',
      salesDirect: 'DU-E/LPCO, ePhyto und TRACES-DDS-Übermittlung an den EU-Importeur einrichten.',
      salesNonEu: 'Basis-Rückverfolgbarkeit pro Parzelle für spätere EU-Optionen pflegen.',
      salesPartner: 'Getrennte Anlieferung und EUDR-Datenpaket mit Kooperative/Handelshaus abstimmen.',
    },
  },
  es: {
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilidad de Perfil: Fairtrade Exclusivo para Cooperativas SPO',
      fairtradeHiredMsg: 'Incompatibilidad de Perfil: El estándar Fairtrade para café certifica exclusivamente organizaciones democráticas de pequeños productores (cooperativas/asociaciones). Las fincas individuales patronales deben optar por Rainforest Alliance o 4C.',
      eudrEuTitle: 'Bloqueo Regulatorio (EUDR - Reg. UE 2023/1115)',
      eudrEuMsg: 'Bloqueo Regulatorio (EUDR - Reg. UE 2023/1115): Los lotes procedentes de áreas deforestadas después del 31 de diciembre de 2020 tienen legalmente prohibido el ingreso a la Unión Europea, independientemente de permisos ambientales en Brasil.',
      organicImmediateTitle: 'Incompatibilidad Técnica (Ley 10.831/2003 y Reg. UE 2018/848)',
      organicImmediateMsg: 'Incompatibilidad Técnica (Ley 10.831/2003 y Reg. UE 2018/848): La producción orgánica prohíbe insumos químicos sintéticos y exige un período obligatorio de conversión (2 a 3 años) antes de la certificación.',
      areaOver4haPointTitle: 'Exigencia de Geolocalización EUDR (> 4 hectáreas)',
      areaOver4haPointMsg: 'Exigencia de Geolocalización EUDR: Las propiedades de más de 4 hectáreas exigen obligatoriamente el polígono georreferenciado completo (archivo GeoJSON/KML) de todas las parcelas, y no solo un punto único.',
    },
    geoSmall: 'Punto GPS único (1 coordenada lat/lon con 6 decimales) permitido por EUDR para parcelas ≤ 4 ha.',
    geoLarge: 'Polígono perimetral cerrado obligatorio (GeoJSON WGS 84) para cada parcela > 4 ha.',
    alerts: {
      eudrBlockTitle: 'Alerta Crítica de Bloqueo EUDR (Reg. UE 2023/1115)',
      eudrBlockMsg: 'El café de áreas abiertas tras el 31/12/2020 está prohibido en la Unión Europea aunque cuente con permiso local. Segregue lotes previos a 2020 o destínelos fuera de la UE.',
      eudrOkTitle: 'Elegible al Corte Cero Deforestación (Pre-31/12/2020)',
      eudrOkSuffix: 'Mantenga el recibo CAR actualizado para generar la Declaración DDS en TRACES.',
      ftBlockedTitle: 'Fairtrade No Disponible para Finca Individual Patronal',
      ftBlockedMsg: 'En café, Fairtrade aplica exclusivamente a Organizaciones de Pequeños Productores (SPO). Recomendamos Rainforest Alliance o 4C.',
      ftCoopReqTitle: 'El acceso a Fairtrade exige Venta vía Cooperativa/Asociación',
      ftCoopReqMsg: 'Productores familiares individuales no se auditan solos en Fairtrade; comercialice mediante una cooperativa SPO certificada.',
      organicDualTitle: 'Doble Certificación y Período de Conversión Orgánica (24 a 36 meses)',
      organicDualMsg: 'Sin acuerdo de equivalencia Brasil–UE, se requiere auditoría directa bajo Reg. (UE) 2018/848 y COI en TRACES tras 2–3 años libres de sintéticos.',
      otaRiskTitle: 'Riesgo Alto de Ocratoxina A (OTA) y Contaminación Cruzada',
      otaRiskMsg: 'Secado en suelo de tierra y silos compartidos elevan el riesgo de superar 3,0 µg/kg de OTA.',
      postHarvestUpgradeTitle: 'Ajuste Necesario en Segregación Física',
      postHarvestUpgradeMsg: 'Instale señalética fija en tolvas, secadores y silos con control calibrado de humedad (11,0% – 12,0%).',
      nonEuTitle: 'Canal Fuera de la Unión Europea (Sin Bloqueo EUDR)',
      nonEuMsg: 'Ventas dentro de Brasil o fuera de la UE no requieren DDS en TRACES.',
    },
    seals: {
      eudrBlockedSeal: 'Bloqueo en la Unión Europea (Exige Segregación de Parcelas)',
      eudrBlockedSec1: 'Auditoría Predial Pre-2020',
      eudrBlockedSec2: 'Mercado Interno / Destinos No-UE',
      eudrBlockedHeadline: 'Impedimento regulatorio en la UE si incluye áreas posteriores a 2020. Aísle parcelas consolidadas pre-2020.',
      coopOrgSeal: 'Doble Certificación: Fairtrade (SPO) + Orgánico UE (Reg. 2018/848)',
      coopConvSeal: 'Fairtrade International (Estándar SPO) + Paquete EUDR TRACES',
      coopSec1: 'Rainforest Alliance (Grupo)',
      coopSec2: '4C Services',
      coopOrgHeadline: 'Máximo valor agregado en Europa: combina piso Fairtrade (+US$ 0,20/lb Prima) y Diferencial Orgánico (+US$ 0,30/lb).',
      coopConvHeadline: 'Perfil ideal para Fairtrade SPO con precio mínimo FOB y consolidación EUDR.',
      hiredOrgSeal: 'Doble Certificación: Rainforest Alliance + Orgánico UE (Reg. 2018/848)',
      hiredOrgSec2: 'EUDR Verificado',
      hiredOrgHeadline: 'Rainforest Alliance + Orgánico UE maximiza acceso a tostadores europeos con trazabilidad EUDR nativa.',
      hiredLargeSeal: 'Rainforest Alliance (Certificación Finca Individual)',
      hiredLargeSec2: 'Conformidad LMR y EUDR Directa',
      hiredLargeHeadline: 'Sello referente para medianas y grandes fincas integrando polígonos GeoJSON, NR-31 y LMR.',
      hired4cSeal: '4C Services (Entrada Rápida y EUDR)',
      hired4cSec1: 'Rainforest Alliance',
      hired4cHeadline: 'Puerta de entrada ágil para venta a tradings exportadoras con menor costo inicial.',
      famCoopOrgSeal: 'Fairtrade (vía Cooperativa SPO) + Orgánico UE (Reg. 2018/848)',
      famCoopConvSeal: 'Fairtrade (vía Cooperativa SPO) + EUDR Punto Único',
      famCoopHeadline: 'Entregar vía cooperativa certificada diluye costos de auditoría y habilita precio mínimo y Prima Social.',
      famDirectOrgSeal: 'Orgánico UE (Reg. 2018/848) + Rainforest Alliance',
      famDirectConvSeal: 'Rainforest Alliance o 4C (o Adhesión Cooperativa SPO)',
      famDirectSec: 'Fairtrade vía Cooperativa',
      famDirectHeadline: 'Para venta directa sin cooperativa, Rainforest Alliance o 4C son viables de inmediato.',
      nonEuSeal: 'Certificación Brasil / Destinos No-UE (SisOrg, 4C o Rainforest)',
      nonEuSec: 'Auditoría Pre-2020 (Opcional para Futura UE)',
      nonEuHeadline: 'Para destinos fuera de la UE no aplica bloqueo EUDR ni COI europeo.',
    },
    times: { base: '6 a 9 meses', blocked: 'Bloqueado (Requiere segregación)', organic: '24 a 36 meses (Conversión Orgánica)', basicGround: '9 a 14 meses', famCoop: '4 a 7 meses', largeDirect: '7 a 11 meses' },
    invest: {
      baseSummary: 'Incluye tarifa de auditoría, adecuación CAR/NR-31 y análisis multirresiduo LMR.',
      blockedSummary: 'Exige auditoría satelital retrospectiva pre-31/12/2020 y aislamiento físico completo.',
      organicSummary: 'Durante 2 a 3 años de conversión al Reg. (UE) 2018/848 incluye bioinsumos, doble auditoría y COI TRACES.',
      basicGroundSummary: 'Requiere inversión en camas elevadas/asfalto, secador o almacén tercero contra OTA.',
      famCoopSummary: 'Costo diluido en el Sistema de Control Interno (SCI) de la cooperativa.',
      largeDirectSummary: 'Incluye levantamiento GeoJSON, laboratorio ISO 17025 (OTA/LMR) y despacho DU-E/ePhyto.',
    },
    steps: {
      gpsSmall: 'Recolectar coordenada GPS única (6 decimales) por parcela y vincular al CAR.',
      gpsLarge: 'Generar archivos GeoJSON cerrados (WGS 84) para toda parcela > 4 hectáreas.',
      inputsOrg: 'Registrar bitácora libre de sintéticos prohibidos y contratar certificadora Reg. (UE) 2018/848.',
      inputsConv: 'Auditar depósito contra Lista PML y ajustar carencia a LMR de la Unión Europea.',
      phComplete: 'Estandarizar placas de segregación física y emitir laudo de humedad 11,0%–12,0%.',
      phIncomplete: 'Separar lotes físicamente y eliminar secado directo en tierra contra Ocratoxina A.',
      salesDirect: 'Estructurar DU-E/LPCO en Siscomex, ePhyto electrónico y envío de DDS TRACES al importador.',
      salesNonEu: 'Mantener trazabilidad por parcela por si decide segregar áreas pre-2020 para la UE.',
      salesPartner: 'Alinear calendario de entrega segregada y paquete EUDR con su cooperativa o trading.',
    },
  },
  it: {
    conflicts: {
      fairtradeHiredTitle: 'Incompatibilità di Profilo: Fairtrade Solo per Organizzazioni SPO',
      fairtradeHiredMsg: 'Incompatibilità di Profilo: Lo standard Fairtrade per il caffè certifica esclusivamente organizzazioni democratiche di piccoli produttori (cooperative/associazioni). Le aziende individuali patronali devono scegliere Rainforest Alliance o 4C.',
      eudrEuTitle: 'Blocco Normativo (EUDR - Reg. UE 2023/1115)',
      eudrEuMsg: 'Blocco Normativo (EUDR - Reg. UE 2023/1115): I lotti provenienti da aree deforestate dopo il 31 dicembre 2020 sono legalmente vietati nell’Unione Europea, indipendentemente da eventuali autorizzazioni ambientali in Brasile.',
      organicImmediateTitle: 'Incompatibilità Tecnica (Legge 10.831/2003 e Reg. UE 2018/848)',
      organicImmediateMsg: 'Incompatibilità Tecnica (Legge 10.831/2003 e Reg. UE 2018/848): La produzione biologica vieta gli input chimici di sintesi e impone un periodo obbligatorio di conversione (2–3 anni) prima della certificazione.',
      areaOver4haPointTitle: 'Obbligo di Geolocalizzazione EUDR (> 4 ettari)',
      areaOver4haPointMsg: 'Obbligo di Geolocalizzazione EUDR: Le proprietà superiori a 4 ettari richiedono obbligatoriamente il poligono georeferenziato completo (file GeoJSON/KML) di tutte le parcelle, non un singolo punto GPS.',
    },
    geoSmall: 'Punto GPS singolo (1 coordinata lat/lon a 6 decimali) consentito dall’EUDR per parcelle ≤ 4 ha.',
    geoLarge: 'Poligono perimetrale chiuso obbligatorio (GeoJSON WGS 84) per ogni parcella > 4 ha.',
    alerts: {
      eudrBlockTitle: 'Allerta Critica di Blocco EUDR (Reg. UE 2023/1115)',
      eudrBlockMsg: 'Il caffè proveniente da aree deforestate dopo il 31/12/2020 è legalmente vietato nell’UE anche con permessi locali. Segrega le parcelle pre-2020 o destina il lotto fuori UE.',
      eudrOkTitle: 'Idoneo al Criterio Deforestazione Zero (Pre-31/12/2020)',
      eudrOkSuffix: 'Mantieni aggiornata la ricevuta CAR per generare la Dichiarazione DDS sul portale TRACES.',
      ftBlockedTitle: 'Fairtrade Non Disponibile per Azienda Individuale Patronale',
      ftBlockedMsg: 'Nel caffè, Fairtrade International si applica solo alle Organizzazioni di Piccoli Produttori (SPO). Punta su Rainforest Alliance o 4C.',
      ftCoopReqTitle: 'L’accesso a Fairtrade richiede Vendita tramite Cooperativa/Associazione',
      ftCoopReqMsg: 'Le aziende familiari singole non sono certificate isolatamente da Fairtrade; conferisci tramite cooperativa SPO certificata.',
      organicDualTitle: 'Doppia Certificazione e Periodo di Conversione Biologica (24–36 mesi)',
      organicDualMsg: 'In assenza di equivalenza Brasile–UE, servono audit diretto Reg. (UE) 2018/848 e COI su TRACES dopo 2–3 anni senza input di sintesi.',
      otaRiskTitle: 'Alto Rischio Ocratossina A (OTA) e Contaminazione Incrociata',
      otaRiskMsg: 'Essiccazione su terra e silos promiscui aumentano il rischio di superare il tetto UE di 3,0 µg/kg di OTA.',
      postHarvestUpgradeTitle: 'Adeguamento Necessario per Segregazione Fisica',
      postHarvestUpgradeMsg: 'Installa segnaletica fissa su tramogge, essiccatoi e silos con registro calibrato di umidità (11,0%–12,0%).',
      nonEuTitle: 'Canale Extra-UE (Fuori dal Blocco Doganale EUDR)',
      nonEuMsg: 'Le vendite limitate al Brasile o paesi terzi non richiedono DDS su TRACES.',
    },
    seals: {
      eudrBlockedSeal: 'Blocco nell’Unione Europea (Richiede Segregazione Parcelle)',
      eudrBlockedSec1: 'Audit Fondiario Pre-2020',
      eudrBlockedSec2: 'Mercato Interno / Destinazioni Extra-UE',
      eudrBlockedHeadline: 'Impedimento normativo nell’UE se si include caffè da terreni post-2020. Isola rigorosamente parcelle consolidate pre-2020.',
      coopOrgSeal: 'Doppia Certificazione: Fairtrade (SPO) + Biologico UE (Reg. 2018/848)',
      coopConvSeal: 'Fairtrade International (Standard SPO) + Pacchetto EUDR TRACES',
      coopSec1: 'Rainforest Alliance (Gruppo)',
      coopSec2: '4C Services',
      coopOrgHeadline: 'Massimo valore aggiunto in Europa: combina soglia Fairtrade (+0,20 US$/lb Premio) e Differenziale Bio (+0,30 US$/lb).',
      coopConvHeadline: 'Profilo ideale Fairtrade SPO con prezzo minimo FOB e gestione aggregata EUDR.',
      hiredOrgSeal: 'Doppia Certificazione: Rainforest Alliance + Biologico UE (Reg. 2018/848)',
      hiredOrgSec2: 'Conformità EUDR Verificata',
      hiredOrgHeadline: 'L’abbinamento Rainforest Alliance + Biologico UE massimizza l’accesso ai torrefattori europei con tracciabilità EUDR nativa.',
      hiredLargeSeal: 'Rainforest Alliance (Certificazione Azienda Individuale)',
      hiredLargeSec2: 'Conformità LMR ed EUDR Diretta',
      hiredLargeHeadline: 'Standard leader per medie e grandi tenute con poligoni GeoJSON, NR-31 e controllo LMR.',
      hired4cSeal: '4C Services (Ingresso Rapido ed EUDR)',
      hired4cSec1: 'Rainforest Alliance',
      hired4cHeadline: 'Porta d’ingresso rapida ed economica per conferimenti a trading esportatrici.',
      famCoopOrgSeal: 'Fairtrade (via Cooperativa SPO) + Biologico UE (Reg. 2018/848)',
      famCoopConvSeal: 'Fairtrade (via Cooperativa SPO) + EUDR Punto Singolo',
      famCoopHeadline: 'Conferendo tramite cooperativa certificata si diluiscono i costi di audit e si accede a prezzo minimo e Premio Sociale.',
      famDirectOrgSeal: 'Biologico UE (Reg. 2018/848) + Rainforest Alliance',
      famDirectConvSeal: 'Rainforest Alliance o 4C (o Adesione a Cooperativa SPO)',
      famDirectSec: 'Fairtrade via Cooperativa',
      famDirectHeadline: 'Per vendite dirette senza cooperativa, Rainforest Alliance o 4C sono subito praticabili.',
      nonEuSeal: 'Certificazione Brasile / Extra-UE (SisOrg, 4C o Rainforest)',
      nonEuSec: 'Audit Pre-2020 (Opzionale per Futuro Export UE)',
      nonEuHeadline: 'Per il mercato interno o Extra-UE non si applicano blocchi EUDR né COI europei.',
    },
    times: { base: '6–9 mesi', blocked: 'Bloccato (Richiede segregazione)', organic: '24–36 mesi (Conversione Biologica)', basicGround: '9–14 mesi', famCoop: '4–7 mesi', largeDirect: '7–11 mesi' },
    invest: {
      baseSummary: 'Include costi di audit esterno, adeguamento CAR/NR-31 e analisi multiresiduo LMR.',
      blockedSummary: 'Richiede verifica satellitare retrospettiva pre-31/12/2020 e completo isolamento fisico.',
      organicSummary: 'Durante i 2–3 anni di conversione al Reg. (UE) 2018/848 comprende bio-input, doppio audit e COI TRACES.',
      basicGroundSummary: 'Richiede investimenti in letti rialzati/asfalto, essiccatoio o magazzino terzo contro OTA.',
      famCoopSummary: 'Costi diluiti nel Sistema di Controllo Interno (SCI) della cooperativa.',
      largeDirectSummary: 'Include rilievo GeoJSON, analisi ISO 17025 (OTA/LMR) e pratiche doganali DU-E/ePhyto.',
    },
    steps: {
      gpsSmall: 'Rilevare una coordinata GPS singola (6 decimali) per parcella e collegarla al CAR.',
      gpsLarge: 'Generare poligoni GeoJSON chiusi (WGS 84) per tutte le parcelle > 4 ettari.',
      inputsOrg: 'Compilare quaderno di campo privo di sintesi vietati e incaricare un ente Reg. (UE) 2018/848.',
      inputsConv: 'Verificare il deposito rispetto alla Lista PML e calibrare la carenza sui LMR europei.',
      phComplete: 'Standardizzare cartelli di segregazione sui silos ed emettere certificato umidità 11,0%–12,0%.',
      phIncomplete: 'Implementare separazione fisica dei lotti ed eliminare essiccazione su terra contro OTA.',
      salesDirect: 'Predisporre DU-E/LPCO su Siscomex, ePhyto elettronico e invio codice DDS TRACES all’importatore.',
      salesNonEu: 'Mantenere tracciabilità per parcella per eventuali future finestre verso l’Unione Europea.',
      salesPartner: 'Coordinare consegne segregate e pacchetto documentale EUDR con cooperativa o trading.',
    },
  },
};
