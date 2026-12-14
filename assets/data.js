// data.js — cada objeto de PROJECTS é um trabalho. Para adicionar um novo, copie um bloco,
// mude o "slug" (usado na URL) e preencha os campos. Campos deixados como "" simplesmente
// não aparecem na página do projeto.
//
// "editorias" diz em que seção da Home o trabalho aparece (pode ser mais de uma).
// A ordem e a descrição das seções ficam em EDITORIAS, logo abaixo.

const EDITORIAS = [
  { nome: "Campanhas", descricao: "Conceito, manifesto e copy para lançamentos." },
  { nome: "CRM", descricao: "Newsletters, SMS e push que levam a narrativa até a venda." },
  { nome: "Informativo", descricao: "Pesquisa, pauta e planejamento editorial." }
];

const PROJECTS = [
  {
    slug: "garage-especial",
    customUrl: "projeto-yanna.html",
    editorias: ["Campanhas", "CRM"],
    year: "2026",
    tag: "Primeira collab",
    title: "Yanna Lavigne × Garage",
    indexNote: "A primeira collab da Garage com uma personalidade convidada — narrativa, copywriting e manifesto de lançamento.",
    // Quando o mesmo trabalho aparece em mais de uma editoria, dá para ter um texto e uma etiqueta para cada.
    porEditoria: {
      "CRM": { tag: "Newsletter", note: "A linguagem da campanha adaptada para as newsletters comerciais depois do lançamento." }
    }
  },
  {
    slug: "garage-campanha",
    editorias: ["Campanhas"],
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
    figureCaption: "",
    process: "Novo produto → território sensorial → conceito → linguagem → lançamento. O desafio foi criar uma linguagem própria para o novo produto, mantendo a conexão com o universo já reconhecível da Garage.",
    apuracao: [],
    publication: "",
    publicationLink: ""
  },
  {
    slug: "garage-conteudo",
    editorias: ["Informativo"],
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
    figureCaption: "",
    process: "Momento da marca → pesquisa → definição do tema → conceito → briefing → redação → produção → publicação. O planejamento cruza o que a marca precisa comunicar com o que pode gerar interesse, desejo e oportunidade comercial.",
    apuracao: [
      { label: "Canais", value: "Instagram, Stories, WhatsApp, LinkedIn, newsletter, site e comunicação interna" }
    ],
    publication: "O calendário se desdobra em conteúdos para diferentes canais e formatos.",
    publicationLink: ""
  }
];
