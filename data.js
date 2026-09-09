// data.js — cada objeto é um projeto. Para adicionar um novo, copie um bloco,
// mude o "slug" (usado na URL) e preencha os campos. Blocos deixados como ""
// simplesmente não aparecem na página do projeto.

const PROJECTS = [
  {
    slug: "entrevista-recorte",
    year: "2024",
    tag: "Entrevista",
    title: "Entrevista: o que sobrou do movimento",
    indexNote: "Perfil e entrevista em profundidade para editoria de comportamento.",
    dek: "Um perfil construído a partir de uma longa conversa sobre memória, coletivo e o que fica depois que os holofotes se apagam.",
    context: "PREENCHER: onde foi publicada, para qual editoria/veículo, e por que essa pessoa foi entrevistada.",
    role: { funcao: "Entrevista e redação", formato: "Perfil / Entrevista", extensao: "" },
    theWork: "PREENCHER: descrição do que a matéria aborda.",
    excerpt: "",
    excerptSource: "",
    figureCaption: "",
    process: "PREENCHER: como a pauta foi construída, se houve pré-entrevista, recorte escolhido.",
    apuracao: [],
    publication: "",
    publicationLink: ""
  },
  {
    slug: "reportagem-escritorio",
    year: "2025",
    tag: "Reportagem",
    title: "A geração que largou o escritório",
    indexNote: "Reportagem sobre trabalho remoto e novas rotinas urbanas — apuração, entrevistas e texto.",
    dek: "Uma reportagem sobre como o trabalho remoto reorganizou rotinas, bairros e relações de tempo em grandes cidades.",
    context: "PREENCHER: contexto real da pauta, veículo de publicação, editoria.",
    role: { funcao: "Apuração e redação", formato: "Reportagem", extensao: "" },
    theWork: "PREENCHER: descrição do conteúdo real da matéria.",
    excerpt: "PREENCHER: um trecho real da matéria, se quiser destacá-lo aqui.",
    excerptSource: "Trecho da matéria",
    figureCaption: "Página publicada",
    process: "PREENCHER: entrevistados, fontes de dados, tempo de apuração.",
    apuracao: [
      { label: "Entrevistados", value: "PREENCHER" },
      { label: "Fontes de dados", value: "PREENCHER" },
      { label: "Tempo de apuração", value: "PREENCHER" }
    ],
    publication: "PREENCHER: nome do veículo/publicação original.",
    publicationLink: ""
  },
  {
    slug: "projeto-editorial",
    year: "2024",
    tag: "Conteúdo editorial",
    title: "PREENCHER: título do projeto editorial/de conteúdo",
    indexNote: "PREENCHER: uma linha de contexto para o índice.",
    dek: "PREENCHER: linha de abertura da página do projeto.",
    context: "PREENCHER.",
    role: { funcao: "PREENCHER", formato: "Editorial / Conteúdo", extensao: "" },
    theWork: "PREENCHER.",
    excerpt: "",
    excerptSource: "",
    figureCaption: "",
    process: "PREENCHER.",
    apuracao: [],
    publication: "",
    publicationLink: ""
  },
  {
    slug: "garage-campanha",
    year: "2026",
    tag: "Conceito · Manifesto",
    title: "Essência — Linha de bem-estar Garage",
    indexNote: "Criação da linguagem para o lançamento da primeira linha de bem-estar da marca.",
    dek: "A criação da linguagem para a primeira linha de bem-estar da Garage.",
    context: "Com o lançamento da primeira linha de bem-estar da Garage, surgiu a necessidade de apresentar um novo território da marca sem perder sua identidade. O texto precisava traduzir a experiência dos aromas e conectar o novo produto ao jeito solar e sensorial de viver a marca.",
    role: { funcao: "Conceito, redação e storytelling", formato: "Lançamento de produto", extensao: "" },
    theWork: "Desenvolvimento da narrativa e dos textos de apresentação do lançamento — do nome da linha à descrição sensorial dos aromas.",
    excerpt: "Nosso aroma nasce do encontro entre o suave e o intenso, com a leveza clara das primeiras sensações e um fundo acolhedor e atemporal. A energia vibrante se mistura ao abraço suave, uma tradução fiel do nosso jeito de viver o Rio.",
    excerptSource: "Texto de lançamento — Essência",
    figureCaption: "PREENCHER: arte / produto / campanha",
    process: "Novo produto → território sensorial → conceito → linguagem → lançamento. O desafio foi criar uma linguagem própria para o novo produto, mantendo a conexão com o universo já reconhecível da Garage.",
    apuracao: [],
    publication: "PREENCHER: link da arte/produto/campanha quando disponível.",
    publicationLink: ""
  },
  {
    slug: "garage-conteudo",
    year: "2025–2026",
    tag: "Planejamento · Conteúdo",
    title: "Calendário Editorial Garage",
    indexNote: "Do calendário comercial à pauta publicada — planejamento e direcionamento criativo de conteúdo.",
    dek: "Do calendário comercial à pauta publicada.",
    context: "O calendário editorial organiza a comunicação da Garage ao longo do mês, equilibrando lançamentos, produto, tendências, datas comerciais, comportamento e construção de marca. Mais do que definir o que será publicado, o planejamento transforma cada momento em uma oportunidade de conteúdo.",
    role: { funcao: "Planejamento editorial, redação e direcionamento criativo — desenvolvimento dos temas do calendário, criação de chamadas e conceitos, planejamento de pautas comerciais e editoriais, briefing para o time de Design, direcionamento e acompanhamento da execução e da chegada de produtos", formato: "Planejamento editorial", extensao: "" },
    theWork: "Um mesmo tema pode virar vários formatos: um lançamento se desdobra em chamada, briefing, conteúdo para redes, newsletter e site; uma tendência vira pesquisa, conceito, conteúdo editorial e produto; um momento comercial se transforma em estratégia, comunicação e desdobramentos por canal.",
    excerpt: "",
    excerptSource: "",
    figureCaption: "PREENCHER: recorte real do calendário",
    process: "Momento da marca → pesquisa → definição do tema → conceito → briefing → redação → produção → publicação. O planejamento cruza o que a marca precisa comunicar com o que pode gerar interesse, desejo e oportunidade comercial.",
    apuracao: [
      { label: "Canais", value: "Instagram, Stories, WhatsApp, LinkedIn, newsletter, site e comunicação interna" }
    ],
    publication: "O calendário se desdobra em conteúdos para diferentes canais e formatos. PREENCHER: exemplos reais e eventuais dados de newsletter/stories.",
    publicationLink: ""
  },
  {
    slug: "garage-especial",
    year: "2026",
    tag: "Campanha · Entrevista",
    title: "Yanna Lavigne + Garage",
    indexNote: "Cocriação entre Yanna Lavigne e Garage transformada em narrativa de campanha — pauta, entrevista e manifesto.",
    dek: "Uma cocriação entre Yanna Lavigne e Garage transformada em narrativa de campanha.",
    context: "Para o lançamento da coleção criada em parceria entre Yanna Lavigne e Garage, o conteúdo precisava apresentar mais do que as peças. A proposta era contar a história por trás da cocriação e aproximar o público do processo criativo. A partir do conceito da coleção, foram construídas perguntas para Yanna e para as estilistas da Garage, buscando revelar diferentes perspectivas sobre criação, feminino, natureza e o encontro entre a artista e a marca.",
    role: { funcao: "Pauta, entrevista, redação e storytelling — criação das perguntas, interface com a assessoria, direcionamento das entrevistas, manifesto de lançamento, release, textos de press kit e produto, revisão de legendas da campanha", formato: "Campanha / Entrevista", extensao: "" },
    theWork: "As perguntas foram pensadas para ir além da apresentação da coleção e construir uma conversa sobre o processo criativo de Yanna — sobre o que a conectou à Garage, a experiência de criar dentro de um time majoritariamente feminino, e o que significa florescer hoje. A narrativa se desdobrou em manifesto, release, conteúdos de produto e materiais de divulgação.",
    excerpt: "O que significa florescer para você hoje?",
    excerptSource: "Uma das perguntas da entrevista com Yanna Lavigne",
    figureCaption: "PREENCHER: manifesto / release / press kit / campanha",
    process: "Conceito → pauta → entrevistas → manifesto → release → desdobramentos. O trabalho começou na construção da narrativa e se estendeu para os diferentes pontos de contato do lançamento, mantendo uma mesma linguagem entre campanha, conteúdo e produto.",
    apuracao: [
      { label: "Entrevistados", value: "Yanna Lavigne e estilistas da Garage" }
    ],
    publication: "PREENCHER: vídeo / campanha / links quando disponíveis.",
    publicationLink: ""
  }
];
