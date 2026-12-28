import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config/contato";
import { Menu } from "./Menu";

// Menu do link na bio do Instagram (@vittalissaudeslz), pedido da direção em
// 28/12. Substitui o link antigo, que era uma página do Canva hospedada no
// domínio de outra empresa (experthomeservices.my.canva.site) e levava todos
// os temas para a central de vacinas. Aqui cada área cai no WhatsApp certo.
// Fora do índice: é página de entrada de tráfego do Instagram, não deve
// competir com as landings no Google.
const TITULO = "Vittalis Saúde | Vacinação, Terapias e Consultas em São Luís";
const DESCRICAO =
  "Escolha o atendimento e fale com a equipe da Vittalis Saúde pelo WhatsApp: vacinação na clínica ou em casa, terapias, consultas e neurofeedback em São Luís.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: `${SITE_URL}/menu` },
  robots: { index: false, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Vittalis Saúde",
    url: `${SITE_URL}/menu`,
    title: TITULO,
    description: DESCRICAO,
  },
};

export default function PaginaMenu() {
  return <Menu />;
}
