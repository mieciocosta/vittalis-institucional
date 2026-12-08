import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BRAND } from "@/lib/brand";
import { ENDERECO, HORARIOS, SITE_URL } from "@/lib/config/contato";
import { BAIRROS_ATENDIDOS, DEPOIMENTOS, FOTO, NOTA_VACINAS } from "@/lib/content/vacinacao";
import { PAGINAS_VACINAS, paginaVacina } from "@/lib/content/vacinasPaginas";
import { LinkRastreado } from "../../campanhas/_componentes/Rastreio";
import { Perguntas } from "../../campanhas/_componentes/Perguntas";
import { RodapeLegal } from "../../campanhas/_componentes/RodapeLegal";
import { Ico } from "../../campanhas/_componentes/Icones";
import { fonteTitulo } from "../../campanhas/_componentes/fonteTitulo";
import { LinkWhatsOrigem } from "../../_landing-vacinas/LinkWhatsOrigem";
import { NotaGoogle, VideosFamilias, VIDEOS } from "../../_landing-vacinas/ProvaSocial";

/** Páginas de vacina de adulto: mostram o depoimento de adulto. */
const ADULTO = new Set(["herpes-zoster-em-sao-luis", "hpv-em-sao-luis", "dengue-em-sao-luis", "gripe-em-sao-luis", "vsr-em-sao-luis"]);
import s from "../../campanhas/_componentes/campanha.module.css";
import v from "../../_landing-vacinas/vacinas.module.css";

// ═══════════════════════════════════════════════════════════════
// UMA PÁGINA POR VACINA (pedido do master, 06/12): /vacinas/hpv-em-sao-luis,
// /vacinas/herpes-zoster-em-sao-luis… Texto em lib/content/vacinasPaginas.ts.
// Feita para a busca local do Google ("vacina HPV São Luís"): título com a
// cidade, endereço, bairros do domicílio, perguntas e dados estruturados.
// ═══════════════════════════════════════════════════════════════

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGINAS_VACINAS.map((p) => ({ vacina: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ vacina: string }> }): Promise<Metadata> {
  const { vacina } = await params;
  const p = paginaVacina(vacina);
  if (!p) return {};
  const url = `${SITE_URL}/vacinas/${p.slug}`;
  const imagem = `${SITE_URL}/images/campanhas/${FOTO.arquivo.replace("-hero", "-og")}.jpg`;
  return {
    title: p.meta.titulo,
    description: p.meta.descricao,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { type: "website", locale: "pt_BR", siteName: "Vittalis Saúde", url, title: p.meta.titulo, description: p.meta.descricao, images: [{ url: imagem, width: 1200, height: 630, alt: FOTO.alt }] },
    twitter: { card: "summary_large_image", title: p.meta.titulo, description: p.meta.descricao, images: [imagem] },
  };
}

