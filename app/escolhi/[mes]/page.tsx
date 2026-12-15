import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config/contato";
import { MESES_MENSAL, valoresDoMes } from "@/lib/content/revistaMensal";
import { reais } from "@/lib/content/revistaPlano";
import { VaiPraRevista } from "./VaiPraRevista";

// ═══════════════════════════════════════════════════════════════
// 15/12, pedido do master: "quando ela clique no que ela escolheu, além de ir pro WhatsApp,
// quero que vá com a imagem que ela selecionou". O link do WhatsApp (wa.me) só leva texto;
// então a mensagem leva o endereço /escolhi/<mês>, e o WhatsApp mostra a prévia com a
// imagem do mês escolhido (public/images/revista/escolhi/<mês>.jpg, 1200x630).
// Quem abre o endereço volta pro cartão daquele mês na revista.
// ═══════════════════════════════════════════════════════════════

export const dynamicParams = false;

export function generateStaticParams() {
  return MESES_MENSAL.map((m) => ({ mes: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ mes: string }> }): Promise<Metadata> {
  const { mes } = await params;
  const m = MESES_MENSAL.find((x) => x.id === mes);
  if (!m) return {};
  const { comDesconto } = valoresDoMes(m);
  const titulo = `Plano Mensal · ${m.mes}: ${m.titulo}`;
  const descricao = `${m.itens.filter((i) => !i.opcional).map((i) => i.nome.replace(/\s*\(.*\)/, "")).join(", ")}. ${reais(comDesconto)} à vista${m.combo?.credito ? ` ou ${reais(m.combo.credito)} no crédito` : ""}.`;
  const imagem = `${SITE_URL}/images/revista/escolhi/${m.id}.jpg?v=1`;
  return {
    title: `${titulo} | Vittalis Saúde`,
    description: descricao,
    robots: { index: false, follow: false },
    openGraph: { title: titulo, description: descricao, url: `${SITE_URL}/escolhi/${m.id}`, images: [{ url: imagem, width: 1200, height: 630 }], type: "website", siteName: "Vittalis Saúde" },
    twitter: { card: "summary_large_image", title: titulo, description: descricao, images: [imagem] },
  };
}

export default async function Escolhi({ params }: { params: Promise<{ mes: string }> }) {
  const { mes } = await params;
  const destino = `/revista-plano-mensal#mes-${mes}`;
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
      <VaiPraRevista destino={destino} />
      <p>Abrindo a revista do Plano Mensal… <a href={destino}>toque aqui</a> se não abrir.</p>
    </main>
  );
}
