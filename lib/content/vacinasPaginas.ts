// ═══════════════════════════════════════════════════════════════
// UMA PÁGINA POR VACINA (pedido do master, 06/12: "quero que em tudo sejamos
// melhor" que as clínicas do topo do Google). O Dr. Vacina tem uma página por
// vacina, mas genérica, sem cidade. Aqui cada página é "Vacina X em São Luís",
// com endereço, bairros, vacinação em casa e WhatsApp com a mensagem pronta.
//
// Mesmas regras da landing de vacinação: só nome GENÉRICO da vacina (nunca o
// comercial), nada de preço, promoção, escassez ou promessa de resultado.
// A indicação sempre volta para a orientação médica e a caderneta.
// ═══════════════════════════════════════════════════════════════

import type { Pergunta } from "./campanhas";

export type PaginaVacina = {
  slug: string;
  /** Nome curto (cards, links, planilha). */
  nome: string;
  /** H1 da página. */
  titulo: string;
  meta: { titulo: string; descricao: string };
  /** Parágrafo de abertura, logo abaixo do título. */
  resumo: string;
  /** "Para quem é": itens curtos. */
  paraQuem: string[];
  /** "Como é o esquema": itens curtos. */
  esquema: string[];
  /** "Por que vacinar": 2 ou 3 parágrafos. */
  porque: string[];
  perguntas: Pergunta[];
  /** Mensagem que o WhatsApp já abre escrita. */
  mensagem: string;
};

const ONDE = "Na clínica no Jardim Renascença ou em domicílio em São Luís, São José de Ribamar, Paço do Lumiar e Raposa.";

