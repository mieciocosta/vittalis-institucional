// Conteúdo da landing de Fonoaudiologia Infantil (29/11, pedido da direção:
// "landing pages para o Google que encham a agenda das terapeutas", com
// conexão emocional com as mães). Destino dos anúncios de Fono do Google.
//
// Regras (CFFa/CRFa, CFM e política de anúncios de saúde do Google): sem
// preço, sem promessa de resultado ou de "cura", sem superlativo, sem antes e
// depois e sem depoimento inventado. As avaliações mostradas são as REAIS do
// Google (app/pediatria/conteudo.ts), sobre a clínica.
//
// Palavras-chave (o que as famílias de São Luís pesquisam): fonoaudiólogo
// infantil São Luís, fonoaudióloga infantil, fonoaudiologia infantil, fono
// infantil, atraso na fala, criança que não fala, troca de letras, gagueira
// infantil, avaliação fonoaudiológica, fono para autismo, terapia da fala.

export const SLUG = "fonoaudiologia";
export const NOME = "Fonoaudiologia";

export const MENSAGEM_GERAL = "Olá! Vim pelo site da Vittalis e gostaria de agendar uma avaliação com a fonoaudiologia infantil.";

export const FOTOS = {
  capa: "/images/otim/n_fonoaudiologia.webp",
  capaAlt: "Fonoaudióloga da Vittalis brincando com um menino com cartões e espelho, no consultório infantil",
  mae: "/images/otim/vac_mae_bebe.webp",
  maeAlt: "Mãe abraçando o bebê no colo, olhando para ele com carinho",
  sessao: "/images/otim/atendimento_multidisciplinar_logo.webp",
  sessaoAlt: "Fonoaudióloga em sessão com criança usando brinquedos coloridos",
  equipe: "/images/otim/n_desenvolvimento_infantil.webp",
  equipeAlt: "Profissional da Vittalis montando blocos com uma criança na sala de terapias",
};

/** Balõezinhos de fala que flutuam na foto da capa. */
export const BALOES = ["mamã!", "água", "de novo!", "olha!"];

/** "Você se identifica?": o que a mãe sente (sem diagnóstico, sem susto). */
export const SENTIMENTOS = [
  "Escuta que “cada criança tem seu tempo”, mas a dúvida não vai embora",
  "Compara sem querer com o priminho ou com o coleguinha da escola",
  "Só você entende o que ele quer dizer, e os outros perguntam “o que ele falou?”",
  "Ele aponta, puxa sua mão ou chora porque não consegue explicar",
  "A escola mandou um recado sobre a fala ou a troca de letras",
  "Você procura na internet de madrugada e fica ainda mais preocupada",
];

/** Marcos aproximados da fala, com o toque que abre o WhatsApp já com a idade. */
export type Fase = { idade: string; unidade: string; espera: string[]; atencao: string; msg: string; rotulo: string };

const msgIdade = (quem: string) => `Olá! Vim pelo site da Vittalis. ${quem} e quero agendar uma avaliação com a fonoaudiologia infantil.`;

export const FASES: Fase[] = [
  {
    idade: "Até 1", unidade: "ano", rotulo: "Meu bebê tem até 1 ano",
    espera: ["Balbucia (“bababa”, “dadada”)", "Vira a cabeça quando ouve a sua voz", "Aponta e dá tchau perto de 1 ano"],
    atencao: "Não reage a sons ou quase não balbucia",
    msg: msgIdade("Meu bebê tem até 1 ano"),
  },
  {
    idade: "1 a 2", unidade: "anos", rotulo: "Meu filho tem de 1 a 2 anos",
    espera: ["Primeiras palavras (mamã, papá, água)", "Entende pedidos simples", "Começa a juntar duas palavras perto dos 2 anos"],
    atencao: "Aos 18 meses ainda não fala nenhuma palavra",
    msg: msgIdade("Meu filho tem entre 1 e 2 anos"),
  },
  {
    idade: "2 a 3", unidade: "anos", rotulo: "Meu filho tem de 2 a 3 anos",
    espera: ["Frases curtas (“quero água”, “cadê o papai”)", "Vocabulário cresce a cada semana", "Pessoas da família entendem quase tudo"],
    atencao: "Aos 2 anos fala poucas palavras ou não junta duas",
    msg: msgIdade("Meu filho tem entre 2 e 3 anos"),
  },
  {
    idade: "3 a 5", unidade: "anos", rotulo: "Meu filho tem de 3 a 5 anos",
    espera: ["Conta o que aconteceu no dia", "Faz perguntas o tempo todo", "Pessoas de fora entendem o que ele diz"],
    atencao: "Troca muitos sons, gagueja com sofrimento ou não é entendido",
    msg: msgIdade("Meu filho tem entre 3 e 5 anos"),
  },
  {
    idade: "6+", unidade: "anos", rotulo: "Meu filho tem 6 anos ou mais",
    espera: ["Conta histórias com começo, meio e fim", "Começa a ler e a escrever", "Fala com clareza na escola"],
    atencao: "Troca letras ao ler ou escrever, ou a escola percebeu dificuldade",
    msg: msgIdade("Meu filho tem 6 anos ou mais"),
  },
];

