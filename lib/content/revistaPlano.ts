// ═══════════════════════════════════════════════════════════════
// REVISTA PLANO VACINAL em forma de site (07/12, pedido do master: "quero
// enviar em forma de site e ele poder comprar pelo site"; "leia o
// documento e que possamos reproduzir"). Texto e valores são os da revista
// em PDF que a equipe mandava pelo VittaHub (7 páginas, nov/2026).
//
// Diferenças de propósito em relação ao PDF:
//   - WhatsApp: o da central de vacinas (7016), não os números antigos.
//   - O anticorpo contra o VSR aparece pelo nome do princípio ativo
//     (nirsevimabe), não pela marca: medicamento sob prescrição não pode
//     ser anunciado pela marca ao público (RDC Anvisa 96/2008).
//   - O gel para febre aparece pelo nome genérico.
//
// A página NÃO vai pro Google (noindex) e NÃO é destino de anúncio: tem
// preço e nome de medicamento. Ela só abre pelo link que a atendente manda.
// ═══════════════════════════════════════════════════════════════

export type Dose = { nome: string; valor?: number; nota?: string; soMaxima?: boolean };
export type Etapa = { idade: string; doses: Dose[] };
/** `de` = valor normal (riscado); `total` = valor da promoção no cartão; `avista` = valor da promoção à vista. */
export type Opcao = { id: "maxima" | "essencial"; nome: string; detalhe: string; de: number; total: number; avista: number; parcelas: number };
export type Plano = {
  id: "ate9" | "ate18" | "renova";
  /** 10/12: o Plano de Renovação (12 a 18 meses) não tem o anticorpo do VSR (é do recém-nascido): sem a chave. */
  semVsr?: boolean;
  /** Nome em cima da faixa no cartão (padrão "Plano Vacinal") e a etiqueta da foto. */
  marca?: string;
  rotuloFoto?: string;
  faixa: string;
  titulo: string;
  foto: string;
  etapas: Etapa[];
  opcoes: Opcao[];
  /** 10/12, pedido do master: a economia mostrada no plano é fixa (0 a 9: R$ 3.500; 0 a 18: R$ 5.000). */
  economia: number;
  /** 10/12, pedido do master: valor normal (riscado) do plano sem o anticorpo: 0 a 9 = R$ 9.500; 0 a 18 = R$ 13.500. */
  normal: number;
  beneficios: string[];
};

const AO_NASCER: Etapa = {
  idade: "Ao nascer",
  doses: [
    { nome: "BCG", nota: "indisponível na rede privada" },
    { nome: "Hepatite B", nota: "bônus" },
    { nome: "Anticorpo contra o VSR (nirsevimabe)", valor: 3600, soMaxima: true },
  ],
};

const ATE_9: Etapa[] = [
  AO_NASCER,
  { idade: "2 meses", doses: [{ nome: "Hexavalente", valor: 450 }, { nome: "Rotavírus", valor: 400 }, { nome: "Pneumocócica 20", valor: 800 }] },
  { idade: "3 meses", doses: [{ nome: "Meningocócica B", valor: 1100 }, { nome: "Meningocócica ACWY", valor: 500 }] },
  { idade: "4 meses", doses: [{ nome: "Pentacelular", valor: 450 }, { nome: "Rotavírus", valor: 400 }, { nome: "Pneumocócica 20", valor: 800 }] },
  { idade: "5 meses", doses: [{ nome: "Meningocócica B", valor: 1100 }, { nome: "Meningocócica ACWY", valor: 500 }] },
  { idade: "6 meses", doses: [{ nome: "Pentacelular", valor: 450 }, { nome: "Rotavírus", valor: 400 }, { nome: "Pneumocócica 20", valor: 800 }, { nome: "Influenza", valor: 170 }] },
  { idade: "7 meses", doses: [{ nome: "Influenza", valor: 170 }] },
  { idade: "9 meses", doses: [{ nome: "Febre Amarela", valor: 250 }] },
];

const DE_12_A_18: Etapa[] = [
  { idade: "12 meses", doses: [{ nome: "Tríplice Viral", valor: 250 }, { nome: "Varicela", valor: 550 }, { nome: "Hepatite A", valor: 280 }] },
  { idade: "13 meses", doses: [{ nome: "Meningocócica B", valor: 1100 }, { nome: "Meningocócica ACWY", valor: 500 }, { nome: "Pneumocócica 20", valor: 800 }] },
  { idade: "15 meses", doses: [{ nome: "Tríplice Viral", valor: 250 }, { nome: "Varicela", valor: 550 }] },
  { idade: "16 meses", doses: [{ nome: "Pentacelular", valor: 450 }] },
  { idade: "18 meses", doses: [{ nome: "Influenza", valor: 170 }, { nome: "Hepatite A", valor: 280 }] },
];

