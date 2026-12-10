// ═══════════════════════════════════════════════════════════════
// REVISTA PLANO TERAPÊUTICO em forma de site (10/12, pedido do master:
// "agora vamos criar a revista digital sendo da terapias. Você já tem a
// revista aí em PDF"). Texto tirado da revista em PDF "Plano Terapêutico ·
// Um mundo de descobertas" (Terapia Casulo Vittalis), a mesma que a equipe
// manda pelo 📖 Revista Terapias e Consultas do VittaHub.
//
// Fora do Google (noindex), como a revista do Plano Vacinal: abre pelo
// link que a equipe de Terapias manda no WhatsApp.
// ═══════════════════════════════════════════════════════════════

export const HISTORIA_TER = [
  "A Vittalis Saúde nasceu em 2019 com o propósito de cuidar de vidas por meio da vacinação e, ao longo da sua trajetória, já acolheu e acompanhou milhares de famílias.",
  "Com o tempo, as próprias famílias que confiam em nosso atendimento passaram a pedir mais. E foi assim que expandimos o nosso cuidado para consultas médicas, acompanhamento multidisciplinar e terapias.",
  "Seguimos com o mesmo propósito que nos trouxe até aqui: acolher, orientar e caminhar juntos em cada etapa da vida.",
];

export const CASULO = {
  texto: "Um encontro terapêutico individualizado, acolhedor e estratégico, pensado para que a criança se sinta segura, compreendida e motivada a evoluir no seu próprio ritmo.",
  pilares: [
    { titulo: "Uma criança por vez", texto: "Cada atendimento acontece de forma exclusiva. Sem dividir a atenção com outras crianças, o profissional observa com profundidade, cria vínculo e adapta cada proposta às necessidades reais da criança, favorecendo avanços mais consistentes." },
    { titulo: "Por que uma hora?", texto: "Sessões de 1 hora permitem acolher, regular, brincar, avaliar e intervir com qualidade. Há tempo para desenvolver habilidades com propósito, respeitar o ritmo da criança e transformar pequenas conquistas em progresso concreto." },
  ],
};

export const NA_PRATICA = [
  { titulo: "Agendamento humanizado", texto: "Pelo WhatsApp, ouvimos a família, esclarecemos dúvidas e organizamos o melhor início." },
  { titulo: "Acolhimento presencial", texto: "Recepção carinhosa, cadastro e orientações iniciais da equipe e do profissional." },
  { titulo: "Anamnese e sessão terapêutica", texto: "A história da criança orienta o plano; depois, atividades são executadas conforme os objetivos." },
  { titulo: "Presente e foto especial", texto: "Ao fim da sessão, um mimo e um registro fotográfico, compartilhado no dia seguinte." },
  { titulo: "Continuidade e feedback", texto: "Resumo do atendimento, orientações, foto e agenda eletrônica aproximam a família." },
];

export const DIFERENCIAIS = [
  { icone: "⭐", titulo: "Acompanhamento individualizado", texto: "Um horário por criança, sem pressa e com escuta personalizada." },
  { icone: "📸", titulo: "Registro após cada sessão", texto: "Um presente especial e uma linda foto para celebrar o encontro." },
  { icone: "🎓", titulo: "Formatura de cada ciclo", texto: "Cada etapa concluída merece reconhecimento e celebração." },
  { icone: "📱", titulo: "Aplicativo e agenda eletrônica", texto: "A família acompanha orientações, registros e próximos encontros." },
  { icone: "🍎", titulo: "Lanche em cada sessão", texto: "Um menu infantil com opções pensadas com carinho para os pequenos." },
  { icone: "📝", titulo: "Resumo e feedback da sessão", texto: "Clareza sobre as atividades, observações e orientações do encontro." },
  { icone: "💛", titulo: "Carinho em cada detalhe", texto: "Da recepção à despedida, um cuidado que faz a criança se sentir única." },
];

export const SERVICOS_TER = [
  {
    area: "Terapias", icone: "💚", cor: "#14a3a8",
    itens: [
      ["Nutrição", "Seletividade alimentar"],
      ["Psicologia ABA", "Habilidades e comportamento"],
      ["Psicologia Clínica", "Acolhimento emocional"],
      ["Terapia Ocupacional", "Autonomia e integração sensorial"],
      ["Fisioterapia", "Movimento e funcionalidade"],
      ["Psicomotricidade", "Corpo, equilíbrio e coordenação"],
      ["Musicalização", "Expressão e criatividade"],
    ],
  },
  {
    area: "Consultas Médicas", icone: "🩺", cor: "#2b8fd6",
    itens: [
      ["Neuropediatra", "Desenvolvimento, sono e aprendizagem"],
      ["Pediatra", "Crescimento e saúde infantil"],
      ["Clínico Geral", "Cuidado integral e avaliação clínica"],
      ["Dermatologista", "Saúde da pele, cabelo e unhas"],
      ["Alergista", "Avaliação e controle das alergias"],
    ],
  },
  {
    area: "Consultas Multidisciplinares", icone: "👥", cor: "#8b5cf6",
    itens: [
      ["Nutricionista", "Hábitos e alimentação personalizada"],
      ["Fonoaudiologia", "Fala, linguagem e comunicação"],
      ["Neuropsicologia", "Atenção, memória e cognição"],
      ["Psicopedagogia", "Aprendizagem e vida escolar"],
      ["Psicologia", "Apoio emocional e comportamental"],
    ],
  },
  {
    area: "Vacinação", icone: "💉", cor: "#e2589a",
    itens: [
      ["Vacinas infantis", "Proteção durante o desenvolvimento"],
      ["Vacinas do adulto", "Prevenção em todas as idades"],
      ["Vacinas especiais", "Cuidados para grupos de risco"],
      ["Clínica ou domicílio", "Praticidade para cada família"],
      ["Orientação vacinal", "Calendário vacinal individualizado"],
    ],
  },
] as const;

export const CONQUISTAS_TEXTO = {
  titulo: "Cada passo vivido com carinho se transforma em uma lembrança especial.",
  texto: "Será uma alegria acolher o seu pequeno e celebrar, junto da sua família, cada nova conquista.",
};

/**
 * Planos terapêuticos com valor. Vazio enquanto a direção não passar os planos e os
 * valores (a revista em PDF não tem preço): sem plano, a seção mostra o convite para
 * montar o plano com a equipe de Terapias no WhatsApp.
 */
export type PlanoTer = { id: string; nome: string; detalhe: string; de?: number; avista: number; credito: number; parcelas: number; itens: string[]; destaque?: boolean };
export const PLANOS_TER: PlanoTer[] = [];

export const FAQ_TER = [
  { p: "Como começa o Plano Terapêutico?", r: "Pelo WhatsApp: a equipe ouve a família, tira as dúvidas e marca o primeiro encontro. Na primeira sessão, a anamnese com a história da criança orienta o plano e os objetivos." },
  { p: "Quanto tempo dura cada sessão?", r: "Uma hora, com uma criança por vez. Há tempo para acolher, regular, brincar, avaliar e intervir com qualidade, no ritmo da criança." },
  { p: "A família recebe retorno das sessões?", r: "Sim. Depois de cada encontro a família recebe o resumo do atendimento, as orientações e a foto, e acompanha os próximos encontros pela agenda eletrônica." },
  { p: "Atendem crianças e adultos?", r: "Sim. Todos os nossos serviços são destinados ao público infantil e adulto." },
  { p: "Onde fica a clínica?", r: "Na Av. Coronel Colares Moreira, nº 3, Salas 36/37, Jardim Renascença, em São Luís." },
];
