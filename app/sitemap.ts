import type { MetadataRoute } from "next";
import { CAMPANHAS } from "@/lib/content/campanhas";
import { SLUGS_VARIANTES } from "@/lib/content/vacinacao";
import { getAllSlugs } from "@/lib/specialties";
import { SITE_URL } from "@/lib/config/contato";
import { PAGINAS_VACINAS } from "@/lib/content/vacinasPaginas";

// Site estático: o sitemap é gerado uma vez no build.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    ...getAllSlugs().map((slug) => ({ url: `${SITE_URL}/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...CAMPANHAS.map((c) => ({ url: `${SITE_URL}/campanhas/${c.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    // /vacinacao já vem das especialidades; as outras duas variações da landing:
    ...SLUGS_VARIANTES.filter((slug) => slug !== "vacinacao").map((slug) => ({ url: `${SITE_URL}/${slug}`, changeFrequency: "monthly" as const, priority: 0.9 })),
    // Landing "Vacinas para toda a família" (10/11), destino dos anúncios de vacina.
    { url: `${SITE_URL}/vacinas`, changeFrequency: "monthly" as const, priority: 0.9 },
    { url: `${SITE_URL}/saude-da-mulher`, changeFrequency: "monthly" as const, priority: 0.8 },
    // Uma página por vacina (06/12): /vacinas/hpv-em-sao-luis etc.
    ...PAGINAS_VACINAS.map((p) => ({ url: `${SITE_URL}/vacinas/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    // Revista Plano Vacinal (10/12, pública por ordem do master).
    { url: `${SITE_URL}/revista-plano-vacinal`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${SITE_URL}/revista-plano-mensal`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${SITE_URL}/revista-terapias`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${SITE_URL}/revista-pediatria`, changeFrequency: "weekly" as const, priority: 0.9 },
    { url: `${SITE_URL}/politica-de-privacidade`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
