// ═══════════════════════════════════════════════════════════════
// LANDING DE VACINAÇÃO: todo o texto das páginas /vacinacao,
// /planos-vacinais e /pacotes-de-vacinas mora aqui. Edite à vontade.
//
// Pedido do master (28/10): página de conversão para Google Ads e Meta
// Ads. O único objetivo é a pessoa chamar no WhatsApp com a mensagem já
// dizendo o que ela quer.
//
// Regras que o `npm run check:campanhas` confere neste arquivo (o build
// trava se quebrar):
//   - nada de nome comercial de vacina;
//   - nada de promessa de resultado, escassez ("últimos dias", "vagas") ou
//     "grátis/promoção/desconto";
//   - nada de palavra em CAIXA ALTA gritada.
// "Parcelas" e valores são liberados nesta página por decisão do master.
// Atenção: preço e condição de pagamento em anúncio de saúde pesam na
// análise da Meta e do Google. Se preencher "valor", acompanhe a aprovação.
// ═══════════════════════════════════════════════════════════════

import type { Icone, Pergunta } from "./campanhas";

export type Produto = {
  id: string;
  nome: string;
  resumo: string;
  /** 3 itens curtos, lidos em 3 segundos. */
  itens: [string, string, string];
  icone: Icone;
  /** Mensagem que o botão do card já deixa escrita no WhatsApp. */
  mensagem: string;
  /** Valor ou condição para mostrar no card (ex.: "A partir de ..."). Vazio = não aparece. */
  valor?: string;
};

export const PRODUTOS: Produto[] = [
  {
    id: "plano-bebe",
    nome: "Plano Vacinal do Bebê",
    resumo: "O calendário completo do nascimento aos 18 meses, organizado pela equipe a partir da caderneta.",
    itens: ["Do nascimento aos 18 meses", "Avaliação da caderneta", "Lembrete de cada dose"],
    icone: "bebe",
    mensagem: "Olá! Quero saber sobre o Plano Vacinal do Bebê (0 a 18 meses).",
  },
  {
    id: "idade-certa",
    nome: "Plano Idade Certa",
    resumo: "Cada vacina na idade indicada, para crianças e adolescentes, com a caderneta sempre em dia.",
    itens: ["Crianças e adolescentes", "Calendário por idade", "Caderneta organizada"],
    icone: "calendario",
    mensagem: "Olá! Quero saber sobre o Plano Idade Certa.",
  },
  {
    id: "pacote-mensal",
    nome: "Pacote Mensal de Vacinas",
    resumo: "As vacinas do calendário com o pagamento dividido mês a mês.",
    itens: ["Pagamento em parcelas mensais", "Doses organizadas por mês", "Lembrete de cada aplicação"],
    icone: "caderneta",
    mensagem: "Olá! Quero saber sobre o Pacote Mensal de Vacinas.",
  },
  {
    id: "gestante",
    nome: "Pacote Gestante",
    resumo: "As vacinas indicadas na gestação, de acordo com a orientação do seu obstetra.",
    itens: ["Conforme orientação médica", "Calendário da gestação", "Na clínica ou em casa"],
    icone: "coracao",
    mensagem: "Olá! Quero saber sobre o Pacote Gestante.",
  },
  {
    id: "adulto-50",
    nome: "Pacote Adulto 50+",
    resumo: "As vacinas do adulto a partir dos 50 anos, organizadas a partir da sua carteira.",
    itens: ["A partir dos 50 anos", "Revisão da carteira", "Lembrete das próximas doses"],
    icone: "escudo",
    mensagem: "Olá! Quero saber sobre o Pacote Adulto 50+.",
  },
  {
    id: "domicilio",
    nome: "Vacinação em Domicílio",
    resumo: "A equipe vai até a sua casa em São Luís, no dia e horário combinados.",
    itens: ["Agendamento pelo WhatsApp", "Para bebês, crianças e adultos", "Mais conforto para a família"],
    icone: "casa",
    mensagem: "Olá! Quero saber sobre a Vacinação em Domicílio.",
  },
];

