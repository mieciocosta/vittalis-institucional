// ═══════════════════════════════════════════════════════════════
// REVISTA DA PEDIATRIA em forma de site (11/12, pedido do master: "o site
// da Pediatria parecido com a da vacinação"; seções: capa, história,
// serviços e tudo sobre a consulta pediátrica e valores).
// Valores ditados pelo master: normal R$ 550, campanha R$ 395 à vista ou
// R$ 420 no crédito, com retorno.
// ═══════════════════════════════════════════════════════════════

export const CONSULTA = {
  nome: "Consulta pediátrica com retorno",
  normal: 550,
  avista: 395,
  credito: 420,
};

export const HISTORIA_PED = [
  "A Vittalis Saúde nasceu em 2019 com o propósito de cuidar de vidas por meio da vacinação e, ao longo da sua trajetória, já acolheu e acompanhou milhares de famílias em São Luís.",
  "Com o tempo, as próprias famílias que confiam em nosso atendimento passaram a pedir mais. Foi assim que chegaram as consultas médicas, a pediatria, o acompanhamento multidisciplinar e as terapias, tudo no mesmo endereço.",
  "Seguimos com o mesmo propósito: acolher, orientar e caminhar junto da família em cada fase do crescimento.",
];

/** O que está incluído na consulta. */
export const INCLUI = [
  { icone: "🩺", titulo: "Consulta com calma", texto: "Tempo para ouvir a história da criança: gestação, parto, rotina, alimentação, sono e o que a família tem notado." },
  { icone: "📏", titulo: "Exame completo", texto: "Exame físico, peso, altura, curvas de crescimento e marcos do desenvolvimento avaliados na consulta." },
  { icone: "🔁", titulo: "Retorno incluído", texto: "Uma volta já está no valor, para mostrar exames, ver como a criança respondeu e tirar as dúvidas que ficaram." },
  { icone: "💉", titulo: "Caderneta conferida", texto: "A caderneta de vacinas é olhada na consulta, e a vacinação pode ser feita na própria clínica." },
  { icone: "🧾", titulo: "Orientação clara", texto: "Você sai sabendo o que a criança tem, o que fazer em casa e quando voltar." },
  { icone: "🧩", titulo: "Equipe no mesmo endereço", texto: "Quando é preciso, a criança segue com neuropediatria, fono, psicologia, nutrição e terapia ocupacional aqui mesmo." },
];

export const PARA_QUEM = [
  "Primeira consulta do recém-nascido",
  "Puericultura: as consultas de rotina do bebê",
  "Febre, tosse, chiado, vômito ou diarreia",
  "Amamentação, introdução alimentar, peso e sono",
  "Criança que adoece com frequência ou tem alergias",
  "Demora para falar, andar ou interagir",
  "Check-up para escola, esportes e adolescência",
];

export const COMO_FUNCIONA = [
  { titulo: "Agende pelo WhatsApp", texto: "A equipe confere o melhor horário e já tira as primeiras dúvidas." },
  { titulo: "Acolhimento na clínica", texto: "Recepção carinhosa, cadastro rápido e um espaço pensado para crianças." },
  { titulo: "A consulta", texto: "Conversa, exame completo e orientação do que fazer em casa." },
  { titulo: "O retorno", texto: "Você volta sem pagar de novo para mostrar exames e acompanhar a evolução." },
];

export const FAQ_PED = [
  { p: "O retorno está incluído no valor?", r: "Sim. O valor da consulta já inclui um retorno com a pediatra, para mostrar exames e acompanhar a evolução da criança." },
  { p: "Quais as formas de pagamento?", r: "R$ 395 à vista (Pix ou dinheiro) ou R$ 420 no cartão de crédito. A equipe confirma tudo pelo WhatsApp na hora de agendar." },
  { p: "Atende convênio?", r: "Nós atendemos somente de forma particular. Isso porque queremos garantir que cada consulta seja sem pressa, que o plano tanto exige, e com toda atenção, que cada cliente merece. Ajudamos ainda mais com o reembolso, pois emitimos a nota fiscal. E a maioria dos planos devolvem o valor. Ainda trabalhamos com parcelamento no cartão de crédito. Tudo para que o nosso cliente tenha o melhor atendimento." },
  { p: "A partir de que idade a pediatra atende?", r: "Do recém-nascido ao adolescente." },
  { p: "Dá para vacinar no mesmo dia?", r: "Em muitos casos, sim. A caderneta é conferida na consulta e a equipe de vacinação está no mesmo endereço." },
];
