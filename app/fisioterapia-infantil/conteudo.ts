import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, FOTO_MAE, PERGUNTA_ENCAMINHAMENTO, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Fisioterapia Infantil (02/12, pedido da direção). "Fisioterapeuta" tem cerca
// de 260 buscas por mês em São Luís (Planejador do Google). Foco no
// desenvolvimento motor do bebê e da criança. Regras do COFFITO: sem promessa
// de resultado e sem antes e depois.

const BASE = "quero agendar uma avaliação com a fisioterapia infantil.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "fisioterapia-infantil",
  nome: "Fisioterapia Infantil",
  quem: "a fisioterapeuta infantil",
  botaoCurto: "Falar com a fisio",
  botaoGrande: "Chamar a fisio no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Marcos motores" },
    { id: "cuidados", rotulo: "O que a fisio cuida" },
    { id: "avaliacao", rotulo: "A avaliação" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "🤸 Fisioterapia infantil em São Luís · Jardim Renascença",
    antes: "Seu bebê ainda não senta, engatinha ou anda?",
    destaque: "A fisioterapeuta infantil",
    depois: "acompanha cada conquista com carinho.",
    resumo: "Fisioterapia pediátrica para atraso motor, prematuros, torcicolo congênito, pé torto, alterações de postura e equilíbrio e condições neurológicas. Sessões brincando, orientação para a família e terapia ocupacional e neuropediatra no mesmo endereço.",
    nota: "A equipe de terapias responde e marca a avaliação · Atendimento particular",
    selos: ["🧸 Sessões brincando", "👶 Desde o recém-nascido", "👩‍👦 Exercícios para casa"],
    foto: foto("n_desenvolvimento_infantil", 1774, 887, "Fisioterapeuta da Vittalis estimulando o desenvolvimento motor de uma criança"),
    baloes: ["sentei!", "de pé!", "andei!", "pulei!"],
  },
  identifica: {
    rotulo: "Mãe, a gente sabe como é",
    titulo: ["Se você compara os marcos", "e fica com o coração apertado"],
    itens: [
      "Escuta que \"cada um tem seu tempo\", mas ele está demorando muito",
      "O bebê nasceu prematuro e você quer acompanhar de perto",
      "Ele gira a cabeça sempre para o mesmo lado",
      "Anda na ponta dos pés ou cai muito mais que os amigos",
      "O pediatra comentou sobre o tônus ou a postura",
      "Ele evita correr, pular ou subir escadas",
    ],
    frase: "O corpo do bebê aprende rápido, e quanto antes ele recebe estímulo, mais ele aproveita essa fase. Procurar ajuda cedo é cuidado.",
    botao: "Quero tirar minhas dúvidas",
    foto: FOTO_MAE,
  },
  fases: {
    rotulo: "Marcos motores",
    titulo: ["O que costuma acontecer", "com o movimento em cada idade"],
    sub: "Referências aproximadas: cada criança tem o seu tempo, e prematuros usam a idade corrigida. Se o seu filho está longe disso, uma avaliação ajuda a entender.",
    atencaoRotulo: "Vale conversar com a fisio:",
    itens: [
      { idade: "0 a 4", unidade: "meses", espera: ["Firma a cabeça de bruços", "Mexe braços e pernas", "Acompanha com o olhar"], atencao: "Cabeça sempre virada para um lado ou corpo muito mole ou muito duro", rotulo: "Meu bebê tem até 4 meses", msg: msgCom(BASE, "Meu bebê tem até 4 meses") },
      { idade: "5 a 9", unidade: "meses", espera: ["Rola", "Senta com apoio e depois sem apoio", "Começa a se arrastar"], atencao: "Aos 9 meses ainda não senta sozinho", rotulo: "Meu bebê tem 5 a 9 meses", msg: msgCom(BASE, "Meu bebê tem de 5 a 9 meses") },
      { idade: "10 a 18", unidade: "meses", espera: ["Engatinha", "Fica em pé com apoio", "Dá os primeiros passos"], atencao: "Aos 18 meses ainda não anda", rotulo: "Meu filho tem 10 a 18 meses", msg: msgCom(BASE, "Meu filho tem de 10 a 18 meses") },
      { idade: "2+", unidade: "anos", espera: ["Corre", "Sobe escadas", "Chuta e pula"], atencao: "Cai muito, anda na ponta dos pés ou evita brincadeiras de movimento", rotulo: "Meu filho tem 2 anos ou mais", msg: msgCom(BASE, "Meu filho tem 2 anos ou mais") },
    ],
  },
  cuidados: {
    rotulo: "Fisioterapia infantil na Vittalis",
    titulo: ["O que a", "fisioterapeuta infantil cuida"],
    sub: "Movimento, postura, força e equilíbrio, do recém-nascido ao adolescente.",
    comoRotulo: "Como a fisio ajuda:",
    itens: [
      { icone: "🍼", titulo: "Atraso motor", sinais: ["Demora para sentar", "Não engatinha", "Atraso para andar"], como: "Estimulação brincando para cada etapa do desenvolvimento, com exercícios simples para casa." },
      { icone: "👶", titulo: "Prematuros", sinais: ["Nasceu antes do tempo", "Tônus diferente", "Acompanhamento pós-UTI"], como: "Acompanhamento do desenvolvimento pela idade corrigida e estímulo precoce." },
      { icone: "↩️", titulo: "Torcicolo e assimetrias", sinais: ["Cabeça sempre para um lado", "Cabeça achatada", "Usa mais um lado do corpo"], como: "Exercícios e orientação de posicionamento para a família." },
      { icone: "🦶", titulo: "Pés e marcha", sinais: ["Anda na ponta dos pés", "Pés para dentro ou para fora", "Cai com frequência"], como: "Avaliação da marcha e exercícios de força, equilíbrio e coordenação." },
      { icone: "🧠", titulo: "Condições neurológicas", sinais: ["Paralisia cerebral", "Síndromes", "Hipotonia"], como: "Plano individual de reabilitação, junto com a T.O. e a neuropediatria." },
      { icone: "🧍", titulo: "Postura e coordenação", sinais: ["Má postura", "Desajeitado nas brincadeiras", "Cansa rápido"], como: "Atividades de força, equilíbrio e coordenação, no ritmo da criança." },
    ],
  },
  avaliacao: {
    rotulo: "Avaliação de fisioterapia",
    titulo: ["Como é a", "primeira avaliação com a fisio"],
    itens: [
      { icone: "☕", titulo: "Conversa com você", texto: "Gestação, parto, primeiros meses e o que você tem percebido no movimento dele." },
      { icone: "🧸", titulo: "Observação brincando", texto: "No tapete, com brinquedos, a fisio observa como ele se movimenta, a força e o equilíbrio." },
      { icone: "👩‍👦", titulo: "Você fica junto", texto: "Você participa e já aprende algumas formas de estimular em casa." },
      { icone: "🧭", titulo: "Você sai com um caminho", texto: "A fisio explica o que observou e se há necessidade de sessões ou de outra avaliação." },
    ],
    levar: ["A Caderneta da Criança", "Roupa confortável", "Exames e relatórios médicos, se tiver"],
    botao: "Agendar a avaliação",
    foto: foto("atendimento_multidisciplinar", 1200, 800, "Profissional da Vittalis em atendimento com criança e brinquedos"),
    legenda: "Cada movimento novo é uma festa.",
  },
  passos: passos("a fisio"),
  junto: {
    titulo: ["Se precisar de mais alguém,", "a equipe já está aqui"],
    texto: "O desenvolvimento motor anda junto com a fala, o sensorial e o comportamento. Na Vittalis a fisio conversa com os outros profissionais, com a sua autorização, e a família recebe um plano só.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Coordenação fina e integração sensorial." },
      { slug: "neuropediatria", nome: "Neuropediatria", texto: "Avaliação médica do desenvolvimento." },
      { slug: "pediatria", nome: "Pediatria", texto: "Crescimento e vacinas." },
      { slug: "fonoaudiologia", nome: "Fonoaudiologia", texto: "Fala e alimentação." },
    ],
  },
  buscas: {
    rotulo: "Fisioterapeuta infantil em São Luís – MA",
    titulo: ["Procurando", "fisioterapia infantil em São Luís?"],
    itens: [
      { busca: "Fisioterapeuta infantil em São Luís", resposta: "Fisioterapia infantil no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Bebê que não senta", resposta: "Avaliação do desenvolvimento motor e estimulação brincando." },
      { busca: "Fisioterapia para prematuro", resposta: "Acompanhamento pela idade corrigida e estímulo precoce." },
      { busca: "Torcicolo congênito", resposta: "Exercícios e orientação de posicionamento." },
      { busca: "Criança que anda na ponta dos pés", resposta: "Avaliação da marcha e plano de exercícios." },
      { busca: "Estimulação precoce", resposta: "Estímulo do desenvolvimento desde os primeiros meses." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas das mães sobre a", "fisioterapia infantil"],
    itens: [
      { pergunta: "A partir de que idade pode fazer fisioterapia?", resposta: "Desde os primeiros dias de vida, principalmente em prematuros ou quando há alterações no desenvolvimento motor." },
      { pergunta: "Como sei se meu bebê está atrasado?", resposta: "Os marcos desta página são uma referência. Se ele está bem longe deles, ou se algo chama a sua atenção, uma avaliação ajuda a entender." },
      PERGUNTA_ENCAMINHAMENTO,
      { pergunta: "Como são as sessões?", resposta: "Brincando, no tapete, com bolas, rolos e brinquedos. A criança se movimenta sem perceber que está em terapia." },
      { pergunta: "Quantas sessões vai precisar?", resposta: "Depende de cada criança. A frequência é definida depois da avaliação e revista nas reavaliações." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Cada criança tem o seu tempo.",
    sub: "E pode contar com um empurrãozinho.",
    texto: "Conte para a gente o que você tem percebido. A equipe de terapias responde pelo WhatsApp, explica como funciona e marca a avaliação com a fisio.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero conversar com a fisio",
  },
  formulario: { legenda: "Idade do seu filho (opcional)", opcoes: ["Até 6 meses", "6 a 12 meses", "1 a 2 anos", "3 anos ou mais"], frase: "Meu filho tem {x}." },
  seo: {
    titulo: "Fisioterapia Infantil em São Luís - MA | Atraso Motor e Prematuros | Vittalis Saúde",
    descricao: "Fisioterapeuta infantil em São Luís (MA), no Jardim Renascença: atraso motor, prematuros, torcicolo, marcha e condições neurológicas, com sessões brincando e orientação para a família. Agende pelo WhatsApp.",
    palavras: ["fisioterapeuta São Luís", "fisioterapia infantil São Luís", "fisioterapeuta infantil", "estimulação precoce", "bebê que não senta", "fisioterapia prematuro", "torcicolo congênito", "atraso motor"],
    especialidade: "Physiotherapy",
  },
};