/** Opções do "O que você procura?" do formulário. */
export type Interesse = {
  valor: string;
  rotulo: string;
  /** Mostra o campo "idade do bebê" (opcional) para esta opção. */
  perguntaIdade: boolean;
};

export const INTERESSES: Interesse[] = [
  { valor: "plano-bebe", rotulo: "Plano vacinal do bebê", perguntaIdade: true },
  { valor: "pacote-mensal", rotulo: "Pacote mensal de vacinas", perguntaIdade: true },
  { valor: "gestante", rotulo: "Pacote gestante", perguntaIdade: false },
  { valor: "adulto-50", rotulo: "Adulto 50+", perguntaIdade: false },
  { valor: "avulsa", rotulo: "Vacina avulsa", perguntaIdade: true },
  { valor: "domicilio", rotulo: "Vacinação em domicílio", perguntaIdade: true },
];

export const PASSOS: { icone: Icone; titulo: string; texto: string }[] = [
  { icone: "conversa", titulo: "Você chama no WhatsApp", texto: "Conte o que procura. A equipe responde e tira as dúvidas." },
  { icone: "caderneta", titulo: "Montamos o calendário", texto: "A partir da caderneta, a equipe organiza as doses de cada fase." },
  { icone: "casa", titulo: "Vacinamos na clínica ou em casa", texto: "Você escolhe onde e quando prefere ser atendido." },
];

// A resposta sobre convênio é o texto oficial do master (o mesmo do VittaHub).
export const PERGUNTAS: Pergunta[] = [
  {
    pergunta: "Vocês vacinam em casa?",
    resposta: "Sim. A equipe faz vacinação em domicílio em São Luís, com dia e horário combinados pelo WhatsApp.",
  },
  {
    pergunta: "Dá para pagar parcelado?",
    resposta: "Sim. Os pacotes podem ser pagos em parcelas mensais. A equipe explica as condições pelo WhatsApp.",
  },
  {
    pergunta: "Preciso levar o cartão de vacina?",
    resposta: "Sim. Traga a caderneta ou mande uma foto dela pelo WhatsApp. É com ela que a equipe organiza as próximas doses.",
  },
  {
    pergunta: "Meu bebê nasceu prematuro. Pode vacinar?",
    resposta: "Pode. O calendário de bebês prematuros pode ter ajustes, e a indicação de cada vacina segue a avaliação do pediatra. A equipe organiza tudo a partir da caderneta e das orientações médicas.",
  },
  {
    pergunta: "Há vacinas para viagem?",
    resposta: "Sim. Para quem vai viajar, a equipe orienta sobre as vacinas recomendadas para o destino. A indicação depende de avaliação profissional.",
  },
  {
    pergunta: "Aceitam convênio ou plano de saúde?",
    resposta: "Nós atendemos somente de forma particular. Isso porque queremos garantir que cada consulta seja sem pressa, que o plano tanto exige, e com toda atenção, que cada cliente merece. Ajudamos ainda mais com o reembolso, pois emitimos a nota fiscal. E a maioria dos planos devolvem o valor. Ainda trabalhamos com parcelamento no cartão de crédito. Tudo para que o nosso cliente tenha o melhor atendimento.",
  },
];

/**
 * Depoimentos REAIS, com autorização por escrito de quem falou. A seção só
 * aparece quando houver pelo menos um. Depoimento inventado é proibido
 * (CDC, CONAR, CFM) e derruba o anúncio na análise.
 *
 * Exemplo de como preencher:
 *   { texto: "A equipe foi muito atenciosa com o meu filho.", autor: "Ana", detalhe: "mãe do Pedro" },
 */
