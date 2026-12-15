import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Revista } from "../revista-plano-vacinal/Revista";

// Revista do Pacote Mensal de Vacinas (11/12, pedido do master: "cria a cópia do plano só que mudando
// algumas coisas, como foto principal, mas o passo a passo deixa igual"). É a mesma revista do Plano
// Vacinal (componente compartilhado, com mensal), em página separada para o plano anual não perder venda.
export const metadata: Metadata = {
  title: "Revista Plano Mensal de Vacinas | Vittalis Saúde",
  description: "Plano Mensal de vacinas do bebê na Vittalis Saúde, em São Luís: as vacinas de cada mês, em casa ou na clínica, com duas vacinadoras.",
  // 10/12, pedido do master: "coloca para visualização pública": a revista entra no Google.
  robots: { index: true, follow: true },
  alternates: { canonical: "/revista-plano-mensal" },
  openGraph: {
    title: "Revista Plano Mensal de Vacinas · Vittalis Saúde",
    description: "As vacinas do bebê mês a mês: em casa ou na clínica, com duas vacinadoras.",
    images: [{ url: "/images/revista/capa-og-plano-mensal.jpg", width: 1200, height: 1200 }],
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
  return <div className={fonteTitulos.variable}><Revista mensal /></div>;
}
