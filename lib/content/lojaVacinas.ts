// ═══════════════════════════════════════════════════════════════
// LOJA DE VACINAS (08/12, pedido do master: "preciso que seja uma verdadeira
// loja", "quero que todas tenham valores", "todas as vacinas pode pegar a
// precificação dessas [da Beep]", "simula também ao lançar no carrinho").
//
// Preços: os da Beep (checkout.beepsaude.com.br, consultado em 08/12/2026),
// escolha do master. "de" = preço de tabela da Vittalis (o da revista do
// Plano Vacinal), mostrado riscado SÓ onde ele existe e é maior: preço
// riscado inventado é propaganda enganosa (CDC). Sem nome comercial de
// vacina (RDC Anvisa 96/2008): só o nome do imunizante.
//
// Mudou um preço aqui? Mude também backend/src/routes/lojaPlano.js do
// VittaHub (VACINAS), que confere o valor antes de cobrar.
// ═══════════════════════════════════════════════════════════════

export type Idade = "gestante" | "bebe" | "crianca" | "adolescente" | "adulto" | "idoso";
export type Tipo = "individual" | "pacote" | "combo";
export type ItemLoja = {
  id: string;
  nome: string;
  desc: string;
  tipo: Tipo;
  idades: Idade[];
  preco: number;
  de?: number;
};

export const IDADES: { id: Idade; nome: string }[] = [
  { id: "gestante", nome: "Gestante" },
  { id: "bebe", nome: "Bebê" },
  { id: "crianca", nome: "Criança" },
  { id: "adolescente", nome: "Adolescente" },
  { id: "adulto", nome: "Adulto" },
  { id: "idoso", nome: "60+" },
];

export const TIPOS: { id: Tipo; nome: string }[] = [
  { id: "individual", nome: "Vacinas avulsas" },
  { id: "pacote", nome: "Pacotes" },
  { id: "combo", nome: "Esquema completo" },
];

const TODOS: Idade[] = ["gestante", "bebe", "crianca", "adolescente", "adulto", "idoso"];