export type Depoimento = { texto: string; autor: string; detalhe?: string };
// Avaliações reais do Perfil da Empresa no Google (copiadas em 06/12, pedido do
// master). Só o primeiro nome e a inicial; o texto é o da pessoa, sem edição.
export const DEPOIMENTOS: Depoimento[] = [
  { texto: "Atendimento excelente. Vacino minha filha desde o primeiro mês. Indico muito.", autor: "Elaine C.", detalhe: "avaliação no Google" },
  { texto: "Muito pacientes e atendimento de qualidade, meu filho nem chorou na vacina.", autor: "Samila T.", detalhe: "avaliação no Google" },
  { texto: "Equipe ótima, vem na residência, explicam tudo direitinho, usam técnicas pra amenizar as dores no local da aplicação da vacina. E realizam acompanhamento pós vacinal 😍", autor: "Paloma F.", detalhe: "avaliação no Google" },
  { texto: "Muito bom poder contar com essa forma de atendimento em domicílio! As meninas foram muito atenciosas e cuidadosas!", autor: "Alexia M.", detalhe: "avaliação no Google" },
  { texto: "Amei a equipe, profissionais excelentes. Obrigada mais uma vez por cuidarem com tanto amor de nossa bebê. Parabéns.", autor: "Jéssica A.", detalhe: "avaliação no Google" },
  { texto: "Sempre muito bem atendida e recebida. As profissionais são muito atenciosas e atuam com empatia e cuidado. As vacinas são e serão sempre com essa equipe top. Agradeço demais ❤️😁", autor: "Lara F.", detalhe: "avaliação no Google" },
];

/** Foto real da recepção da clínica (capa do Perfil da Empresa, 06/12). */
export const FOTO_CLINICA = {
  arquivo: "recepcao-vittalis",
  alt: "Recepção da Vittalis Saúde no Business Center Renascença, em São Luís",
  largura: 990,
  altura: 743,
};

/** Foto da seção "Onde estamos". Troque por uma foto real da clínica quando tiver. */
export const FOTO = {
  arquivo: "vac-hero",
  alt: "Menina de mãos dadas com o pai enquanto recebe um curativo no braço",
  largura: 1280,
  altura: 714,
};

export type SlugVariante = "vacinacao" | "planos-vacinais" | "pacotes-de-vacinas";

export type Variante = {
  slug: SlugVariante;
  /** Nome curto que aparece na planilha (coluna Campanha). */
  nome: string;
  selo: string;
  titulo: string;
  /** Trecho do título em turquesa e itálico. */
  destaque: string;
  subtitulo: string;
  pontos: [string, string, string];
  meta: { titulo: string; descricao: string };
  /** Ordem dos cards (ids de PRODUTOS). */
  ordem: string[];
  /** Opção já marcada no formulário ("" = a pessoa escolhe). */
  interessePadrao: string;
  /** Mensagem dos botões gerais de WhatsApp (topo, barra fixa, final). */
  mensagemGeral: string;
};

const PONTOS: [string, string, string] = ["Calendário completo do bebê", "Pacotes mensais", "Vacinação em domicílio"];

