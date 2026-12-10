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
  // 10/12, pedido do master: "coloca para visualização pública": a revista entra no Google.
  robots: { index: true, follow: true },
  alternates: { canonical: "/revista-plano-vacinal" },
  openGraph: {
    title: "Revista Plano Vacinal · Vittalis Saúde",
    description: "Planejamento vacinal do bebê: calendário completo, benefícios exclusivos e atendimento em casa.",
    images: [{ url: "/images/revista/capa-og-quadrada.jpg", width: 1200, height: 1200 }],
    locale: "pt_BR",
    type: "website",
  },
};

// 10/12: o celular do master abriu a página com o "modo escuro forçado" do navegador, que inverte as
// cores (a logo branca ficava preta). "only light" não bastou no navegador dele. Declarando "light dark",
// o navegador entende que a página já cuida do escuro e não força nada; as cores são as mesmas nos dois.
export const viewport: Viewport = { colorScheme: "light dark" };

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