/** O que a fono infantil cuida, com os sinais e como ajuda (sem promessa). */
export const CUIDADOS = [
  {
    icone: "🗣️", titulo: "Atraso na fala e na linguagem",
    sinais: ["Fala poucas palavras para a idade", "Não forma frases", "Entende, mas não consegue se expressar"],
    como: "A fono avalia como a criança entende e se expressa e estimula a fala brincando, com orientação para a família continuar em casa.",
  },
  {
    icone: "🔤", titulo: "Troca de letras e sons",
    sinais: ["Fala “tasa” no lugar de “casa”", "Omite sons (“pato” vira “ato”)", "Pessoas de fora não entendem"],
    como: "Atividades com jogos, espelho e figuras ajudam a criança a perceber e produzir os sons da fala.",
  },
  {
    icone: "🧩", titulo: "Comunicação no autismo (TEA)",
    sinais: ["Pouca intenção de se comunicar", "Repete frases prontas", "Prefere apontar ou puxar a mão"],
    como: "A fono trabalha a vontade de comunicar e, quando necessário, outras formas de a criança se expressar, junto com a ABA da clínica.",
  },
  {
    icone: "💬", titulo: "Gagueira infantil",
    sinais: ["Repete sílabas (“ma-ma-mamãe”)", "Trava no começo das palavras", "Evita falar ou fica tensa ao falar"],
    como: "A fono avalia o que é próprio da idade e orienta a criança e a família a deixar a fala mais leve, sem pressão.",
  },
  {
    icone: "🍼", titulo: "Amamentação, mastigação e respiração",
    sinais: ["Dificuldade para mamar ou mastigar", "Respira pela boca", "Baba muito ou engasga com frequência"],
    como: "Na motricidade orofacial a fono trabalha lábios, língua e bochechas, que servem para comer, respirar e falar.",
  },
  {
    icone: "📚", titulo: "Leitura e escrita",
    sinais: ["Troca letras parecidas (p/b, t/d, f/v)", "Lê devagar e se cansa", "Dificuldade para escrever o que pensa"],
    como: "A fono trabalha a consciência dos sons e a linguagem escrita, em contato com a escola quando a família autoriza.",
  },
];

/** Como é a primeira avaliação: o que tira o medo da mãe. */
export const PRIMEIRA_AVALIACAO = [
  { icone: "☕", titulo: "Primeiro, conversamos com você", texto: "Gestação, primeiros meses, rotina, telas, escola e o que você tem percebido. Ninguém conhece seu filho como você." },
  { icone: "🧸", titulo: "Depois, a fono brinca com ele", texto: "Não é prova. Com brinquedos, figuras e conversa, a fono observa como ele entende, se expressa e produz os sons." },
  { icone: "👩‍👦", titulo: "Você fica junto", texto: "Você acompanha e participa. Criança segura perto da mãe mostra muito mais do que sabe." },
  { icone: "🧭", titulo: "Você sai com um caminho", texto: "A fono explica o que observou, o que vale estimular em casa e se há necessidade de terapia ou de outra avaliação." },
];

export const DICAS_LEVAR = [
  "A Caderneta da Criança",
  "Relatórios da escola ou de outros profissionais, se tiver",
  "Exames de audição, se já fez",
  "Um vídeo curto dele falando ou brincando em casa (ajuda muito!)",
];

/** O passo a passo depois do toque no WhatsApp. */
export const PASSOS = [
  { titulo: "Você chama no WhatsApp", texto: "Conta a idade e o que tem percebido. A mensagem já vai pronta nos botões." },
  { titulo: "A equipe indica o horário", texto: "A recepção de terapias responde, explica como funciona e marca a avaliação." },
  { titulo: "Avaliação com a fono", texto: "Conversa com a família e observação da criança brincando." },
  { titulo: "Plano e acompanhamento", texto: "Sessões com objetivos claros, orientação para casa e reavaliações combinadas com você." },
];

/** Equipe que trabalha junto (links para as páginas de cada área). */
export const JUNTO = [
  { slug: "neuropediatria", nome: "Neuropediatria", texto: "Investiga a causa do atraso quando é preciso." },
  { slug: "psicologia-aba", nome: "Psicologia ABA", texto: "Metas de comunicação e comportamento no autismo." },
  { slug: "terapia-ocupacional-infantil", nome: "Terapia Ocupacional", texto: "Questões sensoriais, alimentação e autonomia." },
  { slug: "psicologia-infantil", nome: "Psicologia Infantil", texto: "Emoções e comportamento pelo brincar." },
  { slug: "musicoterapia", nome: "Musicoterapia", texto: "Ritmo e canções para a intenção de comunicar." },
  { slug: "pediatria", nome: "Pediatria", texto: "Acompanhamento do crescimento e das vacinas." },
];

