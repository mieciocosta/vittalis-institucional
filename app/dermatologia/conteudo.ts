import type { ConteudoLP } from "../_lp/tipos";
import { FOTO_EQUIPE, PERGUNTA_ONDE, PERGUNTA_PLANO, foto, passos } from "../_lp/comum";

// Dermatologia (02/12, pedido da direção). "Dermatologista" tem cerca de 590
// buscas por mês em São Luís (Planejador do Google). Atende todas as idades,
// por isso a página fala com a família toda, não só com a mãe. Regras do CFM
// (Resolução 2.336/2023): sem preço, sem promessa de resultado, sem antes e
// depois, sem superlativo e sem divulgar procedimento como garantido.

const MSG = "Olá! Vim pelo site da Vittalis e quero agendar uma consulta com a dermatologia.";

export const C: ConteudoLP = {
  slug: "dermatologia",
  nome: "Dermatologia",
  quem: "a dermatologista",
  botaoCurto: "Agendar consulta",
  botaoGrande: "Agendar pelo WhatsApp",
  mensagem: MSG,
  menu: [
    { id: "cuidados", rotulo: "O que a dermatologia cuida" },
    { id: "avaliacao", rotulo: "A consulta" },
    { id: "duvidas", rotulo: "Dúvidas" },
  ],
  capa: {
    selo: "✨ Dermatologista em São Luís · Jardim Renascença",
    antes: "Mancha, coceira, acne ou queda de cabelo",
    destaque: "merecem um olhar de especialista.",
    depois: "",
    resumo: "Consulta de dermatologia para bebês, crianças, adolescentes e adultos: dermatite, acne, manchas, pintas, alergias de pele, queda de cabelo e unhas. Diagnóstico com calma, explicação clara e plano de cuidado para a sua rotina.",
    nota: "A equipe responde e marca a consulta · Atendimento particular",
    selos: ["👶 Do bebê ao adulto", "🔍 Avaliação de pintas", "🧴 Rotina de cuidados"],
    foto: foto("dermatologia_01", 1200, 670, "Dermatologista da Vittalis examinando a pele de uma paciente no consultório"),
  },
  identifica: {
    rotulo: "Você se identifica?",
    titulo: ["Se você já tentou de tudo,", "talvez falte o diagnóstico certo"],
    itens: [
      "A coceira do seu filho não passa e atrapalha o sono da casa",
      "A acne voltou mesmo com os produtos da farmácia",
      "Apareceu uma pinta nova, ou uma antiga mudou de cor ou tamanho",
      "O cabelo está caindo mais do que o normal",
      "Manchas no rosto ou no corpo incomodam você",
      "Você não sabe quais produtos são bons para a sua pele",
    ],
    frase: "Muita coisa parecida na pele tem causas diferentes. Uma consulta bem feita evita gastar com produto que não resolve e cuida da pele com segurança.",
    botao: "Quero agendar",
    foto: foto("clinica_geral_02", 1200, 670, "Médica da Vittalis conversando com paciente no consultório"),
  },
  cuidados: {
    rotulo: "Dermatologia na Vittalis",
    titulo: ["O que a", "dermatologista cuida"],
    sub: "Pele, cabelos e unhas, em todas as idades.",
    comoRotulo: "Na consulta:",
    itens: [
      { icone: "👶", titulo: "Pele do bebê e da criança", sinais: ["Dermatite atópica", "Assaduras e brotoejas", "Manchas de nascença"], como: "Avaliação cuidadosa, orientação de banho e hidratação e tratamento seguro para a idade, junto com a pediatria." },
      { icone: "🧑", titulo: "Acne", sinais: ["Espinhas que não melhoram", "Marcas e manchas", "Acne na vida adulta"], como: "Investigação da causa e plano de tratamento e de cuidados diários para a sua pele." },
      { icone: "🔍", titulo: "Pintas e manchas", sinais: ["Pinta nova ou que mudou", "Manchas escuras (melasma)", "Manchas brancas"], como: "Exame das pintas e das manchas, orientação de proteção solar e acompanhamento." },
      { icone: "🌿", titulo: "Alergias e coceira", sinais: ["Urticária", "Dermatite de contato", "Coceira que não passa"], como: "Busca do que provoca a alergia e plano para aliviar e prevenir as crises." },
      { icone: "💇", titulo: "Cabelos e couro cabeludo", sinais: ["Queda de cabelo", "Caspa e coceira", "Falhas no cabelo"], como: "Avaliação do couro cabeludo e investigação da causa da queda." },
      { icone: "💅", titulo: "Unhas e micoses", sinais: ["Unha grossa ou amarelada", "Micose de pele", "Unha encravada"], como: "Diagnóstico e tratamento, com orientação para evitar que volte." },
    ],
  },
  avaliacao: {
    rotulo: "Consulta de dermatologia",
    titulo: ["Como é a", "consulta com a dermatologista"],
    itens: [
      { icone: "☕", titulo: "Escuta com calma", texto: "Quando começou, o que piora, o que você já usou e como é a sua rotina." },
      { icone: "🔍", titulo: "Exame da pele", texto: "Exame da região que incomoda e, quando indicado, das pintas e do restante da pele." },
      { icone: "📝", titulo: "Explicação clara", texto: "A dermatologista explica o que é, o que pode ter causado e quais são as opções de cuidado." },
      { icone: "🧭", titulo: "Plano de cuidado", texto: "Você sai com o tratamento e a rotina de cuidados combinados, e o retorno marcado se for preciso." },
    ],
    levar: ["Os produtos e remédios que você já usou (ou fotos deles)", "Exames recentes, se tiver", "Fotos de como estava a pele nos dias de crise"],
    botao: "Agendar a consulta",
    foto: foto("clinica_geral_01", 1200, 670, "Consultório da Vittalis Saúde"),
    legenda: "Consulta sem pressa, com tudo explicado.",
  },
  passos: passos("a dermatologista", "Consulta"),
  junto: {
    titulo: ["Toda a família", "cuidada no mesmo lugar"],
    texto: "Na Vittalis a dermatologia conversa com a pediatria, a nutrição e as outras áreas da clínica, com a sua autorização. Bebês, crianças e adultos atendidos no mesmo endereço.",
    foto: FOTO_EQUIPE,
    itens: [
      { slug: "pediatria", nome: "Pediatria", texto: "Acompanhamento das crianças." },
      { slug: "clinica-geral", nome: "Clínica Geral", texto: "Consulta para adultos." },
      { slug: "nutricao-adulta", nome: "Nutrição", texto: "Alimentação e pele." },
      { slug: "vacinacao", nome: "Vacinação", texto: "Vacinas para a família toda." },
    ],
  },
  buscas: {
    rotulo: "Dermatologista em São Luís – MA",
    titulo: ["Procurando", "dermatologista em São Luís?"],
    itens: [
      { busca: "Dermatologista em São Luís", resposta: "Dermatologia no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
      { busca: "Dermatologista infantil", resposta: "Consulta para bebês e crianças, com dermatite, manchas e alergias de pele." },
      { busca: "Dermatologista para acne", resposta: "Investigação da causa e plano de tratamento e de cuidados diários." },
      { busca: "Avaliação de pintas", resposta: "Exame das pintas e orientação de acompanhamento." },
      { busca: "Queda de cabelo", resposta: "Avaliação do couro cabeludo e investigação da causa." },
      { busca: "Dermatite atópica", resposta: "Plano de cuidado para aliviar a coceira e prevenir as crises." },
    ],
  },
  perguntas: {
    titulo: ["Dúvidas sobre a", "consulta de dermatologia"],
    itens: [
      { pergunta: "A dermatologista atende crianças e bebês?", resposta: "Sim. A dermatologia da Vittalis atende todas as idades, de bebês a idosos." },
      { pergunta: "Preciso de encaminhamento?", resposta: "Não. Você pode agendar a consulta direto pelo WhatsApp." },
      { pergunta: "Quando devo olhar uma pinta?", resposta: "Quando ela é nova, muda de cor, de tamanho ou de formato, coça ou sangra. Na dúvida, vale a consulta." },
      { pergunta: "A consulta já inclui o tratamento?", resposta: "Na consulta a dermatologista avalia, explica e indica o tratamento. Se for preciso algum procedimento, ela explica antes e a equipe informa tudo." },
      { pergunta: "Vocês fazem procedimentos estéticos?", resposta: "Pergunte pelo WhatsApp quais procedimentos estão disponíveis. A indicação é sempre feita na consulta, depois da avaliação." },
      PERGUNTA_PLANO,
      PERGUNTA_ONDE,
    ],
  },
  final: {
    titulo: "A sua pele conta muita coisa.",
    sub: "Vale ouvir com atenção.",
    texto: "Conte para a gente o que está incomodando. A equipe responde pelo WhatsApp, explica como funciona e marca a sua consulta com a dermatologista.",
    formTitulo: "Prefere que a gente chame você?",
    formBotao: "Quero agendar a consulta",
  },
  formulario: { legenda: "A consulta é para (opcional)", opcoes: ["Bebê", "Criança", "Adolescente", "Adulto"], frase: "A consulta é para: {x}." },
  seo: {
    titulo: "Dermatologista em São Luís - MA | Acne, Manchas, Pintas e Dermatite | Vittalis Saúde",
    descricao: "Dermatologista em São Luís (MA), no Jardim Renascença: consulta para bebês, crianças e adultos com acne, dermatite, manchas, pintas, alergias de pele, queda de cabelo e unhas. Agende pelo WhatsApp.",
    palavras: ["dermatologista São Luís", "dermatologia São Luís", "dermatologista infantil São Luís", "dermatologista acne", "dermatite atópica", "avaliação de pintas", "queda de cabelo", "melasma", "dermatologista Renascença"],
    especialidade: "Dermatology",
  },
};
