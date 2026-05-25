import { Book, Article, TimelineEvent, Devotional } from './types';

export const authorInfo = {
  name: "Fernando Cussetukula",
  role: "Escritor Independente, Palestrante e Teólogo",
  tagline: "Escrevendo para ligar o coração do homem à eternidade de Deus.",
  bio: "Fernando Cussetukula é um escritor cristão contemporâneo apaixonado por traduzir as profundezas teológicas das Escrituras em textos simples, acessíveis e espiritualmente nutritivos. Formado em Teologia e Estudos Pastorais, Fernando dedica a sua vida a consolar os aflitos, incentivar os jovens e restaurar altares de adoração coletiva e individual por meio de suas obras literárias e devocionais.",
  mission: "Inspirar a igreja a um autêntico arrependimento, busca por santidade e comunhão íntima com o Espírito Santo, utilizando a literatura como canal de transformação e discipulado.",
  stats: [
    { label: "Leitores Alcançados", value: "+15k" },
    { label: "Livros Lançados", value: "3" },
    { label: "Artigos Publicados", value: "120+" },
    { label: "Países de Alcance", value: "12" }
  ],
  portraitUrl: "/src/assets/images/author_portrait_1779741103358.png"
};

export const mockDevotional: Devotional = {
  id: "dev-day",
  verseReference: "Salmos 43:4",
  verseText: "Então irei ao altar de Deus, a Deus, que é a minha grande alegria; e ao som da harpa te louvarei, ó Deus, Deus meu.",
  reflection: "O Altar não é meramente um espaço geográfico ou físico, mas um estado interior de entrega absoluta. Quando Fernando propõe erguermos um 'Altar de Letras', o convite subjacente é registrar eternamente em nossas vidas a fidelidade dAquele que nos resgatou. Hoje, faça do seu coração um altar de adoração límpida, ofertando o seu tempo, as suas dores e as suas melhores palavras a Deus.",
  date: "2026-05-25"
};

