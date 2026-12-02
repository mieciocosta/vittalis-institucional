import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, FOTO_MAE, IDADES, LEVAR_BASE, PERGUNTA_ENCAMINHAMENTO, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Terapia Ocupacional Infantil (02/12, pedido da direção). "Terapia ocupacional"
// e "terapeuta ocupacional" são as buscas de terapia mais feitas em São Luís
// (cerca de 880 por mês no Planejador do Google), com integração sensorial.
// Regras do COFFITO: sem promessa de resultado, sem antes e depois.

const BASE = "quero agendar uma avaliação com a terapia ocupacional infantil.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "terapia-ocupacional-infantil",
  nome: "Terapia Ocupacional Infantil",
  quem: "a terapeuta ocupacional",
  botaoCurto: "Falar com a T.O.",
  botaoGrande: "Chamar a T.O. no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Sinais por idade" },
    { id: "cuidados", rotulo: "O que a T.O. cuida" },
    { id: "avaliacao", rotulo: "A avaliação" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "🎨 Terapia ocupacional infantil em São Luís · Jardim Renascença",
    antes: "Seu filho se incomoda com barulho, roupa ou comida?",
    destaque: "A terapeuta ocupacional",
    depois: "ajuda ele a viver o dia a dia com mais tranquilidade.",
    resumo: "Terapia ocupacional infantil com integração sensorial, coordenação, alimentação e autonomia para se vestir, comer e brincar. Sala preparada, avaliação brincando e orientação para a família, com fono, ABA e neuropediatra no mesmo endereço.",
    nota: "A equipe de terapias responde e marca a avaliação · Atendimento particular",
    selos: ["🧸 Avaliação brincando", "🌀 Sala de integração sensorial", "👩‍👦 Orientação para casa"],
    foto: foto("n_terapia_ocupacional_sensorial", 1536, 1024, "Terapeuta ocupacional da Vittalis brincando com uma criança na sala de integração sensorial"),
    baloes: ["eu consigo!", "de novo!", "sozinho!", "olha!"],
  },
  identifica: {
    rotulo: "Mãe, a gente sabe como é",
    titulo: ["Se o dia a dia virou uma batalha,", "você não está sozinha"],
    itens: [
      "Cortar o cabelo, escovar os dentes ou tomar banho vira choro todo dia",
      "Ele tampa os ouvidos com barulho ou fica agitado em festa e shopping",
      "Só aceita algumas roupas ou tira o sapato assim que pode",
      "Não para quieto, vive se jogando, ou parece sempre cansado",
      "Ainda tem dificuldade para segurar o lápis, usar a tesoura ou comer sozinho",
      "A escola comentou sobre a letra, a coordenação ou o comportamento",
    ],
    frase: "Nada disso é birra nem falta de limite. Muitas vezes é o jeito que o corpo dele está lidando com os estímulos. A terapia ocupacional ajuda a entender e a tornar o dia mais leve para todos.",
    botao: "Quero tirar minhas dúvidas",
    foto: FOTO_MAE,
  },
  fases: {
    rotulo: "Autonomia por idade",
    titulo: ["O que costuma acontecer", "em cada fase"],
    sub: "Referências aproximadas: cada criança tem o seu tempo. Se o seu filho está longe disso, uma avaliação ajuda a entender o porquê.",
    atencaoRotulo: "Vale conversar com a T.O.:",
    itens: [
      { idade: "Até 2", unidade: "anos", espera: ["Pega objetos com as duas mãos", "Leva comida à boca", "Explora brinquedos de vários jeitos"], atencao: "Recusa ser tocado, chora muito com barulho ou não explora os brinquedos", rotulo: "Meu filho tem até 2 anos", msg: msgCom(BASE, "Meu filho tem até 2 anos") },
      { idade: "2 a 3", unidade: "anos", espera: ["Come de colher sozinho", "Rabisca com giz", "Ajuda a tirar a roupa"], atencao: "Aceita poucas texturas de comida ou de roupa, ou se irrita com facilidade", rotulo: "Meu filho tem 2 a 3 anos", msg: msgCom(BASE, "Meu filho tem de 2 a 3 anos") },
      { idade: "4 a 5", unidade: "anos", espera: ["Veste e tira roupas simples", "Recorta com tesoura", "Brinca com outras crianças"], atencao: "Tem dificuldade com lápis e tesoura ou evita brincar no parquinho", rotulo: "Meu filho tem 4 a 5 anos", msg: msgCom(BASE, "Meu filho tem de 4 a 5 anos") },
      { idade: "6+", unidade: "anos", espera: ["Amarra o tênis", "Escreve com letra legível", "Organiza o material da escola"], atencao: "Letra difícil de ler, cansa rápido ao escrever ou se desorganiza muito", rotulo: "Meu filho tem 6 anos ou mais", msg: msgCom(BASE, "Meu filho tem 6 anos ou mais") },
    ],
  },
  cuidados: {
    rotulo: "Terapia ocupacional infantil na Vittalis",
    titulo: ["O que a", "terapeuta ocupacional cuida"],
    sub: "A T.O. ajuda a criança a participar das atividades do dia a dia: brincar, comer, se vestir, estudar e conviver.",
    comoRotulo: "Como a T.O. ajuda:",
    itens: [
      { icone: "🌀", titulo: "Integração sensorial", sinais: ["Incomoda com barulho, luz ou etiqueta da roupa", "Busca movimento o tempo todo", "Evita sujar as mãos"], como: "Na sala de integração sensorial a criança vive estímulos de forma organizada e brincando, e a família aprende a adaptar a rotina." },
      { icone: "✏️", titulo: "Coordenação e escrita", sinais: ["Segura o lápis com dificuldade", "Letra irregular ou lenta", "Dificuldade com tesoura e botões"], como: "Atividades de força, encaixe e precisão para as mãos, ligadas às tarefas da escola." },
      { icone: "🍽️", titulo: "Alimentação e seletividade", sinais: ["Aceita poucas texturas", "Engasga ou ânsia com alimentos novos", "Refeição vira briga"], como: "A T.O. trabalha a aceitação sensorial dos alimentos, sem forçar, junto com a nutrição e a fono da clínica." },
      { icone: "👕", titulo: "Autonomia no dia a dia", sinais: ["Depende de ajuda para se vestir", "Dificuldade com banho e escovação", "Não come sozinho"], como: "Passo a passo para a criança fazer cada vez mais sozinha, com orientação prática para a família." },
      { icone: "🧩", titulo: "Autismo (TEA) e TDAH", sinais: ["Crises com mudanças de rotina", "Dificuldade de se acalmar", "Pouco interesse em brincar junto"], como: "A T.O. ajuda na regulação, na rotina e no brincar, junto com a ABA, a fono e a neuropediatria." },
      { icone: "🎒", titulo: "Organização e atenção", sinais: ["Esquece e perde o material", "Não termina as tarefas", "Cansa rápido na escola"], como: "Estratégias de organização, atenção e rotina, combinadas com a família e, se ela autorizar, com a escola." },
    ],
  },
  avaliacao: {
    rotulo: "Avaliação de terapia ocupacional",
    titulo: ["Como é a", "primeira avaliação com a T.O."],
    itens: [
      { icone: "☕", titulo: "Primeiro, conversamos com você", texto: "Rotina, sono, alimentação, escola e o que tem sido mais difícil no dia a dia. Ninguém conhece seu filho como você." },
      { icone: "🧸", titulo: "Depois, a T.O. brinca com ele", texto: "Na sala com balanço, texturas e jogos, ela observa como ele se movimenta, reage aos estímulos e usa as mãos." },
      { icone: "👩‍👦", titulo: "Você fica junto", texto: "Você acompanha e participa. Perto de você ele fica mais à vontade e mostra o que sabe." },
      { icone: "🧭", titulo: "Você sai com um caminho", texto: "A T.O. explica o que observou, o que pode mudar na rotina e se há necessidade de terapia ou de outra avaliação." },
    ],
    levar: ["Roupa confortável para ele brincar", ...LEVAR_BASE, "Um vídeo curto de um momento difícil da rotina (ajuda muito!)"],
    botao: "Agendar a avaliação",
    foto: foto("n_terapia_ocupacional", 1536, 1024, "Terapeuta ocupacional da Vittalis em atividade de coordenação com uma criança"),
    legenda: "Na sessão, brincar é o caminho para a autonomia.",
  },
  passos: passos("a T.O."),
  junto: {
    titulo: ["Se precisar de mais alguém,", "a equipe já está aqui"],
    texto: "As questões sensoriais e de coordenação muitas vezes andam junto com a fala, a alimentação ou o comportamento. Na Vittalis a T.O. conversa com os outros profissionais, com a sua autorização, e a família recebe um plano só.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "fonoaudiologia", nome: "Fonoaudiologia", texto: "Fala, linguagem e alimentação." },
      { slug: "psicologia-aba", nome: "Psicologia ABA", texto: "Comunicação e comportamento no autismo." },
      { slug: "neuropediatria", nome: "Neuropediatria", texto: "Investiga a causa quando é preciso." },
      { slug: "nutricao-infantil", nome: "Nutrição Infantil", texto: "Seletividade alimentar sem forçar." },
      { slug: "fisioterapia-infantil", nome: "Fisioterapia Infantil", texto: "Desenvolvimento motor." },
      { slug: "musicoterapia", nome: "Musicoterapia", texto: "Ritmo e música para se regular e interagir." },
    ],
  },
  buscas: {
    rotulo: "Terapeuta ocupacional em São Luís – MA",
    titulo: ["Procurando", "terapia ocupacional infantil em São Luís?"],
    itens: [
      { busca: "Terapeuta ocupacional infantil em São Luís", resposta: "Terapia ocupacional infantil no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Integração sensorial", resposta: "Sala preparada para integração sensorial, com orientação para adaptar a rotina em casa." },
      { busca: "Terapia ocupacional para autismo", resposta: "Regulação, rotina e brincar, junto com ABA, fono e neuropediatria no mesmo endereço." },
      { busca: "Criança que não aceita roupa ou barulho", resposta: "Avaliação sensorial e estratégias para o dia a dia ficar mais leve." },
      { busca: "Dificuldade para segurar o lápis", resposta: "Coordenação fina e escrita trabalhadas brincando, em contato com a escola." },
      { busca: "Seletividade alimentar", resposta: "Aceitação sensorial dos alimentos, sem forçar, junto com a nutricionista." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas das mães sobre a", "terapia ocupacional infantil"],
    itens: [
      { pergunta: "O que faz a terapeuta ocupacional infantil?", resposta: "Ajuda a criança a participar das atividades do dia a dia: brincar, comer, se vestir, tomar banho, estudar e conviver. Trabalha integração sensorial, coordenação, autonomia e organização." },
      { pergunta: "O que é integração sensorial?", resposta: "É a forma como o cérebro organiza o que a criança sente: sons, toques, movimentos, cheiros e sabores. Quando isso não está organizado, o dia a dia pode ficar difícil. Na terapia, a criança vive esses estímulos de forma planejada e brincando." },
      { pergunta: "Com que idade pode fazer terapia ocupacional?", resposta: "Desde bebê, quando há atraso no desenvolvimento ou dificuldades sensoriais. Na dúvida, a avaliação ajuda a entender o que é do tempo da criança e o que merece estímulo." },
      { pergunta: "A T.O. atende crianças com autismo (TEA) e TDAH?", resposta: "Sim. A terapia ocupacional ajuda na regulação, na rotina, na alimentação e na autonomia, junto com a ABA, a fono e a neuropediatria da própria Vittalis." },
      PERGUNTA_ENCAMINHAMENTO,
      { pergunta: "Quantas sessões meu filho vai precisar?", resposta: "Depende de cada criança. A frequência e os objetivos são definidos depois da avaliação e revistos com a família nas reavaliações." },
      { pergunta: "A família participa?", resposta: "Sim. A T.O. explica o que está trabalhando e dá orientações simples para casa, que é onde a criança passa a maior parte do dia." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Seu filho não está fazendo birra.",
    sub: "Ele pode estar pedindo ajuda do jeito dele.",
    texto: "Conte para a gente o que tem sido difícil. A equipe de terapias responde pelo WhatsApp, explica como funciona e marca a avaliação com a T.O.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero conversar com a T.O.",
  },
  formulario: { legenda: "Idade do seu filho (opcional)", opcoes: IDADES, frase: "Meu filho tem {x}." },
  seo: {
    titulo: "Terapia Ocupacional Infantil em São Luís - MA | Integração Sensorial | Vittalis Saúde",
    descricao: "Terapeuta ocupacional infantil em São Luís (MA), no Jardim Renascença: integração sensorial, coordenação, seletividade alimentar e autonomia, inclusive no autismo (TEA) e TDAH. Agende a avaliação pelo WhatsApp.",
    palavras: ["terapia ocupacional São Luís", "terapeuta ocupacional São Luís", "terapia ocupacional infantil", "terapeuta ocupacional infantil", "integração sensorial", "integração sensorial São Luís", "terapia ocupacional autismo", "terapia ocupacional TDAH", "seletividade alimentar", "coordenação motora fina", "T.O. infantil"],
    especialidade: "OccupationalTherapy",
  },
};
