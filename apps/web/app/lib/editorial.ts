/**
 * Editorial data for the 2026 site review.
 *
 * The long-form institutional copy keeps living in the CMS (`pages`), which is
 * why `PAGE_CONTENT_SOURCES` maps new routes back to the current pages. This
 * module holds only the new navigation hubs and the copy that does not exist in
 * the WordPress import yet.
 */

export interface EditorialSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
}

export interface EditorialPage {
  title: string;
  eyebrow: string;
  lead: string;
  heroImageUrl?: string;
  sections: EditorialSection[];
}

export const SOBRE_O_FICAS: EditorialPage = {
  title: "Sobre o FICAS",
  eyebrow: "Institucional",
  lead: "Uma organização da sociedade civil que, desde 1997, fortalece pessoas, organizações, comunidades, coletivos e redes.",
  heroImageUrl: "/home/quem-somos-1.jpg",
  sections: [
    {
      title: "Quem somos",
      paragraphs: [
        "O FICAS é uma organização da sociedade civil que, desde 1997, atua para fortalecer pessoas, organizações, comunidades, coletivos e redes, reconhecendo seu papel estratégico na construção de uma sociedade mais justa.",
        "O FICAS acredita que transformações sociais consistentes se constroem com participação, diálogo e valorização dos diferentes saberes. Por isso, compartilha conhecimentos e desenvolve processos que apoiam organizações e comunidades a reconhecer suas potências, fortalecer sua atuação e ampliar sua autonomia.",
      ],
    },
    {
      title: "Como atuamos",
      paragraphs: [
        "Sua atuação acontece por meio de programas, assessorias e ações institucionais, em parceria com organizações da sociedade civil, associações comunitárias, redes, institutos, fundações, empresas e outros atores do campo social.",
        "Ao longo de sua trajetória, o FICAS construiu uma forma própria de trabalhar, baseada na escuta, no vínculo, na aprendizagem mútua e na construção coletiva. É o que a organização chama de Jeito FICAS.",
      ],
    },
    {
      title: "Compartilhando conhecimentos, transformando pessoas, territórios e organizações",
      paragraphs: [
        "O trabalho do FICAS é construído junto: com quem participa dos programas, com as equipes das organizações parceiras e com os territórios onde as iniciativas acontecem.",
      ],
    },
    {
      title: "Origem do logo",
      paragraphs: [
        "As cores e formas do logotipo do FICAS foram pensadas para traduzir os sonhos e valores da instituição. Foram escolhidos elementos que simbolizam o compartilhar conhecimentos, a necessidade de estar junto e de construir em parceria ações e projetos.",
        "O elemento central do logo vem da lenda de que no final do arco-íris existe um pote de ouro difícil de ser alcançado. Para o FICAS, esse ouro é o conhecimento e, para compartilhá-lo, a organização espiralou simbolicamente o arco-íris para levá-lo aos cinco continentes, representados pelos triângulos coloridos.",
      ],
    },
  ],
};

export const TRAJETORIA_INTRO: EditorialPage = {
  title: "Trajetória",
  eyebrow: "Institucional",
  lead: "O FICAS nasceu do desejo de compartilhar conhecimentos e de aproximar saberes do meio acadêmico das pessoas e comunidades que podem se beneficiar deles.",
  heroImageUrl: "/home/quem-somos-2.jpg",
  sections: [],
};

export const JEITO_FICAS_INTRO: EditorialPage = {
  title: "Jeito FICAS",
  eyebrow: "Atuação",
  lead: "Uma forma própria de trabalhar, baseada na escuta, no vínculo, na aprendizagem mútua e na construção coletiva.",
  heroImageUrl: "/home/hero-conheca.jpg",
  sections: [],
};

export interface Program {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  imageUrl: string;
  highlights?: string[];
}

