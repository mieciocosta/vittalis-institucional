// ═══════════════════════════════════════════════════════════════
// PACOTE MENSAL DE VACINAS (11/12, pedido do master: "faça ao nascer até 18 meses").
// O anticorpo contra o VSR aparece pelo princípio ativo (nirsevimabe), nunca
// pela marca: medicamento sob prescrição não pode ter a marca anunciada.
//
// Valores DITADOS pelo master (à vista / crédito): BCG + Hepatite B 250/280,
// nirsevimabe 3.800/3.990 (10x), Hexa acelular 480/490, Pneumo 20 800/820,
// Rotavírus 420/450, Meningo B 960/990, Meningo ACWY 460/490. Combo de 2 e
// 3 meses: R$ 1.200 à vista com isenção da taxa domiciliar.
// 15/12, pedido do master: combo (2, 3, 4 e 5 meses) = R$ 1.100 à vista ou R$ 1.190 no crédito
// em até 6x sem juros (2, 3, 4, 5 e 13 meses); 6 meses = R$ 1.400 à vista ou R$ 1.480 no crédito.
// Bônus: isenção da taxa domiciliar.
//
// O que NÃO foi ditado (o master disse "algumas te sinalizo se estiver baixo
// demais"): os meses que repetem as mesmas vacinas (4 = 2 meses; 5 = 3 meses)
// usam o mesmo preço e o mesmo combo; Influenza, Febre Amarela, Tríplice Viral,
// Varicela e Hepatite A usam o valor da revista do Plano Vacinal, só à vista
// (sem `credito`, a página mostra "crédito: consulte"). Calendário = o mesmo
// da revista do Plano Vacinal (lib/content/revistaPlano.ts).
// ═══════════════════════════════════════════════════════════════

export type ItemMensal = { nome: string; avista: number; credito?: number; opcional?: string };
export type MesMensal = {
  id: string;
  mes: string;
  titulo: string;
  itens: ItemMensal[];
  combo?: { avista: number; credito?: number; parcelas?: number; texto: string; bonus: string };
  /** Valor com desconto do mês, quando o master ditar (senão vale DESCONTO_MES). */
  desconto?: number;
  /** Valor com desconto no crédito, quando o master ditar (senão à vista + CREDITO_A_MAIS). */
  credito?: number;
  /** Em até quantas vezes sem juros no crédito. */
  parcelas?: number;
  /** Valor normal ditado (senão é a soma das vacinas à vista). */
  normal?: number;
  /** Observação curta embaixo do preço. */
  nota?: string;
};

/** 11/12, pedido do master: "sempre valor normal e valor com desconto". Nos meses sem combo
 *  ditado, o desconto é de 10% sobre a soma das vacinas à vista (o mesmo % do "à vista" do plano). */
export const DESCONTO_MES = 0.1;
/** 15/12, pedido do master: "nos valores com desconto sempre tem o valor à vista e o valor no crédito.
 *  O valor no crédito sempre aumenta, dependendo da vacina, R$ 100" (Hepatite B, R$ 50). Onde ele não
 *  ditou: R$ 100 a mais a partir de R$ 500 à vista, R$ 50 abaixo disso. */
export function creditoAMais(avista: number) { return avista >= 500 ? 100 : 50; }
export function valoresDoMes(m: MesMensal) {
  const base = m.itens.filter((i) => !i.opcional);
  const normal = m.normal ?? base.reduce((a, i) => a + i.avista, 0);
  const comDesconto = m.combo?.avista ?? m.desconto ?? Math.round(normal * (1 - DESCONTO_MES));
  // sem valor ditado, o crédito nunca passa do valor normal riscado
  const credito = m.combo?.credito ?? m.credito ?? Math.min(comDesconto + creditoAMais(comDesconto), normal);
  const parcelas = m.combo?.parcelas ?? m.parcelas;
  return { normal, comDesconto, credito, parcelas };
}