export const PAGINAS_VACINAS: PaginaVacina[] = [
  {
    slug: "hpv-em-sao-luis",
    nome: "Vacina HPV",
    titulo: "Vacina HPV em São Luís",
    meta: {
      titulo: "Vacina HPV em São Luís - MA | Meninas, Meninos e Adultos | Vittalis Saúde",
      descricao: "Vacina HPV em São Luís para meninas, meninos, adolescentes e adultos, na clínica no Jardim Renascença ou em casa. Tire suas dúvidas pelo WhatsApp.",
    },
    resumo: "A vacina HPV ajuda a proteger contra o papilomavírus humano, vírus ligado a verrugas genitais e a alguns tipos de câncer, como o de colo do útero. Na Vittalis, a aplicação é feita por enfermagem, com a caderneta organizada para as próximas doses.",
    paraQuem: ["Meninas e meninos a partir de 9 anos", "Adolescentes que ainda não completaram o esquema", "Adultos, conforme orientação médica", "Pessoas com indicação especial definida pelo médico"],
    esquema: ["O número de doses depende da idade em que o esquema começa", "A equipe confere a caderneta e informa as datas de cada dose", "Lembrete pelo WhatsApp quando chegar a próxima", ONDE],
    porque: [
      "O HPV é muito comum e, na maioria das vezes, não dá sintomas. Por isso a vacinação antes do contato com o vírus é a forma mais indicada de proteção.",
      "Na rede particular está disponível a vacina que cobre mais tipos do vírus. A equipe explica as diferenças e organiza o esquema para a idade de cada pessoa.",
    ],
    perguntas: [
      { pergunta: "Com quantos anos pode tomar a vacina HPV?", resposta: "A partir dos 9 anos, para meninas e meninos. Adolescentes e adultos também podem vacinar, de acordo com a orientação médica." },
      { pergunta: "Quantas doses da vacina HPV são necessárias?", resposta: "Depende da idade em que a pessoa começa o esquema. A equipe confere a caderneta e informa as datas certinhas pelo WhatsApp." },
      { pergunta: "Quem já tomou a vacina HPV no posto pode completar na clínica?", resposta: "Sim. Traga a caderneta ou mande uma foto pelo WhatsApp que a equipe avalia o que falta, conforme a orientação médica." },
      { pergunta: "Vocês aplicam a vacina HPV em casa?", resposta: "Sim. A equipe vai até a sua casa em São Luís e região, com dia e horário combinados pelo WhatsApp." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina HPV.",
  },
  {
    slug: "herpes-zoster-em-sao-luis",
    nome: "Vacina Herpes-zóster",
    titulo: "Vacina Herpes-zóster em São Luís",
    meta: {
      titulo: "Vacina Herpes-Zóster (Cobreiro) em São Luís - MA | Vittalis Saúde",
      descricao: "Vacina contra herpes-zóster (cobreiro) em São Luís, a partir dos 50 anos. Duas doses, na clínica no Jardim Renascença ou em casa. Fale pelo WhatsApp.",
    },
    resumo: "A vacina herpes-zóster ajuda a proteger contra o cobreiro e contra a dor nos nervos que pode continuar por meses depois das bolhas. É indicada a partir dos 50 anos e para adultos com a imunidade baixa, conforme orientação médica.",
    paraQuem: ["Adultos a partir de 50 anos", "Quem já teve cobreiro, conforme orientação médica", "Adultos a partir de 18 anos com imunidade baixa, com indicação do médico", "Quem teve catapora na infância"],
    esquema: ["Duas doses, com intervalo de 2 a 6 meses", "A equipe agenda a segunda dose e avisa pelo WhatsApp", "Pode ser aplicada junto com outras vacinas do adulto, conforme orientação", ONDE],
    porque: [
      "O vírus da catapora fica no corpo depois da infância e pode voltar como herpes-zóster com o passar dos anos, principalmente depois dos 50. A dor pode ser forte e durar muito tempo.",
      "A vacina disponível hoje na rede particular é inativada e pode ser aplicada inclusive em muitas pessoas com a imunidade baixa, sempre com a avaliação do médico.",
    ],
    perguntas: [
      { pergunta: "Quem já teve cobreiro pode tomar a vacina?", resposta: "Sim, a vacina pode ser indicada para quem já teve herpes-zóster. O médico orienta o momento certo depois do episódio." },
      { pergunta: "Quantas doses da vacina herpes-zóster são?", resposta: "Duas doses, com intervalo de 2 a 6 meses entre elas. A equipe agenda e lembra da segunda pelo WhatsApp." },
      { pergunta: "A partir de que idade pode tomar?", resposta: "A partir dos 50 anos. Adultos a partir de 18 anos com a imunidade baixa também podem ter indicação, conforme avaliação médica." },
      { pergunta: "Vocês vacinam idosos em casa?", resposta: "Sim. A vacinação em domicílio é muito procurada por idosos. A equipe combina dia e horário pelo WhatsApp." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina herpes-zóster.",
  },
  {
    slug: "meningite-b-em-sao-luis",
    nome: "Vacina Meningite B",
    titulo: "Vacina Meningite B em São Luís",
    meta: {
      titulo: "Vacina Meningite B (Meningocócica B) em São Luís - MA | Vittalis Saúde",
      descricao: "Vacina meningocócica B em São Luís para bebês, crianças, adolescentes e adultos. Na clínica no Jardim Renascença ou em casa. Fale pelo WhatsApp.",
    },
    resumo: "A vacina meningocócica B ajuda a proteger contra a meningite causada pelo meningococo do tipo B, uma das mais frequentes no Brasil. Ela não faz parte do calendário do posto de saúde e é aplicada na clínica particular.",
    paraQuem: ["Bebês a partir de 2 meses", "Crianças e adolescentes que ainda não vacinaram", "Adultos, conforme orientação médica", "Quem vai viajar ou morar em alojamento coletivo"],
    esquema: ["O número de doses depende da idade em que começa", "No bebê, as doses seguem o calendário do primeiro ano, com reforço depois", "A equipe confere a caderneta e organiza as datas", ONDE],
    porque: [
      "A doença meningocócica evolui muito rápido e é mais comum em bebês e adolescentes. Por isso as sociedades médicas recomendam a vacinação desde os primeiros meses.",
      "Como a meningocócica B não está no posto de saúde para todas as idades, muitas famílias completam a proteção na clínica particular, junto com a meningocócica ACWY.",
    ],
    perguntas: [
      { pergunta: "A vacina meningite B tem no posto de saúde?", resposta: "Não faz parte do calendário de rotina do posto. Ela é aplicada nas clínicas particulares, como a Vittalis." },
      { pergunta: "Com quantos meses o bebê toma a meningocócica B?", resposta: "Pode começar a partir dos 2 meses. O número de doses e o reforço dependem da idade em que o esquema começa." },
      { pergunta: "Qual a diferença entre meningite B e ACWY?", resposta: "São vacinas para tipos diferentes do meningococo. A ACWY cobre os tipos A, C, W e Y, e a meningocócica B cobre o tipo B. Para a proteção mais ampla, as duas são recomendadas." },
      { pergunta: "Adolescente pode tomar a vacina meningite B?", resposta: "Sim. Adolescentes que não vacinaram na infância podem tomar, conforme orientação médica." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina meningite B.",
  },
  {
    slug: "hexavalente-em-sao-luis",
    nome: "Vacina Hexavalente",
    titulo: "Vacina Hexavalente em São Luís",
    meta: {
      titulo: "Vacina Hexavalente Acelular em São Luís - MA | 2, 4 e 6 Meses | Vittalis Saúde",
      descricao: "Vacina hexavalente acelular em São Luís para bebês aos 2, 4 e 6 meses. Seis proteções em uma aplicação, na clínica ou em casa. Fale pelo WhatsApp.",
    },
    resumo: "A vacina hexavalente acelular reúne seis proteções em uma única aplicação: difteria, tétano, coqueluche, poliomielite, hepatite B e Haemophilus influenzae tipo b. Para o bebê, isso significa menos picadas em cada consulta.",
    paraQuem: ["Bebês aos 2, 4 e 6 meses", "Bebês com doses em atraso, conforme a caderneta", "Prematuros, conforme orientação do pediatra"],
    esquema: ["Três doses: aos 2, 4 e 6 meses", "Reforço entre 15 e 18 meses, com a vacina indicada para a idade", "A equipe lembra de cada dose pelo WhatsApp", ONDE],
    porque: [
      "No posto de saúde, essas proteções são dadas em vacinas separadas e com a coqueluche na versão de células inteiras. Na clínica particular, a versão acelular costuma causar menos febre e dor no local.",
      "Com tudo em uma aplicação, o bebê recebe menos picadas, e a família organiza o calendário com mais tranquilidade.",
    ],
    perguntas: [
      { pergunta: "Qual a diferença entre a hexavalente e a vacina do posto?", resposta: "A hexavalente reúne seis proteções em uma aplicação e usa a coqueluche acelular, que costuma causar menos reação. No posto, as proteções vêm em vacinas separadas." },
      { pergunta: "Com quantos meses o bebê toma a hexavalente?", resposta: "Aos 2, 4 e 6 meses, com reforço entre 15 e 18 meses, conforme o calendário e a orientação do pediatra." },
      { pergunta: "Posso tomar a hexavalente se uma dose foi no posto?", resposta: "Em muitos casos é possível completar o esquema na clínica. A equipe avalia a caderneta e segue a orientação do pediatra." },
      { pergunta: "Vocês aplicam a hexavalente em casa?", resposta: "Sim. A vacinação do bebê em domicílio é feita em São Luís e região, com dia e horário combinados." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina hexavalente para o meu bebê.",
  },
  {
    slug: "pneumococica-em-sao-luis",
    nome: "Vacina Pneumocócica",
    titulo: "Vacina Pneumocócica em São Luís",
    meta: {
      titulo: "Vacina Pneumocócica (Pneumonia) em São Luís - MA | Bebês e 50+ | Vittalis Saúde",
      descricao: "Vacina pneumocócica conjugada em São Luís para bebês, crianças, adultos e idosos. Na clínica no Jardim Renascença ou em casa. Fale pelo WhatsApp.",
    },
    resumo: "As vacinas pneumocócicas ajudam a proteger contra pneumonia, meningite, otite e infecções do sangue causadas pelo pneumococo. Na clínica particular estão disponíveis as versões conjugadas com mais sorotipos.",
    paraQuem: ["Bebês a partir de 2 meses", "Crianças que não completaram o esquema", "Adultos a partir de 50 anos", "Pessoas com doenças crônicas, conforme orientação médica"],
    esquema: ["No bebê: doses no primeiro ano e reforço depois de 1 ano", "No adulto: esquema conforme a idade e a orientação do médico", "A equipe organiza a carteira e avisa das próximas doses", ONDE],
    porque: [
      "O pneumococo é uma das principais causas de pneumonia em crianças pequenas e em pessoas acima dos 60 anos.",
      "As vacinas conjugadas de maior cobertura, disponíveis na rede particular, ampliam a proteção em relação à vacina do calendário público.",
    ],
    perguntas: [
      { pergunta: "Qual a diferença da pneumocócica da clínica para a do posto?", resposta: "Na clínica particular estão as vacinas conjugadas que cobrem mais sorotipos do pneumococo. A equipe explica qual é a indicada para cada idade." },
      { pergunta: "Idoso precisa tomar a vacina pneumocócica?", resposta: "É recomendada a partir dos 50 ou 60 anos, conforme orientação médica, porque a pneumonia é mais grave nessa idade." },
      { pergunta: "Meu filho tomou a pneumo no posto. Pode complementar?", resposta: "Em muitos casos sim. A equipe avalia a caderneta e segue a orientação do pediatra." },
      { pergunta: "Vocês vacinam em casa?", resposta: "Sim, para bebês, crianças, adultos e idosos, em São Luís e região." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina pneumocócica.",
  },
  {
    slug: "dengue-em-sao-luis",
    nome: "Vacina Dengue",
    titulo: "Vacina da Dengue em São Luís",
    meta: {
      titulo: "Vacina da Dengue em São Luís - MA | Duas Doses | Vittalis Saúde",
      descricao: "Vacina da dengue em São Luís, duas doses com intervalo de três meses. Na clínica no Jardim Renascença ou em casa. Tire suas dúvidas pelo WhatsApp.",
    },
    resumo: "A vacina da dengue ajuda a proteger contra os quatro tipos do vírus e contra as formas graves da doença. É aplicada em duas doses, para a faixa de idade aprovada pela Anvisa.",
    paraQuem: ["Crianças, adolescentes e adultos na faixa de idade aprovada", "Quem já teve dengue ou nunca teve, conforme orientação", "Quem mora em região com muitos casos, como São Luís"],
    esquema: ["Duas doses, com intervalo de três meses", "A equipe agenda a segunda dose e avisa pelo WhatsApp", "Há situações em que a vacina não é indicada; a equipe orienta antes de aplicar", ONDE],
    porque: [
      "São Luís tem casos de dengue o ano todo, com picos no período chuvoso. A vacina é uma proteção a mais, junto com o combate ao mosquito.",
      "No posto de saúde a vacina é oferecida só para algumas idades. Na clínica, quem está fora dessa faixa também pode vacinar, dentro da faixa aprovada.",
    ],
    perguntas: [
      { pergunta: "Quem já teve dengue pode tomar a vacina?", resposta: "Sim, a vacina pode ser aplicada em quem já teve dengue. A equipe orienta sobre o intervalo depois da doença." },
      { pergunta: "Quantas doses a vacina da dengue tem?", resposta: "Duas doses, com intervalo de três meses entre elas." },
      { pergunta: "Qual a idade para tomar a vacina da dengue?", resposta: "A vacina é aprovada para uma faixa de idade definida pela Anvisa. Chame a equipe no WhatsApp para confirmar se a pessoa pode vacinar." },
      { pergunta: "Gestante pode tomar a vacina da dengue?", resposta: "Não. A vacina não é indicada na gestação nem para pessoas com a imunidade baixa. A equipe confere isso antes de cada aplicação." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina da dengue.",
  },
  {
    slug: "gripe-em-sao-luis",
    nome: "Vacina da Gripe",
    titulo: "Vacina da Gripe em São Luís",
    meta: {
      titulo: "Vacina da Gripe (Influenza) em São Luís - MA | Bebês, Adultos e Idosos | Vittalis Saúde",
      descricao: "Vacina da gripe em São Luís para bebês a partir de 6 meses, crianças, gestantes, adultos e idosos. Na clínica ou em casa, também para empresas. Fale pelo WhatsApp.",
    },
    resumo: "A vacina da gripe ajuda a proteger contra os vírus influenza mais comuns da temporada. Ela é atualizada todo ano, por isso precisa ser repetida anualmente.",
    paraQuem: ["Bebês a partir de 6 meses", "Crianças, adolescentes e adultos", "Gestantes, em qualquer fase da gestação", "Idosos e pessoas com doenças crônicas"],
    esquema: ["Uma dose por ano", "Crianças menores de 9 anos que vacinam pela primeira vez: duas doses com intervalo de um mês", "Vacinação de equipes em empresas, com agendamento", ONDE],
    porque: [
      "A gripe pode levar a pneumonia e internação, principalmente em bebês, gestantes e idosos. A vacina anual é a principal forma de proteção.",
      "Na clínica particular, a família toda pode vacinar no mesmo dia, inclusive em casa, sem fila.",
    ],
    perguntas: [
      { pergunta: "A vacina da gripe precisa ser tomada todo ano?", resposta: "Sim. O vírus muda de um ano para o outro e a vacina é atualizada para cada temporada." },
      { pergunta: "Bebê pode tomar vacina da gripe?", resposta: "Sim, a partir dos 6 meses. Na primeira vez, crianças menores de 9 anos recebem duas doses com intervalo de um mês." },
      { pergunta: "Gestante pode tomar a vacina da gripe?", resposta: "Sim, é recomendada em qualquer fase da gestação e ajuda a proteger também o bebê nos primeiros meses." },
      { pergunta: "Vocês vacinam funcionários de empresas?", resposta: "Sim. A equipe vai até a empresa em São Luís com dia e horário combinados. Fale pelo WhatsApp." },
    ],
    mensagem: "Olá! Quero saber sobre a vacina da gripe.",
  },
  {
    slug: "vsr-em-sao-luis",
    nome: "Vacina VSR",
    titulo: "Proteção contra o VSR em São Luís",
    meta: {
      titulo: "Vacina VSR (Bronquiolite) em São Luís - MA | Bebês, Gestantes e 60+ | Vittalis Saúde",
      descricao: "Proteção contra o vírus sincicial respiratório (VSR) em São Luís para bebês, gestantes e adultos a partir de 60 anos. Na clínica ou em casa. Fale pelo WhatsApp.",
    },
    resumo: "O vírus sincicial respiratório (VSR) é a principal causa de bronquiolite em bebês e também causa infecções graves em idosos. Hoje existem três formas de proteção: o anticorpo para o bebê, a vacina na gestação e a vacina para adultos a partir de 60 anos.",
    paraQuem: ["Bebês na temporada do vírus, com o anticorpo, conforme o pediatra", "Gestantes, na idade gestacional indicada pelo obstetra", "Adultos a partir de 60 anos", "Adultos com doenças crônicas, conforme orientação médica"],
    esquema: ["Bebê: uma aplicação do anticorpo antes ou durante a temporada do vírus", "Gestante: uma dose no período indicado da gestação", "Adulto 60+: dose única, conforme orientação médica", ONDE],
    porque: [
      "Em São Luís, o VSR circula mais no período chuvoso e lota as emergências infantis com casos de bronquiolite.",
      "A proteção do bebê pode vir da mãe, com a vacina na gestação, ou do anticorpo aplicado no próprio bebê. O pediatra e o obstetra indicam o melhor caminho para cada família.",
    ],
    perguntas: [
      { pergunta: "O que é o VSR?", resposta: "É o vírus sincicial respiratório, principal causa de bronquiolite e pneumonia em bebês pequenos. Em idosos, também pode causar infecções graves." },
      { pergunta: "Gestante pode tomar a vacina do VSR?", resposta: "Sim, em um período específico da gestação indicado pelo obstetra. Os anticorpos passam para o bebê e ajudam a protegê-lo nos primeiros meses." },
      { pergunta: "Bebê toma vacina ou anticorpo contra o VSR?", resposta: "O bebê recebe um anticorpo pronto, em uma aplicação, que dá proteção durante a temporada do vírus. A indicação é do pediatra." },
      { pergunta: "Idoso pode tomar a vacina do VSR?", resposta: "Sim, a vacina é indicada para adultos a partir de 60 anos, conforme orientação médica." },
    ],
    mensagem: "Olá! Quero saber sobre a proteção contra o VSR.",
  },
];

export function paginaVacina(slug: string): PaginaVacina | undefined {
  return PAGINAS_VACINAS.find((p) => p.slug === slug);
}
