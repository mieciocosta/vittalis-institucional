// ═══════════════════════════════════════════════════════════════
// PACOTE MENSAL DE VACINAS (11/12, valores ditados pelo master).
// O anticorpo contra o VSR aparece pelo princípio ativo (nirsevimabe), nunca
// pela marca: medicamento sob prescrição não pode ter a marca anunciada.
// "Desconto no combo: R$ 1.200": as vacinas do mês juntas por R$ 1.200 à vista,
// com isenção da taxa domiciliar (2 e 3 meses, como o master ditou).
// ═══════════════════════════════════════════════════════════════

export type ItemMensal = { nome: string; avista: number; credito: number; opcional?: string };
export type MesMensal = {
  id: string;
  mes: string;
  titulo: string;
  itens: ItemMensal[];
  combo?: { avista: number; texto: string; bonus: string };
};

export const MESES_MENSAL: MesMensal[] = [
  {
    id: "nascer",
    mes: "Ao nascer",
    titulo: "As primeiras vacinas",
    itens: [
      { nome: "BCG + Hepatite B", avista: 250, credito: 280 },
      { nome: "Anticorpo contra o VSR (nirsevimabe)", avista: 3800, credito: 3990, opcional: "Opcional · no crédito em até 10x sem juros" },
    ],
  },
  {
    id: "2m",
    mes: "2 meses",
    titulo: "O mês das três proteções",
    itens: [
      { nome: "Hexa acelular", avista: 480, credito: 490 },
      { nome: "Pneumocócica 20", avista: 800, credito: 820 },
      { nome: "Rotavírus", avista: 420, credito: 450 },
    ],
    combo: { avista: 1200, texto: "As três juntas, no combo", bonus: "Bônus: isenção da taxa domiciliar" },
  },
  {
    id: "3m",
    mes: "3 meses",
    titulo: "As meningites",
    itens: [
      { nome: "Meningocócica B", avista: 960, credito: 990 },
      { nome: "Meningocócica ACWY", avista: 460, credito: 490 },
    ],
    combo: { avista: 1200, texto: "As duas juntas, no combo", bonus: "Bônus: isenção da taxa domiciliar" },
  },
];