const HEXA: ItemMensal = { nome: "Hexa acelular", avista: 480, credito: 490 };
const PENTA_HEXA: ItemMensal = { nome: "Penta ou Hexa acelular", avista: 480, credito: 490 };
const PNEUMO20: ItemMensal = { nome: "Pneumocócica 20", avista: 800, credito: 820 };
const ROTA: ItemMensal = { nome: "Rotavírus", avista: 420, credito: 450 };
const MENB: ItemMensal = { nome: "Meningocócica B", avista: 960, credito: 990 };
const ACWY: ItemMensal = { nome: "Meningocócica ACWY", avista: 460, credito: 490 };
const GRIPE: ItemMensal = { nome: "Influenza (gripe)", avista: 170 };
const FEBRE: ItemMensal = { nome: "Febre Amarela", avista: 250 };
const TRIPLICE: ItemMensal = { nome: "Tríplice Viral", avista: 250 };
const VARICELA: ItemMensal = { nome: "Varicela", avista: 550 };
const HEPA: ItemMensal = { nome: "Hepatite A", avista: 280 };
const BONUS = "Bônus: isenção da taxa domiciliar";

export const MESES_MENSAL: MesMensal[] = [
  {
    id: "nascer",
    mes: "Ao nascer",
    titulo: "As primeiras vacinas",
    itens: [
      { nome: "BCG + Hepatite B", avista: 250, credito: 300 },
    ],
    // 15/12, pedido do master: valor normal R$ 350 riscado; R$ 250 à vista ou R$ 300 no crédito.
    normal: 350,
    desconto: 250,
    credito: 300,
  },
  // 11/12, pedido do master: "os pais contratam só o anticorpo, deixa ele sozinho" (cartão próprio, logo depois do Ao nascer).
  {
    id: "vsr",
    mes: "Anticorpo VSR",
    titulo: "Proteção contra a bronquiolite",
    // 15/12, pedido do master: valor normal R$ 4.500 riscado; R$ 3.890 à vista ou R$ 3.990 no crédito em até 10x.
    itens: [{ nome: "Anticorpo contra o VSR (nirsevimabe)", avista: 3890, credito: 3990 }],
    normal: 4500,
    desconto: 3890,
    credito: 3990,
    parcelas: 10,
    nota: "Pode ser contratado sozinho, sem as vacinas do mês.",
  },
  { id: "2m", mes: "2 meses", titulo: "O mês das três proteções", itens: [HEXA, PNEUMO20, ROTA], combo: { avista: 1100, credito: 1190, parcelas: 6, texto: "As três juntas, no combo", bonus: BONUS } },
  { id: "3m", mes: "3 meses", titulo: "As meningites", itens: [MENB, ACWY], combo: { avista: 1100, credito: 1190, parcelas: 6, texto: "As duas juntas, no combo", bonus: BONUS } },
  { id: "4m", mes: "4 meses", titulo: "O reforço das três proteções", itens: [PENTA_HEXA, PNEUMO20, ROTA], combo: { avista: 1100, credito: 1190, parcelas: 6, texto: "As três juntas, no combo", bonus: BONUS } },
  { id: "5m", mes: "5 meses", titulo: "O reforço das meningites", itens: [MENB, ACWY], combo: { avista: 1100, credito: 1190, parcelas: 6, texto: "As duas juntas, no combo", bonus: BONUS } },
  { id: "6m", mes: "6 meses", titulo: "Três proteções e a gripe", itens: [PENTA_HEXA, PNEUMO20, ROTA, GRIPE], combo: { avista: 1400, credito: 1480, texto: "As quatro juntas, no combo", bonus: BONUS } },
  { id: "7m", mes: "7 meses", titulo: "O reforço da gripe", itens: [GRIPE] },
  { id: "9m", mes: "9 meses", titulo: "Febre amarela", itens: [FEBRE] },
  { id: "12m", mes: "12 meses", titulo: "O primeiro aniversário", itens: [TRIPLICE, VARICELA, HEPA] },
  { id: "13m", mes: "13 meses", titulo: "Os reforços de 1 ano", itens: [MENB, ACWY, PNEUMO20], combo: { avista: 1100, credito: 1190, parcelas: 6, texto: "As três juntas, no combo", bonus: BONUS } },
  { id: "15m", mes: "15 meses", titulo: "Sarampo e catapora", itens: [TRIPLICE, VARICELA] },
  { id: "16m", mes: "16 meses", titulo: "O reforço da penta", itens: [{ nome: "Penta acelular", avista: 480, credito: 490 }] },
  { id: "18m", mes: "18 meses", titulo: "Fechando o ciclo", itens: [GRIPE, HEPA] },
];
