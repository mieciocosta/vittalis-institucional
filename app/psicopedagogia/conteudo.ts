import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, FOTO_MAE, LEVAR_BASE, PERGUNTA_ENCAMINHAMENTO, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Psicopedagogia (02/12, pedido da direção). "Psicopedagogo" tem cerca de 480
// buscas por mês em São Luís no Planejador do Google. Sem promessa de nota,
// de aprovação ou de resultado.

const BASE = "quero agendar uma avaliação com a psicopedagogia.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "psicopedagogia",
  nome: "Psicopedagogia",
  quem: "a psicopedagoga",
  botaoCurto: "Falar com a psicopedagoga",
  botaoGrande: "Chamar a psicopedagoga no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Sinais por fase" },
    { id: "cuidados", rotulo: "O que a psicopedagoga cuida" },
    { id: "avaliacao", rotulo: "A avaliação" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "📚 Psicopedagoga em São Luís · Jardim Renascença",
    antes: "Seu filho se esforça e mesmo assim",
    destaque: "a escola está difícil?",
    depois: "",
    resumo: "Psicopedagogia para dificuldade de leitura e escrita, matemática, atenção nos estudos e organização, inclusive com dislexia e TDAH. Avaliação que encontra o porquê da dificuldade, plano individual e conversa com a escola.",
    nota: "A equipe responde e marca a avaliação · Atendimento particular",
    selos: ["🔍 Entende o porquê", "🏫 Conversa com a escola", "🎲 Aprender com jogos"],
    foto: foto("psicopedagogia_01", 1200, 670, "Psicopedagoga da Vittalis fazendo atividade de leitura com uma criança"),
    baloes: ["a-be-cê", "2 + 3", "li sozinho!", "entendi!"],
  },
  identifica: {
    rotulo: "Mãe, a gente sabe como é",
    titulo: ["Se a hora da tarefa virou choro,", "o problema não é preguiça"],
    itens: [
      "Ele estuda, estuda e na prova esquece tudo",
      "Troca letras, lê devagar ou não entende o que leu",
      "A tarefa de casa leva horas e termina em briga",
      "A professora diz que ele é distraído ou que não acompanha a turma",
      "O reforço escolar não resolveu",
      "Ele já fala que é burro ou que não consegue",
    ],
    frase: "Quando a criança tem dificuldade para aprender, quase sempre existe um porquê. Encontrar esse porquê muda tudo: para ela, para você e para a escola.",
    botao: "Quero tirar minhas dúvidas",
    foto: FOTO_MAE,
  },
  fases: {
    rotulo: "Aprendizagem em cada fase",
    titulo: ["O que costuma acontecer", "na escola em cada fase"],
    sub: "Referências aproximadas: cada criança tem o seu tempo. Se o seu filho está longe disso, uma avaliação ajuda a entender o porquê.",
    atencaoRotulo: "Vale conversar com a psicopedagoga:",
    itens: [
      { idade: "4 a 5", unidade: "anos", espera: ["Reconhece cores e formas", "Conta até 10", "Reconhece o próprio nome"], atencao: "Dificuldade para memorizar letras, números ou seguir combinados da sala", rotulo: "Meu filho tem 4 a 5 anos", msg: msgCom(BASE, "Meu filho tem de 4 a 5 anos") },
      { idade: "6 a 7", unidade: "anos", espera: ["Começa a ler palavras", "Escreve frases simples", "Faz contas pequenas"], atencao: "Ainda não associa letras e sons ou troca muitas letras", rotulo: "Meu filho tem 6 a 7 anos", msg: msgCom(BASE, "Meu filho tem de 6 a 7 anos") },
      { idade: "8 a 10", unidade: "anos", espera: ["Lê textos com fluência", "Entende o que leu", "Resolve problemas de matemática"], atencao: "Lê devagar, não entende o texto ou trava em matemática", rotulo: "Meu filho tem 8 a 10 anos", msg: msgCom(BASE, "Meu filho tem de 8 a 10 anos") },
      { idade: "11+", unidade: "anos", espera: ["Estuda com mais autonomia", "Organiza a rotina de provas", "Escreve textos maiores"], atencao: "Notas caindo, desorganização ou ansiedade com a escola", rotulo: "Meu filho tem 11 anos ou mais", msg: msgCom(BASE, "Meu filho tem 11 anos ou mais") },
    ],
  },
  cuidados: {
    rotulo: "Psicopedagogia na Vittalis",
    titulo: ["O que a", "psicopedagoga cuida"],
    sub: "A psicopedagogia investiga como a criança aprende e trabalha o que está travando, não só o conteúdo da escola.",
    comoRotulo: "Como a psicopedagoga ajuda:",
    itens: [
      { icone: "📖", titulo: "Leitura e escrita", sinais: ["Troca letras parecidas", "Lê devagar e se cansa", "Não entende o que leu"], como: "Jogos e atividades que trabalham os sons das letras, a leitura e a compreensão, no ritmo da criança." },
      { icone: "🔢", titulo: "Matemática", sinais: ["Confunde números e sinais", "Não entende o problema", "Conta nos dedos por muito tempo"], como: "Materiais concretos e jogos para a criança entender a lógica, não só decorar." },
      { icone: "🎯", titulo: "Atenção nos estudos", sinais: ["Se distrai com tudo", "Não termina as tarefas", "Esquece o que estudou"], como: "Estratégias de atenção e de estudo, junto com a neuropsicologia quando há suspeita de TDAH." },
      { icone: "🗂️", titulo: "Organização e rotina", sinais: ["Perde material", "Esquece datas de prova", "Não sabe por onde começar"], como: "Rotina de estudos possível para a família, com ferramentas simples de organização." },
      { icone: "🔤", titulo: "Dislexia e outros transtornos", sinais: ["Dificuldade persistente na leitura", "Histórico na família", "Esforço grande sem resultado"], como: "Avaliação cuidadosa e intervenção específica, em contato com a escola para as adaptações necessárias." },
      { icone: "💛", titulo: "Autoestima com a escola", sinais: ["Diz que não consegue", "Evita fazer tarefa", "Chora antes da prova"], como: "Cada conquista é mostrada para a criança, para ela voltar a acreditar que consegue aprender." },
    ],
  },
  avaliacao: {
    rotulo: "Avaliação psicopedagógica",
    titulo: ["Como é a", "avaliação psicopedagógica"],
    itens: [
      { icone: "☕", titulo: "Conversa com a família", texto: "História da criança, escola, rotina de estudos e o que tem preocupado vocês." },
      { icone: "🎲", titulo: "Encontros com a criança", texto: "Com jogos, leitura, escrita e desafios, a psicopedagoga observa como ela aprende e onde trava." },
      { icone: "🏫", titulo: "Escuta da escola", texto: "Com a sua autorização, ela conversa com a professora para entender o dia a dia em sala." },
      { icone: "🧭", titulo: "Devolutiva com plano", texto: "Vocês recebem o que foi observado, o plano de intervenção e orientações para casa e para a escola." },
    ],
    levar: ["Cadernos e provas recentes", "Boletins", ...LEVAR_BASE],
    botao: "Agendar a avaliação",
    foto: foto("psicopedagogia_02", 1200, 670, "Psicopedagoga da Vittalis com jogos educativos em atendimento"),
    legenda: "Aprender pode voltar a ser leve.",
  },
  passos: passos("a psicopedagoga"),
  junto: {
    titulo: ["Se precisar de mais alguém,", "a equipe já está aqui"],
    texto: "A dificuldade na escola pode ter a ver com atenção, fala ou emoções. Na Vittalis a psicopedagoga conversa com os outros profissionais, com a sua autorização, e a família recebe um plano só.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "neuropsicologia", nome: "Neuropsicologia", texto: "Avaliação de atenção, memória e TDAH." },
      { slug: "fonoaudiologia", nome: "Fonoaudiologia", texto: "Troca de letras na fala e na escrita." },
      { slug: "psicologia-infantil", nome: "Psicologia Infantil", texto: "Ansiedade e autoestima." },
      { slug: "neuropediatria", nome: "Neuropediatria", texto: "Avaliação médica quando é preciso." },
      { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Coordenação e escrita." },
      { slug: "neurofeedback", nome: "Neurofeedback", texto: "Recurso complementar para a atenção." },
    ],
  },
  buscas: {
    rotulo: "Psicopedagogo em São Luís – MA",
    titulo: ["Procurando", "psicopedagoga em São Luís?"],
    itens: [
      { busca: "Psicopedagogo em São Luís", resposta: "Psicopedagogia no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Criança com dificuldade de aprendizagem", resposta: "Avaliação que encontra o porquê da dificuldade e plano individual." },
      { busca: "Dislexia", resposta: "Avaliação cuidadosa e intervenção na leitura e escrita, em contato com a escola." },
      { busca: "Criança com TDAH na escola", resposta: "Estratégias de estudo e atenção, junto com a neuropsicologia." },
      { busca: "Dificuldade em matemática", resposta: "Jogos e materiais concretos para entender a lógica, não só decorar." },
      { busca: "Avaliação psicopedagógica", resposta: "Encontros com a criança, conversa com a família e com a escola e devolutiva com plano." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas das mães sobre a", "psicopedagogia"],
    itens: [
      { pergunta: "Qual a diferença entre psicopedagogia e reforço escolar?", resposta: "O reforço repassa o conteúdo da escola. A psicopedagogia investiga como a criança aprende e trabalha o que está travando: atenção, memória, leitura, raciocínio e organização." },
      { pergunta: "A partir de que idade?", resposta: "A partir da educação infantil, quando há dificuldade para memorizar letras, números ou combinados, até a adolescência." },
      { pergunta: "Como é a avaliação psicopedagógica?", resposta: "São alguns encontros com a criança, com jogos e atividades, mais a conversa com a família e, se autorizado, com a escola. No fim, uma devolutiva com o plano." },
      { pergunta: "A psicopedagoga atende crianças com TDAH e dislexia?", resposta: "Sim. Ela trabalha as estratégias de aprendizagem, junto com a neuropsicologia e a fonoaudiologia da clínica." },
      PERGUNTA_ENCAMINHAMENTO,
      { pergunta: "Vocês conversam com a escola?", resposta: "Sim, com a autorização da família. Alinhar o que acontece em casa, na escola e no atendimento faz muita diferença." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Seu filho quer aprender.",
    sub: "Ele só precisa de um caminho que faça sentido para ele.",
    texto: "Conte para a gente o que está acontecendo na escola. A equipe responde pelo WhatsApp, explica como funciona e marca a avaliação psicopedagógica.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero conversar com a psicopedagoga",
  },
  formulario: { legenda: "Ano escolar (opcional)", opcoes: ["Educação infantil", "1º ao 3º ano", "4º e 5º ano", "6º ao 9º ano", "Ensino médio"], frase: "Meu filho está no {x}." },
  seo: {
    titulo: "Psicopedagogo em São Luís - MA | Dificuldade de Aprendizagem e Dislexia | Vittalis Saúde",
    descricao: "Psicopedagoga em São Luís (MA), no Jardim Renascença: avaliação psicopedagógica e intervenção para dificuldade de leitura, escrita, matemática, atenção, dislexia e TDAH, em contato com a escola. Agende pelo WhatsApp.",
    palavras: ["psicopedagogo São Luís", "psicopedagoga São Luís", "psicopedagogia", "avaliação psicopedagógica", "dificuldade de aprendizagem", "dislexia", "discalculia", "TDAH na escola", "criança com dificuldade na escola"],
    especialidade: "Psychiatric",
  },
};