export const mockBooks: Book[] = [
  {
    id: "altar-de-letras-livro",
    title: "Altar de Letras: Resgatando a Adoração Diária",
    subtitle: "A beleza escondida nas nuances cotidianas de buscar a Deus",
    description: "Um mergulho literário e prático para o leitor que sente falta de constância na vida devocional. Este livro ensinará a moldar pensamentos e sentimentos em oferendas sinceras.",
    longDescription: "Em 'Altar de Letras', Fernando Cussetukula expõe o coração em uma série de reflexões e lições espirituais colhidas ao longo de uma década de ministério. Dividido em doze seções inspiradoras, o livro traça paralelos surpreendentes entre o altar de sacrifício do Antigo Testamento e o altar espiritual que cada crente deve edificar em si mesmo através das leituras e orações diárias. Uma leitura indispensável para todos que procuram profundidade na intimidade espiritual.",
    coverImage: "/src/assets/images/book_cover_1779741084078.png",
    status: "novo",
    statusLabel: "Lançamento Gratuito",
    categories: ["Devocional", "Vida Cristã", "Teologia Prática"],
    pagesCount: 184,
    pubDate: "Março de 2026",
    readTime: "3h 15m",
    pdfUrl: "#",
    downloadCount: 1245,
    rating: 4.9,
    chapters: [
      { number: 1, title: "A Necessidade de um Altar Pessoal", pages: 15 },
      { number: 2, title: "O Fogo que Nunca se Apaga", pages: 18 },
      { number: 3, title: "A Sacralidade do Silêncio", pages: 20 },
      { number: 4, title: "As Letras que Curam Feridas", pages: 22 },
      { number: 5, title: "A Disciplina de uma Mente no Altar", pages: 25 },
      { number: 6, title: "Perspectiva Eterna do Sofrimento", pages: 24 }
    ],
    excerpt: "Eis o segredo escondido nos séculos: Deus não habita em templos feitos por mãos humanas, mas na simplicidade do homem que silencia a sua própria voz para que as Letras Eternas do Espírito Santo sejam gravadas de modo soberano nas tábuas do seu ser...",
    reviews: [
      { id: "rev-1", user: "Cláudia Mendonça", rating: 5, comment: "Este livro mudou radicalmente a forma como faço minhas leituras diárias. A escrita de Fernando flui como águas de repouso.", date: "2026-04-12" },
      { id: "rev-2", user: "Pr. António Lucas", rating: 5, comment: "Uma teologia equilibrada e ricamente devocional. Ideal tanto para o jovem na fé como para o líder escolado no ministério.", date: "2026-04-29" },
      { id: "rev-3", user: "Mateus Ribeiro", rating: 4, comment: "Excelente leitura! Me fez repensar minhas prioridades e colocar Deus de volta no centro das decisões.", date: "2026-05-18" }
    ]
  },
  {
    id: "restauracao-esperanca",
    title: "Sussurros do Getsêmani",
    subtitle: "A vitória no silêncio e na submissão à vontade divina",
    description: "Um livro impactante que explora os momentos mais difíceis da caminhada de Cristo para descortinar os segredos da força espiritual no meio das aflições na terra.",
    longDescription: "O Getsêmani representa o lugar de crise profunda, mas também de decisão transformadora. Fernando Cussetukula nos pega pela mão para repensar nossas noites escuras da alma. Aprenda como o pranto e a rendição à vontade soberana de Deus preparam a nossa ascensão pascal.",
    coverImage: "https://picsum.photos/seed/getsemani/400/600",
    status: "gratuito",
    statusLabel: "Livro Gratuito",
    categories: ["Teologia Prática", "Consolo & Esperança"],
    pagesCount: 142,
    pubDate: "Outubro de 2025",
    readTime: "2h 45m",
    pdfUrl: "#",
    downloadCount: 4321,
    rating: 4.8,
    chapters: [
      { number: 1, title: "A Geologia das Nossas Crises", pages: 12 },
      { number: 2, title: "Para Quem Devemos Clamar?", pages: 18 },
      { number: 3, title: "A Calice e as Suas Lições", pages: 22 },
      { number: 4, title: "O Silêncio Amigo dos Anjos", pages: 19 }
    ],
    excerpt: "No Getsêmani, o deserto se torna o próprio Santuário. É na noite sem estrelas onde a vontade de Deus brilha com maior nitidez em nosso íntimo quebrantado...",
    reviews: [
      { id: "rev-4", user: "Juliana Silva", rating: 5, comment: "Lindo! Um sopro de vida e alento para momentos de perdas ou transição difícil.", date: "2025-11-02" }
    ]
  },
  {
    id: "teologia-da-graca",
    title: "O Evangelho Sóbrio",
    subtitle: "Desmistificando os extremos para abraçar a pura verdade bíblica",
    description: "Um ensaio teológico que confronta os modismos espirituais modernos da atualidade e defende uma vida centrada na sã doutrina da graça irresistível.",
    longDescription: "Nas últimas décadas, a fé cristã tem sido cercada por espetacularizações. Fernando Cussetukula apresenta uma defesa enérgica e pacífica de um evangelho sóbrio, com pés no chão, focado na cruz, no amor ao próximo e no compromisso local sincero.",
    coverImage: "https://picsum.photos/seed/sobrio/400/600",
    status: "brevemente",
    statusLabel: "Em Breve / Futuro Lançamento",
    categories: ["Teologia Prática", "Doutrina"],
    pagesCount: 210,
    pubDate: "Dezembro de 2026",
    readTime: "4h",
    pdfUrl: "#",
    downloadCount: 0,
    rating: 0,
    chapters: [
      { number: 1, title: "A Perda da Sobriedade na Igreja Moderna", pages: 25 },
      { number: 2, title: "A Textura da Graça sem Aditivos", pages: 30 },
      { number: 3, title: "Discípulos Verdadeiros em Tempos de Likes", pages: 28 }
    ],
    excerpt: "O evangelho não precisa de holofotes caros para ser atraente; a beleza pura de Cristo pendurado no madeiro é mais do que suficiente para restaurar a integridade humana...",
    reviews: []
  }
];

