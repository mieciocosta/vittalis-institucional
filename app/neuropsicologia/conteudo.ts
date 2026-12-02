import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, FOTO_MAE, IDADES, LEVAR_BASE, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, msgCom, passos } from "../_lp/comum";

// Avaliação Neuropsicológica e TDAH (02/12, pedido da direção). "TDAH" tem
// cerca de 1.600 buscas por mês em São Luís e "avaliação neuropsicológica"
// mais "neuropsicólogo", cerca de 300 (Planejador do Google). Regras do CFP:
// a avaliação investiga; o diagnóstico é do conjunto da equipe e do médico.
// Sem promessa de laudo pronto ou de resultado.

const BASE = "quero agendar uma avaliação neuropsicológica.";
const MSG = `Olá! Vim pelo site da Vittalis e ${BASE}`;

export const C: ConteudoLP = {
  slug: "neuropsicologia",
  nome: "Avaliação Neuropsicológica",
  quem: "a neuropsicóloga",
  botaoCurto: "Falar com a neuropsicóloga",
  botaoGrande: "Chamar a neuropsicóloga no WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "sinais", rotulo: "Sinais por idade" },
    { id: "cuidados", rotulo: "O que investigamos" },
    { id: "avaliacao", rotulo: "Como é a avaliação" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "🔬 Avaliação neuropsicológica em São Luís · Jardim Renascença",
    antes: "Será que é TDAH?",
    destaque: "A avaliação neuropsicológica",
    depois: "ajuda a entender o que está acontecendo.",
    resumo: "Avaliação de atenção, memória, impulsividade, aprendizagem e funções executivas para crianças, adolescentes e adultos, com testes validados e relatório para a família, a escola e o médico. Suspeita de TDAH, autismo (TEA) ou dificuldade escolar.",
    nota: "A equipe responde e marca a avaliação · Atendimento particular",
    selos: ["🧪 Testes validados", "📄 Relatório detalhado", "🤝 Devolutiva com a família"],
    foto: foto("n_neuropsicologia", 1536, 1024, "Neuropsicóloga da Vittalis aplicando atividade de avaliação com uma criança"),
  },
  identifica: {
    rotulo: "Você não está exagerando",
    titulo: ["Se você já se perguntou", "\"será que é TDAH?\""],
    itens: [
      "Ele não para quieto, interrompe todo mundo e não consegue esperar a vez",
      "Começa várias coisas e não termina nenhuma",
      "Esquece recados, perde objetos e parece sempre no mundo da lua",
      "A professora diz que ele é inteligente, mas não rende",
      "Você leu sobre TDAH ou autismo e ficou com dúvida",
      "O médico pediu uma avaliação neuropsicológica",
    ],
    frase: "Distração e agitação podem ter várias causas: TDAH, ansiedade, sono, dificuldade de aprendizagem ou só a fase. A avaliação existe para trocar o \"será?\" por respostas.",
    botao: "Quero tirar minhas dúvidas",
    foto: FOTO_MAE,
  },
  fases: {
    rotulo: "Atenção em cada fase",
    titulo: ["Quando a desatenção", "merece uma avaliação"],
    sub: "Toda criança se distrai às vezes. O sinal de alerta é quando a dificuldade é frequente, aparece em casa e na escola e atrapalha o dia a dia.",
    atencaoRotulo: "Vale conversar com a neuropsicóloga:",
    itens: [
      { idade: "4 a 6", unidade: "anos", espera: ["Brinca de uma coisa por alguns minutos", "Segue combinados simples", "Espera a vez com ajuda"], atencao: "Agitação muito acima dos colegas, acidentes frequentes ou dificuldade grande de seguir regras", rotulo: "Meu filho tem 4 a 6 anos", msg: msgCom(BASE, "Meu filho tem de 4 a 6 anos") },
      { idade: "7 a 10", unidade: "anos", espera: ["Faz a tarefa com pouca ajuda", "Presta atenção na aula", "Lembra do que precisa levar"], atencao: "Não termina tarefas, esquece tudo e a escola reclama de atenção ou comportamento", rotulo: "Meu filho tem 7 a 10 anos", msg: msgCom(BASE, "Meu filho tem de 7 a 10 anos") },
      { idade: "11 a 17", unidade: "anos", espera: ["Organiza os estudos", "Planeja as provas", "Controla impulsos na maior parte do tempo"], atencao: "Notas caindo, desorganização, impulsividade ou baixa autoestima", rotulo: "Meu filho é adolescente", msg: msgCom(BASE, "Meu filho é adolescente") },
      { idade: "Adulto", unidade: "", espera: ["Mantém compromissos", "Conclui projetos", "Lida com várias tarefas"], atencao: "Desatenção e desorganização desde a infância, que atrapalham o trabalho ou os estudos", rotulo: "A avaliação é para mim (adulto)", msg: "Olá! Vim pelo site da Vittalis e quero agendar uma avaliação neuropsicológica para mim (adulto)." },
    ],
  },
  cuidados: {
    rotulo: "Avaliação neuropsicológica na Vittalis",
    titulo: ["O que a", "avaliação investiga"],
    sub: "A neuropsicologia avalia como o cérebro funciona no dia a dia: atenção, memória, linguagem, raciocínio e comportamento.",
    comoRotulo: "Como a avaliação ajuda:",
    itens: [
      { icone: "🎯", titulo: "Suspeita de TDAH", sinais: ["Desatenção frequente", "Agitação e impulsividade", "Dificuldade de esperar"], como: "Testes de atenção e de controle de impulsos, escalas com família e escola, e relatório para o médico fechar o diagnóstico." },
      { icone: "🧩", titulo: "Suspeita de autismo (TEA)", sinais: ["Pouca interação", "Interesses muito restritos", "Dificuldade com mudanças"], como: "Avaliação do desenvolvimento, da comunicação e do comportamento, junto com a neuropediatria e a equipe de terapias." },
      { icone: "📚", titulo: "Dificuldade de aprendizagem", sinais: ["Esforço grande sem resultado", "Troca de letras persistente", "Trava em matemática"], como: "Investiga memória, linguagem e raciocínio para entender por que a criança não aprende como esperado." },
      { icone: "🧠", titulo: "Memória e funções executivas", sinais: ["Esquece o que acabou de ouvir", "Não consegue planejar", "Desorganização"], como: "Mostra os pontos fortes e as dificuldades, com orientações práticas para casa, escola e trabalho." },
      { icone: "🏫", titulo: "Orientação para a escola", sinais: ["A escola pediu um laudo", "Precisa de adaptação de prova", "Professora sem orientação"], como: "O relatório traz recomendações que a escola pode usar para apoiar a criança." },
      { icone: "🧑", titulo: "Adultos", sinais: ["TDAH na vida adulta", "Queixas de memória", "Desatenção no trabalho"], como: "Avaliação para adultos com o mesmo cuidado, relatório e devolutiva." },
    ],
  },
  avaliacao: {
    rotulo: "Como funciona",
    titulo: ["Como é a", "avaliação neuropsicológica"],
    itens: [
      { icone: "☕", titulo: "Entrevista inicial", texto: "Conversa com a família sobre a história, a gestação, o desenvolvimento, a escola e o que tem preocupado." },
      { icone: "🧪", titulo: "Sessões de testes", texto: "Em geral de 4 a 6 encontros, com testes e atividades adequados à idade. Para a criança, parece jogo." },
      { icone: "🏫", titulo: "Escuta da escola", texto: "Com sua autorização, questionários e conversa com a professora completam o quadro." },
      { icone: "📄", titulo: "Devolutiva e relatório", texto: "Encontro para explicar os resultados com calma e entregar o relatório com as recomendações." },
    ],
    levar: ["Boletins e cadernos recentes", ...LEVAR_BASE, "Óculos, se ele usa (a avaliação precisa dele enxergando bem)"],
    botao: "Agendar a avaliação",
    foto: foto("neuropsicologia_01", 1200, 670, "Neuropsicóloga da Vittalis em sessão de avaliação"),
    legenda: "Testes que, para a criança, parecem jogos.",
  },
  passos: passos("a neuropsicóloga", "Entrevista"),
  junto: {
    titulo: ["Depois da avaliação,", "o cuidado continua aqui"],
    texto: "Com o resultado em mãos, a família não precisa sair procurando profissionais. Na Vittalis a neuropsicóloga conversa com a equipe, com a sua autorização, e o plano já começa no mesmo endereço.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "neuropediatria", nome: "Neuropediatria", texto: "Avaliação médica e diagnóstico." },
      { slug: "psicopedagogia", nome: "Psicopedagogia", texto: "Estratégias de aprendizagem." },
      { slug: "psicologia-infantil", nome: "Psicologia Infantil", texto: "Emoções e comportamento." },
      { slug: "psicologia-aba", nome: "Psicologia ABA", texto: "Intervenção no autismo." },
      { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Organização, rotina e regulação." },
      { slug: "neurofeedback", nome: "Neurofeedback", texto: "Recurso complementar para a atenção." },
    ],
  },
  buscas: {
    rotulo: "Neuropsicólogo em São Luís – MA",
    titulo: ["Procurando", "avaliação neuropsicológica em São Luís?"],
    itens: [
      { busca: "Avaliação de TDAH em São Luís", resposta: "Avaliação de atenção e impulsividade com testes, escalas e relatório para o médico." },
      { busca: "Neuropsicólogo em São Luís", resposta: "Neuropsicologia no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Teste de TDAH", resposta: "Não existe um teste único: a avaliação junta vários testes, a história e a escuta da escola." },
      { busca: "Avaliação para autismo", resposta: "Avaliação do desenvolvimento e do comportamento, junto com a neuropediatria." },
      { busca: "Laudo para a escola", resposta: "Relatório com resultados e recomendações que a escola pode usar." },
      { busca: "TDAH em adulto", resposta: "Avaliação neuropsicológica para adultos, com devolutiva e relatório." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas sobre a", "avaliação neuropsicológica"],
    itens: [
      { pergunta: "A avaliação neuropsicológica diagnostica TDAH?", resposta: "Ela investiga atenção, impulsividade e outras funções e traz um relatório detalhado. O diagnóstico de TDAH é clínico, feito pelo médico, que usa a avaliação como uma das bases." },
      { pergunta: "Quanto tempo dura?", resposta: "Em geral de 4 a 6 sessões de cerca de 50 minutos, mais a entrevista inicial e a devolutiva. Pode variar com a idade e a necessidade." },
      { pergunta: "A partir de que idade pode fazer?", resposta: "A partir dos 4 anos, com testes adequados para cada idade. Também atendemos adolescentes e adultos." },
      { pergunta: "O relatório serve para a escola?", resposta: "Sim. O relatório traz os resultados e recomendações que podem orientar a escola e outros profissionais." },
      { pergunta: "Preciso de encaminhamento médico?", resposta: "Não é obrigatório. Muitas famílias procuram por conta própria; se o médico pediu, leve o pedido no dia." },
      { pergunta: "Meu filho vai ficar cansado ou nervoso?", resposta: "As sessões são feitas com pausas e no ritmo da criança. A maioria acha as atividades parecidas com jogos." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "Trocar o \"será?\" por respostas",
    sub: "é o primeiro passo para ajudar de verdade.",
    texto: "Conte para a gente o que você tem percebido. A equipe responde pelo WhatsApp, explica como funciona e marca a avaliação neuropsicológica.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero agendar a avaliação",
  },
  formulario: { legenda: "Para quem é a avaliação? (opcional)", opcoes: [...IDADES.slice(1), "Adulto"], frase: "A avaliação é para: {x}." },
  seo: {
    titulo: "Avaliação Neuropsicológica e TDAH em São Luís - MA | Neuropsicólogo | Vittalis Saúde",
    descricao: "Avaliação neuropsicológica em São Luís (MA), no Jardim Renascença: investigação de TDAH, autismo (TEA), memória e dificuldade de aprendizagem em crianças, adolescentes e adultos, com relatório e devolutiva. Agende pelo WhatsApp.",
    palavras: ["TDAH São Luís", "avaliação TDAH", "teste TDAH", "avaliação neuropsicológica São Luís", "neuropsicólogo São Luís", "neuropsicóloga infantil", "avaliação para autismo", "TDAH adulto", "laudo TDAH escola"],
    especialidade: "Neurologic",
  },
};
