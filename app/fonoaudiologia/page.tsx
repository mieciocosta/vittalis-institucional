import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { SITE_URL } from "@/lib/config/contato";
import { Fono } from "./Fono";
import { FOTOS, PERGUNTAS } from "./conteudo";

// Página própria de Fonoaudiologia Infantil (29/11, pedido da direção: landing
// do Google que encha a agenda das terapeutas). Sai do app/[especialidade]
// (COM_ROTA_PROPRIA), mas continua em lib/specialties.ts (sitemap, home,
// botão flutuante e a regra do WhatsApp das terapias no check:campanhas).
const TITULO = "Fonoaudiólogo Infantil em São Luís - MA | Atraso na Fala e Troca de Letras | Vittalis Saúde";
const DESCRICAO =
  "Fonoaudióloga infantil em São Luís (MA), no Jardim Renascença: avaliação fonoaudiológica brincando para atraso na fala, troca de letras, gagueira e comunicação no autismo (TEA), com orientação para a família. Agende pelo WhatsApp.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: `${SITE_URL}/fonoaudiologia` },
  keywords: [
    "fonoaudiólogo infantil São Luís", "fonoaudióloga infantil São Luís", "fonoaudiologia infantil São Luís", "fono infantil São Luís",
    "fonoaudiólogo São Luís", "atraso na fala", "criança que não fala", "criança de 2 anos que não fala", "troca de letras",
    "gagueira infantil", "avaliação fonoaudiológica", "fono para autismo", "terapia da fala", "fonoaudiólogo Renascença",
    "fonoaudiólogo Cohama", "fonoaudiólogo Calhau", "fonoaudiólogo São José de Ribamar",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: BRAND.name,
    url: `${SITE_URL}/fonoaudiologia`,
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: `${SITE_URL}${FOTOS.capa}`, alt: FOTOS.capaAlt }],
  },
};

export default function Pagina() {
  const clinica = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `Fonoaudiologia Infantil · ${BRAND.name}`,
    description: DESCRICAO,
    url: `${SITE_URL}/fonoaudiologia`,
    medicalSpecialty: "SpeechPathology",
    telephone: BRAND.commercialPhoneTel.replace("tel:", ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.street,
      addressLocality: BRAND.city,
      addressRegion: BRAND.state,
      postalCode: BRAND.cep,
      addressCountry: "BR",
    },
    geo: { "@type": "GeoCoordinates", latitude: BRAND.lat, longitude: BRAND.lng },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "08:00", closes: "16:00" },
    ],
    areaServed: ["São Luís", "São José de Ribamar", "Paço do Lumiar", "Raposa"].map((n) => ({ "@type": "City", name: n })),
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PERGUNTAS.map((p) => ({ "@type": "Question", name: p.pergunta, acceptedAnswer: { "@type": "Answer", text: p.resposta } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinica) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Fono />
    </>
  );
}
