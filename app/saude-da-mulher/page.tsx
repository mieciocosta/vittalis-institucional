import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/config/contato";
import { SaudeMulher } from "./SaudeMulher";

// Landing Saúde da Mulher (15/12, pedido do master). Conteúdo em SaudeMulher.tsx.
const TITULO = "Vacinas para mulheres em São Luís: HPV, gestante e 50+ | Vittalis Saúde";
const DESCRICAO =
  "Vacinas para a mulher em São Luís: HPV, dTpa e gripe na gestação, herpes zóster a partir dos 50. Combos com preço, carrinho e agendamento pelo WhatsApp. Na clínica ou em casa.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: `${SITE_URL}/saude-da-mulher` },
  keywords: ["vacina mulher São Luís", "vacina HPV São Luís", "vacina gestante São Luís", "dTpa gestante", "vacina VSR gestante", "vacina herpes zóster São Luís", "vacina gripe São Luís", "vacinação em casa São Luís"],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Vittalis Saúde",
    url: `${SITE_URL}/saude-da-mulher`,
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: `${SITE_URL}/images/otim/mulher_capa2_og.jpg`, width: 1200, height: 675, alt: "Mulheres de várias idades sorrindo juntas" }],
  },
};

// Título da capa em Plus Jakarta Sans, a mesma letra da Pediatria (08/12, pedido do master: "a primeira parte tem que causar impacto")
const fonteCapa = localFont({
  src: [{ path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" }],
  variable: "--fonte-capa",
  display: "swap",
});

export default function Pagina() {
  return <div className={fonteCapa.variable}><SaudeMulher /></div>;
}