// 08/12, pedido do master: os valores da revista viram o valor NORMAL (riscado) e a promoção é
// "0 a 9 meses: R$ 6.000 à vista ou R$ 6.500 no crédito em até 10x sem juros; 0 a 18 meses: R$ 9.000
// à vista ou R$ 9.500 no crédito" (a Essencial); a Máxima soma o anticorpo do VSR com o valor da promoção.
// Mudou aqui, mude também backend/src/routes/lojaPlano.js do VittaHub.
// A Máxima é a Essencial + o anticorpo contra o VSR com o valor da promoção dele (o mesmo da loja da /vacinas,
// R$ 3.599 no cartão e 10% a menos à vista), arredondado para reais inteiros.
export const VSR_CREDITO = 3599;
const VSR_AVISTA = Math.round(VSR_CREDITO * 0.9);
const opcoes = (deMaxima: number, deEssencial: number, credito: number, aVista: number): Opcao[] => [
  { id: "maxima", nome: "Proteção Máxima", detalhe: "com o anticorpo contra o VSR", de: deMaxima, total: credito + VSR_CREDITO, avista: aVista + VSR_AVISTA, parcelas: 10 },
  { id: "essencial", nome: "Proteção Essencial", detalhe: "sem o anticorpo contra o VSR", de: deEssencial, total: credito, avista: aVista, parcelas: 10 },
];

export const PLANOS: Plano[] = [
  {
    id: "ate9",
    faixa: "0 a 9 meses",
    titulo: "Plano Vacinal para seu bebê",
    foto: "/images/revista/menino.webp",
    etapas: ATE_9,
    opcoes: opcoes(12340, 8740, 6500, 6000),
    economia: 3500,
    normal: 9500,
    beneficios: [
      "2 vacinadoras simultâneas",
      "Vacinação com menos dor: Buzzy e gel adesivo para febre",
      "Isenção da taxa domiciliar",
      "Ambiente acolhedor com cineminha e ruído branco",
      "Massagem e brinquedos musicais",
      "Certificado de coragem",
      "Acompanhamento do calendário vacinal",
      "Formatura do plano vacinal",
    ],
  },
  {
    id: "ate18",
    faixa: "0 a 18 meses",
    titulo: "Plano Vacinal completo",
    foto: "/images/revista/menina.webp",
    etapas: [...ATE_9, ...DE_12_A_18],
    opcoes: opcoes(17520, 13920, 9500, 9000),
    economia: 5000,
    normal: 13500,
    beneficios: [
      "2 vacinadoras simultâneas",
      "Buzzy e mais conforto",
      "Aplicação de gel para febre e mais tranquilidade",
      "Ambiente calmo e cineminha",
      "Brinquedos musicais",
      "Certificado de coragem",
      "Acompanhamento do calendário vacinal",
      "Formatura do plano vacinal",
    ],
  },
  // 10/12, pedido do master: "esqueci de fazer um plano que se chama plano de renovação, que é de 12 a 18.
  // O valor normal 5.000 e com desconto R$ 3.000 à vista ou 3.500 no crédito em até 10 vezes sem juros.
  // Depois do de 0 a 18." As vacinas são as de 12 a 18 meses do plano completo.
  {
    id: "renova",
    faixa: "12 a 18 meses",
    titulo: "Plano de Renovação",
    marca: "Plano de Renovação",
    rotuloFoto: "Reforços de 1 ano",
    foto: "/images/revista/renovacao-bebe.webp",
    etapas: DE_12_A_18,
    opcoes: [{ id: "essencial", nome: "Renovação", detalhe: "as vacinas de 12 a 18 meses", de: 5000, total: 3500, avista: 3000, parcelas: 10 }],
    semVsr: true,
    economia: 2000,
    normal: 5000,
    beneficios: [
      "2 vacinadoras simultâneas",
      "Buzzy e mais conforto",
      "Isenção da taxa domiciliar",
      "Certificado de coragem",
      "Acompanhamento do calendário vacinal",
      "Formatura do plano vacinal",
    ],
  },
];

