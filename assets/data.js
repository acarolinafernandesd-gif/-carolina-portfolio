// data.js — cada objeto de PROJECTS é um trabalho. Para adicionar um novo, copie um bloco,
// mude o "slug" (usado na URL) e preencha os campos. Campos deixados como "" ou omitidos
// simplesmente não aparecem na página.
//
// "editorias" diz em que seção da Home o trabalho aparece (pode ser mais de uma).
// "externalUrl" leva direto para uma matéria publicada. "imagens" aponta para a lista em IMAGENS.

const BEHANCE = "https://mir-s3-cdn-cf.behance.net/project_modules/";
const IMAGENS = {"live":{"size":"1400_webp","files":["4fafe3255702961.6aa7f97729212.png","e7bc39255702961.6aa7f97729d71.png","c6e155255702961.6aa7f97729617.png","cf4773255702961.6aa7f977299bd.png","833f8b255702961.6aa7f97849127.jpg","6a3422255702961.6aa7f978495f2.jpg"]},"radar":{"size":"max_1200_webp","files":["cd9fea255703779.6aa7fd5c5243c.png","9ce10f255703779.6aa7fd5c53886.png","2048ca255703779.6aa7fd5c54091.png","3cbc03255703779.6aa7fd5c5330d.png","b84739255703779.6aa7fd5c52d2b.png","c9e22b255703779.6aa7fd5c53ca1.png","6f24d6255703779.6aa7fd5c52824.png","454c70255703779.6aa7fd5f77f3b.png","fb02c5255703779.6aa7fd5f77890.png","f46aac255703779.6aa7fd5f78cde.png","4465ed255703779.6aa7fd5f785b4.png","4879bc255703779.6aa7fd5f79341.png"]},"carnaval":{"size":"max_1200_webp","files":["bcd7ae255702659.6aa7f8095a23d.png","8873a6255702659.6aa7f8095f419.png","a125ea255702659.6aa7f8095db38.jpg","8825fc255702659.6aa7f8095aa0e.png","d11fb1255702659.6aa7f8095bae7.png","71253d255702659.6aa7f8095b27a.png","16b724255702659.6aa7f8095e330.png","8d1369255702659.6aa7f8095c334.jpg","4f5139255702659.6aa7f8095cb43.png","771172255702659.6aa7f8095fc15.png","f10ddd255702659.6aa7f8095eb41.png","dd7955255702659.6aa7f8095d344.png","c451d2255702659.6aa7f80960460.jpg","43ce1c255702659.6aa7f80960c24.png","be7489255702659.6aa7f80a8b8bf.png","c54d70255702659.6aa7f80a8e8e9.png","13d069255702659.6aa7f80a8b131.png","1fee18255702659.6aa7f80a8cc11.png","7cfa52255702659.6aa7f80a8bf1e.png","326810255702659.6aa7f80a8c572.png","995a50255702659.6aa7f80a8d9df.png","1a30e9255702659.6aa7f80a8e17c.png","cede4e255702659.6aa7f80a8d278.png"]},"yanna":{"size":"max_1200_webp","files":["1eba20255701171.6aa7f055cd287.png","0d0f79255701171.6aa7f055ce983.png","43c2fa255701171.6aa7f055ce599.png","cc21fe255701171.6aa7f055cda03.png","952dbc255701171.6aa7f055cd662.png","cb2cd0255701171.6aa7f055cddff.png","ae339c255701171.6aa7f055ced8a.png","dcd691255701171.6aa7f055ce1a9.png","1a0dc2255701171.6aa7f0569a736.png","c37569255701171.6aa7f0569adf4.png","9677c2255701171.6aa7f05772214.png","f9024c255701171.6aa7f05771b7a.png"]},"conteudo":{"size":"max_1200_webp","files":["e1affb255711339.6aa82167e065d.png","f7232e255711339.6aa82167e292e.png","cdaccb255711339.6aa82167e221b.png","c88ecf255711339.6aa82167e0d88.png","840570255711339.6aa82167e1aef.png","1e95d4255711339.6aa82167e144f.png","51b766255711339.6aa821687cbbf.png","90265f255711339.6aa821687d59a.png","64cf56255711339.6aa821692447b.png","e1d8ef255711339.6aa8216924ca0.png","b735b8255711339.6aa82169248b2.png","02a1d6255711339.6aa8216923223.png","7edac3255711339.6aa821692378e.png","826ba7255711339.6aa82169250b0.png","3dd4dc255711339.6aa8216924057.png","697837255711339.6aa8216923bda.png","1060f8255711339.6aa8216a4fded.png","60a705255711339.6aa8216a510f7.png","e3264e255711339.6aa8216a5047b.png","3f67ad255711339.6aa8216a4f6cd.png","f3b109255711339.6aa8216a50ad8.png","57495d255711339.6aa8216a4f055.png","fb3af3255711339.6aa8216aef0d1.png","acd6f3255711339.6aa8216aef4c4.png"]},"jornalismo":{"size":"max_1200_webp","files":["fb1368255711879.6aa8241d649a6.png","584b41255711879.6aa8241d65799.png","caacf7255711879.6aa8241d6504d.png"]},"copa":{"size":"max_1200_webp","files":["8a59fc255708431.6aa8137054fab.png","43705a255708431.6aa8137057329.png","a5dd2a255708431.6aa8137055de0.png","7fb5a9255708431.6aa81370554d3.png","913639255708431.6aa8137056ddd.png","c4fe95255708431.6aa81370569e5.png","6506d9255708431.6aa81370565f1.png","8f16c0255708431.6aa81370561ea.png","f02a04255708431.6aa8137055980.png","340452255708431.6aa8148996109.jpg"]},"campanhas":{"size":"max_1200_webp","files":["7113e0255708183.6aa81224820ee.png","be9765255708183.6aa8122483730.png","c44448255708183.6aa8122483d54.png","7f0493255708183.6aa8122483066.png","58d1cf255708183.6aa8122482975.png","8ff9d5255708183.6aa81226749b9.png","42f36f255708183.6aa8122675c22.png","50abb6255708183.6aa812267531e.png","225353255708183.6aa81226757a3.png","751ae0255708183.6aa8122674e6e.png","5b40a7255708183.6aa8122676548.png","d15672255708183.6aa81226760ad.png","73ff4b255708183.6aa812286f45b.png","f49a87255708183.6aa812286e5be.png","c5c2ef255708183.6aa812286d32d.png","ec7845255708183.6aa812286dca9.png","3dbb25255708183.6aa812286e0e7.png","d6ced7255708183.6aa812286d7ca.png","77e74c255708183.6aa812286ef76.png","303448255708183.6aa812286eacf.png","25af53255708183.6aa812295775b.png","aa04a2255708183.6aa8122956d03.png","9ddfff255708183.6aa8122957318.png","cc6ef8255708183.6aa8122958595.png","b40f22255708183.6aa8122958166.png","c5e11b255708183.6aa8122958a15.png","920bff255708183.6aa8122957c78.png","47b479255708183.6aa8122a33609.png","278d77255708183.6aa8122a32a16.png","fab3c2255708183.6aa8122a33ee1.png","e3ebcb255708183.6aa8122a331eb.png","bed156255708183.6aa8122a32e19.png","423209255708183.6aa8122a32619.png","81888d255708183.6aa8122a33a52.png","833cd0255708183.6aa8122a321f6.png","bfb361255708183.6aa8122b2789d.png","fd8d8a255708183.6aa8122b29122.png","976b2b255708183.6aa8122b2827c.png","30e659255708183.6aa8122b28bda.png","13999e255708183.6aa8122b2875e.png","d6dbdb255708183.6aa8122b27db9.png","a977b6255708183.6aa8122b295d4.png","217d6d255708183.6aa8122d643b5.png","75f2b3255708183.6aa8122d654e1.png","80d8ef255708183.6aa8122d650bc.png","474966255708183.6aa8122d63ede.png","6b3029255708183.6aa8122d6485c.png","bed5f7255708183.6aa8122d64ce2.png","1d8ee5255708183.6aa8122e574f4.png","654bf9255708183.6aa8122e58e8c.png","fcdcbb255708183.6aa8122e57b52.png","c2a0b3255708183.6aa8122e56e6e.png","58bf05255708183.6aa8122e5819a.png","295df4255708183.6aa8122e587c7.png","d753a8255708183.6aa8122e5675e.png","c70142255708183.6aa8122f2cd97.png","6bf6c8255708183.6aa8122f2c38f.png","0b1a5f255708183.6aa8122f2d255.png","88e0ce255708183.6aa8122f2bf67.png","c4d3cc255708183.6aa8122f2ba75.png","1e4eea255708183.6aa8122f2b501.png","53abe3255708183.6aa8122f2c8b3.jpg","3d1aa1255708183.6aa812300ef87.png","a71602255708183.6aa812300f3a3.png","7a0093255708183.6aa812300ff4b.png","61950f255708183.6aa8123010358.png","b8d4eb255708183.6aa812300fb64.png","e37108255708183.6aa812300f769.png","326af9255708183.6aa81230bbee8.png","b6592b255708183.6aa81230bc684.png","03ecdc255708183.6aa81230bca18.png","797cac255708183.6aa81230bc2be.png","ff6adc255708183.6aa81230bba3f.png","a930d4255708183.6aa812316ac2c.png","f98bec255708183.6aa812316b59b.png","690a25255708183.6aa812316c273.png","0ec938255708183.6aa812316be6a.png","aeee03255708183.6aa812316b9d9.png","34ae35255708183.6aa812316b0e5.png"]},"essencia":{"size":"max_1200_webp","files":["b911f2255703525.6aa7fc4d2f1bf.png","0bd242255703525.6aa7fc4d318f4.png","29815b255703525.6aa7fc4d3267b.png","116904255703525.6aa7fc4d2ffa1.png","5b870a255703525.6aa7fc4d32d8e.png","23a8c6255703525.6aa7fc4d30ce4.png","3b5b68255703525.6aa7fc4d305ba.png","dd4640255703525.6aa7fc4d31fa8.png","60b5fe255703525.6aa7fc4d312b7.png","c94db5255703525.6aa7fc4d2f994.png"]}};

