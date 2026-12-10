import type { Metadata, Viewport } from "next";
import { RevistaTerapias } from "./RevistaTerapias";

// Revista Plano Terapêutico em forma de site (10/12, pedido do master). Texto em
// lib/content/revistaTerapias.ts. Pública no Google desde 10/12.
export const metadata: Metadata = {
  title: "Revista Plano Terapêutico | Vittalis Saúde",
  description: "Conheça a Terapia Casulo Vittalis: uma criança por vez, sessões de 1 hora e cuidado em cada detalhe, em São Luís.",
  // 10/12, pedido do master: pública, igual à revista do Plano Vacinal.
  robots: { index: true, follow: true },
  alternates: { canonical: "/revista-terapias" },
  openGraph: {
    title: "Revista Plano Terapêutico · Vittalis Saúde",
    description: "Um mundo de descobertas: conheça a Terapia Casulo Vittalis.",
    images: [{ url: "/images/revista-terapias/capa-og.jpg", width: 1200, height: 1200 }],
    locale: "pt_BR",
    type: "website",
  },
};

// Mesma razão da revista do Plano Vacinal: o "modo escuro forçado" do celular invertia a logo branca.
export const viewport: Viewport = { colorScheme: "light dark" };

export default function Pagina() {
  return <RevistaTerapias />;
}
