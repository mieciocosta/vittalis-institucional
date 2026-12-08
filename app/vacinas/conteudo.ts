// ═══════════════════════════════════════════════════════════════
// LANDING "VACINAS PARA TODA A FAMÍLIA" (pedido da direção, 10/11):
// capa com a família e uma seção por fase da vida, cada uma com as vacinas
// daquela faixa etária. As listas seguem os calendários da SBIm e do
// Ministério da Saúde; a indicação final é sempre da equipe, na avaliação.
// Sem preço e sem promessa de resultado (regras dos conselhos e do Google).
// ═══════════════════════════════════════════════════════════════

/** loja = id do item na loja de vacinas (lib/content/lojaVacinas.ts), pra mostrar preço e "Adicionar". */
export type Vacina = { nome: string; para: string; loja?: string };

export type Fase = {
  id: string;
  rotulo: string;
  titulo: string;
  faixa: string;
  texto: string;
  imagem?: string;
  alt?: string;
  video?: { src: string; poster: string; titulo: string; legenda: string };
  vacinas: Vacina[];
  mensagem: string;
  /** Texto curto do botão (pedido da direção, 10/11: "frases curtas"). */
  botao: string;
  /** Frase que flutua embaixo da foto/vídeo (pedido da direção, 10/11). */
  frase: { icone: string; texto: string };
  icone: string;
};

const V = (n: string) => `/videos/${n}`;
const I = (n: string) => `/images/otim/${n}.webp`;