const BASE: ItemLoja[] = [
  // ── Avulsas ──
  { id: "hexa", nome: "Hexavalente acelular", desc: "1 dose · difteria, tétano, coqueluche, pólio, Hib e hepatite B", tipo: "individual", idades: ["bebe"], preco: 339, de: 450 },
  { id: "penta", nome: "Pentavalente acelular", desc: "1 dose · reforços da infância", tipo: "individual", idades: ["bebe", "crianca"], preco: 319, de: 450 },
  { id: "rota", nome: "Rotavírus pentavalente", desc: "1 dose oral · diarreia grave por rotavírus", tipo: "individual", idades: ["bebe"], preco: 319, de: 400 },
  { id: "pneumo20", nome: "Pneumocócica 20", desc: "1 dose · pneumonia, otite e meningite por pneumococo", tipo: "individual", idades: ["bebe", "adulto", "idoso"], preco: 579, de: 800 },
  { id: "pneumo15", nome: "Pneumocócica 15", desc: "1 dose · pneumonia, otite e meningite por pneumococo", tipo: "individual", idades: ["bebe", "idoso"], preco: 309 },
  { id: "menb", nome: "Meningocócica B", desc: "1 dose · meningite B", tipo: "individual", idades: ["bebe", "crianca", "adolescente", "adulto"], preco: 719, de: 1100 },
  { id: "menacwy", nome: "Meningocócica ACWY", desc: "1 dose · meningites A, C, W e Y", tipo: "individual", idades: ["bebe", "crianca", "adolescente", "adulto"], preco: 379, de: 500 },
  { id: "vsr-bebe", nome: "Anticorpo contra o VSR (nirsevimabe)", desc: "1 dose · proteção contra a bronquiolite nos primeiros meses", tipo: "individual", idades: ["bebe"], preco: 3599, de: 3600 },
  { id: "hepb-infantil", nome: "Hepatite B infantil", desc: "1 dose · para o recém-nascido e o bebê", tipo: "individual", idades: ["bebe"], preco: 199 },
  { id: "hepa-infantil", nome: "Hepatite A infantil", desc: "1 dose · a partir de 1 ano", tipo: "individual", idades: ["bebe", "crianca"], preco: 199, de: 280 },
  { id: "triplice-viral", nome: "Tríplice viral", desc: "1 dose · sarampo, caxumba e rubéola", tipo: "individual", idades: ["bebe", "crianca", "adulto"], preco: 159, de: 250 },
  { id: "varicela", nome: "Varicela", desc: "1 dose · catapora", tipo: "individual", idades: ["bebe", "crianca", "adolescente"], preco: 279, de: 550 },
  { id: "tetra-viral", nome: "Tetra viral", desc: "1 dose · sarampo, caxumba, rubéola e catapora", tipo: "individual", idades: ["crianca"], preco: 429 },
  { id: "febre-amarela", nome: "Febre amarela", desc: "1 dose · conforme orientação", tipo: "individual", idades: ["bebe", "crianca", "adolescente", "adulto"], preco: 249, de: 250 },
  // Gripe: o preço normal da Vittalis (R$ 170, revista) já é menor que o da Beep, fica o da Vittalis.
  { id: "gripe", nome: "Gripe tetravalente 2026", desc: "1 dose · a partir dos 6 meses, todo ano", tipo: "individual", idades: TODOS, preco: 170 },
  { id: "gripe-alta", nome: "Gripe alta dose 60+ 2026", desc: "1 dose · mais proteção para quem tem 60 anos ou mais", tipo: "individual", idades: ["idoso"], preco: 289 },
  { id: "dtpa", nome: "dTpa (tríplice bacteriana adulto)", desc: "1 dose · difteria, tétano e coqueluche", tipo: "individual", idades: ["gestante", "adolescente", "adulto", "idoso"], preco: 259 },
  { id: "dtpa-vip", nome: "dTpa + pólio (VIP)", desc: "1 dose · difteria, tétano, coqueluche e pólio", tipo: "individual", idades: ["crianca", "adolescente", "adulto"], preco: 269 },
  { id: "vsr", nome: "VSR para gestantes e 60+", desc: "1 dose · vírus sincicial respiratório", tipo: "individual", idades: ["gestante", "idoso"], preco: 1249 },
  { id: "hpv", nome: "HPV nonavalente", desc: "1 dose · previne cânceres e verrugas causados pelo HPV", tipo: "individual", idades: ["adolescente", "adulto"], preco: 1039 },
  { id: "hepab", nome: "Hepatites A e B", desc: "1 dose · vacina combinada para adolescentes e adultos", tipo: "individual", idades: ["gestante", "adolescente", "adulto", "idoso"], preco: 319 },
  { id: "hepa-adulto", nome: "Hepatite A adulto", desc: "1 dose", tipo: "individual", idades: ["adolescente", "adulto"], preco: 229 },
  { id: "herpes", nome: "Herpes zóster", desc: "1 dose · a partir dos 50 anos", tipo: "individual", idades: ["adulto", "idoso"], preco: 879 },
  { id: "dengue", nome: "Dengue", desc: "1 dose · a partir dos 4 anos, com avaliação", tipo: "individual", idades: ["crianca", "adolescente", "adulto"], preco: 499 },

  // ── Pacotes ──
  { id: "pac-2m-p20", nome: "Pacote 2 meses", desc: "Hexavalente + Pneumocócica 20 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 1139 },
  { id: "pac-2m-p15", nome: "Pacote 2 meses (Pneumo 15)", desc: "Hexavalente + Pneumocócica 15 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 889 },
  { id: "pac-4m-p20", nome: "Pacote 4 meses", desc: "Hexavalente + Pneumocócica 20 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 1139 },
  { id: "pac-4m-penta-p20", nome: "Pacote 4 meses (Penta)", desc: "Pentavalente + Pneumocócica 20 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 1119 },
  { id: "pac-4m-p15", nome: "Pacote 4 meses (Pneumo 15)", desc: "Hexavalente + Pneumocócica 15 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 889 },
  { id: "pac-4m-penta-p15", nome: "Pacote 4 meses (Penta e Pneumo 15)", desc: "Pentavalente + Pneumocócica 15 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 869 },
  { id: "pac-6m-p20", nome: "Pacote 6 meses", desc: "Hexavalente + Pneumocócica 20 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 1139 },
  { id: "pac-6m-p15", nome: "Pacote 6 meses (Pneumo 15)", desc: "Hexavalente + Pneumocócica 15 + Rotavírus", tipo: "pacote", idades: ["bebe"], preco: 889 },
  { id: "pac-hexa-rota", nome: "Hexavalente + Rotavírus", desc: "As duas vacinas na mesma visita", tipo: "pacote", idades: ["bebe"], preco: 609 },
  { id: "pac-meningites", nome: "Meningites ACWY + B", desc: "As duas meningocócicas, a partir de 2 meses", tipo: "pacote", idades: ["bebe", "crianca", "adolescente"], preco: 1009 },
  { id: "pac-12-15-p20", nome: "Pacote 12 a 15 meses", desc: "Meningocócicas ACWY + B + Pneumocócica 20", tipo: "pacote", idades: ["bebe"], preco: 1539 },
  { id: "pac-12-15-p15", nome: "Pacote 12 a 15 meses (Pneumo 15)", desc: "Meningocócicas ACWY + B + Pneumocócica 15", tipo: "pacote", idades: ["bebe"], preco: 1289 },
  { id: "pac-18m", nome: "Pacote 18 meses", desc: "Pentavalente + Hepatite A", tipo: "pacote", idades: ["bebe", "crianca"], preco: 479 },
  { id: "pac-tv-varicela", nome: "Tríplice viral + Varicela", desc: "As duas vacinas na mesma visita", tipo: "pacote", idades: ["bebe", "crianca"], preco: 399 },
  { id: "pac-dtpa-2", nome: "DTPa infantil · 2 doses", desc: "Tríplice bacteriana infantil", tipo: "pacote", idades: ["bebe", "crianca"], preco: 509 },
  { id: "pac-dtpa-3", nome: "DTPa infantil · 3 doses", desc: "Tríplice bacteriana infantil", tipo: "pacote", idades: ["bebe", "crianca"], preco: 659 },
  { id: "pac-dtpa-4", nome: "DTPa infantil · 4 doses", desc: "Tríplice bacteriana infantil", tipo: "pacote", idades: ["bebe", "crianca"], preco: 799 },
  { id: "pac-adolescente", nome: "Pacote adolescente", desc: "dTpa + pólio + Hepatites A e B + HPV", tipo: "pacote", idades: ["adolescente"], preco: 1499 },
  { id: "pac-dengue-fa", nome: "Dengue + Febre amarela", desc: "As duas vacinas na mesma visita", tipo: "pacote", idades: ["crianca", "adolescente", "adulto"], preco: 689 },
  { id: "pac-gripe-dengue", nome: "Gripe + Dengue", desc: "Gripe tetravalente 2026 + Dengue", tipo: "pacote", idades: ["crianca", "adolescente", "adulto"], preco: 599 },
  { id: "pac-gripe-2", nome: "Gripe para 2 pessoas", desc: "2 doses da gripe tetravalente 2026", tipo: "pacote", idades: TODOS, preco: 299 },
  { id: "pac-gripe-3", nome: "Gripe para 3 pessoas", desc: "3 doses da gripe tetravalente 2026", tipo: "pacote", idades: TODOS, preco: 349 },
  { id: "pac-gripe-4", nome: "Gripe para 4 pessoas", desc: "4 doses da gripe tetravalente 2026", tipo: "pacote", idades: TODOS, preco: 399 },
  { id: "pac-gripe-alta-2", nome: "Gripe alta dose 60+ · 2 doses", desc: "Para o casal", tipo: "pacote", idades: ["idoso"], preco: 529 },
  { id: "pac-gripe-alta-3", nome: "Gripe alta dose 60+ · 3 doses", desc: "Para a família", tipo: "pacote", idades: ["idoso"], preco: 729 },

  // ── Esquemas completos ──
  { id: "combo-dengue", nome: "Dengue · esquema completo", desc: "2 doses", tipo: "combo", idades: ["crianca", "adolescente", "adulto"], preco: 919 },
  { id: "combo-hpv-2", nome: "HPV nonavalente · 2 doses", desc: "Esquema de 9 a 14 anos", tipo: "combo", idades: ["adolescente"], preco: 2078 },
  { id: "combo-hpv-3", nome: "HPV nonavalente · 3 doses", desc: "Esquema a partir dos 15 anos", tipo: "combo", idades: ["adolescente", "adulto"], preco: 3117 },
  { id: "combo-herpes", nome: "Herpes zóster · esquema completo", desc: "2 doses", tipo: "combo", idades: ["adulto", "idoso"], preco: 1758 },
  { id: "combo-menb-2", nome: "Meningocócica B · 2 doses", desc: "Esquema completo conforme a idade", tipo: "combo", idades: ["crianca", "adolescente", "adulto"], preco: 1438 },
  { id: "combo-menb-3", nome: "Meningocócica B · 3 doses", desc: "Esquema do bebê", tipo: "combo", idades: ["bebe"], preco: 2157 },
];

// 08/12, pedido do master: "as demais vacinas que não têm preço [normal],
// coloca sendo R$ 150 a mais no preço normal". Quem não tem o preço da revista
// ganha preço normal = promocional + R$ 150 (a gripe fica de fora: o preço dela já é o normal).
const SEM_PROMO = new Set(["gripe"]);
export const CATALOGO: ItemLoja[] = BASE.map((i) => (i.de || SEM_PROMO.has(i.id) ? i : { ...i, de: i.preco + 150 }));

export const itemPorId = (id: string) => CATALOGO.find((i) => i.id === id);

/** Parcelamento mostrado no cartão: 10x só a partir de R$ 1.000 (como a revista); abaixo, Pix ou cartão. */
export const parcelas = (v: number) => (v >= 1000 ? 10 : v >= 500 ? 5 : 1);

export const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

/** 08/12, pedido do master: "nos pagamentos à vista aplique um desconto de 10%". À vista = Pix ou dinheiro. */
export const DESCONTO_AVISTA = 0.1;
export const avista = (v: number) => Math.round(v * (1 - DESCONTO_AVISTA) * 100) / 100;

export type ItemCarrinhoVacina = { id: string; qtd: number };
