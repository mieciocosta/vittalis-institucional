import { PaginaLP, metadataLP } from "../_lp/Landing";
import { C } from "./conteudo";

// Landing própria do Google (02/12, pedido da direção), no modelo da página de
// Fonoaudiologia. Sai do app/[especialidade] (COM_ROTA_PROPRIA), mas continua
// em lib/specialties.ts (sitemap, home, botão flutuante e a regra do WhatsApp
// das terapias no check:campanhas).
export const metadata = metadataLP(C);

export default function Pagina() {
  return <PaginaLP c={C} />;
}
