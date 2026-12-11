import type { Metadata, Viewport } from "next";
import { RevistaPediatria } from "./RevistaPediatria";

// Revista da Pediatria em forma de site (11/12, pedido do master), no modelo da
// revista do Plano Vacinal. Texto e valores em lib/content/revistaPediatria.ts.
export const metadata: Metadata = {
  title: "Revista Pediatria | Vittalis Saúde",
  description: "Consulta pediátrica com retorno incluído, em São Luís: conversa com calma, exame completo e equipe multidisciplinar no mesmo endereço.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/revista-pediatria" },
  openGraph: {
    title: "Revista Pediatria · Vittalis Saúde",
    description: "Consulta pediátrica com retorno incluído, em São Luís.",
    images: [{ url: "/images/revista-pediatria/capa-og2.jpg", width: 1200, height: 1200 }],
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = { colorScheme: "light dark" };

export default function Pagina() {
  return <RevistaPediatria />;
}
