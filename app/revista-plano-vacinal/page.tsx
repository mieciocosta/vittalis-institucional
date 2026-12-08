import type { Metadata } from "next";
import { Revista } from "./Revista";

// Revista Plano Vacinal em forma de site (07/12, pedido do master). Texto e
// valores em lib/content/revistaPlano.ts. Fora do Google de propósito: tem
// preço e nome de medicamento, então só abre pelo link que a equipe manda
// no WhatsApp (e não entra no sitemap nem em anúncio).
export const metadata: Metadata = {
  title: "Revista Plano Vacinal | Vittalis Saúde",
  description: "Planejamento vacinal do bebê na Vittalis Saúde, em São Luís: calendário, benefícios e como contratar.",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Revista Plano Vacinal · Vittalis Saúde",
    description: "Planejamento vacinal do bebê: calendário completo, benefícios exclusivos e atendimento em casa.",
    images: [{ url: "/images/revista/hero-og.jpg", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
};

export default function Pagina() {
  return <Revista />;
}