export const mockArticles: Article[] = [
  {
    id: "art-1",
    title: "O Preço do Silêncio na Era do Ruído Permanente",
    subtitle: "Como cultivar espaços de quietude mental e espiritual para ouvir a doce e suave voz do Espírito de Deus.",
    excerpt: "Estamos sobrecarregados de notificações, e feeds intermináveis. Mas qual foi a última vez que você realmente descansou em repouso solene na intimidade divina?",
    content: [
      "Vivemos no período mais barulhento da história humana. Nossos cérebros são continuamente bombardeados por notificações, alertas de mídias sociais, notícias instantâneas e a demanda obsessiva por respostas imediatas.",
      "No entanto, em 1 Reis 19:12, lemos que Deus não estava no vento forte, nem no terremoto, nem no fogo, mas num ciciar silencioso e suave. O Eterno prefere sussurrar ao ouvido humano a gritar em meio ao caos reinante.",
      "Para cultivar uma comunhão genuína, precisamos decretar jejuns do ruído. Desligar o smartphone por vinte minutos diários, fechar a porta do quarto e desfrutar do que a tradição mística chama de 'santa solidão'. É nesse vazio artificial que o Espírito preenche as lacunas de nossa ansiedade de forma perene.",
      "O silêncio diante de Deus não é omissão, mas submissão sábia. É confessar com humildade de espírito que Ele governa o universo, e que nós podemos pausar nossa luta diária para tão somente contemplar a Sua sublime glória."
    ],
    category: "Reflexão",
    date: "24 de Maio, 2026",
    readTime: "6 min",
    author: "Fernando Cussetukula",
    thumbnail: "https://picsum.photos/seed/silence/800/500",
    tags: ["Silêncio", "Intimidade", "Fé"],
    featuredVerse: {
      reference: "Salmo 46:10",
      text: "Aquietai-vos, e sabei que eu sou Deus; serei exaltado entre as nações; serei exaltado sobre a terra."
    }
  },
  {
    id: "art-2",
    title: "Justificação e Fé: O Legado Esquecido da Reforma",
    subtitle: "Um estudo detalhado sobre o pilar fundamental que resgatou a confiança plena no sacrifício vicário de Cristo Jesus no Calvário.",
    excerpt: "Deixamos que o ativismo eclesiástico nos fizesse esquecer o fundamento: nossa paz posicional com o Pai é exclusivamente conquistada por obras da Graça, não meramente ritos.",
    content: [
      "O dogma da justificação unicamente pela fé (Sola Fide) libertou milhares de almas do tormento de nunca se sentirem boas o suficiente para agradar os céus.",
      "Infelizmente, em nossos dias, ressurge uma moral disfarçada de cristianismo, onde as pessoas buscam aprovação divina através de performances ministeriais extenuantes.",
      "Precisamos redescobrir que fomos reconciliados enquanto ainda éramos pecadores e inimigos de Deus. Nada do que você faça aumentará o amor dEle por você, e nada que cometa diminuirá a majestosa extensão do preço pago na cruz.",
      "Isso traz descanso absoluto para a caminhada, impulsionando obediência motivada por intensa gratidão amorosa e adoração voluntária, nunca temor de condenação perpétua."
    ],
    category: "Estudo Bíblico",
    date: "18 de Maio, 2026",
    readTime: "8 min",
    author: "Fernando Cussetukula",
    thumbnail: "https://picsum.photos/seed/reformation/800/500",
    tags: ["Doutrina", "Teologia", "Sola Fide"],
    featuredVerse: {
      reference: "Romanos 5:1",
      text: "Sendo, pois, justificados pela fé, temos paz com Deus, por nosso Senhor Jesus Cristo."
    }
  },
  {
    id: "art-3",
    title: "O Altar Restaurado: Edificando Hábitos de Adoração",
    subtitle: "Como o profeta Elias ajuntou as pedras dispersas para consertar o altar e experimentar a descida milagrosa do fogo do céu.",
    excerpt: "Um altar quebrado impossibilita o recebimento da doçura celestial. Descubra as doze atitudes essenciais para reorganizar o seu foco diário nas prioridades divinas.",
    content: [
      "Quando Elias confrontou os falsos profetas de Baal no Monte Carmelo, seu primeiro grande ato antes de clamar pelo milagre divino não foi orar, mas reparar o Altar que estava arruinado.",
      "Muitas vezes, as nossas vidas estão espiritualmente vazias e debilitadas porque permitimos que o ritmo dos nossos afazeres terreais desmoronasse o altar do coração espiritual.",
      "As pedras sagradas representam os pilares da oração fervorosa, o amor sacrificial, a meditação na Palavra e a partilha do amor cristão sincero nas comunidades.",
      "Ao repararmos os nossos altares desintegrados pelo estresse e negligência, preparamos o terreno fértil para que o Espírito Santo infunda novamente o brilho vital do primeiro amor."
    ],
    category: "Devocional",
    date: "12 de Maio, 2026",
    readTime: "5 min",
    author: "Fernando Cussetukula",
    thumbnail: "https://picsum.photos/seed/altar/800/500",
    tags: ["Devocional", "Oração", "Elias"],
    featuredVerse: {
      reference: "1 Reis 18:30",
      text: "Então Elias disse a todo o povo: Chegai-vos a mim. E todo o povo se chegou a ele; e Elias restaurou o altar do Senhor, que estava quebrado."
    }
  },
  {
    id: "art-4",
    title: "O Fruto da Paciência no Tempo do Imediatismo",
    subtitle: "Navegando pela espera paciente sob os desígnios eternos em um mundo que idolatra cliques instantâneos.",
    excerpt: "Deus recusa-Se a obedecer à pressa utilitarista de nossa sociedade moderna. Ele utiliza os anos de deserto para forjar robustez interior duradoura.",
    content: [
      "No século XXI, esperar tornou-se um sinônimo amargo de estagnação. Queremos respostas instantâneas, carreiras meteóricas e relacionamentos perfeitos sem investimento.",
      "Contudo, a paciência (longanimidade) é um fruto nobre do próprio Espírito Santo, cultivado vagarosamente em solos frequentemente áridos e cheios de testes invisíveis.",
      "A semente precisa germinar sob o subterrâneo úmido e sob a noite fria para se firmar em árvores frondosas que resistirão a temporais futuros. Não abrevie o aprendizado que a espera de Deus está te oferecendo."
    ],
    category: "Vida Cristã",
    date: "04 de Maio, 2026",
    readTime: "6 min",
    author: "Fernando Cussetukula",
    thumbnail: "https://picsum.photos/seed/patience/800/500",
    tags: ["Paciência", "Espera", "Fruto do Espírito"],
    featuredVerse: {
      reference: "Gálatas 5:22",
      text: "Mas o fruto do Espírito é: amor, gozo, paz, longanimidade, benignidade, bondade, fé, mansidão, temperança."
    }
  },
  {
    id: "art-5",
    title: "O Discípulo da Clandestinidade: Nicodemos Revisitado",
    subtitle: "O que o mestre da lei que buscava a Cristo nas trevas das noites pode nos ensinar sobre as jornadas sinuosas da fé viva.",
    excerpt: "Há momentos em nossa jornada nos quais a incerteza e o medo do pertencimento social nos fazem vacilar, mas o processo de acolhida de Cristo é sempre dócil.",
    content: [
      "Nicodemos era um mestre influente em Israel, pertencente ao partido orgulhoso dos fariseus. Sentindo atração invencível pelas palavras de Jesus, procurou-O de noite, ao abrigo dos olhares julgadores alheios.",
      "Muitos julgam Nicodemos por sua hesitação pública inicial, mas o mestre divino compreendeu suas limitações emocionais e ofereceu-lhe um dos segredos mais profundos: a necessidade de Nascer de Novo.",
      "Lembre-se que Deus não descarta os tímidos ou hesitantes que genuinamente O procuram. Ele cuida do pavio que fumega e não esmaga a cana trilhada. No final da narrativa bíblica, foi Nicodemos quem corajosamente perfumou o cadáver de Cristo para o túmulo glorioso."
    ],
    category: "Fé & Prática",
    date: "28 de Abril, 2026",
    readTime: "7 min",
    author: "Fernando Cussetukula",
    thumbnail: "https://picsum.photos/seed/nicodemus/800/500",
    tags: ["Fé", "Graça", "Nicodemos"],
    featuredVerse: {
      reference: "João 3:3",
      text: "Jesus respondeu, e disse-lhe: Na verdade, na verdade te digo que aquele que não nascer de novo, não pode ver o reino de Deus."
    }
  },
  {
    id: "art-6",
    title: "A Graça que Escandaliza os Justos aos Seus Próprios Olhos",
    subtitle: "A parábola dos trabalhadores da vinha do Senhor expõe o ciúme religioso e a maravilhosa imensidão do coração paterno de Deus.",
    excerpt: "O escândalo da misericórdia: os que chegam na undécima hora recebem o mesmo favor dAquele que acolhe a todos com infinita generosidade amorosa.",
    content: [
      "A mente religiosa foca em contabilidade: eu fiz mais, logo mereço ser mais amado e prestigiado. O sistema de recompensa celeste foca inteiramente no caráter extravagante do Pai.",
      "Na famosa parábola de Mateus 20, aqueles que labutaram somente uma hora no final da tarde ganharam idêntico salário àqueles que resistiram ao calor duro do sol o dia todo.",
      "A bondade divina não é medida por méritos, mas por Sua infinita graça soberana. Em vez de ciúmes pelo irmão que foi perdoado na última hora, alegremo-nos porque o generoso Dono da Vinha nos convida a todos para cear gratuitamente à Sua formosa mesa."
    ],
    category: "Vida Cristã",
    date: "15 de Abril, 2026",
    readTime: "6 min",
    author: "Fernando Cussetukula",
    thumbnail: "https://picsum.photos/seed/grace/800/500",
    tags: ["Misericórdia", "Graça", "Parábolas"],
    featuredVerse: {
      reference: "Mateus 20:15",
      text: "Ou não me é lícito fazer o que quero do que é meu? Ou é mau o teu olho porque eu sou bom?"
    }
  }
];

