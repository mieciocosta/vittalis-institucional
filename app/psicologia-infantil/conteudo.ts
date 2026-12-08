import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, IDADES, LEVAR_BASE, PERGUNTA_ENCAMINHAMENTO, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Psicologia Infantil (02/12, pedido da direção). "Psicólogo" é a busca de
// saúde mais feita em São Luís entre as áreas da clínica (cerca de 1.900 por
// mês no Planejador do Google). Regras do CFP: sem promessa de resultado, sem
// sensacionalismo, sem depoimento de paciente.

const BASE = "quero agendar um atendimento com a psicologia infantil.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "psicologia-infantil",
  premium: true,
  nome: "Psicologia Infantil",
  quem: "a psicóloga infantil",
  botaoCurto: "Falar com a psicóloga",
  botaoGrande: "Chamar a psicóloga no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Sinais por idade" },
    { id: "cuidados", rotulo: "O que a psicóloga cuida" },
    { id: "avaliacao", rotulo: "O primeiro encontro" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "🧸 Psicóloga infantil em São Luís · Jardim Renascença",
    antes: "Seu filho anda diferente e você não sabe por quê?",
    destaque: "A psicóloga infantil",
    depois: "ajuda a entender o que ele sente.",
    resumo: "Psicologia infantil pelo brincar, para ansiedade, medos, birras intensas, tristeza, comportamento e adaptação à escola, com orientação próxima para os pais. Sala lúdica e equipe de terapias no mesmo endereço.",
    nota: "A equipe de terapias responde e marca o atendimento · Atendimento particular",
    selos: ["🧸 Atendimento pelo brincar", "🤝 Orientação aos pais", "🔒 Sigilo e acolhimento"],
    foto: foto("psico_capa", 1500, 1000, "Psicóloga infantil da Vittalis brincando com fantoches com uma menina na sala lúdica"),
  },
  identifica: {
    rotulo: "Mãe, a gente sabe como é",
    titulo: ["Se você sente que tem algo diferente,", "confie no que você sente"],
    itens: [
      "As birras ficaram mais fortes e você já não sabe o que fazer",
      "Ele chora para ir à escola ou reclama de dor de barriga sem motivo",
      "Está mais calado, triste ou irritado do que antes",
      "Tem medo de dormir sozinho, do escuro ou de se separar de você",
      "A escola mandou recado sobre comportamento ou convivência",
      "A família passou por uma mudança: separação, mudança de casa, irmãozinho, perda",
    ],
    frase: "Criança nem sempre consegue dizer o que sente. Muitas vezes ela mostra com o comportamento. Procurar ajuda não é fracasso de mãe: é cuidado.",
    botao: "Quero tirar minhas dúvidas",
    foto: foto("n_psicologia_infantil", 1536, 1024, "Psicóloga da Vittalis com uma criança usando cartões de emoções"),
  },
  fases: {
    rotulo: "Emoções em cada fase",
    titulo: ["O que costuma aparecer", "em cada idade"],
    sub: "Toda criança passa por fases. Quando o sofrimento é grande, dura muito ou atrapalha a rotina, vale conversar com a psicóloga.",
    atencaoRotulo: "Vale conversar com a psicóloga:",
    itens: [
      { idade: "2 a 4", unidade: "anos", espera: ["Birras curtas e passageiras", "Medo de estranhos", "Quer tudo do jeito dele"], atencao: "Birras longas e diárias, agressividade ou regressão (voltar a fazer xixi na roupa)", rotulo: "Meu filho tem 2 a 4 anos", msg: msgCom(BASE, "Meu filho tem de 2 a 4 anos") },
      { idade: "5 a 7", unidade: "anos", espera: ["Começa a lidar com regras", "Faz amigos na escola", "Ainda tem medos de imaginação"], atencao: "Recusa ir à escola, muitos medos ou dificuldade grande para se separar", rotulo: "Meu filho tem 5 a 7 anos", msg: msgCom(BASE, "Meu filho tem de 5 a 7 anos") },
      { idade: "8 a 12", unidade: "anos", espera: ["Compara-se com os colegas", "Tem opiniões fortes", "Começa a guardar sentimentos"], atencao: "Isolamento, tristeza frequente, ansiedade antes de provas ou baixa autoestima", rotulo: "Meu filho tem 8 a 12 anos", msg: msgCom(BASE, "Meu filho tem de 8 a 12 anos") },
      { idade: "13+", unidade: "anos", espera: ["Busca mais independência", "Muda de humor", "Fica mais com os amigos"], atencao: "Se fecha por completo, deixa de fazer o que gostava ou fala em se machucar (procure ajuda logo)", rotulo: "Meu filho é adolescente", msg: msgCom(BASE, "Meu filho é adolescente") },
    ],
  },
  cuidados: {
    rotulo: "Psicologia infantil na Vittalis",
    titulo: ["O que a", "psicóloga infantil cuida"],
    sub: "Emoções, comportamento e relações. A criança se expressa brincando, e a psicóloga ajuda a família a entender e a acolher.",
    comoRotulo: "Como a psicóloga ajuda:",
    itens: [
      { icone: "😟", titulo: "Ansiedade e medos", sinais: ["Preocupação excessiva", "Medo de se separar dos pais", "Dores sem causa física"], como: "Pelo brincar a criança aprende a reconhecer e a lidar com o medo, e a família recebe orientação para apoiar no dia a dia." },
      { icone: "💥", titulo: "Birras e comportamento", sinais: ["Explosões de raiva", "Dificuldade com limites", "Agressividade com irmãos ou colegas"], como: "A psicóloga entende o que está por trás do comportamento e orienta os pais em combinados consistentes e afetivos." },
      { icone: "🏫", titulo: "Adaptação à escola", sinais: ["Chora para ir à escola", "Dificuldade de fazer amigos", "Recado frequente da professora"], como: "Trabalho com a criança e, com autorização da família, conversa com a escola para alinhar os cuidados." },
      { icone: "💔", titulo: "Mudanças na família", sinais: ["Separação dos pais", "Chegada de um irmão", "Mudança de cidade ou perda de alguém"], como: "Um espaço seguro para a criança elaborar o que está vivendo, com apoio aos pais nesse período." },
      { icone: "🌧️", titulo: "Tristeza e autoestima", sinais: ["Isolamento", "Fala mal de si mesmo", "Perdeu o interesse pelo que gostava"], como: "Acolhimento e acompanhamento próximo, com orientação à família e encaminhamento médico quando for preciso." },
      { icone: "🧩", titulo: "TDAH e autismo (TEA)", sinais: ["Dificuldade de atenção e de esperar", "Pouca interação", "Crises com mudanças"], como: "Apoio emocional e comportamental, junto com a neuropsicologia, a ABA e a neuropediatria da clínica." },
    ],
  },
  avaliacao: {
    rotulo: "Psicologia infantil",
    titulo: ["Como é o", "primeiro encontro com a psicóloga"],
    itens: [
      { icone: "☕", titulo: "Primeiro, os pais", texto: "Uma conversa só com vocês: história da criança, rotina, escola e o que tem preocupado. Sem julgamento." },
      { icone: "🧸", titulo: "Depois, a criança brinca", texto: "Na sala lúdica, com jogos, desenhos e brinquedos, a psicóloga conhece seu filho do jeito dele." },
      { icone: "🔒", titulo: "Tudo com sigilo", texto: "O que a criança conta é cuidado com respeito. Os pais recebem devolutivas sobre o caminho, sem expor a intimidade dela." },
      { icone: "🧭", titulo: "Vocês saem com um plano", texto: "A psicóloga explica o que percebeu, a frequência dos encontros e como a família pode ajudar em casa." },
    ],
    levar: [...LEVAR_BASE, "Anotações do que você tem percebido (quando acontece, o que melhora)"],
    botao: "Agendar o primeiro encontro",
    foto: foto("psicologia_infantil_02", 1200, 670, "Psicóloga da Vittalis desenhando com uma criança em sessão"),
    legenda: "Para a criança, o brincar é a forma de falar.",
  },
  passos: passos("a psicóloga", "Primeiro encontro"),
  junto: {
    titulo: ["Se precisar de mais alguém,", "a equipe já está aqui"],
    texto: "Às vezes o comportamento tem a ver com atenção, aprendizagem ou desenvolvimento. Na Vittalis a psicóloga conversa com os outros profissionais, com a sua autorização, e a família recebe um plano só.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "neuropsicologia", nome: "Neuropsicologia", texto: "Avaliação de atenção, memória e TDAH." },
      { slug: "psicopedagogia", nome: "Psicopedagogia", texto: "Dificuldades na escola e no aprender." },
      { slug: "psicologia-aba", nome: "Psicologia ABA", texto: "Comunicação e comportamento no autismo." },
      { slug: "neuropediatria", nome: "Neuropediatria", texto: "Avaliação médica quando é preciso." },
      { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Regulação sensorial e rotina." },
      { slug: "psicologia-adulto", nome: "Psicologia para adultos", texto: "Cuidado para os pais também." },
    ],
  },
  buscas: {
    rotulo: "Psicólogo infantil em São Luís – MA",
    titulo: ["Procurando", "psicóloga infantil em São Luís?"],
    itens: [
      { busca: "Psicólogo infantil em São Luís", resposta: "Psicologia infantil no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Psicóloga para criança com ansiedade", resposta: "Atendimento pelo brincar e orientação aos pais para lidar com medos e preocupações." },
      { busca: "Criança com birra e agressividade", resposta: "Entender o que está por trás do comportamento e combinar limites com afeto." },
      { busca: "Psicólogo para adolescente", resposta: "Escuta e acompanhamento para adolescentes, com sigilo e apoio à família." },
      { busca: "Psicóloga para TDAH ou autismo", resposta: "Apoio emocional junto com neuropsicologia, ABA e neuropediatria no mesmo endereço." },
      { busca: "Separação dos pais e a criança", resposta: "Espaço seguro para a criança e orientação para os pais nesse momento." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas das mães sobre a", "psicologia infantil"],
    itens: [
      { pergunta: "Com que idade a criança pode ir à psicóloga?", resposta: "A partir de 2 anos, com abordagens adaptadas para cada idade. Com crianças pequenas, a orientação aos pais é uma parte importante do cuidado." },
      { pergunta: "Como sei se meu filho precisa de psicóloga?", resposta: "Quando o sofrimento ou o comportamento é intenso, dura semanas ou atrapalha a rotina, a escola ou a convivência. Na dúvida, um primeiro encontro ajuda a entender." },
      { pergunta: "Como é a sessão com criança?", resposta: "A criança se expressa brincando, desenhando e jogando. Por isso a sessão acontece em uma sala lúdica, no ritmo dela." },
      { pergunta: "Os pais participam?", resposta: "Sim. Os pais têm encontros de orientação e devolutivas regulares. O que a criança conta é tratado com sigilo e respeito." },
      PERGUNTA_ENCAMINHAMENTO,
      { pergunta: "Vocês atendem adolescentes?", resposta: "Sim. Adolescentes têm um espaço próprio, com sigilo, e a família recebe orientação." },
      { pergunta: "E se for preciso medicação ou outra avaliação?", resposta: "A psicóloga não prescreve remédio. Quando necessário, orienta a família e, com autorização, conversa com o neuropediatra ou com outros profissionais da clínica." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Seu filho não precisa ter todas as palavras.",
    sub: "Precisa de alguém que saiba escutar.",
    texto: "Conte para a gente o que você tem percebido. A equipe de terapias responde pelo WhatsApp, explica como funciona e marca o primeiro encontro.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero conversar com a psicóloga",
  },
  formulario: { legenda: "Idade do seu filho (opcional)", opcoes: IDADES, frase: "Meu filho tem {x}." },
  seo: {
    titulo: "Psicólogo Infantil em São Luís - MA | Ansiedade, Birras e Comportamento | Vittalis Saúde",
    descricao: "Psicóloga infantil em São Luís (MA), no Jardim Renascença: atendimento pelo brincar para ansiedade, medos, birras, tristeza, comportamento e adaptação escolar, com orientação aos pais. Agende pelo WhatsApp.",
    palavras: ["psicólogo São Luís", "psicólogo infantil São Luís", "psicóloga infantil São Luís", "psicóloga infantil", "psicólogo para criança", "psicólogo para adolescente São Luís", "ansiedade infantil", "birra", "comportamento infantil", "psicóloga Renascença"],
    especialidade: "Psychiatric",
  },
};
