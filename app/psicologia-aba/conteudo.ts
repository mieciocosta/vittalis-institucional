import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, FOTO_MAE, LEVAR_BASE, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Terapia ABA e autismo (02/12, pedido da direção). "Autismo" e "autista" têm
// cerca de 1.000 buscas por mês em São Luís e "terapia ABA", cerca de 170
// (Planejador do Google). Concorrência local: clínicas que explicam o método e
// a equipe; aqui o diferencial é a conexão com a mãe e a equipe toda no mesmo
// endereço. Regras do CFP: sem promessa de resultado, sem dizer que a ABA
// "cura" o autismo (autismo não é doença), sem antes e depois.

const BASE = "quero agendar uma avaliação com a psicologia ABA.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "psicologia-aba",
  nome: "Terapia ABA",
  quem: "a equipe de ABA",
  botaoCurto: "Falar com a equipe ABA",
  botaoGrande: "Chamar a equipe ABA no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Sinais por idade" },
    { id: "cuidados", rotulo: "O que a ABA trabalha" },
    { id: "avaliacao", rotulo: "Como começa" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "🧩 Terapia ABA para autismo em São Luís · Jardim Renascença",
    antes: "Recebeu o diagnóstico de autismo, ou desconfia?",
    destaque: "Você não precisa descobrir o caminho sozinha.",
    depois: "",
    resumo: "Terapia ABA (Análise do Comportamento Aplicada) com plano individual para comunicação, interação, autonomia e comportamento, orientação prática para os pais e fono, terapia ocupacional e neuropediatra no mesmo endereço.",
    nota: "A equipe de terapias responde e marca a avaliação · Atendimento particular",
    selos: ["📋 Plano individual", "👩‍👦 Orientação aos pais", "🧩 Equipe que conversa entre si"],
    foto: foto("n_psicologia_aba", 1536, 1024, "Terapeuta ABA da Vittalis em atividade com uma criança na sala de terapias"),
    baloes: ["meu!", "mais!", "tchau!", "consegui!"],
  },
  identifica: {
    rotulo: "Mãe, a gente sabe como é",
    titulo: ["Se a sua cabeça está cheia de dúvidas,", "comece por uma conversa"],
    itens: [
      "Saiu do consultório com um diagnóstico e nenhuma orientação clara",
      "Ainda não tem diagnóstico, mas percebe que ele se desenvolve diferente",
      "Ele pouco olha nos olhos, não atende pelo nome ou não aponta",
      "As crises com mudanças de rotina deixam a família exausta",
      "Você já ouviu falar de ABA e não sabe por onde começar",
      "Tem medo de estar perdendo tempo",
    ],
    frase: "Cada criança autista é única, com o seu jeito, os seus interesses e o seu tempo. A ABA olha para o seu filho, não para um rótulo, e ajuda a família a caminhar junto.",
    botao: "Quero tirar minhas dúvidas",
    foto: FOTO_MAE,
  },
  fases: {
    rotulo: "Sinais de atenção",
    titulo: ["Sinais que merecem", "uma conversa com a equipe"],
    sub: "Nenhum sinal sozinho fecha diagnóstico. Mas quanto antes a família busca orientação, mais oportunidades a criança tem.",
    atencaoRotulo: "Vale conversar com a equipe:",
    itens: [
      { idade: "Até 1", unidade: "ano", espera: ["Sorri de volta", "Olha nos olhos ao mamar", "Balbucia e responde à voz"], atencao: "Pouco contato visual, não sorri de volta ou não reage ao nome", rotulo: "Meu bebê tem até 1 ano", msg: msgCom(BASE, "Meu bebê tem até 1 ano") },
      { idade: "1 a 2", unidade: "anos", espera: ["Aponta para mostrar", "Imita gestos", "Fala as primeiras palavras"], atencao: "Não aponta, não imita, perdeu palavras que já falava ou prefere brincar sozinho", rotulo: "Meu filho tem 1 a 2 anos", msg: msgCom(BASE, "Meu filho tem entre 1 e 2 anos") },
      { idade: "2 a 4", unidade: "anos", espera: ["Brinca de faz de conta", "Junta palavras", "Se interessa por outras crianças"], atencao: "Enfileira objetos, repete frases prontas, crises intensas com mudanças", rotulo: "Meu filho tem 2 a 4 anos", msg: msgCom(BASE, "Meu filho tem de 2 a 4 anos") },
      { idade: "5+", unidade: "anos", espera: ["Conversa e troca turnos", "Entende regras de brincadeira", "Faz amizades"], atencao: "Dificuldade de interação na escola, interesses muito restritos ou rigidez com a rotina", rotulo: "Meu filho tem 5 anos ou mais", msg: msgCom(BASE, "Meu filho tem 5 anos ou mais") },
    ],
  },
  cuidados: {
    rotulo: "Terapia ABA na Vittalis",
    titulo: ["O que a", "terapia ABA trabalha"],
    sub: "A ABA ensina habilidades de forma estruturada e no ritmo da criança, com metas claras e acompanhamento do progresso.",
    comoRotulo: "Como a ABA ajuda:",
    itens: [
      { icone: "💬", titulo: "Comunicação", sinais: ["Pouca intenção de se comunicar", "Puxa a mão para pedir", "Repete frases prontas"], como: "Ensina a criança a pedir, escolher e se expressar, com a fala ou outras formas de comunicação, junto com a fono." },
      { icone: "🤝", titulo: "Interação e brincar", sinais: ["Brinca sempre sozinho", "Não divide brinquedos", "Pouco interesse em outras crianças"], como: "Brincadeiras planejadas para a criança aprender a olhar, imitar, esperar a vez e brincar junto." },
      { icone: "👕", titulo: "Autonomia", sinais: ["Depende de ajuda para comer e se vestir", "Desfralde difícil", "Dificuldade com higiene"], como: "Passo a passo para cada conquista do dia a dia, com orientação para a família repetir em casa." },
      { icone: "🌧️", titulo: "Comportamento e crises", sinais: ["Crises intensas", "Agressividade ou autoagressão", "Rigidez com a rotina"], como: "Entende o que provoca o comportamento e ensina formas mais tranquilas de a criança lidar com o que sente." },
      { icone: "🏫", titulo: "Escola e inclusão", sinais: ["Dificuldade de ficar em sala", "Não acompanha as atividades", "Escola sem orientação"], como: "Metas ligadas à rotina escolar e, com a sua autorização, orientação à escola." },
      { icone: "👨‍👩‍👧", titulo: "Orientação aos pais", sinais: ["Não sabe como agir nas crises", "Cansaço", "Quer ajudar e não sabe como"], como: "Encontros de orientação para a família aplicar as estratégias no dia a dia, que é onde a criança mais aprende." },
    ],
  },
  avaliacao: {
    rotulo: "Avaliação ABA",
    titulo: ["Como começa a", "terapia ABA na Vittalis"],
    itens: [
      { icone: "☕", titulo: "Acolhimento da família", texto: "Conversa sobre a história da criança, o diagnóstico (se houver), a rotina e o que mais preocupa vocês." },
      { icone: "🧸", titulo: "Avaliação da criança", texto: "Observação brincando e instrumentos próprios da ABA para conhecer o que ela já faz e o que vale aprender agora." },
      { icone: "📋", titulo: "Plano individual", texto: "Metas claras de comunicação, interação, autonomia e comportamento, combinadas com a família." },
      { icone: "📈", titulo: "Acompanhamento", texto: "Registro do progresso, supervisão e ajustes no plano, com devolutivas regulares para vocês." },
    ],
    levar: ["Laudo ou relatório médico, se já tiver", ...LEVAR_BASE.slice(0, 1), "Um vídeo curto da criança brincando ou em um momento difícil"],
    botao: "Agendar a avaliação",
    foto: foto("psicologia_aba_02", 1200, 670, "Terapeuta da Vittalis brincando com uma criança em sessão de ABA"),
    legenda: "Cada pequena conquista é comemorada.",
  },
  passos: passos("a equipe de ABA"),
  junto: {
    titulo: ["Autismo pede uma equipe.", "Aqui ela está junta."],
    texto: "Na Vittalis a ABA, a fono, a terapia ocupacional e a neuropediatria trabalham no mesmo endereço e conversam entre si, com a sua autorização. A família recebe um plano só, sem correr de consultório em consultório.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "neuropediatria", nome: "Neuropediatria", texto: "Diagnóstico e acompanhamento médico." },
      { slug: "fonoaudiologia", nome: "Fonoaudiologia", texto: "Comunicação e linguagem." },
      { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Integração sensorial e autonomia." },
      { slug: "neuropsicologia", nome: "Avaliação Neuropsicológica", texto: "Investigação do desenvolvimento." },
      { slug: "nutricao-infantil", nome: "Nutrição Infantil", texto: "Seletividade alimentar." },
      { slug: "musicoterapia", nome: "Musicoterapia", texto: "Música para interagir e se regular." },
    ],
  },
  buscas: {
    rotulo: "Terapia ABA em São Luís – MA",
    titulo: ["Procurando", "terapia ABA em São Luís?"],
    itens: [
      { busca: "Terapia ABA em São Luís", resposta: "Psicologia ABA no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Clínica para autismo", resposta: "ABA, fono, T.O., neuropediatria e musicoterapia no mesmo endereço." },
      { busca: "Psicólogo ABA", resposta: "Equipe com formação em ABA, plano individual e supervisão do progresso." },
      { busca: "Meu filho tem sinais de autismo", resposta: "Conversa com a família e avaliação, com encaminhamento à neuropediatria quando necessário." },
      { busca: "Autismo nível 1, 2 ou 3", resposta: "O plano é feito para a criança, com metas de acordo com o que ela precisa." },
      { busca: "Musicoterapia e autismo", resposta: "A musicoterapia complementa a ABA para a interação e a regulação." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas das famílias sobre a", "terapia ABA"],
    itens: [
      { pergunta: "O que é terapia ABA?", resposta: "ABA (Análise do Comportamento Aplicada) é uma abordagem da psicologia com base científica, muito usada no autismo, que ensina habilidades de comunicação, interação e autonomia de forma estruturada, com metas e acompanhamento do progresso." },
      { pergunta: "Preciso de laudo para começar?", resposta: "Não necessariamente. A equipe pode fazer a avaliação inicial e orientar sobre o diagnóstico, com encaminhamento à neuropediatria da clínica quando for preciso." },
      { pergunta: "A partir de que idade pode fazer ABA?", resposta: "Desde cedo. Quanto antes a família busca orientação, mais oportunidades de desenvolvimento a criança tem." },
      { pergunta: "Quantas sessões por semana?", resposta: "Depende de cada criança. A frequência é definida depois da avaliação, junto com a família, e revista ao longo do acompanhamento." },
      { pergunta: "Os pais participam?", resposta: "Sim. A orientação aos pais é parte da ABA: a família aprende estratégias para usar no dia a dia." },
      { pergunta: "A ABA cura o autismo?", resposta: "Não. O autismo não é uma doença. A ABA ajuda a criança a desenvolver habilidades e a participar mais da vida em família, na escola e com outras crianças, respeitando quem ela é." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Seu filho tem o jeito dele.",
    sub: "E a gente quer caminhar junto com vocês.",
    texto: "Conte para a gente o que você tem percebido ou o que o médico falou. A equipe de terapias responde pelo WhatsApp, explica como funciona e marca a avaliação.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero conversar com a equipe",
  },
  formulario: { legenda: "Idade do seu filho (opcional)", opcoes: ["Até 2 anos", "2 a 4 anos", "5 a 7 anos", "8 anos ou mais"], frase: "Meu filho tem {x}." },
  seo: {
    titulo: "Terapia ABA para Autismo em São Luís - MA | Psicólogo ABA | Vittalis Saúde",
    descricao: "Terapia ABA para autismo (TEA) em São Luís (MA), no Jardim Renascença: plano individual de comunicação, interação, autonomia e comportamento, orientação aos pais e fono, T.O. e neuropediatra no mesmo endereço. Agende pelo WhatsApp.",
    palavras: ["terapia ABA São Luís", "ABA autismo", "psicólogo ABA", "clínica ABA São Luís", "clínica para autismo São Luís", "autismo infantil", "terapia para autismo", "TEA São Luís", "intervenção ABA", "musicoterapia autismo"],
    especialidade: "Psychiatric",
  },
};