export const VARIANTES: Record<SlugVariante, Variante> = {
  vacinacao: {
    slug: "vacinacao",
    nome: "Vacinação",
    selo: "Vacinação particular",
    titulo: "Clínica de vacinação em São Luís, na clínica ou em casa",
    destaque: "na clínica ou em casa",
    subtitulo: "Vacinas para bebês, crianças, adolescentes, gestantes e adultos. A equipe organiza o calendário de cada fase e aplica onde for melhor para a sua família.",
    pontos: PONTOS,
    meta: {
      titulo: "Clínica de Vacinação em São Luís - MA | Bebês, Crianças e Adultos | Vittalis Saúde",
      descricao: "Clínica de vacinação particular em São Luís: vacinas para bebês, crianças, gestantes e adultos, plano vacinal do bebê e vacinação em domicílio. Fale pelo WhatsApp.",
    },
    ordem: ["plano-bebe", "idade-certa", "pacote-mensal", "gestante", "adulto-50", "domicilio"],
    interessePadrao: "",
    mensagemGeral: "Olá! Vim pelo site e quero saber sobre vacinação.",
  },
  "planos-vacinais": {
    slug: "planos-vacinais",
    nome: "Planos vacinais",
    selo: "Planos vacinais",
    titulo: "Planos vacinais para o bebê em São Luís, na clínica ou em casa",
    destaque: "na clínica ou em casa",
    subtitulo: "Do nascimento aos 18 meses, a equipe organiza cada dose a partir da caderneta e lembra das próximas.",
    pontos: PONTOS,
    meta: {
      titulo: "Planos vacinais para o bebê em São Luís | Vittalis Saúde",
      descricao: "Plano vacinal do bebê do nascimento aos 18 meses, com lembrete das doses e vacinação na clínica ou em casa. Fale pelo WhatsApp.",
    },
    ordem: ["plano-bebe", "idade-certa", "pacote-mensal", "domicilio", "gestante", "adulto-50"],
    interessePadrao: "plano-bebe",
    mensagemGeral: "Olá! Vim pelo site e quero saber sobre os planos vacinais.",
  },
  "pacotes-de-vacinas": {
    slug: "pacotes-de-vacinas",
    nome: "Pacotes de vacinas",
    selo: "Pacotes de vacinas",
    titulo: "Pacotes de vacinas em São Luís, com pagamento mensal",
    destaque: "com pagamento mensal",
    subtitulo: "Escolha o pacote da sua fase e divida o pagamento mês a mês. Na clínica ou em casa.",
    pontos: PONTOS,
    meta: {
      titulo: "Pacotes de vacinas com pagamento mensal em São Luís | Vittalis Saúde",
      descricao: "Pacote mensal de vacinas, pacote gestante e adulto 50+, na clínica ou em casa em São Luís. Fale com a equipe pelo WhatsApp.",
    },
    ordem: ["pacote-mensal", "gestante", "adulto-50", "plano-bebe", "idade-certa", "domicilio"],
    interessePadrao: "pacote-mensal",
    mensagemGeral: "Olá! Vim pelo site e quero saber sobre os pacotes de vacinas.",
  },
};

export const SLUGS_VARIANTES = Object.keys(VARIANTES) as SlugVariante[];

// ═══════════════════════════════════════════════════════════════
// SEO local (pedido do master, 06/12: "quero a clínica na liderança do
// Google" ao pesquisar "clínica de vacinação"). Lista das vacinas pelo NOME
// GENÉRICO (nunca nome comercial) e dos bairros atendidos, para a página
// responder as buscas que as famílias fazem em São Luís.
// ═══════════════════════════════════════════════════════════════

export type VacinaInfo = { nome: string; para: string; texto: string; /** slug da página própria em /vacinas/ */ pagina?: string };
export type GrupoVacinas = { titulo: string; icone: Icone; vacinas: VacinaInfo[] };