/**
 * Carrinho (07/12, pedido do master: "colocar no carrinho seu plano vacinal e
 * comprar pelo site ou pedir ajuda à equipe de Enfermagem"). "Comprar pelo
 * site" chama o VittaHub, que confere os preços na tabela DELE, guarda o pedido
 * e abre o checkout da InfinitePay. Se mudar a tabela daqui, mude
 * backend/src/routes/lojaPlano.js do VittaHub também.
 */
export const API_LOJA = "https://vittahub-backend-production.up.railway.app/api/publico/loja-plano";

/** 10/12: a chave Pix vem do VittaHub (a mesma do 💠 Pix do CRM). A reserva só aparece se ele não responder. */
export const API_PIX = "https://vittahub-backend-production.up.railway.app/api/publico/pix";
export const PIX_RESERVA = { chave: "54799354000177", tipo: "cnpj", favorecido: "VITTALIS SAÚDE LTDA" };

export type ItemCarrinho = { plano: Plano["id"]; opcao: Opcao["id"]; qtd: number };

export function detalheItem(it: ItemCarrinho) {
  const plano = PLANOS.find((p) => p.id === it.plano);
  const opcao = plano?.opcoes.find((o) => o.id === it.opcao);
  return plano && opcao ? { plano, opcao } : null;
}

export const DESTAQUES = [
  { icone: "🐝", titulo: "Aparelho europeu Buzzy", texto: "Mais conforto, menos dor." },
  { icone: "🏠", titulo: "Atendimento domiciliar", texto: "Mais comodidade para sua família." },
  { icone: "🛡️", titulo: "Vacinação simultânea", texto: "2 vacinadoras trabalhando juntas para mais proteção em menos tempo." },
  { icone: "🎵", titulo: "Brinquedos musicais", texto: "Diversão que acolhe." },
  { icone: "🎓", titulo: "Formatura do planejamento vacinal", texto: "Celebrar o ciclo completo de proteção." },
];

export const HISTORIA = [
  "A história da Clínica Vittalis Saúde começou em 2019, com um propósito especial: oferecer serviços de vacinação de maneira humanizada, segura e acolhedora, transformando o cuidado com a saúde em uma experiência de carinho, confiança e tranquilidade para toda a família.",
  "Desde o início, a Vittalis buscou ir além da vacinação tradicional, investindo em tecnologia, inovação e estratégias para proporcionar mais conforto às crianças. Entre seus diferenciais estavam o uso do Buzzy, um dispositivo que auxilia na redução da dor durante a aplicação de vacinas, ambientes lúdicos e recursos para tornar a experiência infantil mais tranquila.",
  "Essa trajetória é orientada por valores como ética, empatia, responsabilidade, segurança, excelência e humanização, sempre respeitando a individualidade de cada paciente.",
  "Mais do que oferecer serviços de saúde, a Vittalis busca construir relações de confiança e acompanhar as famílias em diferentes fases da vida.",
];

export const AMPLIACAO =
  "Nossos próprios clientes pediam mais: mais saúde, mais cuidado, mais serviços. Foi desse desejo que a Vittalis ampliou seu propósito, com novos serviços e com mais compromisso com a excelência. Hoje, além das vacinas, oferecemos consultas médicas, atendimento multidisciplinar e terapias.";

export const PRINCIPIOS = [
  { titulo: "Ética e transparência", texto: "Agimos com ética, clareza e honestidade em cada decisão e relacionamento." },
  { titulo: "Empatia e valorização", texto: "Ouvimos, acolhemos e respeitamos cada pessoa com empatia e valorização." },
  { titulo: "Zelo em cada detalhe", texto: "Cuidamos de cada detalhe para que cada experiência seja segura, acolhedora e única." },
  { titulo: "Disciplina e segurança", texto: "Seguimos protocolos rigorosos para garantir a melhor experiência com total segurança." },
];

export type Beneficio = { titulo: string; texto: string; foto?: string };