const EDITORIAS = [
  { nome: "Jornalismo", descricao: "Antes das marcas, veio a apuração." },
  { nome: "Campanhas", descricao: "Conceito, manifesto e copy para lançamentos." },
  { nome: "Conteúdo & CRM", descricao: "Newsletter, stories, social e e-commerce: a voz da marca todos os dias." },
  { nome: "Informativo", descricao: "Pesquisa, pauta e planejamento editorial." }
];

const PROJECTS = [
  {
    "slug": "tcc-mulher-jornalismo-esportivo",
    "editorias": [
      "Jornalismo"
    ],
    "year": "2022",
    "tag": "Monografia · TCC",
    "title": "A mulher no jornalismo esportivo: a luta diária para conquistar o seu espaço",
    "indexNote": "Trabalho de conclusão de curso — Jornalismo, Universidade do Grande Rio, 2022.1.",
    "dek": "Trabalho de conclusão do curso de Jornalismo da Universidade do Grande Rio Prof. José de Souza Herdy, 2022.1. Orientadora: Mirian Magalhães.",
    "context": "A mulher ao longo dos anos buscou se livrar do estereótipo de sexo frágil, e de que apenas servia para ser mãe e dona de casa. Este trabalho de conclusão de curso fala sobre a mulher no Jornalismo Esportivo e a sua luta diária para conquistar o seu espaço. Desde a inserção feminina no esporte, até as pioneiras jornalistas nesta editoria.",
    "theWork": "O objetivo deste trabalho é analisar a presença da mulher no jornalismo esportivo, se ocorreu um crescimento significativo, e se hoje podemos assistir elas como destaque nesta área, que era predominantemente masculina. Por meio das pesquisas bibliográficas, foi possível considerar que hoje, as mulheres estão nos principais noticiários esportivos do país. Seja como apresentadora, repórter, comentarista, narradora, entre outras. Mesmo com as conquistas, a luta ainda não acabou.",
    "apuracao": [
      {
        "label": "Palavras-chave",
        "value": "Jornalismo esportivo; Feminismo; Meios de comunicação"
      }
    ],
    "lista": {
      "titulo": "Capítulos",
      "itens": [
        "A mulher no esporte",
        "A importância das conquistas feministas",
        "A inserção feminina no jornalismo esportivo",
        "História do jornalismo esportivo no Brasil: radiojornalismo e telejornalismo",
        "Pioneiras no jornalismo esportivo",
        "As mulheres no jornalismo digital esportivo",
        "O mercado do jornalismo esportivo feminino hoje"
      ]
    }
  },
  { externalUrl: "https://portaldelasparaelas.wordpress.com/2021/11/16/a-evolucao-das-mulheres-nos-jogos-olimpicos/", editorias: ["Jornalismo"], year: "2021", tag: "Portal Delas para Elas", title: "A evolução das mulheres nos Jogos Olímpicos", indexNote: "Matéria de esportes." },
  { externalUrl: "https://portaldelasparaelas.wordpress.com/2021/12/11/a-lendaria-camisa-8-formiga-anuncia-sua-aposentadoria-pela-selecao-brasileira-feminina/", editorias: ["Jornalismo"], year: "2021", tag: "Portal Delas para Elas", title: "A lendária camisa 8: Formiga anuncia sua aposentadoria pela Seleção Brasileira Feminina", indexNote: "Matéria de esportes." },
  { externalUrl: "https://jpontodepartida.wordpress.com/2022/05/25/conheca-o-afrogames-primeiro-centro-de-formacao-de-atletas-de-e-sports-em-favelas-do-mundo/", editorias: ["Jornalismo"], year: "2022", tag: "Jornal Ponto de Partida", title: "Conheça o AfroGames, primeiro centro de formação de atletas de e-sports em favelas do mundo", indexNote: "Matéria de esportes e cultura." },
  {
    slug: "yanna-garage", editorias: ["Campanhas"], year: "", tag: "Primeira collab",
    title: "Yanna Lavigne × Garage",
    indexNote: "Primeira collab da Garage: narrativa, manifesto e comunicação de lançamento.",
    dek: "Primeira collab da Garage.",
    context: "Uma parceria que abriu um novo momento para a marca, com narrativa construída a partir da relação entre Yanna, criação, feminino e florescimento.",
    theWork: "Construção da comunicação textual do projeto: perguntas para entrevista, manifesto de lançamento e desdobramentos nos canais.",
    excerpt: "A cocriação nasce como um convite para desacelerar o olhar e viver o feminino com mais naturalidade. Formas leves, estampas autorais e texturas que respiram traduzem esse encontro, transformando o vestir em uma experiência de leveza e presença. Florescer na força que nos une.",
    excerptSource: "Manifesto de lançamento",
    lista: { titulo: "Desdobramentos", itens: ["Feed", "Stories", "News", "Evento", "Comunicação de lançamento"] },
    imagens: "yanna", credit: "Design por Jean Wilkerson"
  },
  {
    slug: "lancamento-copa", editorias: ["Campanhas"], year: "", tag: "Lançamento",
    title: "Lançamento Copa",
    indexNote: "Comunicação textual do lançamento, da ideia central às mensagens da campanha.",
    dek: "Responsável pela comunicação textual do lançamento, da ideia central às principais mensagens da campanha.",
    theWork: "Headlines, social, CRM, site, e-commerce e materiais de loja, cada peça adaptada ao momento e ao canal, sem perder o fio condutor da campanha. Assinei também a frase estampada no boné, criada a partir do conceito da coleção.",
    imagens: "copa"
  },
  {
    slug: "carnaval", editorias: ["Campanhas"], year: "", tag: "Campanha",
    title: "Carnaval",
    indexNote: "Tradução do conceito da campanha para os diferentes pontos de contato da marca.",
    dek: "Tradução do conceito da campanha de Carnaval para os diferentes pontos de contato da marca.",
    theWork: "Headlines, textos de campanha e desdobramentos para social, CRM, site e e-commerce, mantendo o mesmo tom em cada formato.",
    imagens: "carnaval", credit: "Design por Carolina Kort"
  },
  {
    slug: "essencia", editorias: ["Campanhas"], year: "2026", tag: "Conceito · Manifesto",
    title: "Essência",
    indexNote: "Comunicação textual do lançamento, da mensagem central aos desdobramentos.",
    dek: "Construí a comunicação textual do lançamento, da mensagem central da campanha aos seus principais desdobramentos.",
    context: "Com o lançamento da primeira linha de bem-estar da Garage, surgiu a necessidade de apresentar um novo território da marca sem perder sua identidade. O texto precisava traduzir a experiência dos aromas e conectar o novo produto ao jeito solar e sensorial de viver a marca.",
    theWork: "Textos para social, CRM e site com unidade de linguagem do início ao fim do lançamento.",
    excerpt: "Nosso aroma nasce do encontro entre o suave e o intenso, com a leveza clara das primeiras sensações e um fundo acolhedor e atemporal. A energia vibrante se mistura ao abraço suave, uma tradução fiel do nosso jeito de viver o Rio.",
    excerptSource: "Texto de lançamento — Essência",
    imagens: "essencia"
  },
  {
    slug: "campanhas", editorias: ["Campanhas"], year: "2024–2026", tag: "Campanhas sazonais",
    title: "Campanhas ao longo do calendário",
    indexNote: "Redação de campanhas sazonais e comerciais, do conceito ao texto final.",
    dek: "Redação de campanhas sazonais e comerciais ao longo do calendário da marca — do conceito ao texto final.",
    theWork: "Da ideia inicial aos formatos: headlines e mensagens-chave traduzidas para social, CRM, site, e-commerce e loja física, mantendo consistência entre os pontos de contato.",
    lista: { titulo: "Campanhas", itens: ["Primavera 24", "Aquarius — Verão 24", "Linha Praia 24", "Velejo — Fim de ano 24", "Guia de presentes 24", "Shangrilá — Outono 25", "Serra do Sol — Inverno 25", "Primavera 25", "Primavera 25/2", "Verão 25", "Fim de ano 25", "Voo Livre — Outono 26"] },
    imagens: "campanhas"
  },
  {
    slug: "conteudo-diario", editorias: ["Conteúdo & CRM"], year: "", tag: "Conteúdo diário",
    title: "Newsletter · Stories · Social · E-commerce",
    indexNote: "Conteúdo para manter a marca em movimento todos os dias.",
    dek: "Conteúdo para manter a marca em movimento todos os dias.",
    theWork: "Da pauta à redação: textos pensados para cada canal da Garage, equilibrando voz de marca, contexto comercial e a linguagem própria de cada formato.",
    imagens: "conteudo"
  },
  {
    slug: "live-shop", editorias: ["Conteúdo & CRM"], year: "", tag: "Evento",
    title: "Live Shop",
    indexNote: "Primeira Live Shop da marca: texto de toda a experiência.",
    dek: "Primeira Live Shop da marca: fui responsável pelo texto de toda a experiência.",
    theWork: "Roteiro da live, chamadas de divulgação e comunicação nos canais digitais, do convite ao pós-evento.",
    imagens: "live"
  },
  {
    slug: "radar-garage", editorias: ["Informativo"], year: "", tag: "Editorial",
    title: "Radar",
    indexNote: "Dicas de lugares e experiências nas cidades onde a marca está presente.",
    dek: "Conteúdo editorial com dicas de lugares e experiências nas cidades onde a marca está presente.",
    theWork: "Responsável por novas pautas, curadoria de temas e redação, ampliando o conteúdo e conectando o universo Garage à cultura e ao lifestyle local.",
    imagens: "radar"
  },
  {
    slug: "calendario-editorial", editorias: ["Informativo"], year: "2025–2026", tag: "Planejamento · Conteúdo",
    title: "Calendário Editorial",
    indexNote: "Do calendário comercial à pauta publicada — planejamento e direcionamento criativo de conteúdo.",
    dek: "Do calendário comercial à pauta publicada.",
    context: "O calendário editorial organiza a comunicação da Garage ao longo do mês, equilibrando lançamentos, produto, tendências, datas comerciais, comportamento e construção de marca. Mais do que definir o que será publicado, o planejamento transforma cada momento em uma oportunidade de conteúdo.",
    role: { funcao: "Planejamento editorial, redação e direcionamento criativo — desenvolvimento dos temas do calendário, criação de chamadas e conceitos, planejamento de pautas comerciais e editoriais, briefing para o time de Design, direcionamento e acompanhamento da execução e da chegada de produtos", formato: "Planejamento editorial" },
    theWork: "Um mesmo tema pode virar vários formatos: um lançamento se desdobra em chamada, briefing, conteúdo para redes, newsletter e site; uma tendência vira pesquisa, conceito, conteúdo editorial e produto; um momento comercial se transforma em estratégia, comunicação e desdobramentos por canal.",
    process: "Momento da marca → pesquisa → definição do tema → conceito → briefing → redação → produção → publicação. O planejamento cruza o que a marca precisa comunicar com o que pode gerar interesse, desejo e oportunidade comercial.",
    apuracao: [{ label: "Canais", value: "Instagram, Stories, WhatsApp, LinkedIn, newsletter, site e comunicação interna" }],
    publication: "O calendário se desdobra em conteúdos para diferentes canais e formatos."
  }
];

function imagensDe(chave) {
  const g = (typeof IMAGENS !== "undefined" && IMAGENS[chave]) || null;
  return g ? g.files.map(f => BEHANCE + g.size + "/" + f) : [];
}
