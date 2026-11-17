import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import localFont from "next/font/local";
import { BRAND } from "@/lib/brand";
import { HORARIOS, SITE_URL } from "@/lib/config/contato";
import { PASSOS_LOJA, PERGUNTAS_LOJA, SLUG_LOJA } from "@/lib/content/vacinasLoja";
import { Perguntas } from "../campanhas/_componentes/Perguntas";
import { DadosEmpresa } from "../_componentes/DadosEmpresa";
import { Selecao } from "./Selecao";
import s from "./loja.module.css";

// Vacinas e planos vacinais em formato de "lojinha" (17/11, pedido da
// direção: "como se fosse uma loja onde ele escolhe e coloca no carrinho",
// com preço e parcelamento). O pedido fecha no WhatsApp; nada é pago no site.
// Desenho e paleta da página de Pediatria (14/11).

const fonteTitulos = localFont({
  src: [
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--fonte-ped",
  display: "swap",
});

const TITULO = "Vacinas e Planos Vacinais em São Luís | Escolha e envie pelo WhatsApp | Vittalis Saúde";
const DESCRICAO =
  "Escolha as vacinas e o plano vacinal da sua família, veja o valor e o parcelamento e envie a sua seleção pelo WhatsApp. Na clínica no Jardim Renascença ou em casa, em São Luís.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: `${SITE_URL}/${SLUG_LOJA}` },
  keywords: [
    "plano vacinal São Luís", "plano vacinal bebê", "vacinas São Luís", "clínica de vacinação São Luís",
    "vacina HPV São Luís", "vacina herpes zóster São Luís", "vacina em casa São Luís", "vacinação particular São Luís",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: BRAND.name,
    url: `${SITE_URL}/${SLUG_LOJA}`,
    title: TITULO,
    description: DESCRICAO,
    images: [{ url: `${SITE_URL}/images/otim/vac_familia.webp`, width: 1672, height: 941, alt: "Família sorrindo junto" }],
  },
};

export default function Pagina() {
  return (
    <div className={`${s.pagina} ${fonteTitulos.variable}`}>
      <meta name="color-scheme" content="only light" />

      <header className={s.topo}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/otim/logo-vertical.webp" alt="Vittalis Saúde" width={900} height={273} className={s.logo} unoptimized priority />
          </Link>
          <nav className={s.menu} aria-label="Seções da página">
            <a href="#escolha">Vacinas e planos</a>
            <a href="#como">Como funciona</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
          <a href="#escolha" className={s.topoBotao}>Montar minha seleção</a>
        </div>
      </header>

      <main>
        <div className={s.capaFundo}>
          <section className={s.capa} aria-labelledby="t-capa">
            <div>
              <span className={s.selo}>💉 Vacinação particular em São Luís · Jardim Renascença</span>
              <h1 id="t-capa" className={s.capaTitulo}>
                Escolha as vacinas e o <em>plano vacinal</em> da sua família
              </h1>
              <p className={s.capaResumo}>
                Veja o valor e o parcelamento de cada item, monte a sua seleção e envie pelo WhatsApp. A equipe confere a caderneta e agenda na clínica ou na sua casa.
              </p>
              <div className={s.capaAcoes}>
                <a href="#escolha" className={s.botao}>Ver vacinas e planos</a>
                <a href="#como" className={s.botaoSecundario}>Como funciona</a>
              </div>
              <ul className={s.capaSelos}>
                <li>🏠 Na clínica ou em casa</li>
                <li>💳 Parcelamento no cartão</li>
                <li>📒 Caderneta conferida pela equipe</li>
              </ul>
            </div>
            <div className={s.capaFoto}>
              <Image src="/images/otim/vac_mae_bebe.webp" alt="Mãe segurando o bebê no colo" width={1200} height={900} priority sizes="(max-width: 900px) 100vw, 540px" />
            </div>
          </section>
        </div>

        <section id="escolha" className={s.secao} aria-labelledby="t-escolha">
          <span className={s.rotulo}>Vacinas e planos</span>
          <h2 id="t-escolha" className={s.secaoTitulo}>Monte a <em>sua seleção</em></h2>
          <p className={s.secaoSub}>Filtre pela fase da vida, toque em Adicionar e envie tudo de uma vez pelo WhatsApp.</p>
          <Selecao />
          <p className={s.aviso}>
            A indicação de cada vacina depende da idade e da caderneta. A equipe confirma tudo pelo WhatsApp antes de agendar.
          </p>
        </section>

        <section id="como" className={s.comoFundo} aria-labelledby="t-como">
          <div className={s.secao}>
            <span className={s.rotulo}>Simples assim</span>
            <h2 id="t-como" className={s.secaoTitulo}>Como <em>funciona</em></h2>
            <ol className={s.passos}>
              {PASSOS_LOJA.map((p, i) => (
                <li key={p.titulo}>
                  <span className={s.passoNumero} aria-hidden>{i + 1}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="duvidas" className={s.secao} aria-labelledby="t-duvidas">
          <span className={s.rotulo}>Dúvidas</span>
          <h2 id="t-duvidas" className={s.secaoTitulo}>Perguntas <em>frequentes</em></h2>
          <div className={s.perguntas}>
            <Perguntas itens={PERGUNTAS_LOJA} />
          </div>
        </section>
      </main>

      <footer className={s.rodape}>
        <div className={s.rodapeInterno}>
          <div>
            <Image src="/images/otim/logo-vertical.webp" alt="Vittalis Saúde" width={900} height={273} className={s.rodapeLogo} unoptimized />
            <p>Vacinação particular em São Luís, na clínica ou em casa.</p>
          </div>
          <div>
            <strong>Onde estamos</strong>
            <p>{BRAND.street}, {BRAND.city}/{BRAND.state}</p>
            <p>{HORARIOS.semana}<br />{HORARIOS.sabado}</p>
          </div>
          <DadosEmpresa cores={{ texto: "#5f5a58", titulo: "#1a1a1a", link: "#0e8a91" }} />
        </div>
        <p className={s.rodapeFim}>© {BRAND.name} · Imagens ilustrativas · Atendimento particular · <Link href="/politica-de-privacidade">Política de privacidade</Link> · <Link href="/">Site da Vittalis</Link></p>
      </footer>
    </div>
  );
}