export const FASES: Fase[] = [
  {
    id: "gestante",
    rotulo: "Saúde da Gestante",
    titulo: "Proteção que começa na barriga",
    faixa: "Durante a gestação",
    texto:
      "Algumas vacinas tomadas na gravidez passam anticorpos para o bebê, que nasce mais protegido nos primeiros meses, quando ainda não pode ser vacinado contra tudo. Tudo combinado com o seu obstetra.",
    imagem: I("vac_gestante"),
    alt: "Gestante sorrindo com a carteira de vacinação enquanto recebe a vacina de uma profissional da Vittalis",
    vacinas: [
      { nome: "dTpa", para: "Coqueluche, difteria e tétano", loja: "dtpa" },
      { nome: "Influenza", para: "Gripe", loja: "gripe" },
      { nome: "VSR", para: "Vírus sincicial respiratório (bronquiolite no bebê)", loja: "vsr" },
      { nome: "Hepatite B", para: "Para quem não tem o esquema completo" },
      { nome: "Covid-19", para: "Conforme calendário vigente" },
    ],
    mensagem: "Olá! Estou grávida e quero saber sobre as vacinas da gestante.",
    botao: "Quero me proteger na gravidez",
    frase: { icone: "💙", texto: "Vacinar na gravidez protege dois de uma vez: você e o seu bebê." },
    icone: "🤰",
  },
  {
    id: "bebe",
    rotulo: "Saúde do Bebê",
    titulo: "Os primeiros dois anos, com calma e cuidado",
    faixa: "Do nascimento aos 2 anos",
    texto:
      "É a fase com mais vacinas. A equipe organiza o calendário a partir da caderneta, avisa cada dose e aplica na clínica ou na sua casa.",
    video: { src: V("vacinacao-clinica.mp4"), poster: V("vacinacao-clinica.jpg"), titulo: "Um dia de vacina na Vittalis", legenda: "Da recepção ao sorriso no colo da mãe" },
    vacinas: [
      { nome: "Hepatite B infantil", para: "Para o recém-nascido, logo nos primeiros dias", loja: "hepb-infantil" },
      { nome: "Hexavalente acelular", para: "Difteria, tétano, coqueluche, pólio, Hib e hepatite B", loja: "hexa" },
      { nome: "Pneumocócica conjugada", para: "Pneumonia, otite e meningite por pneumococo", loja: "pneumo20" },
      { nome: "Meningocócica B", para: "Meningite B", loja: "menb" },
      { nome: "Meningocócica ACWY", para: "Meningites A, C, W e Y", loja: "menacwy" },
      { nome: "Rotavírus", para: "Diarreia grave por rotavírus", loja: "rota" },
      { nome: "Influenza", para: "Gripe, a partir dos 6 meses", loja: "gripe" },
      { nome: "Hepatite A", para: "A partir de 1 ano", loja: "hepa-infantil" },
      { nome: "Tríplice viral", para: "Sarampo, caxumba e rubéola", loja: "triplice-viral" },
      { nome: "Varicela", para: "Catapora", loja: "varicela" },
      { nome: "Febre amarela", para: "Conforme orientação", loja: "febre-amarela" },
      { nome: "VSR (nirsevimabe)", para: "Proteção contra bronquiolite nos primeiros meses", loja: "vsr-bebe" },
    ],
    mensagem: "Olá! Quero saber sobre as vacinas do meu bebê.",
    botao: "Quero o plano do meu bebê",
    frase: { icone: "📋", texto: "A gente avisa cada dose. Você só cuida do sorriso." },
    icone: "👶",
  },
  {
    id: "crianca",
    rotulo: "Saúde da Criança",
    titulo: "Reforços na idade certa",
    faixa: "De 2 a 9 anos",
    texto:
      "Depois dos dois anos vêm os reforços, que mantêm a proteção alta na escola e nas brincadeiras. A gente confere a caderneta e completa o que faltar.",
    video: { src: V("vacinacao-crianca.mp4"), poster: V("vacinacao-crianca.jpg"), titulo: "Vacinação humanizada", legenda: "Óculos de realidade virtual e certificado de coragem" },
    vacinas: [
      { nome: "DTPa ou Tetra", para: "Reforço de difteria, tétano e coqueluche", loja: "dtpa-vip" },
      { nome: "Pólio", para: "Reforço" },
      { nome: "Meningocócicas ACWY e B", para: "Reforços", loja: "pac-meningites" },
      { nome: "Varicela", para: "Segunda dose", loja: "varicela" },
      { nome: "Tríplice viral", para: "Segunda dose, se faltar", loja: "triplice-viral" },
      { nome: "Hepatite A", para: "Completar o esquema", loja: "hepa-infantil" },
      { nome: "Influenza", para: "Todo ano", loja: "gripe" },
      { nome: "Dengue", para: "A partir dos 4 anos, com avaliação", loja: "dengue" },
    ],
    mensagem: "Olá! Quero colocar a caderneta do meu filho em dia.",
    botao: "Quero vacinar meu filho",
    frase: { icone: "🌟", texto: "Vacina sem medo: a gente transforma a picadinha em aventura." },
    icone: "🧒",
  },
  {
    id: "adolescente",
    rotulo: "Saúde do Adolescente",
    titulo: "A fase em que a caderneta costuma ficar esquecida",
    faixa: "De 10 a 19 anos",
    texto:
      "É a idade ideal para o HPV e para os reforços das meningites. Muitos adolescentes chegam com a caderneta atrasada, e dá para colocar tudo em dia.",
    imagem: I("vac_adolescente"),
    alt: "Adolescente sorrindo enquanto recebe a vacina de uma profissional da Vittalis",
    vacinas: [
      { nome: "HPV", para: "Previne cânceres e verrugas causados pelo HPV", loja: "hpv" },
      { nome: "Meningocócica ACWY", para: "Reforço na adolescência", loja: "menacwy" },
      { nome: "Meningocócica B", para: "Para quem não tomou", loja: "menb" },
      { nome: "dTpa", para: "Reforço de difteria, tétano e coqueluche", loja: "dtpa" },
      { nome: "Hepatite B", para: "Para quem não tem o esquema" },
      { nome: "Influenza", para: "Todo ano", loja: "gripe" },
      { nome: "Dengue", para: "Com avaliação", loja: "dengue" },
    ],
    mensagem: "Olá! Quero saber sobre as vacinas para adolescente (HPV e meningite).",
    botao: "Quero vacinar contra o HPV",
    frase: { icone: "🛡️", texto: "A adolescência é a melhor fase para a vacina de HPV." },
    icone: "🧑‍🎓",
  },
  {
    id: "mulher",
    rotulo: "Saúde da Mulher",
    titulo: "Cuidado em cada fase da vida da mulher",
    faixa: "Adultas de 20 a 59 anos",
    texto:
      "Vacinas que protegem a mulher hoje e quem ela ama. O HPV previne cânceres, a dTpa e a tríplice viral preparam o corpo antes de engravidar, e a gripe todo ano mantém a família protegida.",
    imagem: I("vac_hpv"),
    alt: "Mulher sorrindo com o curativo da Vittalis no braço depois da vacina de HPV",
    vacinas: [
      { nome: "HPV", para: "Até os 45 anos, com avaliação", loja: "hpv" },
      { nome: "dTpa", para: "Reforço a cada 10 anos", loja: "dtpa" },
      { nome: "Hepatite B", para: "Três doses, se não tiver" },
      { nome: "Tríplice viral", para: "Antes de engravidar, se faltar", loja: "triplice-viral" },
      { nome: "Influenza", para: "Todo ano", loja: "gripe" },
      { nome: "Febre amarela", para: "Conforme orientação", loja: "febre-amarela" },
      { nome: "Dengue", para: "Com avaliação", loja: "dengue" },
    ],
    mensagem: "Olá! Quero saber sobre as vacinas para mulher.",
    botao: "Quero me vacinar",
    frase: { icone: "🌸", texto: "Cuidar de você também é cuidar de quem você ama." },
    icone: "👩",
  },
  {
    id: "homem",
    rotulo: "Saúde do Homem",
    titulo: "Homem também se vacina",
    faixa: "Adultos de 20 a 59 anos",
    texto:
      "Muitos homens adultos estão com as vacinas atrasadas desde a adolescência. Mande uma foto da caderneta: a equipe confere o que falta e vacina na clínica ou na sua casa.",
    imagem: I("vac_homem"),
    alt: "Homem sorrindo e apontando o curativo da Vittalis no braço depois da vacina",
    vacinas: [
      { nome: "HPV", para: "Com avaliação da idade", loja: "hpv" },
      { nome: "Hepatites A e B", para: "Para quem não tem o esquema", loja: "hepab" },
      { nome: "dTpa", para: "Reforço a cada 10 anos", loja: "dtpa" },
      { nome: "Influenza", para: "Todo ano", loja: "gripe" },
      { nome: "Tríplice viral", para: "Se faltar dose", loja: "triplice-viral" },
      { nome: "Febre amarela", para: "Conforme orientação", loja: "febre-amarela" },
      { nome: "Dengue", para: "Com avaliação", loja: "dengue" },
    ],
    mensagem: "Olá! Quero saber sobre as vacinas para homem.",
    botao: "Quero me vacinar",
    frase: { icone: "📲", texto: "Mande uma foto da caderneta no WhatsApp e a equipe diz o que falta." },
    icone: "👨",
  },
  {
    id: "idoso",
    rotulo: "Saúde do Idoso",
    titulo: "Mais saúde para viver os melhores anos",
    faixa: "A partir dos 50 anos",
    texto:
      "Com a idade, algumas doenças ficam mais graves. As vacinas do adulto maduro ajudam a evitar internações e a manter a independência.",
    imagem: I("vac_zoster"),
    alt: "Mulher de mais de 50 anos sorrindo com o curativo da Vittalis no braço depois da vacina de herpes zóster",
    vacinas: [
      { nome: "Herpes zóster", para: "A partir dos 50 anos", loja: "herpes" },
      { nome: "Pneumocócicas", para: "Pneumonia, a partir dos 60 anos", loja: "pneumo20" },
      { nome: "VSR", para: "Vírus sincicial respiratório, a partir dos 60 anos", loja: "vsr" },
      { nome: "Influenza", para: "Todo ano", loja: "gripe-alta" },
      { nome: "dTpa", para: "Reforço a cada 10 anos", loja: "dtpa" },
      { nome: "Hepatite B", para: "Para quem não tem o esquema" },
    ],
    mensagem: "Olá! Quero saber sobre as vacinas para idoso (herpes zóster, pneumonia).",
    botao: "Quero vacinar contra zóster",
    frase: { icone: "🌿", texto: "Mais saúde e independência para viver os melhores anos." },
    icone: "👵",
  },
];