export default async function PaginaDaVacina({ params }: { params: Promise<{ vacina: string }> }) {
  const { vacina } = await params;
  const p = paginaVacina(vacina);
  if (!p) notFound();
  const url = `${SITE_URL}/vacinas/${p.slug}`;
  const geral = { mensagem: p.mensagem, slug: `vacina-${p.slug}`, nomeCampanha: p.nome };
  const outras = PAGINAS_VACINAS.filter((x) => x.slug !== p.slug);

  const dados = [
    {
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      name: p.titulo,
      url,
      description: p.meta.descricao,
      inLanguage: "pt-BR",
      about: { "@type": "MedicalProcedure", name: p.nome },
      provider: { "@id": `${SITE_URL}/#clinica` },
    },
    {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/#clinica`,
      name: BRAND.name,
      url: SITE_URL,
      telephone: BRAND.commercialPhoneTel.replace("tel:", ""),
      address: { "@type": "PostalAddress", streetAddress: BRAND.street, addressLocality: BRAND.city, addressRegion: BRAND.state, postalCode: BRAND.cep, addressCountry: "BR" },
      geo: { "@type": "GeoCoordinates", latitude: BRAND.lat, longitude: BRAND.lng },
      areaServed: ["São Luís", "São José de Ribamar", "Paço do Lumiar", "Raposa"].map((name) => ({ "@type": "City", name })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: p.perguntas.map((q) => ({ "@type": "Question", name: q.pergunta, acceptedAnswer: { "@type": "Answer", text: q.resposta } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Clínica de vacinação", item: `${SITE_URL}/vacinacao` },
        { "@type": "ListItem", position: 3, name: p.titulo, item: url },
      ],
    },
  ];

  return (
    <div className={`${s.pagina} ${fonteTitulo.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dados) }} />
      <a href="#conteudo" className={s.pular}>Pular para o conteúdo</a>

      <header className={s.topo}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/campanhas/logo-topo-compacta.png" alt="Vittalis Saúde" width={600} height={182} className={s.logo} unoptimized loading="eager" />
          </Link>
          <LinkRastreado href={BRAND.commercialPhoneTel} evento="click_phone" slug={geral.slug} nomeCampanha={p.nome} className={s.topoTelefone}>
            <Ico nome="telefone" tamanho={18} /> {BRAND.commercialPhone}
          </LinkRastreado>
        </div>
      </header>

      <main id="conteudo">
        <section className={s.hero} aria-labelledby="titulo-vacina">
          <div className={s.container}>
            <nav aria-label="Você está em" className={v.trilha}>
              <Link href="/">Início</Link> › <Link href="/vacinacao">Clínica de vacinação</Link> › <span>{p.nome}</span>
            </nav>
            <p className={s.selo}>Vacinação particular em São Luís</p>
            <h1 id="titulo-vacina" className={`${s.titulo} ${fonteTitulo.className}`}>{p.titulo}</h1>
            <p className={s.subtitulo}>{p.resumo}</p>
            <ul className={s.pontos}>
              {["Aplicação por enfermagem", "Na clínica ou em casa", "Lembrete das próximas doses"].map((ponto) => (
                <li key={ponto} className={s.ponto}>
                  <span className={s.pontoIcone}><Ico nome="check" tamanho={18} /></span>
                  {ponto}
                </li>
              ))}
            </ul>
            <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoPrimario} ${v.botaoGrande}`}>
              <Ico nome="whats" tamanho={24} /> Falar sobre a {p.nome.replace("Vacina ", "vacina ")} no WhatsApp
            </LinkWhatsOrigem>
            <NotaGoogle />
          </div>
        </section>

        <section className={s.secao} aria-labelledby="para-quem">
          <div className={s.container}>
            <div className={v.duasColunas}>
              <div>
                <h2 id="para-quem" className={s.secaoTitulo}>Para quem é indicada</h2>
                <ul className={v.produtoItens}>
                  {p.paraQuem.map((i) => <li key={i}><Ico nome="check" tamanho={18} /> {i}</li>)}
                </ul>
              </div>
              <div>
                <h2 className={s.secaoTitulo}>Como é o esquema</h2>
                <ul className={v.produtoItens}>
                  {p.esquema.map((i) => <li key={i}><Ico nome="check" tamanho={18} /> {i}</li>)}
                </ul>
              </div>
            </div>
            <p className={s.ressalva}><Ico nome="info" tamanho={20} /> {NOTA_VACINAS}</p>
          </div>
        </section>

        <section className={`${s.secao} ${s.secaoClara}`} aria-labelledby="por-que">
          <div className={s.container}>
            <h2 id="por-que" className={s.secaoTitulo}>Por que vacinar</h2>
            {p.porque.map((t) => <p key={t} className={v.paragrafo}>{t}</p>)}
            <div className={v.centro}>
              <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoPrimario}`}>
                <Ico nome="whats" tamanho={22} /> Tirar dúvidas pelo WhatsApp
              </LinkWhatsOrigem>
            </div>
          </div>
        </section>

        {/* Prova social em vídeo (06/12): adulto vê o depoimento de adulto, bebê vê o da família */}
        <VideosFamilias
          videos={ADULTO.has(p.slug) ? [VIDEOS.zoster, VIDEOS.casa] : [VIDEOS.familia, VIDEOS.casa]}
          titulo="Quem já vacinou na Vittalis"
          intro="Na clínica no Jardim Renascença ou em casa, com a nossa equipe."
          classes={{ secao: s.secao, container: s.container, cabeca: s.secaoCabeca, etiqueta: s.etiqueta, titulo: s.secaoTitulo, intro: s.secaoIntro }}
        />

        <section className={s.secao} aria-labelledby="onde">
          <div className={s.container}>
            <h2 id="onde" className={s.secaoTitulo}>{p.nome} na clínica ou em casa</h2>
            <div className={s.contatoInfo}>
              <div className={s.contatoItem}>
                <span className={s.contatoIcone}><Ico nome="local" /></span>
                <div>
                  <p className={s.contatoRotulo}>Clínica Vittalis Saúde</p>
                  <p className={s.contatoTexto}>{BRAND.legalAddress}</p>
                  <LinkRastreado href={ENDERECO.mapsUrl} evento="click_maps" slug={geral.slug} nomeCampanha={p.nome} externo className={s.contatoLink}>
                    Abrir no Google Maps
                  </LinkRastreado>
                </div>
              </div>
              <div className={s.contatoItem}>
                <span className={s.contatoIcone}><Ico nome="relogio" /></span>
                <div>
                  <p className={s.contatoRotulo}>Horário</p>
                  <p className={s.contatoTexto}>{HORARIOS.semana}<br />{HORARIOS.sabado}</p>
                </div>
              </div>
            </div>
            <div className={v.bairros}>
              <h3 className={v.grupoTitulo}><Ico nome="casa" tamanho={22} /> Vacinação em domicílio nos bairros</h3>
              <ul className={v.listaBairros}>
                {BAIRROS_ATENDIDOS.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>

            {/* Avaliações reais do Google (06/12) */}
            <h3 className={v.grupoTitulo} style={{ marginTop: 32 }}><span className={v.notaEstrelas} aria-hidden>★★★★★</span> O que as famílias dizem no Google</h3>
            <ul className={v.depoimentos} aria-label="Avaliações de famílias no Google">
              {(ADULTO.has(p.slug) ? DEPOIMENTOS.slice(2, 5) : DEPOIMENTOS.slice(0, 3)).map((d) => (
                <li key={d.autor} className={v.depoimento}>
                  <blockquote>
                    <p>{d.texto}</p>
                    <footer>{d.autor}{d.detalhe ? `, ${d.detalhe}` : ""}</footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`${s.secao} ${s.secaoClara}`} aria-labelledby="perguntas">
          <div className={s.container}>
            <h2 id="perguntas" className={s.secaoTitulo}>Perguntas sobre a {p.nome.replace("Vacina ", "vacina ")}</h2>
            <Perguntas itens={p.perguntas} />
          </div>
        </section>

        <section className={s.secao} aria-labelledby="outras">
          <div className={s.container}>
            <h2 id="outras" className={s.secaoTitulo}>Outras vacinas em São Luís</h2>
            <ul className={v.listaBairros}>
              {outras.map((x) => <li key={x.slug}><Link href={`/vacinas/${x.slug}`}>{x.titulo}</Link></li>)}
              <li><Link href="/vacinacao">Todas as vacinas da clínica</Link></li>
            </ul>
          </div>
        </section>

        <section className={s.chamada} aria-labelledby="chamada-final">
          <div className={s.container}>
            <h2 id="chamada-final" className={s.chamadaTitulo}>Vamos organizar a sua vacinação?</h2>
            <p className={s.chamadaTexto}>Chame a equipe no WhatsApp. A conversa já abre dizendo que é sobre a {p.nome.replace("Vacina ", "vacina ")}.</p>
            <div className={s.botoesChamada}>
              <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoClaro}`}>
                <Ico nome="whats" tamanho={20} /> Falar no WhatsApp
              </LinkWhatsOrigem>
            </div>
          </div>
        </section>
      </main>

      <RodapeLegal />

      <nav className={`${s.barraMobile} ${v.barraUnica}`} aria-label="Ação rápida">
        <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoPrimario}`}>
          <Ico nome="whats" tamanho={22} /> Falar no WhatsApp
        </LinkWhatsOrigem>
      </nav>
    </div>
  );
}