// 08/12, pedido do master ("mais premium"): sem os recortes da revista; cada benefício vira um cartão limpo.
export const BENEFICIOS: Beneficio[] = [
  { titulo: "Buzzy®", texto: "A abelhinha Buzzy reduz a dor e traz mais conforto.", foto: "/images/revista/beneficio-buzzy.webp" },
  { titulo: "Vacinação simultânea", texto: "2 vacinadoras ao mesmo tempo, menos dor e menos tempo.", foto: "/images/revista/beneficio-simultanea.webp" },
  { titulo: "Massagem para as mamães", texto: "Aparelho de massagem para a mamãe durante a vacinação do bebê.", foto: "/images/revista/beneficio-massagem.webp" },
  { titulo: "Brinquedos musicais", texto: "Diversão que acompanha o cuidado.", foto: "/images/revista/beneficio-brinquedos.webp" },
  { titulo: "Ambiente calmo", texto: "Ruído branco e luz suave para acalmar a mãe e o bebê.", foto: "/images/revista/beneficio-calmo.webp" },
  { titulo: "Atendimento domiciliar", texto: "A equipe vai até a sua casa.", foto: "/images/revista/beneficio-domiciliar.webp" },
  { titulo: "Vacinas importadas", texto: "De laboratórios internacionais.", foto: "/images/revista/beneficio-importadas.webp" },
  { titulo: "Ambiente totalmente climatizado", texto: "Conforto do começo ao fim.", foto: "/images/revista/beneficio-clinica.webp" },
  { titulo: "Suporte depois do atendimento", texto: "Orientações para a tranquilidade da família depois das consultas e vacinações.", foto: "/images/revista/beneficio-suporte.webp" },
  { titulo: "Carteira vacinal salva em nuvem", texto: "Sempre à mão, sem risco de perder.", foto: "/images/revista/beneficio-carteira.webp" },
  { titulo: "Agenda virtual", texto: "Todos os agendamentos do bebê até completar o esquema vacinal.", foto: "/images/revista/jornada.webp" },
  { titulo: "Certificado de coragem", texto: "Depois de cada vacinação, junto com um lindo balão.", foto: "/images/revista/beneficio-certificado.webp" },
  { titulo: "Formatura do planejamento vacinal", texto: "Fotos, beca e certificado para celebrar o ciclo completo de proteção.", foto: "/images/revista/beneficio-formatura.webp" },
];

export const GEL = {
  titulo: "Gel adesivo para aliviar a febre",
  texto: "Para aliviar a febre e o desconforto em crianças e adultos. Oferecemos o gel por R$ 25,00 durante o atendimento, com aplicação feita pela nossa equipe de enfermagem, com fita hipoalergênica.",
  foto: "/images/revista/gel.webp",
};

export const BRINCO = {
  titulo: "Aplicação de brinco",
  subtitulo: "Sua princesa mais linda!",
  itens: ["Laserterapia", "Banhado a ouro 18 quilates", "Brincos estéreis", "Marcas mundiais", "Método de amenização da dor", "Atendimento domiciliar", "Presente personalizado", "Lindos modelos"],
  foto: "/images/revista/brinco.webp",
};

export const PASSOS = [
  { titulo: "Escolha o plano", texto: "0 a 9 meses ou 0 a 18 meses, com ou sem o anticorpo contra o VSR." },
  { titulo: "Coloque na sacola", texto: "Confira o plano e o valor antes de seguir." },
  { titulo: "Pague como preferir", texto: "Pix à vista com o melhor preço, direto pela chave da clínica, ou cartão em até 10x sem juros com a Enfermagem no WhatsApp." },
  { titulo: "Agenda do bebê", texto: "A enfermagem confere a carteira de vacinação e marca todas as datas na agenda virtual." },
];

// ═══ Textos de apoio (07/12, pedido do master: "tenha a Beep como referência…
// pra gerar mais credibilidade", "a criação de imagens e informações gera no
// ChatGPT e leva pra lá"). Gerados no ChatGPT e revisados aqui: sem marca de
// vacina, sem promessa de 100%, e com o que a revista diz (taxa domiciliar). ═══

export const HERO = {
  titulo: "Proteção e carinho desde os primeiros meses",
  subtitulo: "Planeje a vacinação do seu bebê com segurança, atendimento humanizado e acompanhamento personalizado, na clínica ou em casa.",
};

export const CUIDADO = [
  { icone: "🏠", titulo: "Vacinação onde você preferir", texto: "Desde 2019, vacinação infantil humanizada na nossa clínica e no conforto da sua casa." },
  { icone: "🐝", titulo: "Menos dor, mais acolhimento", texto: "Usamos o Buzzy para ajudar a reduzir a dor e o desconforto na hora da vacina." },
  { icone: "👩‍⚕️", titulo: "Sempre 2 vacinadoras", texto: "Duas vacinadoras aplicam ao mesmo tempo, sempre: é o nosso método de amenização da dor, mais rápido e tranquilo para o bebê." },
  { icone: "🎓", titulo: "Cada etapa é uma conquista", texto: "Certificado de coragem a cada vacina e uma formatura exclusiva ao concluir o plano." },
];