export const PROGRAMS: Program[] = [
  {
    slug: "fortalecimento-institucional",
    title: "Fortalecimento Institucional",
    summary:
      "Percursos que apoiam organizações da sociedade civil no fortalecimento de sua identidade, gestão, sustentabilidade, equipes, projetos, articulação e capacidade de atuação.",
    description: [
      "O fortalecimento institucional está no centro da trajetória do FICAS. Desde suas primeiras formações, a organização desenvolve percursos para apoiar organizações da sociedade civil no reconhecimento de sua identidade, no aprimoramento de sua gestão e no fortalecimento de sua capacidade de planejar, desenvolver projetos, mobilizar recursos, avaliar resultados, cuidar de suas equipes e atuar de forma articulada.",
      "Ao longo dessa caminhada, diferentes programas, projetos e metodologias foram criados e receberam nomes próprios, de acordo com os contextos, parceiros, públicos e territórios envolvidos. A trajetória mais recente do FICAS consolida essas experiências em um campo amplo de Fortalecimento Institucional, preservando a memória de iniciativas como Programa de Formação em Gestão, Formação Pedagógica, Motir, Cambará, Gestão em Foco e outros percursos formativos.",
      "Em 2027, o FICAS dá continuidade a essa trajetória com a 20ª e a 21ª edições do Programa de Fortalecimento Institucional: “Gestão que Fortalece, Cuidado que Sustenta”, realizado na sede do FICAS, em São Paulo (SP), e um novo itinerário formativo com organizações da sociedade civil de Itu (SP).",
    ],
    imageUrl: "/home/quem-somos-1.jpg",
    highlights: [
      "Programa de Formação em Gestão",
      "Formação Pedagógica",
      "Motir",
      "Cambará",
      "Gestão em Foco",
    ],
  },
  {
    slug: "cuidado-e-fortalecimento-de-pessoas",
    title: "Cuidado e Fortalecimento de Pessoas",
    summary:
      "Percursos que promovem cuidado, reflexão, fortalecimento de vínculos e desenvolvimento pessoal e socioemocional de profissionais, lideranças e pessoas que atuam no campo social.",
    description: [
      "Percursos que promovem cuidado, reflexão, fortalecimento de vínculos e desenvolvimento pessoal e socioemocional de profissionais, lideranças e pessoas que atuam no campo social.",
      "O cuidado é tratado como dimensão do trabalho institucional: sustenta equipes, melhora a qualidade das relações e ajuda a manter vivo o compromisso de quem atua na transformação social.",
    ],
    imageUrl: "/home/quem-somos-3.jpg",
  },
  {
    slug: "desenvolvimento-comunitario",
    title: "Desenvolvimento Comunitário",
    summary:
      "Percursos realizados junto a comunidades, associações e lideranças, valorizando saberes locais, participação, organização comunitária e construção coletiva de projetos.",
    description: [
      "Percursos realizados junto a comunidades, associações e lideranças, valorizando saberes locais, participação, organização comunitária e construção coletiva de projetos.",
      "As iniciativas partem das necessidades e das potências de cada território, fortalecendo formas coletivas de organização e de realização de projetos.",
    ],
    imageUrl: "/home/hero-pipas.jpg",
  },
  {
    slug: "mulheres-migrantes-e-refugiadas",
    title: "Fortalecimento de Mulheres Migrantes e Refugiadas",
    summary:
      "Percursos voltados ao fortalecimento socioemocional e econômico de mulheres migrantes e refugiadas, valorizando seus saberes, histórias, direitos, redes de apoio e possibilidades de geração de renda.",
    description: [
      "A atuação do FICAS com mulheres migrantes e refugiadas combina fortalecimento socioemocional, direitos, construção de redes de apoio e autonomia econômica. Essa trajetória ganhou forma, a partir de 2018, com o programa Entre Nós e Entre Rendas, desenvolvido com mulheres migrantes que vivem em São Paulo e na Região Metropolitana.",
      "O programa foi construído a partir de dois ciclos complementares. Entre Nós trabalha identidade, pertencimento, vínculos de confiança e direitos das mulheres. Entre Rendas fortalece a autonomia econômica, a geração de renda e a circulação dos saberes e das produções das participantes.",
    ],
    imageUrl: "/home/quem-somos-2.jpg",
    highlights: ["Entre Nós", "Entre Rendas"],
  },
];

export interface Assessoria {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  imageUrl: string;
}

