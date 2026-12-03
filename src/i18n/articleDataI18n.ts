import {
  BR_VS_EU_COMPARISON,
  BRAZIL_LAWS,
  EU_LAWS,
  PROFILE_CHAPTER_TIPS,
  VOLUNTARY_STANDARDS,
  type ComparisonRow,
  type LawCardItem,
  type VoluntaryStandardItem,
} from '../data/euCoffeeArticleData';
import type { Locale, ProducerProfileId } from './translations';

export interface ArticleFullBundle {
  c1: {
    kicker: string;
    title: string;
    introBeforeCar: string;
    introBetweenCarEphyto: string;
    introBetweenEphytoDue: string;
    introAfterDue: string;
    carInline: string;
    ephytoInline: string;
    dueInline: string;
    laws: LawCardItem[];
  };
  c2: {
    kicker: string;
    title: string;
    introBeforeEudr: string;
    eudrInline: string;
    introAfterEudrBeforeDate: string;
    cutoffDateBold: string;
    introBeforeTraces: string;
    tracesInline: string;
    introBeforeOta: string;
    otaInline: string;
    introBeforeLmr: string;
    lmrInline: string;
    introAfterLmr: string;
    gpsCardTitle: string;
    gpsSmallTitle: string;
    gpsSmallHeadline: string;
    gpsSmallBody: string;
    gpsLargeTitle: string;
    gpsLargeHeadline: string;
    gpsLargeBody: string;
    deadlineLargeLabel: string;
    deadlineLargeValue: string;
    deadlineSmallLabel: string;
    deadlineSmallValue: string;
    fig2Alt: string;
    fig2Caption: string;
    laws: LawCardItem[];
  };
  midCtaKicker: string;
  c3: {
    kicker: string;
    title: string;
    intro: string;
    colTopic: string;
    colBr: string;
    colEu: string;
    colRisk: string;
    rows: ComparisonRow[];
  };
  c4: {
    kicker: string;
    title: string;
    introBeforeSisorg: string;
    sisorgInline: string;
    introBetweenSisorgCoi: string;
    coiInline: string;
    introAfterCoi: string;
    standards: VoluntaryStandardItem[];
    organicKicker: string;
    organicTitle: string;
    organicBullet1Lead: string;
    organicBullet1Body: string;
    organicBullet1Bold: string;
    organicBullet2Lead: string;
    organicBullet2Body: string;
    organicBullet3Lead: string;
    organicBullet3Body: string;
    organicBullet3Bold: string;
    organicBullet3End: string;
    fig3Alt: string;
    fig3Caption: string;
    climateKicker: string;
    climateTitle: string;
    climateIntro: string;
    climateB1Lead: string;
    climateB1Body: string;
    climateB2Lead: string;
    climateB2Body: string;
    climateB3Lead: string;
    climateB3Body: string;
    climateFooter: string;
    socialKicker: string;
    socialTitle: string;
    socialIntro: string;
    socialB1Lead: string;
    socialB1Body: string;
    socialB2Lead: string;
    socialB2Body: string;
    socialB3Lead: string;
    socialB3Body: string;
    socialFooter: string;
    criticalKicker: string;
    criticalTitle: string;
    criticalIntro: string;
    critical1Title: string;
    critical1Body: string;
    critical2Title: string;
    critical2Body: string;
    critical3Title: string;
    critical3Body: string;
  };
  profileTips: Record<
    ProducerProfileId,
    { c1: string; c2: string; c3: string; c4: string }
  >;
}

const PT_ARTICLE: ArticleFullBundle = {
  c1: {
    kicker: 'Capítulo 01 · Origem & Despacho Aduaneiro',
    title: 'Legislação Cafeeira e Exportadora no Brasil',
    introBeforeCar:
      'Antes de embarcar um contêiner no Porto de Santos, Paranaguá ou Vitória, o café precisa estar regularizado sob as normas físicas do MAPA, ambientalmente mapeado no',
    introBetweenCarEphyto: ', em conformidade trabalhista (NR-31) e habilitado via',
    introBetweenEphytoDue: 'e',
    introAfterDue: '.',
    carInline: 'CAR',
    ephytoInline: 'ePhyto',
    dueInline: 'DU-E no Siscomex',
    laws: BRAZIL_LAWS,
  },
  c2: {
    kicker: 'Capítulo 02 · Regulamentação Europeia de Importação',
    title: 'Exigências da União Europeia: EUDR, Ocratoxina A, LMR e TRACES',
    introBeforeEudr:
      'O mercado europeu impõe barreiras regulatórias diretas na fronteira. O destaque central é o',
    eudrInline: 'EUDR (Reg. UE 2023/1115)',
    introAfterEudrBeforeDate: ', que exige comprovação de desmatamento zero pós-',
    cutoffDateBold: '31/12/2020',
    introBeforeTraces: 'e registro no',
    tracesInline: 'Sistema TRACES',
    introBeforeOta: ', além dos tetos rigorosos de',
    otaInline: 'Ocratoxina A (OTA)',
    introBeforeLmr: 'e',
    lmrInline: 'LMR de pesticidas',
    introAfterLmr: '.',
    gpsCardTitle: 'Regras de Coordenadas GPS e Prazos do EUDR',
    gpsSmallTitle: 'Áreas até 4 hectares (≤ 4 ha)',
    gpsSmallHeadline: 'Ponto Único de GPS',
    gpsSmallBody:
      'Basta fornecer 1 coordenada (latitude e longitude com 6 casas decimais) situada no interior do talhão de café.',
    gpsLargeTitle: 'Áreas acima de 4 hectares (> 4 ha)',
    gpsLargeHeadline: 'Polígono Completo (GeoJSON)',
    gpsLargeBody:
      'Obrigatório contorno perimetral fechado em coordenadas geográficas (WGS 84) delimitando toda a lavoura.',
    deadlineLargeLabel: 'Médias e Grandes Operadoras UE',
    deadlineLargeValue: 'Prazo oficial: 30 de dezembro de 2026',
    deadlineSmallLabel: 'Micro e Pequenas Empresas',
    deadlineSmallValue: 'Prazo oficial: 30 de junho de 2027',
    fig2Alt: 'Laboratório técnico de análise física e umidade de café para exportação europeia',
    fig2Caption:
      'Fig. 2 — Controle de umidade (11–12%) e análises acreditadas ISO/IEC 17025 garantem conformidade com Ocratoxina A (≤ 3,0 µg/kg) e LMR europeu.',
    laws: EU_LAWS,
  },
  midCtaKicker: 'Ferramentas Práticas AgroCertifica',
  c3: {
    kicker: 'Capítulo 03 · Lacunas Regulatórias Críticas',
    title: 'Comparativo: Mercado Interno Brasileiro vs. União Europeia',
    intro:
      'Um lote perfeitamente legal para venda no mercado interno brasileiro pode ser barrado na alfândega europeia. Veja ponto a ponto o que a Europa exige além da norma nacional.',
    colTopic: 'Critério Técnico',
    colBr: 'Exigência no Mercado Interno (Brasil)',
    colEu: 'Exigência na União Europeia (Exportação)',
    colRisk: 'Risco de Não Conformidade',
    rows: BR_VS_EU_COMPARISON,
  },
  c4: {
    kicker: 'Capítulo 04 · Selos de Mercado & Regra Orgânica',
    title: 'Certificações Voluntárias (4C, Rainforest, Fairtrade) e Produção Orgânica',
    introBeforeSisorg:
      'Além dos requisitos legais obrigatórios, selos privados agregam prêmios comerciais e facilitam a diligência prévia EUDR. Na produção orgânica, porém, é vital compreender a diferença entre a',
    sisorgInline: 'Lei 10.831/2003 (SisOrg)',
    introBetweenSisorgCoi: 'e o',
    coiInline: 'COI europeu',
    introAfterCoi: '.',
    standards: VOLUNTARY_STANDARDS,
    organicKicker: 'Produção Orgânica Brasil vs. União Europeia',
    organicTitle: 'Ausência de Equivalência: SisOrg (Lei 10.831/2003) vs. Reg. (UE) 2018/848',
    organicBullet1Lead: 'Sem acordo de equivalência Brasil–UE:',
    organicBullet1Body:
      'O selo brasileiro (SisOrg) permite venda orgânica apenas no Brasil. Para exportar à Europa como orgânico, a propriedade precisa de auditoria direta no padrão',
    organicBullet1Bold: 'Regulamento (UE) 2018/848',
    organicBullet2Lead: 'COI Obrigatório no TRACES:',
    organicBullet2Body:
      'Todo embarque orgânico exige a emissão eletrônica do Certificate of Inspection (COI) pela certificadora no portal TRACES antes da saída do navio.',
    organicBullet3Lead: 'Período de Conversão (2 a 3 anos):',
    organicBullet3Body: 'Lavouras perenes de café exigem até',
    organicBullet3Bold: '36 meses (3 anos)',
    organicBullet3End:
      'de manejo livre de insumos sintéticos proibidos (ou 24 meses conforme histórico documental auditado) antes da colheita do primeiro lote orgânico certificado.',
    fig3Alt: 'Agrônoma e produtor cooperado avaliando lavoura de café',
    fig3Caption:
      'Fig. 3 — Inspeção técnica de transição orgânica e preparação documental para certificação conjunta Fairtrade + Reg. (UE) 2018/848.',
    climateKicker: 'Inovação Tecnológica & Resiliência Climática',
    climateTitle: 'Sistemas Agroflorestais, Solo Vivo e Adaptação Climática',
    climateIntro:
      'Além da substituição de insumos sintéticos exigida pelo selo orgânico, a cafeicultura de baixo impacto no Brasil avança com estratégias agronômicas de alta resiliência contra extremos térmicos e hídricos:',
    climateB1Lead: 'Sistemas Agroflorestais (Café Sombreado):',
    climateB1Body:
      'consórcio planejado com espécies arbóreas nativas ou frutíferas para atenuar picos de calor foliar, reduzir a evapotranspiração e elevar a biodiversidade funcional.',
    climateB2Lead: 'Regeneração da Saúde do Solo:',
    climateB2Body:
      'uso contínuo de bioinsumos microbiológicos, compostagem da palha/casca de café e manejo de plantas de cobertura vegetal nas entrelinhas para sequestro de carbono e retenção de umidade.',
    climateB3Lead: 'Adaptação às Mudanças Climáticas:',
    climateB3Body:
      'proteção de nascentes, curva de nível e monitoramento agrometeorológico visando estabilizar produtividade e qualidade de bebida frente a veranicos prolongados.',
    climateFooter:
      'Referência técnica alinhada às diretrizes da FAO para resiliência climática em cafezais de montanha e agricultura tropical sustentável.',
    socialKicker: 'Inclusão Socioeconômica & Grupos Vulneráveis',
    socialTitle: 'Inclusão Social e Trabalho Digno na Cafeicultura',
    socialIntro:
      'A sustentabilidade social na exportação para a União Europeia vai além do cumprimento mínimo da NR-31 e envolve estruturar oportunidades equitativas em toda a base produtiva:',
    socialB1Lead: 'Agricultura Familiar, Mulheres e Jovens:',
    socialB1Body:
      'políticas de assistência técnica inclusiva para mulheres cafeicultoras (acesso a crédito e titularidade de lotes), estímulo à sucessão familiar jovem com tecnologia rural e fortalecimento de pequenos agricultores familiares.',
    socialB2Lead: 'Trabalhadores Sazonais da Colheita:',
    socialB2Body:
      'garantia de recrutamento justo, registro formal, alojamentos dignos, água potável e proteção contra jornadas abusivas para safristas migrantes ou temporários.',
    socialB3Lead: 'Governança Cooperativa & Prêmio Fairtrade:',
    socialB3Body:
      'destinação democrática dos fundos do Prêmio Social (assembleias gerais) para infraestrutura comunitária, capacitação de gênero/juventude e melhoria de segurança no trabalho.',
    socialFooter:
      'Convergente com os programas de Trabalho Decente e Recrutamento Justo da Organização Internacional do Trabalho (OIT / Vision Zero Fund).',
    criticalKicker: 'Análise Baseada em Evidências · Banco Mundial, OIT & Cadeias Globais de Valor',
    criticalTitle: 'Visão Crítica: Eficácia, Limitações e Desigualdades nas Cadeias do Café',
    criticalIntro:
      'Embora certificações como Fairtrade e Rainforest Alliance promovam boas práticas agronômicas, governança democrática e mecanismos de proteção de preço mínimo, estudos econômicos independentes (Banco Mundial, OIT e pesquisas sobre cadeias globais de valor) apontam limites estruturais importantes que produtores e cooperativas precisam considerar:',
    critical1Title: '01 · Impactos Regionais Desiguais',
    critical1Body:
      'Os benefícios líquidos da certificação variam fortemente entre regiões produtoras. Fazendas com maior escala, logística portuária próxima e assistência técnica consolidada capturam retornos mais rápidos do que regiões isoladas ou de baixa produtividade média.',
    critical2Title: '02 · Risco de Exclusão de Pequenos Produtores',
    critical2Body:
      'Altos custos anuais de auditoria, laudos laboratoriais ISO 17025 e exigências digitais do EUDR (polígonos GeoJSON e registro TRACES) podem atuar como barreiras técnicas e excluir pequenos agricultores que operam fora de cooperativas organizadas.',
    critical3Title: '03 · Concentração de Valor na Ponta Consumidora',
    critical3Body:
      'Mesmo com diferenciais de sustentabilidade e prêmio social pagos ao grão verde na origem, estudos de cadeias globais de valor demonstram que a maior parcela da margem financeira ainda permanece concentrada nas etapas de torrefação, marca e varejo internacional nos países importadores.',
  },
  profileTips: PROFILE_CHAPTER_TIPS,
};