// Referência (06/12): as clínicas que aparecem no topo do Google para
// "clínica de vacinação São Luís" têm uma seção por vacina, com o nome
// genérico e para quem é indicada. Aqui é igual, sem nome comercial.
export const GRUPOS_VACINAS: GrupoVacinas[] = [
  {
    titulo: "Vacinas para bebês e crianças",
    icone: "bebe",
    vacinas: [
      { nome: "Vacina BCG", para: "Ao nascer", texto: "Ajuda a proteger contra as formas graves da tuberculose. Costuma ser aplicada logo nos primeiros dias de vida." },
      { nome: "Vacina contra Hepatite B", para: "Ao nascer e reforços", texto: "Primeira dose ao nascer e as seguintes no calendário do primeiro ano, conforme a caderneta." },
      { nome: "Vacina Hexavalente acelular", pagina: "hexavalente-em-sao-luis", para: "2, 4 e 6 meses", texto: "Reúne seis proteções em uma só aplicação: difteria, tétano, coqueluche, poliomielite, hepatite B e Haemophilus influenzae tipo b. Menos picadas para o bebê." },
      { nome: "Vacina Pentavalente acelular", para: "Reforços da infância", texto: "Cinco proteções em uma aplicação, usada nos reforços do calendário infantil conforme a indicação." },
      { nome: "Vacina contra Rotavírus", para: "2 e 4 meses", texto: "Vacina oral que ajuda a proteger o bebê contra a diarreia grave causada pelo rotavírus. Tem prazo certo para ser aplicada." },
      { nome: "Vacina Pneumocócica conjugada", pagina: "pneumococica-em-sao-luis", para: "A partir de 2 meses", texto: "Ajuda a proteger contra pneumonia, meningite e otite causadas pelo pneumococo. Na clínica particular há versões com mais sorotipos." },
      { nome: "Vacina Meningocócica B", pagina: "meningite-b-em-sao-luis", para: "A partir de 3 meses", texto: "Ajuda a proteger contra a meningite do tipo B, uma das mais frequentes no Brasil." },
      { nome: "Vacina Meningocócica ACWY", para: "A partir de 3 meses", texto: "Ajuda a proteger contra a meningite dos tipos A, C, W e Y, com reforços na infância e na adolescência." },
      { nome: "Anticorpo contra o VSR", pagina: "vsr-em-sao-luis", para: "Bebês na temporada do vírus", texto: "Proteção contra o vírus sincicial respiratório, principal causa de bronquiolite em bebês. A indicação segue a avaliação do pediatra." },
      { nome: "Vacina contra Gripe (Influenza)", pagina: "gripe-em-sao-luis", para: "A partir de 6 meses", texto: "Aplicada todo ano. Na primeira vez, crianças pequenas recebem duas doses com intervalo de um mês." },
      { nome: "Vacina contra Febre Amarela", para: "A partir de 9 meses", texto: "Indicada no calendário e para quem vai viajar para áreas com recomendação." },
      { nome: "Vacina Tríplice Viral e Tetra Viral", para: "A partir de 12 meses", texto: "Ajudam a proteger contra sarampo, caxumba e rubéola. A tetra viral inclui também a catapora." },
      { nome: "Vacina contra Varicela (catapora)", para: "A partir de 12 meses", texto: "Duas doses na infância ajudam a proteger contra a catapora e suas complicações." },
      { nome: "Vacina contra Hepatite A", para: "A partir de 12 meses", texto: "Duas doses ajudam a proteger contra a hepatite A, transmitida por água e alimentos." },
    ],
  },
  {
    titulo: "Vacinas para adolescentes",
    icone: "calendario",
    vacinas: [
      { nome: "Vacina HPV", pagina: "hpv-em-sao-luis", para: "A partir de 9 anos", texto: "Ajuda a proteger contra o papilomavírus humano, ligado a verrugas genitais e a alguns tipos de câncer. Indicada para meninas e meninos." },
      { nome: "Vacina contra Dengue", pagina: "dengue-em-sao-luis", para: "Conforme a faixa de idade indicada", texto: "Duas doses com intervalo de três meses. A equipe orienta sobre a idade e as condições de indicação." },
      { nome: "Vacina dTpa (tríplice bacteriana)", para: "Reforço", texto: "Reforço contra difteria, tétano e coqueluche, recomendado a cada dez anos." },
    ],
  },
  {
    titulo: "Vacinas para gestantes",
    icone: "coracao",
    vacinas: [
      { nome: "Vacina dTpa na gestação", para: "A partir da 20ª semana", texto: "Os anticorpos passam para o bebê e ajudam a protegê-lo da coqueluche nos primeiros meses de vida." },
      { nome: "Vacina contra Gripe na gestação", para: "Em qualquer fase da gestação", texto: "Recomendada para a gestante em qualquer trimestre." },
      { nome: "Vacina contra o VSR na gestação", para: "Conforme a idade gestacional indicada", texto: "Ajuda a proteger o bebê contra a bronquiolite nos primeiros meses. Aplicação conforme orientação do obstetra." },
    ],
  },
  {
    titulo: "Vacinas para adultos e 50+",
    icone: "escudo",
    vacinas: [
      { nome: "Vacina contra Herpes-zóster", pagina: "herpes-zoster-em-sao-luis", para: "A partir de 50 anos", texto: "Duas doses ajudam a proteger contra o cobreiro e a dor que pode ficar depois dele." },
      { nome: "Vacina Pneumocócica para adultos", para: "A partir de 50 anos", texto: "Ajuda a proteger contra a pneumonia causada pelo pneumococo." },
      { nome: "Vacina contra o VSR para adultos", para: "A partir de 60 anos", texto: "Ajuda a proteger contra as infecções respiratórias graves causadas pelo vírus sincicial respiratório." },
      { nome: "Vacina contra Hepatite A e B", para: "Adultos", texto: "Esquema combinado para quem não tem as duas proteções na carteira." },
      { nome: "Vacinas para viagem", para: "Antes de viajar", texto: "Febre amarela e outras recomendadas para o destino, com orientação da equipe." },
    ],
  },
];

