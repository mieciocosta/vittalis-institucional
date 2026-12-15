import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Revista } from "../plano-vacinal-bebe/Revista";

// Plano Mensal do bebê (13/12; 14/12 o master trocou "Pacote" por "Plano Mensal", pedido do master): cópia da Revista do Pacote Mensal SEM valores, para os
// anúncios da Meta. Cada mês leva ao WhatsApp da central (7016). A revista original (/revista-pacote-mensal,
// com preços) não muda. Fora do Google pra não competir com a original.
export const metadata: Metadata = {
  title: "Plano Mensal de vacinas do bebê | Vittalis Saúde",
  description: "Plano mensal de vacinas do bebê na Vittalis Saúde, em São Luís: as vacinas de cada mês, em casa ou na clínica, com duas vacinadoras.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/plano-mensal-bebe" },
  openGraph: {
    title: "Plano Mensal de vacinas · Vittalis Saúde",
    description: "As vacinas do bebê mês a mês: em casa ou na clínica, com duas vacinadoras.",
    images: [{ url: "/images/revista/capa-og-plano-mensal.jpg", width: 1200, height: 1200 }],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { colorScheme: "light dark" };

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