export const ASSESSORIAS: Assessoria[] = [
  {
    slug: "selecao-avaliacao-e-monitoramento-de-projetos",
    title: "Seleção, avaliação e monitoramento de projetos",
    summary:
      "Construção de editais, critérios e instrumentos, seleção e acompanhamento técnico e financeiro de projetos apoiados.",
    description: [
      "A atuação pode começar ainda na construção de um edital, com a definição de critérios e instrumentos, e seguir pela análise das iniciativas inscritas, seleção, monitoramento e avaliação dos projetos apoiados.",
      "Ao longo do processo, são combinados instrumentos técnicos, indicadores, análise de informações, oficinas, encontros de acompanhamento e devolutivas. A avaliação é entendida também como uma oportunidade de aprendizagem, capaz de gerar informações para aprimorar práticas, orientar decisões e fortalecer projetos e organizações.",
      "A assessoria pode envolver construção de editais e critérios de seleção, elaboração de formulários e instrumentos de análise, orientação às organizações interessadas, análise técnica e documental, construção de indicadores, monitoramento técnico e financeiro, oficinas formativas, avaliação de processos e resultados e devolutivas.",
    ],
    imageUrl: "/home/hero-conheca.jpg",
  },
  {
    slug: "facilitacao-planejamento-estrategico-e-sistematizacao",
    title: "Facilitação, planejamento estratégico e sistematização",
    summary:
      "Facilitação de encontros e processos coletivos, planejamento estratégico, escutas, sistematização de experiências e produção de memórias.",
    description: [
      "A assessoria pode envolver facilitação e mediação de encontros, oficinas, rodas de conversa, seminários e grupos focais; planejamento estratégico e operacional; escutas; sistematização de programas, projetos e experiências; produção de relatórios e memórias; construção de instrumentos de pesquisa; mapeamento de organizações, territórios, iniciativas, jornadas de aprendizagem e oportunidades; análise de informações e devolutivas.",
      "O trabalho é desenhado a partir do contexto de cada organização ou rede, combinando momentos coletivos e acompanhamento próximo.",
    ],
    imageUrl: "/home/quem-somos-3.jpg",
  },
  {
    slug: "conteudos-metodologias-e-apoio-tecnico-formativo",
    title: "Conteúdos, metodologias e apoio técnico-formativo",
    summary:
      "Assessorias em que o FICAS coloca sua experiência metodológica e formativa a serviço de programas e projetos de organizações parceiras.",
    description: [
      "Assessorias em que o FICAS coloca sua experiência metodológica e formativa a serviço de programas e projetos de organizações parceiras, por meio de conteúdos, metodologias, oficinas e acompanhamento técnico.",
    ],
    imageUrl: "/home/quem-somos-1.jpg",
  },
  {
    slug: "certificacao-de-empresas-institutos-fundacoes-e-organizacoes",
    title: "Certificação de empresas, institutos, fundações e organizações",
    summary:
      "Atuação como certificadora homologada pelo Pacto de Promoção da Equidade Racial, com análises e devolutivas técnicas.",
    description: [
      "Atuação como certificadora homologada pelo Pacto de Promoção da Equidade Racial, realizando análises e devolutivas técnicas para apoiar compromissos institucionais com a equidade racial.",
      "Após a homologação, o FICAS iniciou sua atuação nos processos de certificação vinculados ao Pacto de Promoção da Equidade Racial. Em 2022, integrou a primeira turma de certificadoras homologadas pelo Pacto, divulgada em setembro de 2022.",
    ],
    imageUrl: "/home/hero-conheca.jpg",
  },
];

export interface AcaoCard {
  title: string;
  description: string;
  href: string;
  cta: string;
  imageUrl: string;
}

export const FICAS_EM_ACAO: AcaoCard[] = [
  {
    title: "Boletim FICAS em Ação",
    description:
      "Notícias, histórias, projetos, conhecimentos, encontros e parcerias reunidos nas edições periódicas do boletim.",
    href: "/boletim-ficas-em-acao",
    cta: "Leia o boletim",
    imageUrl: "/home/hero-mandala.jpg",
  },
  {
    title: "FICAS Compartilha",
    description:
      "Vídeos e conteúdos formativos em que o FICAS compartilha conhecimentos, orientações e ferramentas para o fortalecimento de organizações, coletivos e comunidades.",
    href: "/ficas-compartilha",
    cta: "Assista aos conteúdos",
    imageUrl: "/home/hero-conheca.jpg",
  },
  {
    title: "Vozes do Território",
    description:
      "Vídeos, depoimentos e histórias de participantes, lideranças, organizações e comunidades envolvidas nas iniciativas do FICAS.",
    href: "/vozes-do-territorio",
    cta: "Ouça as vozes",
    imageUrl: "/home/hero-pipas.jpg",
  },
];

export const BIBLIOTECA_CARDS: AcaoCard[] = [
  {
    title: "Publicações e materiais",
    description:
      "Acervo de publicações, artigos, guias, sistematizações e materiais produzidos pelo FICAS ou em parceria.",
    href: "/publicacoes-e-materiais",
    cta: "Acessar o acervo",
    imageUrl: "/home/quem-somos-1.jpg",
  },
  {
    title: "Leituras recomendadas",
    description:
      "Curadoria de publicações e materiais produzidos por outras organizações e instituições, selecionados por sua contribuição ao fortalecimento da sociedade civil.",
    href: "/leituras-recomendadas",
    cta: "Ver recomendações",
    imageUrl: "/home/quem-somos-2.jpg",
  },
  {
    title: "Relatórios de Atividades",
    description:
      "Documentos e prestações de contas que tornam público o trabalho realizado pelo FICAS.",
    href: "/relatorios-de-atividades",
    cta: "Consultar relatórios",
    imageUrl: "/home/quem-somos-3.jpg",
  },
];