export const NOTA_VACINAS =
  "A indicação de cada vacina depende da idade, da caderneta e da orientação médica. Chame a equipe no WhatsApp para saber quais doses estão em atraso e quais são as próximas.";

export const BAIRROS_ATENDIDOS = [
  "Renascença",
  "Calhau",
  "Ponta d'Areia",
  "Ponta do Farol",
  "São Francisco",
  "Cohama",
  "Vinhais",
  "Turu",
  "Olho d'Água",
  "Cohafuma",
  "Cohab",
  "Cohatrac",
  "Angelim",
  "Bequimão",
  "Jaracaty",
  "Centro",
  "Araçagy",
  "São José de Ribamar",
  "Paço do Lumiar",
  "Raposa",
];

export const PERGUNTAS_SEO: Pergunta[] = [
  {
    pergunta: "Onde fica a clínica de vacinação da Vittalis em São Luís?",
    resposta: "No Business Center Renascença, Av. Coronel Colares Moreira, nº 3, salas 36/37, Jardim Renascença. Também vacinamos em domicílio em São Luís, São José de Ribamar, Paço do Lumiar e Raposa.",
  },
  {
    pergunta: "Quais vacinas o bebê toma nos primeiros meses?",
    resposta: "O calendário do bebê começa ao nascer e segue aos 2, 3, 4, 5, 6, 7, 9, 12, 15 e 18 meses. A equipe confere a caderneta e organiza cada dose na idade indicada, conforme a orientação do pediatra.",
  },
  {
    pergunta: "Vocês aplicam vacinas que não estão no posto de saúde?",
    resposta: "Sim. Na clínica particular estão disponíveis vacinas que ampliam a proteção, como a meningocócica B, a pneumocócica de maior cobertura, a hexavalente acelular, a herpes-zóster e a dengue, de acordo com a indicação para cada idade.",
  },
  {
    pergunta: "Atendem adultos e idosos?",
    resposta: "Sim. Organizamos as vacinas do adulto e do 50+, como gripe, pneumocócica, herpes-zóster e VSR, a partir da carteira de vacinação.",
  },
];

/** Calendários oficiais da SBIm 2026-27 (só o link pro PDF: o conteúdo é da SBIm). Usado em /vacinas e na revista. */
export const CALENDARIOS_SBIM = [
  { sigla: "0-10", titulo: "Criança", para: "Do nascimento aos 10 anos", url: "https://sbim.org.br/images/crianca-Calend-SBIm-2026-27-260619.pdf_2026-06-19.pdf" },
  { sigla: "0-19", titulo: "Criança e adolescente", para: "Do nascimento aos 19 anos", url: "https://sbim.org.br/images/calend-0-19-2026-27-260617.pdf_2026-06-19.pdf" },
  { sigla: "20+", titulo: "Adulto", para: "De 20 a 59 anos", url: "https://sbim.org.br/images/adulto-Calend-SBIm-2026-27-260422.pdf_2026-04-22.pdf" },
  { sigla: "60+", titulo: "Idoso", para: "A partir dos 60 anos", url: "https://sbim.org.br/images/idoso-Calend-SBIm-2026-27-260204-260422.pdf_2026-04-22.pdf" },
  { sigla: "+", titulo: "Pacientes especiais", para: "Doenças crônicas, imunidade baixa, câncer, HIV e outros", url: "https://sbim.org.br/images/calend-vacinacao-pacientes-especiais-2026-27-260626.pdf_2026-06-29.pdf" },
  { sigla: "0-100", titulo: "Calendário da família", para: "Todas as idades num só documento", url: "https://sbim.org.br/images/calend-sbim-0-100-2026-27-260619.pdf_2026-06-19.pdf" },
];