export const ARTICLE_CONTENT_BY_LOCALE: Record<Locale, ArticleFullBundle> = {
  pt: PT_ARTICLE,
  en: {
    c1: {
      kicker: 'Chapter 01 · Origin & Customs Clearance',
      title: 'Brazilian Coffee & Export Legislation',
      introBeforeCar:
        'Before loading a container at Santos, Paranaguá or Vitória, coffee lots must comply with MAPA physical standards, environmental mapping under',
      introBetweenCarEphyto: ', rural labor compliance (NR-31) and export clearance via',
      introBetweenEphytoDue: 'and',
      introAfterDue: '.',
      carInline: 'CAR',
      ephytoInline: 'ePhyto',
      dueInline: 'Siscomex DU-E',
      laws: [
        {
          code: 'IN MAPA No. 8/2003',
          title: 'Official Brazilian Green Coffee Classification (COB)',
          agency: 'MAPA',
          summary:
            'Technical regulation for green coffee identity and quality. Sets defect counting on a 300 g sample (Types 2 to 8), screen sizes and moisture limits.',
          practicalRequirement:
            'For EU shipments, keep moisture at 11.0%–12.0% and COB Type 2/3 to 3/4 backed by an accredited grader certificate.',
        },
        {
          code: 'Ordinance SDA No. 570/2022',
          title: 'Official Roasted Coffee Standard',
          agency: 'MAPA / SDA',
          summary:
            'Updated technical rules setting strict thresholds for impurities (max. 1%), foreign matter and moisture in roasted beans or ground coffee.',
          practicalRequirement:
            'Essential for roasters exporting retail-packaged roasted coffee, requiring lot traceability and accurate labeling.',
        },
        {
          code: 'CAR (Law No. 12,651/2012)',
          title: 'Rural Environmental Registry & Forest Code',
          agency: 'SFB / States',
          summary:
            'Mandatory national electronic registry mapping farm boundaries, Permanent Preservation Areas (APPs) and Legal Reserve.',
          practicalRequirement:
            'Key document requested by European buyers to prove land legality and zero deforestation within EUDR due diligence.',
        },
        {
          code: 'Labor Standard NR-31',
          title: 'Occupational Health & Safety in Rural Work',
          agency: 'Ministry of Labor',
          summary:
            'Governs formal hiring of seasonal workers, PPE provision, field shelters, safe transport and zero tolerance for child or forced labor.',
          practicalRequirement:
            'NR-31 compliance satisfies both Brazilian law and the labor legality criteria required under EUDR and Fairtrade.',
        },
        {
          code: 'ePhyto & DU-E (Siscomex)',
          title: 'Electronic Phytosanitary Certificate & Export Filing',
          agency: 'MAPA / Customs',
          summary:
            'ePhyto transmits phytosanitary clearance directly to European port authorities, linked to Brazil’s Single Export Declaration (DU-E).',
          practicalRequirement:
            'Issue LPCO and ePhyto prior to vessel arrival to prevent container holds in Rotterdam, Hamburg or Antwerp.',
        },
      ],
    },
    c2: {
      kicker: 'Chapter 02 · European Import Regulation',
      title: 'European Union Requirements: EUDR, Ochratoxin A, MRLs & TRACES',
      introBeforeEudr:
        'The European market enforces strict border rules. The centerpiece is',
      eudrInline: 'EUDR (Reg. EU 2023/1115)',
      introAfterEudrBeforeDate: ', requiring proof of zero deforestation after',
      cutoffDateBold: '31 Dec 2020',
      introBeforeTraces: 'and filing in the',
      tracesInline: 'TRACES System',
      introBeforeOta: ', alongside strict caps on',
      otaInline: 'Ochratoxin A (OTA)',
      introBeforeLmr: 'and',
      lmrInline: 'pesticide MRLs',
      introAfterLmr: '.',
      gpsCardTitle: 'EUDR GPS Coordinate Rules & Enforcement Deadlines',
      gpsSmallTitle: 'Plots up to 4 hectares (≤ 4 ha)',
      gpsSmallHeadline: 'Single GPS Coordinate Point',
      gpsSmallBody:
        'Providing 1 coordinate (latitude and longitude with 6 decimal places) located inside the coffee plot is sufficient.',
      gpsLargeTitle: 'Plots larger than 4 hectares (> 4 ha)',
      gpsLargeHeadline: 'Full Perimeter Polygon (GeoJSON)',
      gpsLargeBody:
        'A closed perimeter outline in WGS 84 geographic coordinates mapping the entire coffee plot is mandatory.',
      deadlineLargeLabel: 'Medium & Large EU Operators',
      deadlineLargeValue: 'Official deadline: 30 December 2026',
      deadlineSmallLabel: 'Micro & Small Enterprises',
      deadlineSmallValue: 'Official deadline: 30 June 2027',
      fig2Alt: 'Technical laboratory testing physical coffee quality and moisture for EU export',
      fig2Caption:
        'Fig. 2 — Moisture control (11–12%) and ISO/IEC 17025 accredited lab testing ensure compliance with Ochratoxin A (≤ 3.0 µg/kg) and EU MRL limits.',
      laws: [
        {
          code: 'Regulation (EU) 2023/1115 — EUDR',
          title: 'Deforestation-Free Coffee After 31 Dec 2020',
          agency: 'European Commission',
          summary:
            'Bans EU entry of coffee grown on land deforested or degraded after 31 December 2020. Requires a Due Diligence Statement (DDS) with exact farm geolocation.',
          practicalRequirement:
            'Full GeoJSON polygon mandatory for plots > 4 ha; single GPS point allowed for plots ≤ 4 ha. Deadlines: 30 Dec 2026 (large/medium) and 30 Jun 2027 (micro/small).',
        },
        {
          code: 'Regulation (EU) 2023/915',
          title: 'Maximum Limits for Ochratoxin A (OTA)',
          agency: 'EFSA / European Union',
          summary:
            'Sets strict limits on fungal mycotoxin OTA formed during slow drying or damp storage: max. 3.0 µg/kg in roasted coffee and 5.0 µg/kg in soluble coffee.',
          practicalRequirement:
            'Control patio/dryer curves down to 11–12% moisture and run ISO/IEC 17025 lab screening on higher-risk lots.',
        },
        {
          code: 'Regulation (EC) No. 396/2005',
          title: 'Pesticide Maximum Residue Limits (MRLs)',
          agency: 'European Union',
          summary:
            'Establishes legal residue limits (mg/kg) in imported green beans. Non-approved active substances default to the 0.01 mg/kg analytical floor.',
          practicalRequirement:
            'Eliminate banned molecules (Chlorpyrifos, Paraquat, Carbendazim) and enforce extended pre-harvest intervals for triazoles and neonicotinoids.',
        },
        {
          code: 'TRACES NT Platform',
          title: 'Trade Control & Expert System and DDS Reference',
          agency: 'DG SANTE / EU Customs',
          summary:
            'EU digital portal hosting EUDR Due Diligence Statements (DDS), Organic Certificates of Inspection (COI) and electronic phytosanitary certificates.',
          practicalRequirement:
            'Without a valid DDS reference number issued in TRACES, European customs brokers cannot clear coffee imports.',
        },
      ],
    },
    midCtaKicker: 'AgroCertifica Practical Tools',
    c3: {
      kicker: 'Chapter 03 · Critical Regulatory Gaps',
      title: 'Comparison: Brazilian Domestic Market vs. European Union',
      intro:
        'A coffee lot fully compliant for domestic sale in Brazil can be rejected at a European port. Compare what Europe requires beyond domestic rules.',
      colTopic: 'Technical Criterion',
      colBr: 'Domestic Market (Brazil)',
      colEu: 'European Union (Export)',
      colRisk: 'Non-Compliance Risk',
      rows: [
        {
          topic: 'Plot-Level Geolocation (EUDR)',
          brazilDomestic: 'Only overall property perimeter in CAR; no plot-level trade block.',
          europeanUnionExport: 'Mandatory GPS per plot (polygon > 4 ha or point ≤ 4 ha) with 31/12/2020 cutoff.',
          riskIfIgnored: 'Immediate EU customs block and fines up to 4% of importer EU turnover.',
        },
        {
          topic: 'Ochratoxin A (Mycotoxins)',
          brazilDomestic: 'ANVISA RDC sets 10 µg/kg for roasted/soluble coffee (sample enforcement).',
          europeanUnionExport: 'Reg. (EU) 2023/915 tightens cap to 3.0 µg/kg (roasted) and 5.0 µg/kg (soluble).',
          riskIfIgnored: 'Lot rejection or destruction at EU port plus RASFF alert.',
        },
        {
          topic: 'Pesticide Residues (MRLs)',
          brazilDomestic: 'Follows ANVISA monographs (often higher tolerances for Chlorpyrifos/Thiamethoxam).',
          europeanUnionExport: 'Reg. (EC) 396/2005 enforces EU MRLs (0.01–0.10 mg/kg) via multi-residue screening.',
          riskIfIgnored: 'Container re-export with freight and demurrage costs charged to exporter.',
        },
        {
          topic: 'Organic Certification',
          brazilDomestic: 'SisOrg seal (Law 10,831/2003) valid for domestic retail.',
          europeanUnionExport: 'No Brazil–EU equivalence agreement: requires Reg. (EU) 2018/848 audit + TRACES COI.',
          riskIfIgnored: 'Lot loses organic status upon arrival and clears as conventional.',
        },
        {
          topic: 'Shipping Documentation',
          brazilDomestic: 'Electronic invoice (NF-e) and domestic warehouse waybill.',
          europeanUnionExport: 'Siscomex DU-E + LPCO + ePhyto + TRACES DDS + COB/ISO 17025 lab report.',
          riskIfIgnored: 'Customs hold in Brazil or at European port of entry.',
        },
      ],
    },
    c4: {
      kicker: 'Chapter 04 · Market Labels & Organic Rules',
      title: 'Voluntary Certifications (4C, Rainforest, Fairtrade) & Organic Coffee',
      introBeforeSisorg:
        'Beyond mandatory public rules, private standards unlock price premiums and streamline EUDR due diligence. For organics, however, understanding the gap between',
      sisorgInline: 'Law 10,831/2003 (SisOrg)',
      introBetweenSisorgCoi: 'and the',
      coiInline: 'EU COI',
      introAfterCoi: 'is essential.',
      standards: [
        {
          name: '4C (Common Code for the Coffee Community)',
          focus: 'Baseline sustainability & large-scale traceability',
          structure: 'Periodic verification per managing unit (producer groups, estates or cooperatives).',
          marketBenefit: 'Entry gateway to major European roasters with an integrated EUDR compliance add-on.',
        },
        {
          name: 'Rainforest Alliance',
          focus: 'Biodiversity, ecosystem protection & labor rights',
          structure: 'Annual audit focused on regenerative farming, chemical management and farm records.',
          marketBenefit: 'Strong European retail demand plus built-in polygon geolocation tools for EUDR.',
        },
        {
          name: 'Fairtrade',
          focus: 'Small Producer Organizations (SPO), minimum price & social premium',
          structure: 'Independent FLOCERT audit requiring democratic governance and an Internal Control System.',
          marketBenefit: 'Guaranteed floor (US$ 1.80/lb washed), +US$ 0.20/lb Social Premium and +US$ 0.30/lb Organic.',
        },
      ],
      organicKicker: 'Organic Coffee: Brazil vs. European Union',
      organicTitle: 'No Equivalence Agreement: SisOrg (Law 10,831/2003) vs. Reg. (EU) 2018/848',
      organicBullet1Lead: 'No Brazil–EU organic equivalence:',
      organicBullet1Body:
        'Brazil’s SisOrg seal covers domestic organic sales only. To export organic coffee to Europe, farms must be audited directly against',
      organicBullet1Bold: 'Regulation (EU) 2018/848',
      organicBullet2Lead: 'Mandatory COI in TRACES:',
      organicBullet2Body:
        'Every organic shipment requires an electronic Certificate of Inspection (COI) endorsed by the certifier in TRACES prior to vessel departure.',
      organicBullet3Lead: 'Conversion Period (2 to 3 years):',
      organicBullet3Body: 'Perennial coffee crops require up to',
      organicBullet3Bold: '36 months (3 years)',
      organicBullet3End:
        'free of prohibited synthetic inputs (or 24 months with audited records) before the first certified organic harvest.',
      fig3Alt: 'Agronomist and cooperative grower inspecting coffee plantation',
      fig3Caption:
        'Fig. 3 — Technical organic transition inspection and documentation prep for dual Fairtrade + Reg. (EU) 2018/848 certification.',
      climateKicker: 'Technological Innovation & Climate Resilience',
      climateTitle: 'Agroforestry Systems, Living Soils & Climate Adaptation',
      climateIntro:
        'Beyond replacing synthetic inputs under organic rules, low-impact Brazilian coffee farming advances resilient agronomic practices against heat and drought extremes:',
      climateB1Lead: 'Agroforestry Systems (Shade-Grown Coffee):',
      climateB1Body:
        'planned intercropping with native or fruit trees to buffer leaf heat spikes, reduce evapotranspiration and boost functional biodiversity.',
      climateB2Lead: 'Soil Health Regeneration:',
      climateB2Body:
        'continuous use of biological inputs, coffee husk composting and cover crops between rows to sequester carbon and retain soil moisture.',
      climateB3Lead: 'Climate Change Adaptation:',
      climateB3Body:
        'spring protection, contour planting and agrometeorological monitoring to stabilize yields and cup quality through prolonged dry spells.',
      climateFooter:
        'Technical reference aligned with FAO guidelines on climate resilience for mountain coffee growers and sustainable tropical agriculture.',
      socialKicker: 'Socioeconomic Inclusion & Vulnerable Groups',
      socialTitle: 'Social Inclusion & Decent Work in Coffee Farming',
      socialIntro:
        'Social sustainability for EU exports goes beyond minimum NR-31 compliance and builds fair opportunities across the farming base:',
      socialB1Lead: 'Family Farmers, Women & Youth:',
      socialB1Body:
        'inclusive extension services for women coffee growers (credit access and lot ownership), youth succession through ag-tech adoption and family farm empowerment.',
      socialB2Lead: 'Seasonal Harvest Workers:',
      socialB2Body:
        'fair recruitment, formal contracts, decent housing, clean drinking water and protection against excessive hours for migrant and seasonal pickers.',
      socialB3Lead: 'Cooperative Governance & Fairtrade Premium:',
      socialB3Body:
        'democratic allocation of Social Premium funds in general assemblies toward community infrastructure, gender/youth training and workplace safety.',
      socialFooter:
        'Aligned with the International Labour Organization (ILO / Vision Zero Fund) Decent Work and Fair Recruitment programs.',
      criticalKicker: 'Evidence-Based Analysis · World Bank, ILO & Global Value Chains',
      criticalTitle: 'Critical Perspective: Efficacy, Limitations & Inequalities in Coffee Chains',
      criticalIntro:
        'While certifications like Fairtrade and Rainforest Alliance promote sound agronomy, democratic governance and minimum price safety nets, independent research (World Bank, ILO and global value chain studies) highlights structural limits growers and cooperatives must weigh:',
      critical1Title: '01 · Uneven Regional Impacts',
      critical1Body:
        'Net returns vary sharply across coffee regions. Larger estates near export ports with established extension support capture faster gains than remote or lower-yielding areas.',
      critical2Title: '02 · Risk of Smallholder Exclusion',
      critical2Body:
        'High annual audit fees, ISO 17025 lab tests and digital EUDR requirements (GeoJSON polygons and TRACES filings) can create technical barriers excluding unorganized smallholders.',
      critical3Title: '03 · Value Concentration Downstream',
      critical3Body:
        'Even with sustainability differentials and social premiums paid on green beans at origin, global value chain studies show most financial margin remains concentrated in roasting, branding and retail in importing countries.',
    },
    profileTips: {
      small: {
        c1: 'Keep your farm CAR active and use simplified rural producer invoicing through your cooperative to feed into the export DU-E.',
        c2: 'Good news for your scale: if all coffee plots are up to 4 hectares, EUDR lets you submit just 1 single GPS coordinate per plot, avoiding costly boundary surveys.',
        c3: 'When delivering coffee to the cooperative, never mix patio/earth-dried lots with raised-bed lots so Ochratoxin A stays safely below the 3.0 µg/kg EU cap.',
        c4: 'For smallholders, joining a Fairtrade SPO-certified cooperative slashes annual audit fees and unlocks the US$ 1.80/lb washed floor plus Social Premium.',
      },
      medium_large: {
        c1: 'Audit NR-31 compliance annually (PPE logs and seasonal worker contracts) and obtain COB grading plus ISO/IEC 17025 lab reports before signing FOB contracts.',
        c2: 'Pay close attention: any plot above 4 hectares requires a closed GeoJSON polygon (at least 4 vertices), and medium/large companies face the 30 Dec 2026 deadline.',
        c3: 'Enforce strict pre-harvest pesticide intervals: EU MRLs (Reg. EC 396/2005) are typically 5× to 10× tighter than Brazilian ANVISA limits.',
        c4: 'For individual estates using hired labor, target Rainforest Alliance or 4C (as Fairtrade coffee applies only to SPO cooperatives), optionally paired with EU Organic 2018/848.',
      },
      cooperative: {
        c1: 'Centralize member CAR receipts, NR-31 records and ePhyto certificates inside your Internal Control System (ICS) to speed up collective DU-E filings.',
        c2: 'Build a geospatial database combining single points (≤ 4 ha) and polygons (> 4 ha) for 100% of delivering members, ensuring physical segregation for TRACES DDS.',
        c3: 'Consolidate uniform moisture lots (11–12%) and run composite-sample MRL and Ochratoxin A lab screening before container stuffing.',
        c4: 'As an SPO cooperative, combine Fairtrade + EU Organic 2018/848 to add the US$ 0.30/lb organic differential on top of the US$ 1.80/lb floor and manage COI in TRACES.',
      },
    },
  },
  fr: {
    c1: {
      kicker: 'Chapitre 01 · Origine & Dédouanement',
      title: 'Législation Caféière et d’Exportation au Brésil',
      introBeforeCar:
        'Avant d’embarquer un conteneur à Santos, Paranaguá ou Vitória, le café doit respecter les normes physiques MAPA, être cartographié dans le',
      introBetweenCarEphyto: ', conforme au droit du travail (NR-31) et habilité via',
      introBetweenEphytoDue: 'et',
      introAfterDue: '.',
      carInline: 'CAR',
      ephytoInline: 'ePhyto',
      dueInline: 'DU-E sur Siscomex',
      laws: [
        {
          code: 'IN MAPA nº 8/2003',
          title: 'Classification Officielle Brésilienne (COB) du Café Vert',
          agency: 'MAPA',
          summary:
            'Règlement technique d’identité et de qualité du café vert. Définit le comptage des défauts sur 300 g (Types 2 à 8), les cribles et l’humidité maximale.',
          practicalRequirement:
            'Pour l’UE, maintenez l’humidité entre 11,0% et 12,0% et un classement COB Type 2/3 à 3/4 avec certificat agréé.',
        },
        {
          code: 'Arrêté SDA nº 570/2022',
          title: 'Norme Officielle du Café Torréfié',
          agency: 'MAPA / SDA',
          summary:
            'Fixe des limites strictes d’impuretés (max. 1%), de corps étrangers et d’humidité pour le café torréfié en grains ou moulu.',
          practicalRequirement:
            'Indispensable pour les torréfacteurs exportant au détail vers l’UE, exigeant traçabilité et étiquetage conforme.',
        },
        {
          code: 'CAR (Loi nº 12.651/2012)',
          title: 'Cadastre Environnemental Rural & Code Forestier',
          agency: 'SFB / États',
          summary:
            'Registre électronique national obligatoire cartographiant le périmètre rural, les zones de préservation (APP) et la Réserve Légale.',
          practicalRequirement:
            'Pièce maîtresse exigée par les importateurs européens pour attester la légalité foncière et la conformité EUDR.',
        },
        {
          code: 'Norme Réglementaire NR-31',
          title: 'Sécurité et Santé au Travail Rural',
          agency: 'Ministère du Travail',
          summary:
            'Encadre l’embauche formelle des saisonniers, les EPI, les abris sur les parcelles, le transport sûr et interdit tout travail des enfants ou forcé.',
          practicalRequirement:
            'Le respect de la NR-31 couvre à la fois la loi brésilienne et le critère de légalité sociale EUDR et Fairtrade.',
        },
        {
          code: 'ePhyto & DU-E (Siscomex)',
          title: 'Certificat Phytosanitaire Électronique et Dédouanement',
          agency: 'MAPA / Douanes',
          summary:
            'L’ePhyto transmet électroniquement la conformité phytosanitaire aux ports européens, relié à la Déclaration Unique d’Exportation (DU-E).',
          practicalRequirement:
            'Émettre LPCO et ePhyto avant l’arrivée du navire pour éviter tout blocage à Rotterdam, Hambourg ou Anvers.',
        },
      ],
    },
    c2: {
      kicker: 'Chapitre 02 · Réglementation Européenne d’Importation',
      title: 'Exigences de l’Union Européenne : EUDR, Ochratoxine A, LMR et TRACES',
      introBeforeEudr:
        'Le marché européen impose des contrôles stricts aux frontières. L’axe central est le règlement',
      eudrInline: 'EUDR (Règl. UE 2023/1115)',
      introAfterEudrBeforeDate: ', exigeant la preuve de zéro déforestation après le',
      cutoffDateBold: '31/12/2020',
      introBeforeTraces: 'et l’enregistrement dans le',
      tracesInline: 'Système TRACES',
      introBeforeOta: ', en plus des plafonds stricts d’',
      otaInline: 'Ochratoxine A (OTA)',
      introBeforeLmr: 'et des',
      lmrInline: 'LMR de pesticides',
      introAfterLmr: '.',
      gpsCardTitle: 'Règles de Coordonnées GPS et Échéances EUDR',
      gpsSmallTitle: 'Surfaces jusqu’à 4 hectares (≤ 4 ha)',
      gpsSmallHeadline: 'Point GPS Unique',
      gpsSmallBody:
        'Il suffit de fournir 1 coordonnée (latitude/longitude à 6 décimales) située à l’intérieur de la parcelle de café.',
      gpsLargeTitle: 'Surfaces supérieures à 4 hectares (> 4 ha)',
      gpsLargeHeadline: 'Polygone Complet (GeoJSON)',
      gpsLargeBody:
        'Le contour périmétrique fermé en coordonnées géographiques (WGS 84) délimitant toute la parcelle est obligatoire.',
      deadlineLargeLabel: 'Moyens et Grands Opérateurs UE',
      deadlineLargeValue: 'Échéance officielle : 30 décembre 2026',
      deadlineSmallLabel: 'Micro et Petites Entreprises',
      deadlineSmallValue: 'Échéance officielle : 30 juin 2027',
      fig2Alt: 'Laboratoire technique d’analyse physique et d’humidité du café pour l’exportation UE',
      fig2Caption:
        'Fig. 2 — Le contrôle de l’humidité (11–12%) et les analyses accréditées ISO/IEC 17025 garantissent le respect de l’OTA (≤ 3,0 µg/kg) et des LMR UE.',
      laws: [
        {
          code: 'Règlement (UE) 2023/1115 — EUDR',
          title: 'Café Zéro Déforestation Après le 31/12/2020',
          agency: 'Commission Européenne',
          summary:
            'Interdit l’entrée dans l’UE de café issu de terres déboisées ou dégradées après le 31/12/2020. Exige une DDS avec géolocalisation exacte.',
          practicalRequirement:
            'Polygone GeoJSON obligatoire pour parcelles > 4 ha ; point GPS unique autorisé pour ≤ 4 ha. Échéances : 30/12/2026 et 30/06/2027.',
        },
        {
          code: 'Règlement (UE) 2023/915',
          title: 'Seuils Maximaux d’Ochratoxine A (OTA)',
          agency: 'EFSA / Union Européenne',
          summary:
            'Fixe des limites strictes pour la mycotoxine OTA : max. 3,0 µg/kg pour le café torréfié et 5,0 µg/kg pour le café soluble.',
          practicalRequirement:
            'Maîtriser le séchage jusqu’à 11–12% d’humidité et effectuer des tests accrédités ISO/IEC 17025.',
        },
        {
          code: 'Règlement (CE) nº 396/2005',
          title: 'Limites Maximales de Résidus (LMR) de Pesticides',
          agency: 'Union Européenne',
          summary:
            'Définit les teneurs maximales tolérées (mg/kg) dans les grains verts importés. Toute molécule non approuvée tombe à 0,01 mg/kg.',
          practicalRequirement:
            'Bannir les substances interdites (Chlorpyrifos, Paraquat, Carbendazime) et respecter les délais avant récolte.',
        },
        {
          code: 'Plateforme TRACES NT',
          title: 'Trade Control & Expert System et Numéro DDS',
          agency: 'DG SANTE / Douanes UE',
          summary:
            'Portail européen recevant les Déclarations de Diligence Raisonnée (DDS), les Certificats d’Inspection Biologique (COI) et les ePhyto.',
          practicalRequirement:
            'Sans numéro de référence DDS généré dans TRACES, l’importateur ne peut pas dédouaner le café dans l’UE.',
        },
      ],
    },
    midCtaKicker: 'Outils Pratiques AgroCertifica',
    c3: {
      kicker: 'Chapitre 03 · Écarts Réglementaires Critiques',
      title: 'Comparatif : Marché Intérieur Brésilien vs. Union Européenne',
      intro:
        'Un lot parfaitement légal au Brésil peut être bloqué aux douanes européennes. Comparez les exigences point par point.',
      colTopic: 'Critère Technique',
      colBr: 'Marché Intérieur (Brésil)',
      colEu: 'Union Européenne (Export)',
      colRisk: 'Risque de Non-Conformité',
      rows: [
        {
          topic: 'Géolocalisation Parcellaire (EUDR)',
          brazilDomestic: 'Seul le périmètre global du CAR est exigé.',
          europeanUnionExport: 'GPS obligatoire par parcelle (polygone > 4 ha ou point ≤ 4 ha) post-31/12/2020.',
          riskIfIgnored: 'Blocage immédiat en douane UE et amendes jusqu’à 4% du CA de l’importateur.',
        },
        {
          topic: 'Ochratoxine A (Mycotoxines)',
          brazilDomestic: 'L’ANVISA fixe 10 µg/kg pour café torréfié/soluble.',
          europeanUnionExport: 'Le Règl. UE 2023/915 abaisse le plafond à 3,0 µg/kg (torréfié) et 5,0 µg/kg (soluble).',
          riskIfIgnored: 'Rejet ou destruction du lot au port européen et alerte RASFF.',
        },
        {
          topic: 'Résidus de Pesticides (LMR)',
          brazilDomestic: 'Suit les monographies ANVISA (souvent plus permissives).',
          europeanUnionExport: 'Le Règl. CE 396/2005 impose des LMR strictes (0,01–0,10 mg/kg).',
          riskIfIgnored: 'Refoulement du conteneur avec frais de fret et de surestaries.',
        },
        {
          topic: 'Certification Biologique',
          brazilDomestic: 'Label SisOrg (Loi 10.831/2003) valable au Brésil.',
          europeanUnionExport: 'Aucune équivalence Brésil–UE : audit Règl. UE 2018/848 + COI dans TRACES exigés.',
          riskIfIgnored: 'Le café perd son statut bio à l’arrivée et est dédouané comme conventionnel.',
        },
        {
          topic: 'Documents d’Expédition',
          brazilDomestic: 'Facture électronique (NF-e) et bon d’entrepôt simple.',
          europeanUnionExport: 'DU-E Siscomex + LPCO + ePhyto + DDS TRACES + certificat COB/ISO 17025.',
          riskIfIgnored: 'Rétention douanière au Brésil ou au port européen de destination.',
        },
      ],
    },
    c4: {
      kicker: 'Chapitre 04 · Labels & Règle Biologique',
      title: 'Certifications Volontaires (4C, Rainforest, Fairtrade) et Café Biologique',
      introBeforeSisorg:
        'Au-delà des lois obligatoires, les labels privés apportent des primes et facilitent la diligence EUDR. Pour le bio, il est crucial de distinguer la',
      sisorgInline: 'Loi 10.831/2003 (SisOrg)',
      introBetweenSisorgCoi: 'et le',
      coiInline: 'COI européen',
      introAfterCoi: '.',
      standards: [
        {
          name: '4C (Common Code for the Coffee Community)',
          focus: 'Durabilité de base et traçabilité à grande échelle',
          structure: 'Vérification périodique par entité gestionnaire (groupes, fermes ou coopératives).',
          marketBenefit: 'Porte d’entrée vers les grands torréfacteurs européens avec module add-on EUDR.',
        },
        {
          name: 'Rainforest Alliance',
          focus: 'Biodiversité, préservation des écosystèmes et droits du travail',
          structure: 'Audit annuel axé sur l’agriculture régénérative et la gestion des intrants.',
          marketBenefit: 'Forte demande en distribution européenne et outil géospatial EUDR intégré.',
        },
        {
          name: 'Fairtrade (Commerce Équitable)',
          focus: 'Coopératives de petits producteurs (SPO), prix minimum et prime sociale',
          structure: 'Audit indépendant FLOCERT exigeant gouvernance démocratique et SCI.',
          marketBenefit: 'Plancher garanti (1,80 $/lb lavé), +0,20 $/lb Prime Sociale et +0,30 $/lb Bio.',
        },
      ],
      organicKicker: 'Agriculture Biologique Brésil vs. Union Européenne',
      organicTitle: 'Absence d’Équivalence : SisOrg (Loi 10.831/2003) vs. Règl. (UE) 2018/848',
      organicBullet1Lead: 'Pas d’accord d’équivalence Brésil–UE :',
      organicBullet1Body:
        'Le label brésilien SisOrg vaut uniquement au Brésil. L’exportation bio vers l’Europe exige un audit direct selon le',
      organicBullet1Bold: 'Règlement (UE) 2018/848',
      organicBullet2Lead: 'COI Obligatoire dans TRACES :',
      organicBullet2Body:
        'Chaque expédition bio requiert l’émission électronique du Certificate of Inspection (COI) dans TRACES avant le départ du navire.',
      organicBullet3Lead: 'Période de Conversion (2 à 3 ans) :',
      organicBullet3Body: 'Les caféiers pérennes exigent jusqu’à',
      organicBullet3Bold: '36 mois (3 ans)',
      organicBullet3End:
        'sans intrants chimiques interdits (ou 24 mois selon historique audité) avant la première récolte certifiée biologique.',
      fig3Alt: 'Agronome et caféiculteur évaluant la plantation',
      fig3Caption:
        'Fig. 3 — Inspection de transition biologique et préparation documentaire pour double certification Fairtrade + Règl. (UE) 2018/848.',
      climateKicker: 'Innovation Technologique & Résilience Climatique',
      climateTitle: 'Systèmes Agroforestiers, Sol Vivant et Adaptation Climatique',
      climateIntro:
        'Au-delà de l’arrêt des intrants de synthèse, la caféiculture durable brésilienne renforce sa résilience face aux extrêmes climatiques :',
      climateB1Lead: 'Agroforesterie (Café sous Ombrage) :',
      climateB1Body:
        'association avec des essences arborées pour atténuer les pics thermiques, réduire l’évapotranspiration et enrichir la biodiversité.',
      climateB2Lead: 'Régénération de la Santé des Sols :',
      climateB2Body:
        'bio-intrants microbiens, compostage de la pulpe/parche et plantes de couverture pour séquestrer le carbone et retenir l’eau.',
      climateB3Lead: 'Adaptation au Changement Climatique :',
      climateB3Body:
        'protection des sources, courbes de niveau et suivi agrométéorologique pour stabiliser rendements et qualité.',
      climateFooter:
        'Référence alignée sur les orientations de la FAO pour la résilience climatique en caféiculture de montagne.',
      socialKicker: 'Inclusion Socioéconomique & Groupes Vulnérables',
      socialTitle: 'Inclusion Sociale et Travail Décent en Caféiculture',
      socialIntro:
        'La durabilité sociale vers l’UE dépasse la norme NR-31 et vise des opportunités équitables sur toute la filière :',
      socialB1Lead: 'Agriculture Familiale, Femmes et Jeunes :',
      socialB1Body:
        'appui technique inclusif aux productrices (accès au crédit et titres fonciers), relève des jeunes via l’agrotech et renforcement familial.',
      socialB2Lead: 'Travailleurs Saisonniers de Récolte :',
      socialB2Body:
        'recrutement équitable, contrats formels, logements dignes, eau potable et protection contre les horaires abusifs.',
      socialB3Lead: 'Gouvernance Coopérative & Prime Fairtrade :',
      socialB3Body:
        'affectation démocratique de la Prime Sociale en assemblée générale vers les infrastructures locales, la formation et la sécurité.',
      socialFooter:
        'En cohérence avec les programmes Travail Décent et Recrutement Équitable de l’OIT (Vision Zero Fund).',
      criticalKicker: 'Analyse Fondée sur des Preuves · Banque Mondiale, OIT & Chaînes de Valeur',
      criticalTitle: 'Regard Critique : Efficacité, Limites et Inégalités dans la Filière Café',
      criticalIntro:
        'Si les labels Fairtrade et Rainforest Alliance soutiennent les bonnes pratiques et les prix planchers, des études indépendantes (Banque mondiale, OIT) soulignent des limites structurelles majeures :',
      critical1Title: '01 · Impacts Régionaux Inégaux',
      critical1Body:
        'Les bénéfices nets varient fortement selon les régions : les zones bien reliées aux ports et encadrées captent des gains plus rapides que les régions isolées.',
      critical2Title: '02 · Risque d’Exclusion des Petits Producteurs',
      critical2Body:
        'Les coûts d’audit, analyses ISO 17025 et exigences numériques EUDR (GeoJSON et TRACES) peuvent exclure les petits producteurs hors coopérative.',
      critical3Title: '03 · Concentration de Valeur en Aval',
      critical3Body:
        'Même avec les primes versées à l’origine, la majeure partie de la marge financière reste concentrée dans la torréfaction, la marque et la distribution dans les pays importateurs.',
    },
    profileTips: {
      small: {
        c1: 'Maintenez votre CAR actif et utilisez la facturation simplifiée via votre coopérative pour alimenter la DU-E d’exportation.',
        c2: 'Bonne nouvelle : pour les parcelles ≤ 4 ha, l’EUDR autorise un seul point GPS par parcelle sans relevé topographique coûteux.',
        c3: 'Ne mélangez jamais des lots séchés à même la terre avec ceux séchés sur lits surélevés afin de rester sous 3,0 µg/kg d’OTA.',
        c4: 'Adhérer à une coopérative certifiée Fairtrade SPO réduit fortement les frais d’audit et garantit le plancher de 1,80 $/lb + Prime.',
      },
      medium_large: {
        c1: 'Auditez chaque année la conformité NR-31 (EPI et saisonniers) et obtenez les certificats COB et ISO 17025 avant contrat FOB.',
        c2: 'Attention : toute parcelle > 4 ha exige un polygone GeoJSON fermé (min. 4 sommets) et l’échéance des grandes/moyennes entreprises est le 30/12/2026.',
        c3: 'Respectez strictement les délais avant récolte : les LMR européennes (Règl. CE 396/2005) sont souvent 5× à 10× plus strictes que celles de l’ANVISA.',
        c4: 'Pour une exploitation patronale individuelle, privilégiez Rainforest Alliance ou 4C (Fairtrade café étant réservé aux coopératives SPO).',
      },
      cooperative: {
        c1: 'Centralisez les reçus CAR, registres NR-31 et ePhyto dans le Système de Contrôle Interne (SCI) pour fluidifier les DU-E collectives.',
        c2: 'Consolidez une base géospatiale (points ≤ 4 ha et polygones > 4 ha) pour 100% des membres livrant des lots afin de soumettre la DDS sur TRACES.',
        c3: 'Constituez des lots homogènes à 11–12% d’humidité et réalisez des analyses composites LMR/OTA avant empotage.',
        c4: 'Combinez Fairtrade SPO + Bio UE 2018/848 pour cumuler +0,30 $/lb de différentiel biologique au plancher de 1,80 $/lb et gérer les COI sur TRACES.',
      },
    },
  },
  de: {
    c1: {
      kicker: 'Kapitel 01 · Herkunft & Zollabfertigung',
      title: 'Brasilianisches Kaffee- und Exportrecht',
      introBeforeCar:
        'Vor der Verschiffung ab Santos, Paranaguá oder Vitória muss der Kaffee den MAPA-Qualitätsnormen entsprechen, im',
      introBetweenCarEphyto: 'erfasst sein, die Arbeitsnorm NR-31 erfüllen und per',
      introBetweenEphytoDue: 'sowie',
      introAfterDue: 'abgefertigt werden.',
      carInline: 'CAR',
      ephytoInline: 'ePhyto',
      dueInline: 'DU-E im Siscomex',
      laws: [
        {
          code: 'IN MAPA Nr. 8/2003',
          title: 'Offizielle Brasilianische Rohkaffee-Klassifizierung (COB)',
          agency: 'MAPA',
          summary:
            'Technische Vorschrift für Rohkaffee. Definiert Fehlerzählung in 300-g-Proben (Typen 2–8), Siebgrößen und Feuchtigkeitsgrenzen.',
          practicalRequirement:
            'Für EU-Exporte Feuchtigkeit bei 11,0%–12,0% und COB Typ 2/3 bis 3/4 mit akkreditiertem Gutachten einhalten.',
        },
        {
          code: 'Verordnung SDA Nr. 570/2022',
          title: 'Offizieller Röstkaffee-Standard',
          agency: 'MAPA / SDA',
          summary:
            'Legt strenge Grenzwerte für Verunreinigungen (max. 1%), Fremdstoffe und Feuchtigkeit bei gerösteten Bohnen oder gemahlenem Kaffee fest.',
          practicalRequirement:
            'Unverzichtbar für Röstereien, die verpackten Röstkaffee exportieren, inklusive Chargenrückverfolgbarkeit.',
        },
        {
          code: 'CAR (Gesetz Nr. 12.651/2012)',
          title: 'Ländliches Umweltregister & Forstgesetz',
          agency: 'SFB / Bundesstaaten',
          summary:
            'Verpflichtendes nationales Register für Grundstücksgrenzen, Schutzgebiete (APP) und gesetzliche Waldreserve.',
          practicalRequirement:
            'Zentrales Dokument für EU-Importeure zum Nachweis legaler Landnutzung und Entwaldungsfreiheit gemäß EUDR.',
        },
        {
          code: 'Arbeitsnorm NR-31',
          title: 'Arbeitssicherheit & Gesundheit in der Landwirtschaft',
          agency: 'Arbeitsministerium',
          summary:
            'Regelt formelle Erntehelferverträge, Schutzausrüstung (PSA), Unterkünfte, sicheren Transport und verbietet Kinder- oder Zwangsarbeit.',
          practicalRequirement:
            'Die Einhaltung von NR-31 erfüllt zugleich brasilianisches Recht und die Legalitätskriterien von EUDR und Fairtrade.',
        },
        {
          code: 'ePhyto & DU-E (Siscomex)',
          title: 'Elektronisches Pflanzengesundheitszeugnis & Ausfuhranmeldung',
          agency: 'MAPA / Zoll',
          summary:
            'ePhyto übermittelt die Pflanzengesundheitsdaten digital an EU-Häfen, verknüpft mit der einheitlichen Ausfuhranmeldung (DU-E).',
          practicalRequirement:
            'LPCO und ePhyto vor Schiffsankunft ausstellen, um Containerblockaden in Rotterdam, Hamburg oder Antwerpen zu vermeiden.',
        },
      ],
    },
    c2: {
      kicker: 'Kapitel 02 · Europäische Einfuhrvorschriften',
      title: 'EU-Anforderungen: EUDR, Ochratoxin A, RHG und TRACES',
      introBeforeEudr:
        'Der europäische Markt prüft direkt an der Grenze. Im Zentrum steht die',
      eudrInline: 'EUDR (VO EU 2023/1115)',
      introAfterEudrBeforeDate: ', die Entwaldungsfreiheit nach dem',
      cutoffDateBold: '31.12.2020',
      introBeforeTraces: 'sowie eine Meldung im',
      tracesInline: 'TRACES-System',
      introBeforeOta: 'verlangt – neben strengen Grenzwerten für',
      otaInline: 'Ochratoxin A (OTA)',
      introBeforeLmr: 'und',
      lmrInline: 'Pestizid-Rückstände (RHG)',
      introAfterLmr: '.',
      gpsCardTitle: 'EUDR-GPS-Regeln und Anwendungsfristen',
      gpsSmallTitle: 'Flächen bis 4 Hektar (≤ 4 ha)',
      gpsSmallHeadline: 'Einzelner GPS-Punkt',
      gpsSmallBody:
        'Es genügt eine einzelne Koordinate (Breiten-/Längengrad auf 6 Dezimalstellen) innerhalb der Kaffeeparzelle.',
      gpsLargeTitle: 'Flächen über 4 Hektar (> 4 ha)',
      gpsLargeHeadline: 'Vollständiges Polygon (GeoJSON)',
      gpsLargeBody:
        'Verpflichtende geschlossene Umrisslinie im Koordinatensystem WGS 84 für die gesamte Anbaufläche.',
      deadlineLargeLabel: 'Mittlere & Große EU-Marktteilnehmer',
      deadlineLargeValue: 'Offizielle Frist: 30. Dezember 2026',
      deadlineSmallLabel: 'Kleinst- & Kleinunternehmen',
      deadlineSmallValue: 'Offizielle Frist: 30. Juni 2027',
      fig2Alt: 'Labor für physikalische Kaffee- und Feuchtigkeitsanalyse für den EU-Export',
      fig2Caption:
        'Abb. 2 — Feuchtigkeitskontrolle (11–12%) und nach ISO/IEC 17025 akkreditierte Analysen sichern die Einhaltung von OTA (≤ 3,0 µg/kg) und EU-RHG.',
      laws: [
        {
          code: 'Verordnung (EU) 2023/1115 — EUDR',
          title: 'Entwaldungsfreier Kaffee nach dem 31.12.2020',
          agency: 'Europäische Kommission',
          summary:
            'Verbietet EU-Importe von Kaffee von Flächen, die nach dem 31.12.2020 entwaldet wurden. Erfordert eine Sorgfaltserklärung (DDS) mit Geodaten.',
          practicalRequirement:
            'GeoJSON-Polygon für Parzellen > 4 ha; Einzel-GPS-Punkt für ≤ 4 ha. Fristen: 30.12.2026 (Groß/Mittel) und 30.06.2027 (KMU/Klein).',
        },
        {
          code: 'Verordnung (EU) 2023/915',
          title: 'Höchstgehalte für Ochratoxin A (OTA)',
          agency: 'EFSA / Europäische Union',
          summary:
            'Setzt strenge Mykotoxin-Grenzwerte: max. 3,0 µg/kg in Röstkaffee und 5,0 µg/kg in löslichem Kaffee.',
          practicalRequirement:
            'Trocknung auf 11–12% Feuchtigkeit steuern und ISO/IEC 17025-Laboranalysen durchführen.',
        },
        {
          code: 'Verordnung (EG) Nr. 396/2005',
          title: 'Pestizid-Rückstandshöchstgehalte (RHG)',
          agency: 'Europäische Union',
          summary:
            'Regelt maximal zulässige Rückstände (mg/kg) in Rohkaffee. Nicht zugelassene Wirkstoffe fallen auf 0,01 mg/kg.',
          practicalRequirement:
            'Verbotene Wirkstoffe (Chlorpyrifos, Paraquat, Carbendazim) streichen und Wartezeiten einhalten.',
        },
        {
          code: 'TRACES NT Plattform',
          title: 'Trade Control & Expert System und DDS-Referenz',
          agency: 'DG SANTE / EU-Zoll',
          summary:
            'Digitales EU-Portal für EUDR-Sorgfaltserklärungen (DDS), Bio-Kontrollbescheinigungen (COI) und elektronische Pflanzengesundheitszeugnisse.',
          practicalRequirement:
            'Ohne gültige DDS-Referenznummer aus TRACES kann der europäische Zoll keinen Kaffee abfertigen.',
        },
      ],
    },
    midCtaKicker: 'AgroCertifica Praxiswerkzeuge',
    c3: {
      kicker: 'Kapitel 03 · Kritische Regelungslücken',
      title: 'Vergleich: Brasilianischer Binnenmarkt vs. Europäische Union',
      intro:
        'Eine für den brasilianischen Inlandsmarkt völlig legale Partie kann am EU-Zoll abgewiesen werden. Sehen Sie die Unterschiede im Detail.',
      colTopic: 'Technisches Kriterium',
      colBr: 'Inlandsmarkt (Brasilien)',
      colEu: 'Europäische Union (Export)',
      colRisk: 'Risiko bei Nichtbeachtung',
      rows: [
        {
          topic: 'Parzellen-Geolokalisierung (EUDR)',
          brazilDomestic: 'Nur Gesamtumfang im CAR erforderlich.',
          europeanUnionExport: 'GPS je Parzelle (Polygon > 4 ha oder Punkt ≤ 4 ha) mit Stichtag 31.12.2020.',
          riskIfIgnored: 'Sofortiger EU-Zollstopp und Bußgelder bis 4% des Importeurumsatzes.',
        },
        {
          topic: 'Ochratoxin A (Mykotoxine)',
          brazilDomestic: 'ANVISA erlaubt 10 µg/kg bei Röst-/Instantkaffee.',
          europeanUnionExport: 'VO (EU) 2023/915 senkt Grenzwert auf 3,0 µg/kg (Röst) bzw. 5,0 µg/kg (löslich).',
          riskIfIgnored: 'Zurückweisung oder Vernichtung im EU-Hafen plus RASFF-Meldung.',
        },
        {
          topic: 'Pestizidrückstände (RHG)',
          brazilDomestic: 'Folgt ANVISA-Monografien (oft höhere Toleranzen).',
          europeanUnionExport: 'VO (EG) 396/2005 erzwingt EU-RHG (0,01–0,10 mg/kg) im Multirückstandstest.',
          riskIfIgnored: 'Rücksendung des Containers zu Lasten des Exporteurs.',
        },
        {
          topic: 'Bio-Zertifizierung',
          brazilDomestic: 'SisOrg-Siegel (Gesetz 10.831/2003) gilt im Inland.',
          europeanUnionExport: 'Kein Gleichwertigkeitsabkommen: Audit nach VO (EU) 2018/848 + TRACES COI nötig.',
          riskIfIgnored: 'Verlust des Bio-Status bei Ankunft; Verzollung als konventionell.',
        },
        {
          topic: 'Versanddokumente',
          brazilDomestic: 'Elektronische Rechnung (NF-e) und einfacher Lagerschein.',
          europeanUnionExport: 'Siscomex DU-E + LPCO + ePhyto + TRACES DDS + COB/ISO-17025-Bericht.',
          riskIfIgnored: 'Zollzurückbehaltung in Brasilien oder im EU-Zielhafen.',
        },
      ],
    },
    c4: {
      kicker: 'Kapitel 04 · Freiwillige Siegel & Bio-Regeln',
      title: 'Freiwillige Zertifizierungen (4C, Rainforest, Fairtrade) & Bio-Anbau',
      introBeforeSisorg:
        'Zusätzlich zu gesetzlichen Vorgaben schaffen private Siegel Preisprämien und erleichtern die EUDR-Prüfung. Im Bio-Bereich ist der Unterschied zwischen',
      sisorgInline: 'Gesetz 10.831/2003 (SisOrg)',
      introBetweenSisorgCoi: 'und der',
      coiInline: 'EU-COI',
      introAfterCoi: 'entscheidend.',
      standards: [
        {
          name: '4C (Common Code for the Coffee Community)',
          focus: 'Basis-Nachhaltigkeit & skalierbare Rückverfolgbarkeit',
          structure: 'Regelmäßige Verifizierung je Management-Einheit (Gruppen, Farmen oder Kooperativen).',
          marketBenefit: 'Einstieg zu großen EU-Röstereien inklusive kompatiblem EUDR-Zusatzmodul.',
        },
        {
          name: 'Rainforest Alliance',
          focus: 'Biodiversität, Ökosystemschutz & Arbeitsrechte',
          structure: 'Jährliches Audit mit Fokus auf regenerative Landwirtschaft und Betriebsführung.',
          marketBenefit: 'Starke Nachfrage im EU-Einzelhandel und integriertes Geo-Tool für EUDR.',
        },
        {
          name: 'Fairtrade',
          focus: 'Kleinbauern-Kooperativen (SPO), Mindestpreis & Sozialprämie',
          structure: 'Unabhängiges FLOCERT-Audit mit demokratischer Satzung und Internem Kontrollsystem.',
          marketBenefit: 'Garantierter Mindestpreis (1,80 $/lb gewaschen), +0,20 $/lb Prämie und +0,30 $/lb Bio.',
        },
      ],
      organicKicker: 'Bio-Anbau Brasilien vs. Europäische Union',
      organicTitle: 'Keine Gleichwertigkeit: SisOrg (Gesetz 10.831/2003) vs. VO (EU) 2018/848',
      organicBullet1Lead: 'Kein Gleichwertigkeitsabkommen Brasilien–EU:',
      organicBullet1Body:
        'Das brasilianische SisOrg-Siegel gilt nur im Inland. Für EU-Bio-Exporte ist eine direkte Zertifizierung nach',
      organicBullet1Bold: 'Verordnung (EU) 2018/848',
      organicBullet2Lead: 'Pflicht-COI in TRACES:',
      organicBullet2Body:
        'Jede Bio-Lieferung benötigt ein elektronisches Certificate of Inspection (COI) in TRACES vor Schiffsabfahrt.',
      organicBullet3Lead: 'Umstellungszeitraum (2 bis 3 Jahre):',
      organicBullet3Body: 'Mehrjährige Kaffeepflanzen benötigen bis zu',
      organicBullet3Bold: '36 Monate (3 Jahre)',
      organicBullet3End:
        'ohne verbotene synthetische Mittel (bzw. 24 Monate bei belegter Historie) vor der ersten anerkannten Bio-Ernte.',
      fig3Alt: 'Agronomin und Genossenschaftsbauer prüfen Kaffeepflanzung',
      fig3Caption:
        'Abb. 3 — Technische Bio-Umstellungsinspektion und Dokumentenvorbereitung für Fairtrade + VO (EU) 2018/848.',
      climateKicker: 'Technologische Innovation & Klimaresilienz',
      climateTitle: 'Agroforstsysteme, Lebender Boden & Klimaanpassung',
      climateIntro:
        'Über den Verzicht auf synthetische Betriebsmittel hinaus setzt nachhaltiger Kaffeeanbau in Brasilien auf hohe Klimaresilienz:',
      climateB1Lead: 'Agroforstsysteme (Schattenkaffee):',
      climateB1Body:
        'geplanter Mischanbau mit heimischen oder Fruchtbäumen zur Minderung von Hitzespitzen, weniger Verdunstung und höherer Biodiversität.',
      climateB2Lead: 'Regeneration der Bodengesundheit:',
      climateB2Body:
        'mikrobielle Bio-Inputs, Kompostierung von Kaffeeschalen und Zwischenfrucht-Begrünung für Kohlenstoffbindung und Wasserspeicherung.',
      climateB3Lead: 'Anpassung an den Klimawandel:',
      climateB3Body:
        'Quellenschutz, Konturanbau und Agrarmeteorologie zur Stabilisierung von Ertrag und Tassenqualität bei Dürreperioden.',
      climateFooter:
        'Fachreferenz gemäß FAO-Leitlinien für Klimaresilienz im Bergkaffeeanbau.',
      socialKicker: 'Sozioökonomische Inklusion & Schutzgruppen',
      socialTitle: 'Soziale Inklusion & Menschenwürdige Arbeit im Kaffeeanbau',
      socialIntro:
        'Soziale Nachhaltigkeit beim EU-Export geht über die NR-31-Basis hinaus und schafft faire Chancen:',
      socialB1Lead: 'Familienbetriebe, Frauen & Jugend:',
      socialB1Body:
        'inklusive Beratung für Kaffeebäuerinnen (Kreditzugang und Parzellentitel), Jugendnachfolge durch Agrartechnologie und Stärkung von Kleinbetrieben.',
      socialB2Lead: 'Saisonale Erntehelfer:',
      socialB2Body:
        'faire Anwerbung, formelle Verträge, würdige Unterkünfte, Trinkwasser und Schutz vor überlangen Arbeitszeiten.',
      socialB3Lead: 'Genossenschafts-Governance & Fairtrade-Prämie:',
      socialB3Body:
        'demokratische Verwendung der Sozialprämie per Generalversammlung für Infrastruktur, Jugend-/Frauenförderung und Arbeitssicherheit.',
      socialFooter:
        'Im Einklang mit den Programmen für Menschenwürdige Arbeit und Faire Anwerbung der IAO (Vision Zero Fund).',
      criticalKicker: 'Evidenzbasierte Analyse · Weltbank, IAO & Globale Wertschöpfungsketten',
      criticalTitle: 'Kritische Sicht: Wirksamkeit, Grenzen & Ungleichheiten',
      criticalIntro:
        'Obwohl Siegel wie Fairtrade und Rainforest Alliance gute Praktiken und Mindestpreise fördern, zeigen unabhängige Studien (Weltbank, IAO) strukturelle Grenzen auf:',
      critical1Title: '01 · Ungleiche Regionale Effekte',
      critical1Body:
        'Nettovorteile schwanken stark zwischen Regionen. Hafennahe Betriebe mit guter Beratung erzielen schnellere Erträge als abgelegene Kleinregionen.',
      critical2Title: '02 · Ausgrenzungsrisiko für Kleinbauern',
      critical2Body:
        'Hohe Auditkosten, ISO-17025-Labortests und digitale EUDR-Pflichten (GeoJSON/TRACES) können unorganisierte Kleinbauern vom Markt ausschließen.',
      critical3Title: '03 · Wertschöpfungskonzentration beim Handel',
      critical3Body:
        'Trotz Nachhaltigkeitsprämien am Ursprung verbleibt der größte Teil der Finanzmarge bei Röstung, Marke und Einzelhandel in Importländern.',
    },
    profileTips: {
      small: {
        c1: 'Halten Sie Ihr CAR aktiv und nutzen Sie die vereinfachte Erzeuger-Rechnung über Ihre Kooperative für die Ausfuhranmeldung DU-E.',
        c2: 'Gute Nachricht: Bei Parzellen bis 4 Hektar genügt unter EUDR 1 einzelner GPS-Punkt je Parzelle ohne teure Vermessung.',
        c3: 'Mischen Sie bei der Anlieferung niemals auf Erde getrockneten Kaffee mit Hochbett-Partien, um unter 3,0 µg/kg OTA zu bleiben.',
        c4: 'Der Beitritt zu einer Fairtrade-SPO-Kooperative senkt Auditkosten drastisch und sichert den Mindestpreis von 1,80 $/lb plus Prämie.',
      },
      medium_large: {
        c1: 'Prüfen Sie jährlich die NR-31-Compliance (PSA-Listen, Saisonverträge) und sichern Sie COB- und ISO-17025-Berichte vor FOB-Abschluss.',
        c2: 'Wichtig: Jede Fläche über 4 Hektar braucht ein geschlossenes GeoJSON-Polygon (mind. 4 Punkte); Frist für mittlere/große Betriebe ist 30.12.2026.',
        c3: 'Halten Sie strenge Vor-Ernte-Wartezeiten ein: EU-RHG (VO EG 396/2005) sind meist 5× bis 10× strenger als ANVISA-Werte.',
        c4: 'Für Einzelbetriebe mit Festangestellten eignen sich Rainforest Alliance oder 4C (da Fairtrade Kaffee nur für SPO-Kooperativen gilt).',
      },
      cooperative: {
        c1: 'Bündeln Sie CAR-Belege, NR-31-Nachweise und ePhyto im Internen Kontrollsystem (IKS) zur Beschleunigung kollektiver DU-E-Meldungen.',
        c2: 'Führen Sie eine Geodatenbank mit Einzelpunkten (≤ 4 ha) und Polygonen (> 4 ha) für 100% der liefernden Mitglieder für TRACES-DDS.',
        c3: 'Bilden Sie homogene Partien (11–12% Feuchtigkeit) und lassen Sie Sammelproben vor Verladung auf RHG und OTA prüfen.',
        c4: 'Kombinieren Sie Fairtrade SPO + EU-Bio 2018/848 für +0,30 $/lb Bio-Aufschlag auf den 1,80 $/lb Mindestpreis und COI-Abwicklung in TRACES.',
      },
    },
  },
  es: {
    c1: {
      kicker: 'Capítulo 01 · Origen y Despacho Aduanero',
      title: 'Legislación Cafetalera y Exportadora en Brasil',
      introBeforeCar:
        'Antes de embarcar un contenedor en Santos, Paranaguá o Vitória, el café debe cumplir las normas físicas del MAPA, estar mapeado en el',
      introBetweenCarEphyto: ', cumplir la normativa laboral (NR-31) y habilitarse vía',
      introBetweenEphytoDue: 'y',
      introAfterDue: '.',
      carInline: 'CAR',
      ephytoInline: 'ePhyto',
      dueInline: 'DU-E en Siscomex',
      laws: [
        {
          code: 'IN MAPA nº 8/2003',
          title: 'Clasificación Oficial Brasileña (COB) de Café Verde',
          agency: 'MAPA',
          summary:
            'Reglamento técnico de identidad y calidad del café verde. Define el conteo de defectos en muestra de 300 g (Tipos 2 a 8), mallas y humedad.',
          practicalRequirement:
            'Para envíos a la UE, mantenga humedad de 11,0%–12,0% y clasificación COB Tipo 2/3 a 3/4 con informe acreditado.',
        },
        {
          code: 'Resolución SDA nº 570/2022',
          title: 'Estándar Oficial de Café Tostado',
          agency: 'MAPA / SDA',
          summary:
            'Establece límites estrictos de impurezas (máx. 1%), materias extrañas y humedad para café tostado en grano o molido.',
          practicalRequirement:
            'Esencial para tostadores que exportan café envasado al detalle, exigiendo trazabilidad de lote y etiquetado fiel.',
        },
        {
          code: 'CAR (Ley nº 12.651/2012)',
          title: 'Catastro Ambiental Rural y Código Forestal',
          agency: 'SFB / Estados',
          summary:
            'Registro electrónico nacional obligatorio que delimita el perímetro de la finca, Áreas de Preservación Permanente (APP) y Reserva Legal.',
          practicalRequirement:
            'Documento base exigido por importadores europeos para demostrar legalidad de tierras y cero deforestación bajo el EUDR.',
        },
        {
          code: 'Norma Reglamentaria NR-31',
          title: 'Seguridad y Salud en el Trabajo Rural',
          agency: 'MTE',
          summary:
            'Regula la contratación formal de cosechadores, entrega de EPP, áreas de descanso, transporte seguro y prohíbe trabajo infantil o forzoso.',
          practicalRequirement:
            'Cumplir la NR-31 satisface la ley brasileña y el criterio de legalidad laboral exigido por el EUDR y Fairtrade.',
        },
        {
          code: 'ePhyto y DU-E (Siscomex)',
          title: 'Certificado Fitosanitario Electrónico y Despacho Aduanero',
          agency: 'MAPA / Aduana',
          summary:
            'El ePhyto transmite electrónicamente la conformidad fitosanitaria a las autoridades europeas, vinculado a la Declaración Única de Exportación (DU-E).',
          practicalRequirement:
            'Emitir LPCO y ePhyto antes de la llegada del buque para evitar retenciones en Róterdam, Hamburgo o Amberes.',
        },
      ],
    },
    c2: {
      kicker: 'Capítulo 02 · Regulación Europea de Importación',
      title: 'Exigencias de la Unión Europea: EUDR, Ocratoxina A, LMR y TRACES',
      introBeforeEudr:
        'El mercado europeo impone controles directos en frontera. El eje central es el',
      eudrInline: 'EUDR (Reg. UE 2023/1115)',
      introAfterEudrBeforeDate: ', que exige prueba de cero deforestación posterior al',
      cutoffDateBold: '31/12/2020',
      introBeforeTraces: 'y registro en el',
      tracesInline: 'Sistema TRACES',
      introBeforeOta: ', además de límites estrictos de',
      otaInline: 'Ocratoxina A (OTA)',
      introBeforeLmr: 'y',
      lmrInline: 'LMR de plaguicidas',
      introAfterLmr: '.',
      gpsCardTitle: 'Reglas de Coordenadas GPS y Plazos del EUDR',
      gpsSmallTitle: 'Áreas hasta 4 hectáreas (≤ 4 ha)',
      gpsSmallHeadline: 'Punto Único de GPS',
      gpsSmallBody:
        'Basta aportar 1 coordenada (latitud y longitud con 6 decimales) ubicada dentro de la parcela de café.',
      gpsLargeTitle: 'Áreas mayores a 4 hectáreas (> 4 ha)',
      gpsLargeHeadline: 'Polígono Completo (GeoJSON)',
      gpsLargeBody:
        'Contorno perimetral cerrado obligatorio en coordenadas geográficas (WGS 84) delimitando todo el cultivo.',
      deadlineLargeLabel: 'Medianas y Grandes Operadoras UE',
      deadlineLargeValue: 'Plazo oficial: 30 de diciembre de 2026',
      deadlineSmallLabel: 'Micro y Pequeñas Empresas',
      deadlineSmallValue: 'Plazo oficial: 30 de junio de 2027',
      fig2Alt: 'Laboratorio técnico de análisis físico y humedad de café para exportación europea',
      fig2Caption:
        'Fig. 2 — Control de humedad (11–12%) y análisis acreditados ISO/IEC 17025 garantizan cumplimiento de Ocratoxina A (≤ 3,0 µg/kg) y LMR europeo.',
      laws: [
        {
          code: 'Reglamento (UE) 2023/1115 — EUDR',
          title: 'Café Libre de Deforestación Post-31/12/2020',
          agency: 'Comisión Europea',
          summary:
            'Prohíbe el ingreso a la UE de café procedente de tierras deforestadas después del 31/12/2020. Exige Declaración de Diligencia Debida (DDS) geolocalizada.',
          practicalRequirement:
            'Polígono GeoJSON obligatorio para parcelas > 4 ha; punto único GPS permitido para ≤ 4 ha. Plazos: 30/12/2026 y 30/06/2027.',
        },
        {
          code: 'Reglamento (UE) 2023/915',
          title: 'Límites Máximos de Ocratoxina A (OTA)',
          agency: 'EFSA / Unión Europea',
          summary:
            'Fija techo sanitario estricto para la micotoxina OTA generada por secado lento o humedad: máx. 3,0 µg/kg en café tostado y 5,0 µg/kg en soluble.',
          practicalRequirement:
            'Controlar el secado hasta 11–12% de humedad y realizar análisis ISO/IEC 17025 en lotes sensibles.',
        },
        {
          code: 'Reglamento (CE) nº 396/2005',
          title: 'Límites Máximos de Residuos de Plaguicidas (LMR)',
          agency: 'Unión Europea',
          summary:
            'Define concentraciones máximas permitidas (mg/kg) en grano verde importado. Moléculas no aprobadas caen al límite analítico de 0,01 mg/kg.',
          practicalRequirement:
            'Eliminar moléculas prohibidas (Clorpirifós, Paraquat, Carbendazim) y respetar períodos de carencia estrictos.',
        },
        {
          code: 'Plataforma TRACES NT',
          title: 'Trade Control & Expert System y Número DDS',
          agency: 'DG SANTE / Aduanas UE',
          summary:
            'Portal europeo que recibe las Declaraciones de Diligencia Debida (DDS), los Certificados de Inspección Orgánica (COI) y ePhyto.',
          practicalRequirement:
            'Sin el número de referencia DDS generado en TRACES, el agente aduanero europeo no puede liberar la importación.',
        },
      ],
    },
    midCtaKicker: 'Herramientas Prácticas AgroCertifica',
    c3: {
      kicker: 'Capítulo 03 · Brechas Regulatorias Críticas',
      title: 'Comparativo: Mercado Interno Brasileño vs. Unión Europea',
      intro:
        'Un lote perfectamente legal en el mercado interno puede ser rechazado en aduana europea. Vea punto por punto qué exige Europa además de la norma local.',
      colTopic: 'Criterio Técnico',
      colBr: 'Mercado Interno (Brasil)',
      colEu: 'Unión Europea (Exportación)',
      colRisk: 'Riesgo de Incumplimiento',
      rows: [
        {
          topic: 'Geolocalización por Parcela (EUDR)',
          brazilDomestic: 'Solo perímetro general en CAR; sin bloqueo comercial por lote.',
          europeanUnionExport: 'GPS obligatorio por parcela (polígono > 4 ha o punto ≤ 4 ha) corte 31/12/2020.',
          riskIfIgnored: 'Bloqueo inmediato en aduana UE y multas de hasta 4% de la facturación del importador.',
        },
        {
          topic: 'Ocratoxina A (Micotoxinas)',
          brazilDomestic: 'RDC ANVISA prevé 10 µg/kg para tostado/soluble.',
          europeanUnionExport: 'Reg. UE 2023/915 reduce el techo a 3,0 µg/kg (tostado) y 5,0 µg/kg (soluble).',
          riskIfIgnored: 'Rechazo o destrucción del lote en puerto europeo y alerta RASFF.',
        },
        {
          topic: 'Residuos de Plaguicidas (LMR)',
          brazilDomestic: 'Sigue monografías ANVISA (tolerancias habitualmente más altas).',
          europeanUnionExport: 'Reg. CE 396/2005 aplica LMR UE (0,01–0,10 mg/kg) con cribado multirresiduo.',
          riskIfIgnored: 'Devolución del contenedor con costos de flete y demora al exportador.',
        },
        {
          topic: 'Certificación Orgánica',
          brazilDomestic: 'Sello SisOrg (Ley 10.831/2003) suficiente en Brasil.',
          europeanUnionExport: 'Sin equivalencia Brasil–UE: exige auditoría Reg. UE 2018/848 + COI en TRACES.',
          riskIfIgnored: 'El café pierde el estatus orgánico al llegar y entra como convencional.',
        },
        {
          topic: 'Documentación de Embarque',
          brazilDomestic: 'Factura electrónica (NF-e) y guía simple entre bodegas.',
          europeanUnionExport: 'DU-E Siscomex + LPCO + ePhyto + DDS TRACES + informe COB/ISO 17025.',
          riskIfIgnored: 'Retención aduanera en origen o en el puerto europeo de destino.',
        },
      ],
    },
    c4: {
      kicker: 'Capítulo 04 · Sellos de Mercado y Regla Orgánica',
      title: 'Certificaciones Voluntarias (4C, Rainforest, Fairtrade) y Producción Orgánica',
      introBeforeSisorg:
        'Además de los requisitos legales, los sellos privados aportan primas comerciales y facilitan la diligencia EUDR. En orgánicos es clave distinguir la',
      sisorgInline: 'Ley 10.831/2003 (SisOrg)',
      introBetweenSisorgCoi: 'y el',
      coiInline: 'COI europeo',
      introAfterCoi: '.',
      standards: [
        {
          name: '4C (Common Code for the Coffee Community)',
          focus: 'Sostenibilidad base y trazabilidad a gran escala',
          structure: 'Verificación periódica por unidad gestora (grupos, fincas o cooperativas).',
          marketBenefit: 'Puerta de entrada a grandes tostadores europeos con módulo adicional compatible con EUDR.',
        },
        {
          name: 'Rainforest Alliance',
          focus: 'Biodiversidad, conservación de ecosistemas y derechos laborales',
          structure: 'Auditoría anual rigurosa enfocada en agricultura regenerativa y gestión de finca.',
          marketBenefit: 'Alta demanda en retail europeo y herramienta geoespacial integrada para EUDR.',
        },
        {
          name: 'Fairtrade (Comercio Justo)',
          focus: 'Cooperativas de pequeños productores (SPO), precio mínimo y prima social',
          structure: 'Auditoría independiente FLOCERT con gobernanza democrática y SCI.',
          marketBenefit: 'Piso garantizado (US$ 1,80/lb lavado), +US$ 0,20/lb Prima Social y +US$ 0,30/lb Orgánico.',
        },
      ],
      organicKicker: 'Producción Orgánica Brasil vs. Unión Europea',
      organicTitle: 'Ausencia de Equivalencia: SisOrg (Ley 10.831/2003) vs. Reg. (UE) 2018/848',
      organicBullet1Lead: 'Sin acuerdo de equivalencia Brasil–UE:',
      organicBullet1Body:
        'El sello SisOrg permite venta orgánica solo dentro de Brasil. Para exportar a Europa como orgánico se requiere auditoría directa bajo el',
      organicBullet1Bold: 'Reglamento (UE) 2018/848',
      organicBullet2Lead: 'COI Obligatorio en TRACES:',
      organicBullet2Body:
        'Todo embarque orgánico exige la emisión electrónica del Certificate of Inspection (COI) en TRACES antes de zarpar el buque.',
      organicBullet3Lead: 'Período de Conversión (2 a 3 años):',
      organicBullet3Body: 'Los cafetales perennes exigen hasta',
      organicBullet3Bold: '36 meses (3 años)',
      organicBullet3End:
        'de manejo libre de sintéticos prohibidos (o 24 meses según historial auditado) antes de cosechar el primer lote orgánico certificado.',
      fig3Alt: 'Agrónoma y caficultor evaluando plantación de café',
      fig3Caption:
        'Fig. 3 — Inspección técnica de transición orgánica y preparación documental para doble certificación Fairtrade + Reg. (UE) 2018/848.',
      climateKicker: 'Innovación Tecnológica y Resiliencia Climática',
      climateTitle: 'Sistemas Agroforestales, Suelo Vivo y Adaptación Climática',
      climateIntro:
        'Más allá de sustituir insumos sintéticos, la caficultura sostenible avanza con estrategias agronómicas resilientes ante extremos térmicos e hídricos:',
      climateB1Lead: 'Sistemas Agroforestales (Café bajo Sombra):',
      climateB1Body:
        'asocio planificado con árboles nativos o frutales para mitigar picos de calor foliar, reducir la evapotranspiración y elevar la biodiversidad.',
      climateB2Lead: 'Regeneración de la Salud del Suelo:',
      climateB2Body:
        'uso continuo de bioinsumos microbiológicos, compostaje de pulpa/cascarilla y coberturas vegetales para capturar carbono y retener humedad.',
      climateB3Lead: 'Adaptación al Cambio Climático:',
      climateB3Body:
        'protección de nacientes, curvas a nivel y monitoreo agrometeorológico para estabilizar productividad y calidad de taza.',
      climateFooter:
        'Referencia técnica alineada con las directrices de la FAO para resiliencia climática en cafetales de montaña.',
      socialKicker: 'Inclusión Socioeconómica y Grupos Vulnerables',
      socialTitle: 'Inclusión Social y Trabajo Decente en la Caficultura',
      socialIntro:
        'La sostenibilidad social para exportar a la UE supera la norma NR-31 y promueve oportunidades equitativas:',
      socialB1Lead: 'Agricultura Familiar, Mujeres y Jóvenes:',
      socialB1Body:
        'asistencia técnica inclusiva para mujeres caficultoras (crédito y titularidad), relevo generacional juvenil con agrotecnología y apoyo familiar.',
      socialB2Lead: 'Trabajadores Temporales de Cosecha:',
      socialB2Body:
        'contratación justa, registro formal, alojamientos dignos, agua potable y protección contra jornadas abusivas.',
      socialB3Lead: 'Gobernanza Cooperativa y Prima Fairtrade:',
      socialB3Body:
        'asignación democrática de la Prima Social en asamblea para infraestructura comunitaria, capacitación de género/juventud y seguridad laboral.',
      socialFooter:
        'Convergente con los programas de Trabajo Decente y Contratación Equitativa de la OIT (Vision Zero Fund).',
      criticalKicker: 'Análisis Basado en Evidencia · Banco Mundial, OIT y Cadenas Globales',
      criticalTitle: 'Visión Crítica: Eficacia, Limitaciones y Desigualdades en la Cadena del Café',
      criticalIntro:
        'Aunque sellos como Fairtrade y Rainforest Alliance promueven buenas prácticas y protección de precio mínimo, estudios independientes (Banco Mundial, OIT) señalan límites estructurales importantes:',
      critical1Title: '01 · Impactos Regionales Desiguales',
      critical1Body:
        'Los beneficios netos varían mucho entre regiones. Fincas cercanas a puertos y con asistencia técnica capturan retornos más rápidos que zonas aisladas.',
      critical2Title: '02 · Riesgo de Exclusión de Pequeños Productores',
      critical2Body:
        'Los costos anuales de auditoría, análisis ISO 17025 y exigencias digitales del EUDR (GeoJSON y TRACES) pueden excluir a productores fuera de cooperativas.',
      critical3Title: '03 · Concentración de Valor en Destino',
      critical3Body:
        'Aun con primas pagadas en origen, la mayor parte del margen financiero permanece concentrada en las etapas de tueste, marca y venta al detalle en los países importadores.',
    },
    profileTips: {
      small: {
        c1: 'Mantenga activo el CAR de su finca y emita facturación simplificada a través de su cooperativa para integrar la DU-E de exportación.',
        c2: 'Buena noticia: si sus parcelas miden hasta 4 ha, el EUDR permite declarar solo 1 punto GPS único por parcela, sin levantamiento complejo.',
        c3: 'Al entregar café a la cooperativa, nunca mezcle lotes secados en tierra con lotes de cama elevada para mantener la OTA por debajo de 3,0 µg/kg.',
        c4: 'Unirse a una cooperativa certificada Fairtrade SPO reduce drásticamente la tarifa de auditoría y garantiza el piso de US$ 1,80/lb + Prima Social.',
      },
      medium_large: {
        c1: 'Audite anualmente la norma NR-31 (registros de EPP y contratos) y obtenga informes COB e ISO/IEC 17025 antes de cerrar contratos FOB.',
        c2: 'Atención: toda parcela > 4 ha requiere polígono GeoJSON cerrado (mín. 4 vértices) y el plazo para medianas/grandes empresas vence el 30/12/2026.',
        c3: 'Aplique intervalos estrictos antes de la cosecha: los LMR europeos (Reg. CE 396/2005) suelen ser de 5× a 10× más estrictos que los de ANVISA.',
        c4: 'Para fincas individuales patronales, evalúe Rainforest Alliance o 4C (ya que Fairtrade café es exclusivo para cooperativas SPO) u Orgánico UE 2018/848.',
      },
      cooperative: {
        c1: 'Centralice recibos CAR, documentos NR-31 y ePhyto en su Sistema de Control Interno (SCI) para agilizar las DU-E colectivas.',
        c2: 'Construya una base geoespacial consolidando puntos (≤ 4 ha) y polígonos (> 4 ha) del 100% de socios con segregación física para TRACES DDS.',
        c3: 'Forme lotes homogéneos de humedad (11–12%) y realice análisis compuestos de LMR y OTA antes del llenado del contenedor.',
        c4: 'Combine Fairtrade SPO + Orgánico UE 2018/848 para sumar US$ 0,30/lb orgánicos al piso de US$ 1,80/lb y gestionar el COI directamente en TRACES.',
      },
    },
  },
  it: {
    c1: {
      kicker: 'Capitolo 01 · Origine & Sdoganamento',
      title: 'Legislazione Caffeicola ed Esportativa in Brasile',
      introBeforeCar:
        'Prima di imbarcare un container dai porti di Santos, Paranaguá o Vitória, il caffè deve rispettare gli standard fisici MAPA, essere mappato nel',
      introBetweenCarEphyto: ', conforme alle norme sul lavoro (NR-31) e abilitato tramite',
      introBetweenEphytoDue: 'e',
      introAfterDue: '.',
      carInline: 'CAR',
      ephytoInline: 'ePhyto',
      dueInline: 'DU-E su Siscomex',
      laws: [
        {
          code: 'IN MAPA n. 8/2003',
          title: 'Classificazione Ufficiale Brasiliana (COB) del Caffè Verde',
          agency: 'MAPA',
          summary:
            'Regolamento tecnico d’identità e qualità del caffè crudo. Definisce il conteggio dei difetti su 300 g (Tipi 2–8), crivelli e limiti di umidità.',
          practicalRequirement:
            'Per spedizioni verso l’UE, mantenere umidità tra 11,0% e 12,0% e classificazione COB Tipo 2/3–3/4 con certificato accreditato.',
        },
        {
          code: 'Decreto SDA n. 570/2022',
          title: 'Standard Ufficiale del Caffè Torrefatto',
          agency: 'MAPA / SDA',
          summary:
            'Stabilisce limiti severi per impurità (max. 1%), corpi estranei e umidità nel caffè torrefatto in grani o macinato.',
          practicalRequirement:
            'Fondamentale per torrefazioni che esportano caffè confezionato al dettaglio, con tracciabilità di lotto ed etichettatura conforme.',
        },
        {
          code: 'CAR (Legge n. 12.651/2012)',
          title: 'Catasto Ambientale Rurale & Codice Forestale',
          agency: 'SFB / Stati',
          summary:
            'Registro elettronico nazionale obbligatorio che mappa perimetro aziendale, Aree di Preservazione Permanente (APP) e Riserva Legale.',
          practicalRequirement:
            'Documento chiave richiesto dagli importatori europei per dimostrare legalità fondiaria e assenza di deforestazione per l’EUDR.',
        },
        {
          code: 'Norma Regolamentare NR-31',
          title: 'Sicurezza e Salute sul Lavoro Rurale',
          agency: 'Ministero del Lavoro',
          summary:
            'Regola contratti formali degli stagionali, fornitura DPI, aree di riposo, trasporto sicuro e divieto assoluto di lavoro minorile o forzato.',
          practicalRequirement:
            'La conformità NR-31 soddisfa sia la legge brasiliana sia i requisiti di legalità sociale richiesti da EUDR e Fairtrade.',
        },
        {
          code: 'ePhyto & DU-E (Siscomex)',
          title: 'Certificato Fitosanitario Elettronico e Dichiarazione Export',
          agency: 'MAPA / Dogana',
          summary:
            'L’ePhyto trasmette elettronicamente la conformità fitosanitaria alle autorità portuali UE, collegato alla Dichiarazione Unica di Esportazione (DU-E).',
          practicalRequirement:
            'Emettere LPCO ed ePhyto prima dell’arrivo nave per evitare blocchi dei container a Rotterdam, Amburgo o Anversa.',
        },
      ],
    },
    c2: {
      kicker: 'Capitolo 02 · Regolamentazione Europea d’Importazione',
      title: 'Requisiti dell’Unione Europea: EUDR, Ocratossina A, LMR e TRACES',
      introBeforeEudr:
        'Il mercato europeo impone controlli diretti alla frontiera. Il pilastro centrale è il regolamento',
      eudrInline: 'EUDR (Reg. UE 2023/1115)',
      introAfterEudrBeforeDate: ', che impone prova di deforestazione zero dopo il',
      cutoffDateBold: '31/12/2020',
      introBeforeTraces: 'e registrazione nel',
      tracesInline: 'Sistema TRACES',
      introBeforeOta: ', oltre ai limiti rigorosi per',
      otaInline: 'Ocratossina A (OTA)',
      introBeforeLmr: 'e',
      lmrInline: 'LMR dei fitofarmaci',
      introAfterLmr: '.',
      gpsCardTitle: 'Regole sulle Coordinate GPS e Scadenze EUDR',
      gpsSmallTitle: 'Aree fino a 4 ettari (≤ 4 ha)',
      gpsSmallHeadline: 'Punto GPS Singolo',
      gpsSmallBody:
        'È sufficiente fornire 1 coordinata (latitudine e longitudine a 6 decimali) situata all’interno della parcella di caffè.',
      gpsLargeTitle: 'Aree superiori a 4 ettari (> 4 ha)',
      gpsLargeHeadline: 'Poligono Completo (GeoJSON)',
      gpsLargeBody:
        'Obbligatorio il contorno perimetrale chiuso in coordinate geografiche (WGS 84) che delimita l’intera coltivazione.',
      deadlineLargeLabel: 'Medie e Grandi Imprese UE',
      deadlineLargeValue: 'Scadenza ufficiale: 30 dicembre 2026',
      deadlineSmallLabel: 'Micro e Piccole Imprese',
      deadlineSmallValue: 'Scadenza ufficiale: 30 giugno 2027',
      fig2Alt: 'Laboratorio tecnico per analisi fisica e umidità del caffè destinato all’export UE',
      fig2Caption:
        'Fig. 2 — Controllo umidità (11–12%) e analisi accreditate ISO/IEC 17025 garantiscono conformità con Ocratossina A (≤ 3,0 µg/kg) e LMR UE.',
      laws: [
        {
          code: 'Regolamento (UE) 2023/1115 — EUDR',
          title: 'Caffè Senza Deforestazione Post-31/12/2020',
          agency: 'Commissione Europea',
          summary:
            'Vieta l’ingresso nell’UE di caffè proveniente da terreni deforestati o degradati dopo il 31/12/2020. Richiede Dichiarazione di Dovuta Diligenza (DDS) geolocalizzata.',
          practicalRequirement:
            'Poligono GeoJSON obbligatorio per parcelle > 4 ha; punto GPS singolo per ≤ 4 ha. Scadenze: 30/12/2026 (medie/grandi) e 30/06/2027 (micro/piccole).',
        },
        {
          code: 'Regolamento (UE) 2023/915',
          title: 'Limiti Massimi di Ocratossina A (OTA)',
          agency: 'EFSA / Unione Europea',
          summary:
            'Fissa tetti sanitari severi per la micotossina OTA: max. 3,0 µg/kg nel caffè torrefatto e 5,0 µg/kg nel solubile.',
          practicalRequirement:
            'Monitorare l’essiccazione fino a 11–12% di umidità ed eseguire analisi di laboratorio accreditate ISO/IEC 17025.',
        },
        {
          code: 'Regolamento (CE) n. 396/2005',
          title: 'Limiti Massimi di Residui di Fitofarmaci (LMR)',
          agency: 'Unione Europea',
          summary:
            'Definisce le concentrazioni massime consentite (mg/kg) nel caffè verde importato. Le molecole non approvate nell’UE scendono a 0,01 mg/kg.',
          practicalRequirement:
            'Bandire le molecole vietate (Clorpirifos, Paraquat, Carbendazim) e rispettare rigorosi intervalli di carenza pre-raccolta.',
        },
        {
          code: 'Piattaforma TRACES NT',
          title: 'Trade Control & Expert System e Numero DDS',
          agency: 'DG SANTE / Dogane UE',
          summary:
            'Portale digitale europeo che raccoglie le Dichiarazioni di Dovuta Diligenza (DDS), i Certificati di Ispezione Biologica (COI) e gli ePhyto.',
          practicalRequirement:
            'Senza il numero di riferimento DDS generato in TRACES, lo spedizioniere europeo non può sdoganare il caffè.',
        },
      ],
    },
    midCtaKicker: 'Strumenti Pratici AgroCertifica',
    c3: {
      kicker: 'Capitolo 03 · Divari Normativi Critici',
      title: 'Confronto: Mercato Interno Brasiliano vs. Unione Europea',
      intro:
        'Un lotto pienamente legale per il mercato interno brasiliano può essere bloccato alla dogana europea. Confronta punto per punto le richieste aggiuntive dell’UE.',
      colTopic: 'Criterio Tecnico',
      colBr: 'Mercato Interno (Brasile)',
      colEu: 'Unione Europea (Export)',
      colRisk: 'Rischio di Non Conformità',
      rows: [
        {
          topic: 'Geolocalizzazione per Parcella (EUDR)',
          brazilDomestic: 'Richiesto solo il perimetro generale nel CAR; nessun blocco per parcella.',
          europeanUnionExport: 'GPS obbligatorio per parcella (poligono > 4 ha o punto ≤ 4 ha) soglia 31/12/2020.',
          riskIfIgnored: 'Blocco immediato alla dogana UE e sanzioni fino al 4% del fatturato dell’importatore.',
        },
        {
          topic: 'Ocratossina A (Micotossine)',
          brazilDomestic: 'ANVISA prevede 10 µg/kg per caffè torrefatto/solubile.',
          europeanUnionExport: 'Reg. UE 2023/915 riduce il limite a 3,0 µg/kg (torrefatto) e 5,0 µg/kg (solubile).',
          riskIfIgnored: 'Respingimento o distruzione del lotto al porto europeo e allerta RASFF.',
        },
        {
          topic: 'Residui di Fitofarmaci (LMR)',
          brazilDomestic: 'Segue le monografie ANVISA (spesso con tolleranze superiori).',
          europeanUnionExport: 'Reg. CE 396/2005 applica LMR UE (0,01–0,10 mg/kg) con analisi multiresiduo.',
          riskIfIgnored: 'Rinvio del container con costi di nolo e soste a carico dell’esportatore.',
        },
        {
          topic: 'Certificazione Biologica',
          brazilDomestic: 'Marchio SisOrg (Legge 10.831/2003) sufficiente sul mercato nazionale.',
          europeanUnionExport: 'Nessuna equivalenza Brasile–UE: richiede audit Reg. UE 2018/848 + COI su TRACES.',
          riskIfIgnored: 'Il caffè perde la qualifica biologica all’arrivo ed è sdoganato come convenzionale.',
        },
        {
          topic: 'Documentazione di Spedizione',
          brazilDomestic: 'Fattura elettronica (NF-e) e bolla di consegna tra magazzini.',
          europeanUnionExport: 'DU-E Siscomex + LPCO + ePhyto + DDS TRACES + certificato COB/ISO 17025.',
          riskIfIgnored: 'Fermo doganale in Brasile o al porto europeo di destinazione.',
        },
      ],
    },
    c4: {
      kicker: 'Capitolo 04 · Marchi Volontari & Regola Biologica',
      title: 'Certificazioni Volontarie (4C, Rainforest, Fairtrade) e Produzione Biologica',
      introBeforeSisorg:
        'Oltre agli obblighi di legge, gli standard privati offrono premi economici e facilitano la dovuta diligenza EUDR. Nel biologico è vitale comprendere la differenza tra',
      sisorgInline: 'Legge 10.831/2003 (SisOrg)',
      introBetweenSisorgCoi: 'e il',
      coiInline: 'COI europeo',
      introAfterCoi: '.',
      standards: [
        {
          name: '4C (Common Code for the Coffee Community)',
          focus: 'Sostenibilità di base e tracciabilità su larga scala',
          structure: 'Verifica periodica per unità di gestione (gruppi, aziende o cooperative).',
          marketBenefit: 'Porta d’ingresso verso grandi torrefazioni europee con modulo aggiuntivo compatibile EUDR.',
        },
        {
          name: 'Rainforest Alliance',
          focus: 'Biodiversità, tutela degli ecosistemi e diritti dei lavoratori',
          structure: 'Audit annuale focalizzato su agricoltura rigenerativa e gestione aziendale.',
          marketBenefit: 'Forte domanda nella GDO europea e strumento geospaziale integrato per l’EUDR.',
        },
        {
          name: 'Fairtrade (Commercio Equo e Solidale)',
          focus: 'Cooperative di piccoli produttori (SPO), prezzo minimo e premio sociale',
          structure: 'Audit indipendente FLOCERT con governance democratica e Sistema di Controllo Interno.',
          marketBenefit: 'Prezzo minimo garantito (US$ 1,80/lb lavato), +US$ 0,20/lb Premio Sociale e +US$ 0,30/lb Bio.',
        },
      ],
      organicKicker: 'Produzione Biologica Brasile vs. Unione Europea',
      organicTitle: 'Assenza di Equivalenza: SisOrg (Legge 10.831/2003) vs. Reg. (UE) 2018/848',
      organicBullet1Lead: 'Nessun accordo di equivalenza Brasile–UE:',
      organicBullet1Body:
        'Il sigillo brasiliano SisOrg vale solo in Brasile. Per esportare caffè biologico in Europa occorre certificazione diretta secondo il',
      organicBullet1Bold: 'Regolamento (UE) 2018/848',
      organicBullet2Lead: 'COI Obbligatorio su TRACES:',
      organicBullet2Body:
        'Ogni spedizione biologica richiede l’emissione elettronica del Certificate of Inspection (COI) su TRACES prima della partenza della nave.',
      organicBullet3Lead: 'Periodo di Conversione (2–3 anni):',
      organicBullet3Body: 'Le piantagioni perenni di caffè richiedono fino a',
      organicBullet3Bold: '36 mesi (3 anni)',
      organicBullet3End:
        'senza input chimici di sintesi vietati (o 24 mesi con storico documentato) prima del primo raccolto biologico certificato.',
      fig3Alt: 'Agronoma e socio di cooperativa ispezionano la piantagione di caffè',
      fig3Caption:
        'Fig. 3 — Ispezione tecnica di transizione biologica e preparazione documentale per doppia certificazione Fairtrade + Reg. (UE) 2018/848.',
      climateKicker: 'Innovazione Tecnologica & Resilienza Climatica',
      climateTitle: 'Sistemi Agroforestali, Suolo Vivo e Adattamento Climatico',
      climateIntro:
        'Oltre alla sostituzione degli input chimici di sintesi, la caffeicoltura sostenibile brasiliana sviluppa strategie ad alta resilienza contro gli estremi termici e idrici:',
      climateB1Lead: 'Sistemi Agroforestali (Caffè all’Ombra):',
      climateB1Body:
        'consociazione pianificata con alberi nativi o da frutto per attenuare i picchi di calore fogliare, ridurre l’evapotraspirazione e favorire la biodiversità.',
      climateB2Lead: 'Rigenerazione della Salute del Suolo:',
      climateB2Body:
        'bio-input microbiologici, compostaggio della polpa di caffè e colture di copertura tra i filari per sequestro di carbonio e ritenzione idrica.',
      climateB3Lead: 'Adattamento ai Cambiamenti Climatici:',
      climateB3Body:
        'protezione delle sorgenti, coltivazione a curve di livello e monitoraggio agrometeorologico per stabilizzare rese e qualità in tazza.',
      climateFooter:
        'Riferimento tecnico allineato alle linee guida FAO per la resilienza climatica nella caffeicoltura montana.',
      socialKicker: 'Inclusione Socioeconomica & Gruppi Vulnerabili',
      socialTitle: 'Inclusione Sociale e Lavoro Dignitoso nella Caffeicoltura',
      socialIntro:
        'La sostenibilità sociale per l’export UE va oltre il rispetto minimo della NR-31 e promuove opportunità eque lungo tutta la filiera:',
      socialB1Lead: 'Agricoltura Familiare, Donne e Giovani:',
      socialB1Body:
        'assistenza tecnica inclusiva per le donne caffeicoltrici (accesso al credito e titolarità delle parcelle), ricambio generazionale giovanile con agrotecnologia.',
      socialB2Lead: 'Lavoratori Stagionali della Raccolta:',
      socialB2Body:
        'reclutamento equo, contratti regolari, alloggi dignitosi, acqua potabile e tutela contro orari gravosi.',
      socialB3Lead: 'Governance Cooperativa & Premio Fairtrade:',
      socialB3Body:
        'assegnazione democratica dei fondi del Premio Sociale in assemblea generale per infrastrutture comunitarie, formazione di genere/giovani e sicurezza.',
      socialFooter:
        'In linea con i programmi Lavoro Dignitoso e Reclutamento Equo dell’OIL (Vision Zero Fund).',
      criticalKicker: 'Analisi Basata su Evidenze · Banca Mondiale, OIL & Catene Globali del Valore',
      criticalTitle: 'Visione Critica: Efficacia, Limiti e Disuguaglianze nelle Filiere del Caffè',
      criticalIntro:
        'Sebbene certificazioni come Fairtrade e Rainforest Alliance promuovano buone pratiche e tutele di prezzo minimo, studi economici indipendenti (Banca Mondiale, OIL) evidenziano limiti strutturali rilevanti:',
      critical1Title: '01 · Impatti Regionali Diseguali',
      critical1Body:
        'I benefici netti variano sensibilmente tra regioni produttive: aziende vicine ai porti e con assistenza tecnica ottengono ritorni più rapidi delle aree isolate.',
      critical2Title: '02 · Rischio di Esclusione dei Piccoli Produttori',
      critical2Body:
        'Alti costi annuali di audit, analisi ISO 17025 e requisiti digitali EUDR (GeoJSON e TRACES) possono escludere i piccoli agricoltori fuori dalle cooperative.',
      critical3Title: '03 · Concentrazione del Valore a Valle',
      critical3Body:
        'Anche con i premi di sostenibilità pagati sul caffè verde all’origine, la quota maggiore del margine finanziario resta concentrata in torrefazione, marchio e retail nei Paesi importatori.',
    },
    profileTips: {
      small: {
        c1: 'Mantieni attivo il CAR aziendale e utilizza la fatturazione semplificata tramite cooperativa per integrare la DU-E di esportazione.',
        c2: 'Ottima notizia per la tua scala: se tutte le parcelle misurano fino a 4 ha, l’EUDR consente un singolo punto GPS per parcella senza rilievi complessi.',
        c3: 'Al conferimento in cooperativa, non mescolare mai lotti essiccati a terra con lotti su letti rialzati per mantenere l’OTA sotto 3,0 µg/kg.',
        c4: 'Aderire a una cooperativa certificata Fairtrade SPO abbatte i costi di audit e garantisce il prezzo minimo di US$ 1,80/lb + Premio Sociale.',
      },
      medium_large: {
        c1: 'Verifica annualmente la conformità NR-31 (registri DPI e contratti stagionali) e richiedi certificati COB e ISO/IEC 17025 prima dei contratti FOB.',
        c2: 'Attenzione: ogni parcella oltre i 4 ha richiede poligono GeoJSON chiuso (min. 4 vertici) e la scadenza per medie/grandi imprese è il 30/12/2026.',
        c3: 'Rispetta rigorosamente gli intervalli pre-raccolta: i LMR europei (Reg. CE 396/2005) sono spesso 5×–10× più restrittivi dei limiti ANVISA.',
        c4: 'Per aziende individuali con manodopera assunta, punta su Rainforest Alliance o 4C (poiché Fairtrade caffè è riservato alle cooperative SPO) e valuta Bio UE 2018/848.',
      },
      cooperative: {
        c1: 'Centralizza ricevute CAR, documenti NR-31 ed ePhyto nel Sistema di Controllo Interno (SCI) per velocizzare le DU-E collettive su Siscomex.',
        c2: 'Organizza un database geospaziale con punti singoli (≤ 4 ha) e poligoni (> 4 ha) del 100% dei soci conferenti con segregazione fisica per TRACES DDS.',
        c3: 'Crea lotti omogenei per umidità (11–12%) ed esegui analisi composite LMR e Ocratossina A prima del carico container.',
        c4: 'Combina Fairtrade SPO + Bio UE 2018/848 per sommare +US$ 0,30/lb biologico al minimo di US$ 1,80/lb e gestire i COI direttamente su TRACES.',
      },
    },
  },
};