export const SEGURANCA = [
  {
    titulo: "Uma jornada simples e personalizada",
    texto: "Nossa enfermagem analisa a carteira de vacinação do seu bebê e ajuda você a escolher o plano mais adequado. Organizamos o calendário e lembramos você de cada nova etapa.",
    foto: "/images/revista/jornada.webp",
  },
  {
    titulo: "Segurança na clínica ou em casa",
    texto: "As vacinas são armazenadas e transportadas sob controle de temperatura, seguindo os protocolos da cadeia de frio. Você escolhe onde quer receber a nossa equipe.",
    foto: "/images/revista/cadeia-frio.webp",
  },
  {
    titulo: "O cuidado continua depois da vacina",
    texto: "Depois de cada aplicação, orientamos a família sobre os cuidados e as reações possíveis. Seguimos por perto para tirar dúvidas e acompanhar as próximas etapas.",
    foto: "/images/revista/acompanhamento.webp",
  },
];

export const FAQ = [
  { p: "O que é o Plano Vacinal do bebê?", r: "É a forma prática de planejar a vacinação do seu bebê: as vacinas do plano, o calendário organizado pela nossa enfermagem, lembretes, atendimento humanizado e pagamento facilitado." },
  { p: "Qual a diferença entre o plano de 0 a 9 meses e o de 0 a 18 meses?", r: "O de 0 a 9 meses cobre as etapas iniciais. O de 0 a 18 meses segue até um ano e meio, com as vacinas e reforços dessa fase. O calendário completo de cada um está logo acima, nos planos." },
  { p: "Qual a diferença entre Proteção Máxima e Proteção Essencial?", r: "A Proteção Máxima inclui o anticorpo que ajuda a prevenir as formas graves da infecção pelo vírus sincicial respiratório (VSR), conforme indicação. A Proteção Essencial tem as mesmas vacinas, sem esse anticorpo." },
  { p: "Meu bebê já tomou algumas vacinas. Posso contratar?", r: "Sim. A enfermagem confere a carteira de vacinação e monta a proposta considerando as doses já recebidas, a idade e as próximas vacinas indicadas." },
  { p: "O atendimento em casa tem taxa?", r: "No Plano Vacinal, o atendimento domiciliar é bônus: a taxa domiciliar fica isenta. Para fora de São Luís, consulte a Enfermagem no WhatsApp." },
  { p: "Como as vacinas são transportadas até a minha casa?", r: "Em caixas térmicas próprias, com controle da temperatura e seguindo os protocolos da cadeia de frio, para chegarem em condições adequadas até o momento da aplicação." },
  { p: "Quais são as reações mais comuns?", r: "Depende da vacina: febre, irritação, dor, vermelhidão ou inchaço no local. Costumam passar rápido e nossa equipe orienta depois do atendimento. Sintomas fortes, que não passam ou dificuldade para respirar pedem avaliação médica imediata." },
  { p: "O que preciso ter em mãos?", r: "A carteira de vacinação do bebê, um documento seu e, quando houver, a prescrição médica." },
  { p: "Quem precisa estar presente?", r: "O bebê precisa estar com um dos pais ou o responsável legal. A família toda é bem-vinda: deixa o momento mais acolhedor." },
  { p: "Como são marcadas as datas das vacinas?", r: "A enfermagem monta a agenda do bebê respeitando a idade e os intervalos entre as doses, e marca cada atendimento conforme a disponibilidade da família. Os lembretes chegam pelo WhatsApp." },
  { p: "Quais são as formas de pagamento?", r: "Pix à vista, com o melhor preço, pela chave da clínica que aparece na sacola, ou cartão de crédito em até 10x sem juros. Nos dois casos a Enfermagem confirma pelo WhatsApp e já marca a agenda do bebê." },
];

export const CHAMADA_FINAL = {
  titulo: "Planeje hoje a proteção do seu bebê",
  texto: "Escolha o plano, coloque no carrinho e conte com a nossa enfermagem em cada fase do crescimento do seu pequeno, com carinho, segurança e tranquilidade.",
};

export const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** 08/12, pedido do master: "nos pagamentos à vista aplique um desconto de 10%". À vista = Pix ou dinheiro. */
export const DESCONTO_AVISTA = 0.1;
export const avista = (v: number) => Math.round(v * (1 - DESCONTO_AVISTA) * 100) / 100;