/** O que as famílias de São Luís pesquisam e o que encontram aqui. */
export const BUSCAS = [
  { busca: "Fonoaudiólogo infantil em São Luís", resposta: "Fonoaudiologia infantil no Jardim Renascença, perto da Cohama, do Calhau e da Ponta d'Areia." },
  { busca: "Atraso na fala", resposta: "Avaliação de fala e linguagem e estimulação com brincadeiras, com orientação para casa." },
  { busca: "Criança de 2 anos que não fala", resposta: "Conversa com a família, avaliação da criança e, se for o caso, encaminhamento para a neuropediatria da clínica." },
  { busca: "Troca de letras na fala ou na escrita", resposta: "Trabalho com os sons da fala, a leitura e a escrita, em contato com a escola." },
  { busca: "Fono para autismo (TEA)", resposta: "Comunicação no autismo, junto com ABA, terapia ocupacional e neuropediatria no mesmo endereço." },
  { busca: "Gagueira infantil", resposta: "Avaliação do que é da idade e orientação para a criança e a família." },
];

export const BAIRROS = [
  "Renascença", "Jardim Renascença", "Cohama", "Calhau", "Ponta d'Areia", "São Francisco", "Olho d'Água",
  "Turu", "Vinhais", "Cohab", "Cohatrac", "Angelim", "Bequimão", "Araçagi", "Maiobão",
  "São José de Ribamar", "Paço do Lumiar", "Raposa",
];

export const PERGUNTAS = [
  {
    pergunta: "Com que idade devo procurar uma fonoaudióloga infantil?",
    resposta: "Não existe idade mínima. Bebês podem ser avaliados quando há dificuldade para mamar ou quando não reagem a sons. A partir de 1 ano e meio, se a criança fala muito pouco, vale conversar com a fono. Na dúvida, a avaliação ajuda a entender o que é do tempo dela e o que merece estímulo.",
  },
  {
    pergunta: "Meu filho tem 2 anos e quase não fala. É normal?",
    resposta: "Cada criança tem o seu ritmo, mas perto dos 2 anos é esperado que ela já fale várias palavras e comece a juntar duas. Se isso ainda não acontece, a avaliação fonoaudiológica ajuda a entender por quê e a começar o estímulo cedo, sem perder tempo.",
  },
  {
    pergunta: "Preciso de encaminhamento ou de laudo para marcar?",
    resposta: "Não. Você pode agendar a avaliação diretamente pelo WhatsApp. Se a criança já tem relatórios da escola ou de outros profissionais, leve na consulta.",
  },
  {
    pergunta: "Como é a avaliação? Meu filho vai estranhar?",
    resposta: "A avaliação é feita brincando, com brinquedos, figuras e conversa, e você fica junto. Primeiro a fono conversa com a família e depois observa a criança. Muitas crianças nem percebem que estão sendo avaliadas.",
  },
  {
    pergunta: "Quantas sessões meu filho vai precisar?",
    resposta: "Depende de cada criança. O número e a frequência das sessões são definidos depois da avaliação e revistos com a família nas reavaliações.",
  },
  {
    pergunta: "A família participa das sessões?",
    resposta: "Sim. A fono explica o que está trabalhando e dá orientações simples para você continuar em casa, no dia a dia, que é onde a criança mais conversa.",
  },
  {
    pergunta: "A fono atende crianças com autismo (TEA)?",
    resposta: "Sim. A fonoaudiologia trabalha a comunicação da criança com TEA, junto com a psicologia ABA, a terapia ocupacional e a neuropediatria da própria Vittalis.",
  },
  {
    pergunta: "Telas e chupeta atrapalham a fala?",
    resposta: "O excesso de telas costuma diminuir as conversas e as brincadeiras, que estimulam a fala. Chupeta e mamadeira por muito tempo podem interferir na posição da língua. Na avaliação a fono orienta a rotina da sua família, sem julgamento.",
  },
  {
    pergunta: "Vocês atendem por plano de saúde? Quanto custa?",
    resposta: "O atendimento é particular. Pelo WhatsApp a equipe explica como funciona a avaliação, os horários e os valores.",
  },
  {
    pergunta: "Onde fica a clínica e qual o horário?",
    resposta: "Na Av. Coronel Colares Moreira, no Jardim Renascença, em São Luís. Atendimento de segunda a sexta, das 8h às 18h, e aos sábados, das 8h às 12h. Recebemos famílias de toda a Ilha.",
  },
];