export const MENSAGEM_GERAL = "Olá! Vim pelo site e quero saber sobre as vacinas para a minha família.";

export const PERGUNTAS = [
  { pergunta: "Vocês vacinam em casa?", resposta: "Sim. A equipe vai até a sua casa em São Luís, no dia e horário combinados pelo WhatsApp." },
  { pergunta: "Como sei quais vacinas estão faltando?", resposta: "Mande uma foto da caderneta pelo WhatsApp. A equipe confere e explica o que falta para cada pessoa da família." },
  { pergunta: "Dá para pagar parcelado?", resposta: "Sim, temos opções de pagamento parcelado e planos para organizar as vacinas da família. A equipe explica no WhatsApp." },
  { pergunta: "Atendem plano de saúde?", resposta: "Nós atendemos somente de forma particular." },
  { pergunta: "Quem decide quais vacinas tomar?", resposta: "A indicação de cada vacina depende de avaliação da equipe e segue os calendários da SBIm e do Ministério da Saúde." },
];

/**
 * Vacinas mais procuradas no Google em São Luís (pesquisa de volume, nov/2026:
 * "vacina", HPV, dengue, herpes zóster, meningite, gripe…). Cada atalho leva
 * à seção do público certo. Sem preço e sem promessa.
 */
export const MAIS_PROCURADAS: { nome: string; para: string; ancora: string; icone: string }[] = [
  { nome: "Vacina HPV", para: "Adolescentes, mulheres e homens", ancora: "adolescente", icone: "🛡️" },
  { nome: "Vacina herpes zóster", para: "A partir dos 50 anos", ancora: "idoso", icone: "🌿" },
  { nome: "Vacina da dengue", para: "Crianças, adolescentes e adultos, com avaliação", ancora: "crianca", icone: "🦟" },
  { nome: "Vacina meningite B e ACWY", para: "Bebês, crianças e adolescentes", ancora: "bebe", icone: "👶" },
  { nome: "Vacina da gripe", para: "Toda a família, todo ano", ancora: "mulher", icone: "🤧" },
  { nome: "Vacina VSR", para: "Gestantes, bebês e idosos", ancora: "gestante", icone: "🤰" },
  { nome: "Vacina pneumonia", para: "Bebês e adultos a partir dos 60", ancora: "idoso", icone: "🫁" },
  { nome: "Vacinas do recém-nascido", para: "Hepatite B infantil. Dúvidas sobre a BCG? A equipe orienta", ancora: "bebe", icone: "🍼" },
  { nome: "Hexavalente e rotavírus", para: "Bebês nos primeiros meses", ancora: "bebe", icone: "💉" },
];

/** Onde atendemos, inclusive em casa (mesma área dos anúncios do Google). */
export const CIDADES = ["São Luís", "São José de Ribamar", "Paço do Lumiar"];