export const BOLETIM_EDITIONS = [
  {
    title: "Agosto de 2026 — nº 113",
    description:
      "Edição que reúne diferentes movimentos do FICAS em uma mesma publicação, aproximando organizações, comunidades e pessoas parceiras.",
    status: "Em preparação",
  },
  {
    title: "Maio de 2026",
    description:
      "Notícias, projetos, encontros, conhecimentos e parcerias que fizeram parte da atuação da organização.",
    status: "Em preparação",
  },
];

export const PAGE_CTAS = {
  assessoria: {
    title: "Quer conversar sobre uma assessoria ou construir uma proposta com o FICAS?",
    description:
      "Conte o que sua organização, rede ou território está construindo. A equipe do FICAS pode ajudar a desenhar o próximo passo.",
    cta: "Fale com o FICAS",
    href: "/contato",
  },
  programas: {
    title: "Conheça os programas e projetos do FICAS",
    description:
      "Percursos de formação e fortalecimento construídos a partir das necessidades dos públicos e territórios envolvidos.",
    cta: "Ver programas e projetos",
    href: "/programas-e-projetos",
  },
};

export const BOLETIM_PAGE: EditorialPage = {
  title: "Boletim FICAS em Ação",
  eyebrow: "FICAS em Ação",
  lead: "Notícias, histórias, projetos, conhecimentos, encontros e parcerias que fazem parte da atuação do FICAS.",
  heroImageUrl: "/home/hero-mandala.jpg",
  sections: [
    {
      title: "Uma publicação que reúne movimentos",
      paragraphs: [
        "O Boletim FICAS em Ação reúne periodicamente notícias, histórias, projetos, conhecimentos, encontros e parcerias que fazem parte da atuação da organização.",
        "Em 2026, o boletim passou a reunir em uma mesma publicação diferentes movimentos do FICAS, aproximando organizações, comunidades e pessoas parceiras e criando mais um espaço para compartilhar conhecimentos e registrar processos construídos coletivamente.",
      ],
    },
    {
      title: "Edições disponíveis",
      bullets: BOLETIM_EDITIONS.map(
        (edition) => `${edition.title} — ${edition.status}`,
      ),
      note:
        "Os arquivos das edições serão publicados nesta página assim que a equipe concluir a revisão editorial. Edições anteriores do site atual também serão migradas.",
    },
  ],
};

export const COMPARTILHA_PAGE: EditorialPage = {
  title: "FICAS Compartilha",
  eyebrow: "FICAS em Ação",
  lead: "Vídeos e conteúdos formativos em que o FICAS compartilha conhecimentos, orientações e ferramentas para o fortalecimento de organizações, coletivos e comunidades.",
  heroImageUrl: "/home/hero-conheca.jpg",
  sections: [
    {
      title: "Conhecimento que circula",
      paragraphs: [
        "O FICAS Compartilha reúne vídeos e conteúdos formativos produzidos a partir da experiência da organização em programas, assessorias e ações institucionais.",
        "Os materiais abordam temas como gestão, planejamento, mobilização de recursos, avaliação, cuidado com as equipes e fortalecimento da atuação de organizações da sociedade civil.",
      ],
    },
    {
      title: "Acompanhe os novos conteúdos",
      paragraphs: [
        "As novas produções são publicadas nas redes do FICAS e reunidas também nas notícias do site.",
      ],
      note: "Em breve, esta página receberá a playlist completa do FICAS Compartilha.",
    },
  ],
};

export const VOZES_PAGE: EditorialPage = {
  title: "Vozes do Território",
  eyebrow: "FICAS em Ação",
  lead: "Vídeos, depoimentos e histórias de participantes, lideranças, organizações e comunidades envolvidas nas iniciativas do FICAS.",
  heroImageUrl: "/home/hero-pipas.jpg",
  sections: [
    {
      title: "Histórias que atravessam o trabalho",
      paragraphs: [
        "Vozes do Território dá visibilidade às pessoas e organizações que constroem, junto com o FICAS, processos de transformação em diferentes territórios.",
        "Os depoimentos registram aprendizados, desafios e conquistas de quem participa dos programas, assessorias e ações institucionais.",
      ],
    },
    {
      title: "Uma escuta que continua",
      paragraphs: [
        "A escuta é parte do Jeito FICAS. Esta área reúne materiais produzidos ao longo da trajetória e será atualizada com novas histórias.",
      ],
    },
  ],
};

