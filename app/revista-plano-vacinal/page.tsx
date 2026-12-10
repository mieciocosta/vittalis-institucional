import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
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

// 10/12: o celular do master abriu a página com o "modo escuro forçado" do navegador, que inverte as
// cores e deixa os números ilegíveis. A página só tem a versão clara: avisamos isso ao navegador.
export const viewport: Viewport = { colorScheme: "only light" };

// Títulos em Plus Jakarta Sans, como a página de Pediatria (08/12, pedido do master)
const fonteTitulos = localFont({
  src: [
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--fonte-ped",
  display: "swap",
});

export default function Pagina() {
  return <div className={fonteTitulos.variable}><Revista /></div>;
}
