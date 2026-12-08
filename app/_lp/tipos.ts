// Modelo das landing pages de especialidade do Google (02/12, pedido da
// direção: "crie as landing pages" para todas as áreas que as famílias de São
// Luís mais pesquisam e que ainda não tinham página própria). Nasceu da página
// de Fonoaudiologia (app/fonoaudiologia, 29/11): mesma estrutura e o mesmo
// visual, e cada especialidade só escreve o seu conteúdo.
//
// Regras de todas (conselhos de classe e política de saúde do Google): sem
// preço, sem promessa de resultado ou de "cura", sem superlativo, sem antes e
// depois e sem depoimento inventado. As avaliações são as REAIS do Google.

export type Foto = { src: string; alt: string; w: number; h: number };

export type Fase = { idade: string; unidade: string; espera: string[]; atencao: string; rotulo: string; msg: string };

export type ConteudoLP = {
  slug: string;
  /** Nome curto que aparece no rastreio do clique (ex.: "Terapia Ocupacional"). */
  nome: string;
  /** Quem atende, com artigo, no jeito de falar da página (ex.: "a terapeuta ocupacional"). */
  quem: string;
  /** Texto curto dos botões (ex.: "Falar com a T.O."). */
  botaoCurto: string;
  /** Texto dos botões grandes (ex.: "Chamar a T.O. no WhatsApp"). */
  botaoGrande: string;
  mensagem: string;
  menu: { id: string; rotulo: string }[];

  capa: { selo: string; antes: string; destaque: string; depois: string; resumo: string; nota: string; selos: string[]; foto: Foto; baloes?: string[] };

  identifica: { rotulo: string; titulo: [string, string]; itens: string[]; frase: string; botao: string; foto: Foto };

  fases?: { rotulo: string; titulo: [string, string]; sub: string; atencaoRotulo: string; itens: Fase[] };

  cuidados: { rotulo: string; titulo: [string, string]; sub: string; comoRotulo: string; itens: { icone: string; titulo: string; sinais: string[]; como: string }[] };

  avaliacao: { rotulo: string; titulo: [string, string]; itens: { icone: string; titulo: string; texto: string }[]; levar: string[]; botao: string; foto: Foto; legenda: string };

  passos: { titulo: string; texto: string }[];

  junto: { titulo: [string, string]; texto: string; foto: Foto; itens: { slug: string; nome: string; texto: string }[] };

  buscas: { rotulo: string; titulo: [string, string]; itens: { busca: string; resposta: string }[] };

  perguntas: { titulo: [string, string]; itens: { pergunta: string; resposta: string }[] };

  final: { titulo: string; sub: string; texto: string; formTitulo: string; formBotao: string };

  /** Botões do formulário (idade da criança ou motivo), opcional. */
  formulario: { legenda: string; opcoes: string[]; /** "{x}" vira a opção escolhida. */ frase: string };

  seo: { titulo: string; descricao: string; palavras: string[]; especialidade: string };

  /** Visual premium (azul-noite e ouro, títulos na Cormorant). 08/12, começou na Psicologia Infantil. */
  premium?: boolean;
};
