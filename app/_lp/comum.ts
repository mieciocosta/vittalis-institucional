import type { Foto } from "./tipos";

// Peças que as landing pages de especialidade repetem (02/12).

const O = (n: string) => `/images/otim/${n}.webp`;

export const foto = (nome: string, w: number, h: number, alt: string): Foto => ({ src: O(nome), w, h, alt });

export const FOTO_MAE = foto("vac_mae_bebe", 1200, 1064, "Mãe abraçando o bebê no colo, olhando para ele com carinho");
export const FOTO_EQUIPE = foto("n_desenvolvimento_infantil", 1774, 887, "Profissional da Vittalis montando blocos com uma criança na sala de terapias");
export const FOTO_SESSAO = foto("atendimento_multidisciplinar_logo", 1200, 800, "Profissional da Vittalis em sessão com criança usando brinquedos coloridos");

/** Mensagem do WhatsApp com a idade ou o motivo escolhido. */
export const msgCom = (base: string, quem: string) => `Olá! Vim pelo site da Vittalis. ${quem} e ${base}`;

/** Passo a passo do WhatsApp ao atendimento, com quem atende. */
export function passos(quem: string, primeiro = "Avaliação") {
  return [
    { titulo: "Você chama no WhatsApp", texto: "Conta o que tem percebido. A mensagem já vai pronta nos botões." },
    { titulo: "A equipe indica o horário", texto: "A recepção responde, explica como funciona e marca o atendimento." },
    { titulo: `${primeiro} com ${quem}`, texto: "Conversa com calma, escuta da família e observação cuidadosa." },
    { titulo: "Plano e acompanhamento", texto: "Objetivos claros, orientação para casa e retornos combinados com você." },
  ];
}

export const LEVAR_BASE = ["Relatórios da escola ou de outros profissionais, se tiver", "Exames e laudos anteriores, se tiver"];

export const PERGUNTA_PLANO = { pergunta: "Vocês atendem por plano de saúde? Quanto custa?", resposta: "O atendimento é particular. Pelo WhatsApp a equipe explica como funciona, os horários e os valores." };

export const PERGUNTA_ONDE = { pergunta: "Onde fica a clínica e qual o horário?", resposta: "Na Av. Coronel Colares Moreira, no Jardim Renascença, em São Luís. Atendimento de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 16h. Recebemos famílias de toda a Ilha." };

export const PERGUNTA_ENCAMINHAMENTO = { pergunta: "Preciso de encaminhamento ou de laudo para marcar?", resposta: "Não. Você pode agendar direto pelo WhatsApp. Se já tiver relatórios, exames ou laudos, leve no dia." };

export const IDADES = ["Até 2 anos", "2 a 4 anos", "5 a 7 anos", "8 a 12 anos", "Adolescente"];
