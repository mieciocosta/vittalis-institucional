import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, FOTO_MAE, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Nutrição Infantil e seletividade alimentar (02/12, pedido da direção).
// "Nutricionista" tem cerca de 390 buscas por mês em São Luís (Planejador do
// Google). Mantém o foco de 10/11 na seletividade alimentar, a queixa que mais
// traz as famílias. Regras do CFN: sem promessa de resultado, sem dieta
// milagrosa e sem antes e depois.

const BASE = "quero agendar uma consulta com a nutricionista infantil.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "nutricao-infantil",
  nome: "Nutrição Infantil",
  quem: "a nutricionista infantil",
  botaoCurto: "Falar com a nutricionista",
  botaoGrande: "Chamar a nutricionista no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Alimentação por idade" },
    { id: "cuidados", rotulo: "O que a nutri cuida" },
    { id: "avaliacao", rotulo: "A consulta" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "🥦 Nutricionista infantil em São Luís · Jardim Renascença",
    antes: "Seu filho come sempre as mesmas coisas?",
    destaque: "A hora de comer pode voltar a ser leve.",
    depois: "",
    resumo: "Nutricionista infantil para seletividade alimentar, introdução alimentar, ganho ou excesso de peso e alimentação no autismo e no TDAH. Plano de pequenos passos, sem forçar e sem briga, com fono e terapia ocupacional no mesmo endereço.",
    nota: "A equipe responde e marca a consulta · Atendimento particular",
    selos: ["🍓 Sem forçar a criança", "👩‍👦 Plano para a família", "🧩 Experiência com seletividade no autismo"],
    foto: foto("n_nutricao_infantil", 1536, 1024, "Nutricionista da Vittalis mostrando frutas coloridas para uma criança"),
    baloes: ["provei!", "gostei!", "mais um!", "hum!"],
  },
  identifica: {
    rotulo: "Mãe, a gente sabe como é",
    titulo: ["Se a refeição virou briga,", "você não está sozinha"],
    itens: [
      "Ele aceita poucos alimentos, e sempre os mesmos",
      "Recusa tudo que é verde, misturado ou de textura diferente",
      "Tem ânsia ou engasga quando prova algo novo",
      "Você tem medo de faltar nutriente para ele crescer",
      "Já tentou de tudo: esconder, insistir, negociar, deixar de castigo",
      "A família inteira chega cansada na hora de comer",
    ],
    frase: "Seletividade não é manha. E forçar costuma piorar. Com pequenos passos e sem pressão, a criança vai conhecendo novos alimentos no tempo dela.",
    botao: "Quero tirar minhas dúvidas",
    foto: FOTO_MAE,
  },
  fases: {
    rotulo: "Alimentação em cada fase",
    titulo: ["O que costuma acontecer", "à mesa em cada idade"],
    sub: "Referências aproximadas: toda criança tem fases de recusa. O sinal de atenção é quando o cardápio fica pequeno demais ou a refeição vira sofrimento.",
    atencaoRotulo: "Vale conversar com a nutri:",
    itens: [
      { idade: "6 a 12", unidade: "meses", espera: ["Começa a introdução alimentar", "Experimenta texturas novas", "Leva comida à boca"], atencao: "Recusa quase tudo, engasga muito ou não aceita pedaços", rotulo: "Meu bebê tem 6 a 12 meses", msg: msgCom(BASE, "Meu bebê tem de 6 a 12 meses") },
      { idade: "1 a 3", unidade: "anos", espera: ["Come a comida da família", "Tem dias de comer menos", "Recusa alguns alimentos"], atencao: "Aceita menos de 15 alimentos ou deixou de comer grupos inteiros", rotulo: "Meu filho tem 1 a 3 anos", msg: msgCom(BASE, "Meu filho tem de 1 a 3 anos") },
      { idade: "4 a 7", unidade: "anos", espera: ["Prova alimentos novos aos poucos", "Come com a família", "Tem preferências"], atencao: "Só aceita marcas ou texturas específicas e a refeição gera choro", rotulo: "Meu filho tem 4 a 7 anos", msg: msgCom(BASE, "Meu filho tem de 4 a 7 anos") },
      { idade: "8+", unidade: "anos", espera: ["Come de forma variada", "Leva lanche para a escola", "Entende escolhas saudáveis"], atencao: "Excesso ou falta de peso, muito ultraprocessado ou recusa de grupos", rotulo: "Meu filho tem 8 anos ou mais", msg: msgCom(BASE, "Meu filho tem 8 anos ou mais") },
    ],
  },
  cuidados: {
    rotulo: "Nutrição infantil na Vittalis",
    titulo: ["O que a", "nutricionista infantil cuida"],
    sub: "Crescimento, alimentação e a relação da criança com a comida.",
    comoRotulo: "Como a nutri ajuda:",
    itens: [
      { icone: "🥦", titulo: "Seletividade alimentar", sinais: ["Cardápio muito pequeno", "Recusa grupos inteiros", "Só aceita marcas ou texturas"], como: "Mapa dos alimentos aceitos e plano de pequenos passos para ampliar o cardápio, sem forçar." },
      { icone: "🧩", titulo: "Autismo (TEA) e TDAH", sinais: ["Sensibilidade a texturas e cheiros", "Rotina rígida na refeição", "Alimentação desorganizada"], como: "Estratégias adaptadas, junto com a terapia ocupacional e a fono da clínica." },
      { icone: "🥄", titulo: "Introdução alimentar", sinais: ["Dúvida de como começar", "Bebê que recusa", "Medo de engasgo"], como: "Orientação passo a passo para a introdução, respeitando a família e a idade do bebê." },
      { icone: "📏", titulo: "Peso e crescimento", sinais: ["Baixo peso", "Sobrepeso", "Crescimento abaixo do esperado"], como: "Avaliação do crescimento e plano alimentar possível para a rotina da família." },
      { icone: "🍎", titulo: "Lancheira e rotina", sinais: ["Muito ultraprocessado", "Pula refeições", "Come vendo tela"], como: "Ideias práticas de lanches e refeições e combinados simples para a família." },
      { icone: "🌿", titulo: "Alergias e intolerâncias", sinais: ["Alergia à proteína do leite", "Intolerância à lactose", "Restrições indicadas pelo médico"], como: "Cardápio seguro e variado, para não faltar nutriente com a restrição." },
    ],
  },
  avaliacao: {
    rotulo: "Consulta de nutrição infantil",
    titulo: ["Como é a", "consulta com a nutricionista"],
    itens: [
      { icone: "☕", titulo: "Conversa com a família", texto: "Rotina, o que ele come, o que recusa e como é a hora da refeição. Sem julgamento." },
      { icone: "📏", titulo: "Avaliação do crescimento", texto: "Peso, altura e a curva de crescimento da criança." },
      { icone: "🗺️", titulo: "Mapa dos alimentos", texto: "O que ele já aceita se torna a ponte para os próximos alimentos." },
      { icone: "🧭", titulo: "Plano para casa", texto: "Combinados simples e possíveis, e retornos para ajustar e comemorar cada novo alimento." },
    ],
    levar: ["A Caderneta da Criança", "Uma lista do que ele come numa semana", "Exames de sangue recentes, se tiver"],
    botao: "Agendar a consulta",
    foto: foto("nutricao_infantil_v2_01", 896, 1200, "Prato colorido preparado para criança na consulta de nutrição infantil"),
    legenda: "Comer pode ser descoberta, não briga.",
  },
  passos: passos("a nutricionista", "Consulta"),
  junto: {
    titulo: ["Se precisar de mais alguém,", "a equipe já está aqui"],
    texto: "A seletividade muitas vezes envolve sensibilidade, mastigação ou comportamento. Na Vittalis a nutricionista conversa com a T.O., a fono e a pediatria, com a sua autorização.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Aceitação sensorial dos alimentos." },
      { slug: "fonoaudiologia", nome: "Fonoaudiologia", texto: "Mastigação e deglutição." },
      { slug: "pediatria", nome: "Pediatria", texto: "Crescimento e saúde." },
      { slug: "psicologia-aba", nome: "Psicologia ABA", texto: "Rotina e comportamento no autismo." },
    ],
  },
  buscas: {
    rotulo: "Nutricionista infantil em São Luís – MA",
    titulo: ["Procurando", "nutricionista infantil em São Luís?"],
    itens: [
      { busca: "Nutricionista infantil em São Luís", resposta: "Nutrição infantil no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Seletividade alimentar", resposta: "Plano de pequenos passos para ampliar o cardápio, sem forçar." },
      { busca: "Criança que não come", resposta: "Avaliação da alimentação e do crescimento e orientação para a família." },
      { busca: "Seletividade no autismo", resposta: "Estratégias adaptadas, junto com a terapia ocupacional e a fono." },
      { busca: "Introdução alimentar", resposta: "Orientação passo a passo para começar com segurança." },
      { busca: "Nutricionista para criança acima do peso", resposta: "Plano alimentar possível para a família, sem dieta radical." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas das mães sobre a", "nutrição infantil"],
    itens: [
      { pergunta: "Meu filho é muito seletivo. A nutricionista pode ajudar?", resposta: "Sim. A nutricionista trabalha com estratégias graduais e respeitosas para a criança ir aceitando novos alimentos, sem forçar e sem transformar a refeição em briga." },
      { pergunta: "Quando a seletividade preocupa?", resposta: "Quando a criança aceita poucos alimentos, recusa grupos inteiros, tem dificuldade para ganhar peso ou a hora da refeição gera sofrimento para todos." },
      { pergunta: "Seletividade é comum no autismo?", resposta: "É bem comum. Muitas crianças com TEA têm sensibilidade a texturas, cores e cheiros. Nesses casos a nutricionista trabalha junto com a terapia ocupacional e a fono." },
      { pergunta: "A partir de que idade?", resposta: "Desde a introdução alimentar, por volta dos 6 meses, até a adolescência." },
      { pergunta: "Preciso de encaminhamento?", resposta: "Não. Você pode agendar direto pelo WhatsApp." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Cada alimento novo é uma conquista.",
    sub: "E a gente comemora junto.",
    texto: "Conte para a gente como está a alimentação do seu filho. A equipe responde pelo WhatsApp, explica como funciona e marca a consulta com a nutricionista.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero conversar com a nutricionista",
  },
  formulario: { legenda: "Idade do seu filho (opcional)", opcoes: ["Até 1 ano", "1 a 3 anos", "4 a 7 anos", "8 anos ou mais"], frase: "Meu filho tem {x}." },
  seo: {
    titulo: "Nutricionista Infantil em São Luís - MA | Seletividade Alimentar | Vittalis Saúde",
    descricao: "Nutricionista infantil em São Luís (MA), no Jardim Renascença: seletividade alimentar, introdução alimentar, peso e crescimento, inclusive no autismo (TEA) e TDAH, sem forçar a criança. Agende pelo WhatsApp.",
    palavras: ["nutricionista São Luís", "nutricionista infantil São Luís", "seletividade alimentar", "seletividade alimentar autismo", "criança que não come", "introdução alimentar", "nutrição infantil", "nutricionista Renascença"],
    especialidade: "DietNutrition",
  },
};
