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
export type Opcao = { id: "maxima" | "essencial"; nome: string; detalhe: string; total: number; parcelas: number };
export type Plano = {
  id: "ate9" | "ate18";
  faixa: string;
  titulo: string;
  foto: string;
  etapas: Etapa[];
  opcoes: Opcao[];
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

const opcoes = (maxima: number, essencial: number): Opcao[] => [
  { id: "maxima", nome: "Proteção Máxima", detalhe: "com o anticorpo contra o VSR", total: maxima, parcelas: 10 },
  { id: "essencial", nome: "Proteção Essencial", detalhe: "sem o anticorpo contra o VSR", total: essencial, parcelas: 10 },
];

export const PLANOS: Plano[] = [
  {
    id: "ate9",
    faixa: "0 a 9 meses",
    titulo: "Plano Vacinal para seu bebê",
    foto: "/images/revista/menino.webp",
    etapas: ATE_9,
    opcoes: opcoes(12340, 8740),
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
    opcoes: opcoes(17520, 13920),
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
];

/**
 * Carrinho (07/12, pedido do master: "colocar no carrinho seu plano vacinal e
 * comprar pelo site ou pedir ajuda à equipe de Enfermagem"). "Comprar pelo
 * site" chama o VittaHub, que confere os preços na tabela DELE, guarda o pedido
 * e abre o checkout da InfinitePay. Se mudar a tabela daqui, mude
 * backend/src/routes/lojaPlano.js do VittaHub também.
 */
export const API_LOJA = "https://vittahub-backend-production.up.railway.app/api/publico/loja-plano";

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

export const BENEFICIOS: Beneficio[] = [
  { titulo: "Buzzy®", texto: "A abelhinha Buzzy reduz a dor e traz mais conforto.", foto: "/images/revista/buzzy.webp" },
  { titulo: "Vacinação simultânea", texto: "2 vacinadoras ao mesmo tempo, menos dor e menos tempo." },
  { titulo: "Massagem para as mamães", texto: "Aparelho de massagem para a mamãe durante a vacinação do bebê." },
  { titulo: "Brinquedos musicais", texto: "Diversão que acompanha o cuidado.", foto: "/images/revista/brinquedos.webp" },
  { titulo: "Ambiente calmo", texto: "Ruído branco e luz suave para acalmar a mãe e o bebê.", foto: "/images/revista/luminaria.webp" },
  { titulo: "Atendimento domiciliar", texto: "A equipe vai até a sua casa.", foto: "/images/revista/carro.webp" },
  { titulo: "Vacinas importadas", texto: "De laboratórios internacionais." },
  { titulo: "Ambiente totalmente climatizado", texto: "Conforto do começo ao fim." },
  { titulo: "Suporte depois do atendimento", texto: "Orientações para a tranquilidade da família depois das consultas e vacinações." },
  { titulo: "Carteira vacinal salva em nuvem", texto: "Sempre à mão, sem risco de perder." },
  { titulo: "Agenda virtual", texto: "Todos os agendamentos do bebê até completar o esquema vacinal." },
  { titulo: "Certificado de coragem", texto: "Depois de cada vacinação, junto com um lindo balão.", foto: "/images/revista/certificado.webp" },
  { titulo: "Formatura do planejamento vacinal", texto: "Fotos, beca e certificado para celebrar o ciclo completo de proteção.", foto: "/images/revista/formatura.webp" },
];

export const GEL = {
  titulo: "Gel adesivo para aliviar a febre",
  texto: "Para aliviar a febre e o desconforto em crianças e adultos. Oferecemos o gel por R$ 25,00 durante o atendimento, com aplicação feita pela nossa equipe de enfermagem, com fita hipoalergênica.",
  foto: "/images/revista/gel.webp",
};

export const BRINCO = {
  titulo: "Aplicação de brinco",
  subtitulo: "Sua princesa mais linda!",
  itens: ["Método de amenização da dor", "Atendimento domiciliar", "Presente personalizado", "Brincos Studex de qualidade", "Lindos modelos"],
  foto: "/images/revista/brinco.webp",
};

export const PASSOS = [
  { titulo: "Escolha o plano", texto: "0 a 9 meses ou 0 a 18 meses, com ou sem o anticorpo contra o VSR." },
  { titulo: "Coloque no carrinho", texto: "Confira o plano e o valor antes de seguir." },
  { titulo: "Compre ou peça ajuda", texto: "Pague pelo site, com Pix ou cartão, ou toque em Pedir ajuda à Enfermagem e fale com a gente no WhatsApp." },
  { titulo: "Agenda do bebê", texto: "A enfermagem confere a carteira de vacinação e marca todas as datas na agenda virtual." },
];

export const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
