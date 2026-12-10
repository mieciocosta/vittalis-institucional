import type { Metadata, Viewport } from "next";
import { RevistaTerapias } from "./RevistaTerapias";

// Revista Plano Terapêutico em forma de site (10/12, pedido do master). Texto em
// lib/content/revistaTerapias.ts. Fora do Google, como a revista do Plano Vacinal:
// só abre pelo link que a equipe de Terapias manda no WhatsApp.
export const metadata: Metadata = {
  title: "Revista Plano Terapêutico | Vittalis Saúde",
  description: "Conheça a Terapia Casulo Vittalis: uma criança por vez, sessões de 1 hora e cuidado em cada detalhe, em São Luís.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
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
