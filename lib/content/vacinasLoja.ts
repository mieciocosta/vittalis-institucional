// ═══════════════════════════════════════════════════════════════
// VACINAS E PLANOS: a "lojinha" (pedido da direção, 17/11: "uma land page
// só para vacinas e planos vacinais, como se fosse uma loja onde ele
// escolhe e coloca no carrinho", com preço e parcelamento).
//
// O cliente escolhe os itens, vê o total e envia a seleção pelo WhatsApp:
// a mensagem já chega pronta com cada item, o valor e o local preferido.
// Não existe pagamento no site.
//
// Regras (o `npm run check:campanhas` confere este arquivo e o HTML final):
//   - nada de nome comercial de vacina (só o nome da vacina/doença);
//   - nada de "carrinho", "comprar", "checkout", "catálogo", "estoque",
//     "vagas", "garantia", "promoção", "desconto" (Meta, WhatsApp Business,
//     RDC Anvisa 96/2008, CFM). Na tela é "Minha seleção";
//   - valor e parcelamento são liberados aqui, como nas outras landings de
//     vacinação (decisão do master, 28/10).
//
// COMO EDITAR UM ITEM: preco em reais (número, ex.: 9500), parcelas = em
// até quantas vezes. preco null = aparece "Valor pelo WhatsApp".
// ═══════════════════════════════════════════════════════════════

export type CategoriaId = "planos" | "bebes" | "criancas" | "adolescentes" | "adultos" | "gestantes";

export const CATEGORIAS: { id: CategoriaId; rotulo: string; icone: string }[] = [
  { id: "planos", rotulo: "Planos vacinais", icone: "📋" },
  { id: "bebes", rotulo: "Bebês", icone: "👶" },
  { id: "criancas", rotulo: "Crianças", icone: "🧒" },
  { id: "adolescentes", rotulo: "Adolescentes", icone: "🧑" },
  { id: "adultos", rotulo: "Adultos e 50+", icone: "🧓" },
  { id: "gestantes", rotulo: "Gestantes", icone: "🤰" },
];

export type ItemLoja = {
  id: string;
  nome: string;
  categorias: CategoriaId[];
  /** Para quem é, em poucas palavras. */
  paraQuem: string;
  /** Doses ou o que está incluído. */
  detalhe: string;
  /** Valor total em reais. null = "Valor pelo WhatsApp". */
  preco: number | null;
  /** Em até quantas vezes. 1 = à vista. */
  parcelas: number;
  imagem?: string;
  alt?: string;
  /** Selo pequeno no canto do cartão. */
  selo?: string;
};