export const timelineEvents: TimelineEvent[] = [
  {
    year: "2015",
    title: "O Despertar da Escrita",
    description: "Após anos de dedicação pastoral inicial, Fernando publica seus pequenos textos teológicos em boletins impressos locais, iniciando o desejo de expandir seu testemunho através da palavra escrita."
  },
  {
    year: "2018",
    title: "Estudos Teológicos Avançados",
    description: "Completa o seu bacharelado em Teologia, aprofundando-se na história da literatura cristã clássica (Agostinho, C.S. Lewis e os Puritanos), moldando a sua verve madura."
  },
  {
    year: "2021",
    title: "Fundação do Conceito Altar de Letras",
    description: "Inicia conferências locais em Angola com o tema 'Restaurando o Altar Pessoal' e começa a rascunhar o seu primeiro manuscrito espiritual homônimo."
  },
  {
    year: "2025",
    title: "Sussurros do Getsêmani",
    description: "Lança seu primeiro livro digital em formato PDF gratuito, gerando mais de 5.000 downloads em menos de três meses e alcançando leitores em todos os países da CPLP."
  },
  {
    year: "2026",
    title: "Lançamento da Plataforma Integrada",
    description: "Inaugura a primeira versão do blog oficial 'Altar de Letras' para disponibilizar artigos semanais, devocionais profundas e centralizar todos os seus livros literários futuros de forma livre."
  }
];
