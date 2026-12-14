import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Revista } from "./Revista";

// Plano Vacinal do bebê (13/12, pedido do master): cópia da Revista do Plano Vacinal SEM valores e sem
// carrinho, para os anúncios da Meta. Os botões levam ao WhatsApp da central (7016). A revista original
// (/revista-plano-vacinal, com preços) não muda. Fora do Google pra não competir com a original.
export const metadata: Metadata = {
  title: "Plano Vacinal do bebê | Vittalis Saúde",
  description: "Plano Vacinal do bebê na Vittalis Saúde, em São Luís: todas as vacinas do calendário, em casa ou na clínica, com duas vacinadoras e menos dor.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/plano-vacinal-bebe" },
  openGraph: {
    title: "Plano Vacinal do bebê · Vittalis Saúde",
    description: "Todas as vacinas do bebê, com menos dor, duas vacinadoras e o conforto da sua casa.",
    images: [{ url: "/images/revista/capa-og-quadrada.jpg", width: 1200, height: 1200 }],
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
  return <div className={fonteTitulos.variable}><Revista /></div>;
}