export interface PageHeader {
  title: string;
  eyebrow: string;
  lead: string;
}

export const PAGE_HEADERS: Record<string, PageHeader> = {
  trajetoria: {
    title: "Trajetória",
    eyebrow: "Institucional",
    lead: "O FICAS nasceu do desejo de compartilhar conhecimentos e de aproximar saberes do meio acadêmico das pessoas e comunidades que podem se beneficiar deles.",
  },
  "missao-visao-e-valores": {
    title: "Missão, visão e valores",
    eyebrow: "Institucional",
    lead: "Os princípios que orientam a atuação do FICAS e a construção de uma sociedade mais justa.",
  },
  "equipe-e-governanca": {
    title: "Equipe e governança",
    eyebrow: "Institucional",
    lead: "As pessoas, os conselhos e as instâncias que constroem e acompanham o trabalho do FICAS.",
  },
  transparencia: {
    title: "Transparência",
    eyebrow: "Institucional",
    lead: "Relatórios de atividades, estatuto e materiais que dão publicidade ao trabalho e à gestão da organização.",
  },
  "jeito-ficas": {
    title: "Jeito FICAS",
    eyebrow: "Atuação",
    lead: "Uma forma própria de trabalhar, baseada na escuta, no vínculo, na aprendizagem mútua e na construção coletiva.",
  },
  "acoes-institucionais": {
    title: "Ações institucionais",
    eyebrow: "Atuação",
    lead: "Iniciativas que fortalecem a presença e a articulação do FICAS no campo social e contribuem para a circulação de conhecimentos.",
  },
  "publicacoes-e-materiais": {
    title: "Publicações e materiais",
    eyebrow: "Biblioteca Magui Gioielli",
    lead: "Acervo de publicações, artigos, guias, sistematizações e materiais produzidos pelo FICAS ou em parceria.",
  },
  "leituras-recomendadas": {
    title: "Leituras recomendadas",
    eyebrow: "Biblioteca Magui Gioielli",
    lead: "Curadoria de publicações e materiais produzidos por outras organizações e instituições.",
  },
  "relatorios-de-atividades": {
    title: "Relatórios de Atividades",
    eyebrow: "Biblioteca Magui Gioielli",
    lead: "Documentos que registram e dão transparência ao trabalho realizado pelo FICAS.",
  },
};

export const ACOES_INSTITUCIONAIS_PAGE: EditorialPage = {
  title: "Ações institucionais",
  eyebrow: "Atuação",
  lead: "Iniciativas que fortalecem a presença e a articulação do FICAS no campo social e contribuem para a circulação de conhecimentos.",
  heroImageUrl: "/home/quem-somos-3.jpg",
  sections: [
    {
      title: "Para além dos programas e assessorias",
      paragraphs: [
        "A atuação do FICAS também acontece para além dos programas e assessorias. As ações institucionais reúnem iniciativas que fortalecem sua presença e articulação no campo social e contribuem para a circulação de conhecimentos, a construção de alianças e a participação em debates relacionados à sociedade civil.",
        "Ao longo de sua trajetória, essas ações assumiram diferentes formatos, desde a criação de oficinas, conversas e seminários próprios à participação em redes, a eventos, campanhas e espaços coletivos de debate e articulação.",
      ],
    },
    {
      title: "Encontros, redes e articulações",
      paragraphs: [
        "A participação em encontros, congressos, festivais, conferências e redes permite ao FICAS acompanhar debates, trocar experiências, fortalecer parcerias e contribuir com conhecimentos construídos ao longo de sua trajetória.",
        "Mais do que eventos pontuais, essas iniciativas ajudaram a consolidar princípios que continuam presentes no trabalho da organização: o compartilhamento de conhecimentos e o fortalecimento de relações entre diferentes atores sociais.",
      ],
      note: "Foto: Thaiza na COP30 — imagem pendente de envio pelo FICAS.",
    },
  ],
};

export const STATIC_PAGES: Record<string, EditorialPage> = {
  "sobre-o-ficas": SOBRE_O_FICAS,
  "acoes-institucionais": ACOES_INSTITUCIONAIS_PAGE,
  "boletim-ficas-em-acao": BOLETIM_PAGE,
  "ficas-compartilha": COMPARTILHA_PAGE,
  "vozes-do-territorio": VOZES_PAGE,
};