// ⚠️ LISTA PROVISÓRIA (17/11): a direção vai mandar a lista oficial com
// nome, valor e parcelas. Os valores abaixo são os da tabela de planos do
// VittaHub (05/11) e PRECISAM ser conferidos antes de publicar.
// FOTOS: nada de foto com caixa de vacina (vac_hpv, vac_zoster e vac_homem
// mostram o nome comercial na embalagem).
export const ITENS: ItemLoja[] = [
  {
    id: "plano-0-9",
    nome: "Plano Vacinal 0 a 9 meses",
    categorias: ["planos", "bebes"],
    paraQuem: "Bebês do nascimento aos 9 meses",
    detalhe: "Todas as vacinas da fase, organizadas a partir da caderneta",
    preco: 6500,
    parcelas: 10,
    imagem: "/images/otim/vac_mae_bebe.webp",
    alt: "Mãe segurando o bebê no colo",
    selo: "Mais escolhido",
  },
  {
    id: "plano-0-18",
    nome: "Plano Vacinal 0 a 18 meses",
    categorias: ["planos", "bebes"],
    paraQuem: "Bebês do nascimento aos 18 meses",
    detalhe: "O calendário completo dos primeiros 18 meses",
    preco: 9500,
    parcelas: 10,
    imagem: "/images/otim/vac_familia.webp",
    alt: "Família sorrindo junto",
    selo: "Mais completo",
  },
  {
    id: "plano-mensal",
    nome: "Plano Mensal de Vacinas",
    categorias: ["planos", "bebes", "criancas"],
    paraQuem: "Para quem prefere pagar mês a mês",
    detalhe: "As vacinas de cada mês, com lembrete de cada dose",
    preco: 1200,
    parcelas: 1,
    imagem: "/images/otim/vac_crianca_pai.webp",
    alt: "Pai com a filha no colo",
  },
  {
    id: "hpv",
    nome: "HPV",
    categorias: ["criancas", "adolescentes", "adultos"],
    paraQuem: "Meninas e meninos a partir de 9 anos e adultos",
    detalhe: "Esquema completo conforme a idade",
    preco: 2500,
    parcelas: 10,
    imagem: "/images/otim/vac_adolescente.webp",
    alt: "Adolescente sendo vacinado na clínica",
  },
  {
    id: "herpes-zoster",
    nome: "Herpes Zóster",
    categorias: ["adultos"],
    paraQuem: "Adultos a partir dos 50 anos",
    detalhe: "2 doses, com intervalo indicado pela equipe",
    preco: 1800,
    parcelas: 10,
    imagem: "/images/otim/vac_geracoes.webp",
    alt: "Avó, mãe e bebê juntas",
  },
  {
    id: "meningo-b",
    nome: "Meningocócica B",
    categorias: ["bebes", "criancas", "adolescentes"],
    paraQuem: "Bebês, crianças e adolescentes",
    detalhe: "Número de doses conforme a idade",
    preco: null,
    parcelas: 1,
    imagem: "/images/otim/vac_menina.webp",
    alt: "Menina sorrindo",
  },
  {
    id: "meningo-acwy",
    nome: "Meningocócica ACWY",
    categorias: ["bebes", "criancas", "adolescentes", "adultos"],
    paraQuem: "Do bebê ao adulto",
    detalhe: "Doses conforme a idade",
    preco: null,
    parcelas: 1,
    imagem: "/images/otim/vac_menino.webp",
    alt: "Menino sorrindo",
  },
  {
    id: "gripe",
    nome: "Gripe (Influenza)",
    categorias: ["bebes", "criancas", "adolescentes", "adultos", "gestantes"],
    paraQuem: "A partir dos 6 meses, todo ano",
    detalhe: "Dose anual",
    preco: null,
    parcelas: 1,
    imagem: "/images/otim/vac_enfermeira.webp",
    alt: "Enfermeira da Vittalis preparando a vacina",
  },
  {
    id: "vsr-gestante",
    nome: "VSR para gestantes",
    categorias: ["gestantes"],
    paraQuem: "Gestantes, conforme orientação do obstetra",
    detalhe: "Protege o bebê nos primeiros meses",
    preco: null,
    parcelas: 1,
    imagem: "/images/otim/vac_gestante.webp",
    alt: "Gestante sorrindo com a mão na barriga",
  },
  {
    id: "dengue",
    nome: "Dengue",
    categorias: ["criancas", "adolescentes", "adultos"],
    paraQuem: "A partir dos 4 anos",
    detalhe: "2 doses",
    preco: null,
    parcelas: 1,
    imagem: "/images/otim/vac_adulto.webp",
    alt: "Jovem sendo vacinada",
  },
  {
    id: "pneumo-adulto",
    nome: "Pneumocócica (adulto)",
    categorias: ["adultos"],
    paraQuem: "Adultos e pessoas a partir dos 60 anos",
    detalhe: "Esquema indicado pela equipe",
    preco: null,
    parcelas: 1,
    imagem: "/images/otim/vac_casa.webp",
    alt: "Enfermeira vacinando uma mulher em casa",
  },
];

/** Onde a família prefere ser atendida (vai na mensagem do WhatsApp). */
export const LOCAIS = ["Na clínica", "Em casa (vacinação em domicílio)"] as const;

export const PASSOS_LOJA: { titulo: string; texto: string }[] = [
  { titulo: "Escolha as vacinas ou o plano", texto: "Toque em Adicionar em cada item. O total aparece na hora." },
  { titulo: "Envie a sua seleção pelo WhatsApp", texto: "A mensagem já vai pronta, com cada item e o valor." },
  { titulo: "A equipe confirma e agenda", texto: "Confere a caderneta, combina a forma de pagamento e marca na clínica ou em casa." },
];

// A resposta de convênio é o texto oficial do master (palavra por palavra).
export const PERGUNTAS_LOJA: { pergunta: string; resposta: string }[] = [
  {
    pergunta: "O pagamento é feito pelo site?",
    resposta: "Não. O site só monta a sua seleção. A equipe confirma tudo pelo WhatsApp e combina a forma de pagamento: Pix, cartão de débito ou crédito em parcelas, ou boleto.",
  },
  {
    pergunta: "Vocês vacinam em casa?",
    resposta: "Sim. A equipe faz vacinação em domicílio em São Luís, com dia e horário combinados pelo WhatsApp.",
  },
  {
    pergunta: "Como sei quais vacinas o meu filho precisa?",
    resposta: "Mande uma foto da caderneta pelo WhatsApp. A equipe confere o que já foi tomado e indica o que falta para cada idade.",
  },
  {
    pergunta: "Aceitam convênio ou plano de saúde?",
    resposta: "Nós atendemos somente de forma particular. Isso porque queremos garantir que cada consulta seja sem pressa, que o plano tanto exige, e com toda atenção, que cada cliente merece. Ajudamos ainda mais com o reembolso, pois emitimos a nota fiscal. E a maioria dos planos devolvem o valor. Ainda trabalhamos com parcelamento no cartão de crédito. Tudo para que o nosso cliente tenha o melhor atendimento.",
  },
];

export const SLUG_LOJA = "vacinas-e-planos";
