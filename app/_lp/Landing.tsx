import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { ENDERECO, HORARIOS, SITE_URL, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { Perguntas } from "../campanhas/_componentes/Perguntas";
import { DadosEmpresa } from "../_componentes/DadosEmpresa";
import { AVALIACOES, NOTA_GOOGLE } from "../pediatria/conteudo";
import { BAIRROS } from "../fonoaudiologia/conteudo";
import { FormularioLP } from "./FormularioLP";
import type { ConteudoLP } from "./tipos";
import s from "../fonoaudiologia/fono.module.css";

// Landing de especialidade do Google (02/12, pedido da direção), no mesmo
// desenho da página de Fonoaudiologia: capa com WhatsApp, "você se
// identifica?", sinais, o que a área cuida, como é a avaliação, passo a passo,
// equipe junto, avaliações reais, buscas, dúvidas, formulário e barra fixa no
// celular. Todo botão leva ao WhatsApp do setor de terapias (98 92005-3606)
// pelo LinkWhatsOrigem: conta click_whatsapp, que é a conversão do Google Ads.

const fonteTitulos = localFont({
  src: [
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../../node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--fonte-fono",
  display: "swap",
});

const IconeWhats = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z" /></svg>
);

const AVAL = ["Jéssica A.", "André L.", "Ana A."].map((n) => AVALIACOES.find((a) => a.nome === n)).filter((a): a is (typeof AVALIACOES)[number] => Boolean(a));

const T = ({ t }: { t: [string, string] }) => (<>{t[0]} <em>{t[1]}</em></>);

export function Landing({ c }: { c: ConteudoLP }) {
  const Whats = ({ mensagem = c.mensagem, nome, children, className }: { mensagem?: string; nome: string; children: React.ReactNode; className?: string }) => (
    <LinkWhatsOrigem mensagem={mensagem} slug={c.slug} nomeCampanha={`${c.nome}: ${nome}`} numero={WHATSAPP_TERAPIAS} className={className ?? s.botao}>
      <IconeWhats />
      {children}
    </LinkWhatsOrigem>
  );

  return (
    <div className={`${s.pagina} ${fonteTitulos.variable} ${c.premium ? s.premium : ""}`}>
      <meta name="color-scheme" content="only light" />

      <header className={s.topo}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/otim/logo-vertical.webp" alt="Vittalis Saúde" width={900} height={273} className={s.logo} unoptimized preload />
          </Link>
          <nav className={s.menu} aria-label="Seções da página">
            {c.menu.map((m) => <a key={m.id} href={`#${m.id}`}>{m.rotulo}</a>)}
          </nav>
          <Whats nome="topo" className={s.topoBotao}>{c.botaoCurto}</Whats>
        </div>
      </header>

      <main>
        <div className={s.capaFundo}>
          <section className={s.capa} aria-labelledby="t-capa">
            <div className={s.capaTexto}>
              <span className={s.selo}>{c.capa.selo}</span>
              <h1 id="t-capa" className={s.capaTitulo}>
                {c.capa.antes} <em>{c.capa.destaque}</em> {c.capa.depois}
              </h1>
              <p className={s.capaResumo}>{c.capa.resumo}</p>
              <div className={s.capaAcoes}>
                <Whats nome="capa" className={s.botaoGrande}>{c.botaoGrande}</Whats>
              </div>
              <p className={s.capaNota}>{c.capa.nota}</p>
              <ul className={s.capaSelos}>
                {c.capa.selos.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </div>
            <div className={s.capaFoto}>
              <Image src={c.capa.foto.src} alt={c.capa.foto.alt} width={c.capa.foto.w} height={c.capa.foto.h} preload sizes="(max-width: 900px) 100vw, 560px" />
              {(c.capa.baloes ?? []).slice(0, 4).map((b, i) => (
                <span key={b} className={`${s.balao} ${s[`balao${i + 1}`]}`} aria-hidden>{b}</span>
              ))}
            </div>
          </section>
        </div>

        <section className={s.mae} aria-labelledby="t-mae">
          <div className={s.maeInterno}>
            <div className={s.maeFoto}>
              <Image src={c.identifica.foto.src} alt={c.identifica.foto.alt} width={c.identifica.foto.w} height={c.identifica.foto.h} sizes="(max-width: 900px) 90vw, 440px" />
            </div>
            <div>
              <span className={s.rotulo}>{c.identifica.rotulo}</span>
              <h2 id="t-mae" className={s.secaoTitulo}><T t={c.identifica.titulo} /></h2>
              <ul className={s.sentimentos}>
                {c.identifica.itens.map((t) => <li key={t}>{t}</li>)}
              </ul>
              <p className={s.maeFrase}>{c.identifica.frase}</p>
              <Whats nome="voce se identifica">{c.identifica.botao}</Whats>
            </div>
          </div>
        </section>

        {c.fases && (
          <section id="sinais" className={s.secao} aria-labelledby="t-sinais">
            <span className={s.rotulo}>{c.fases.rotulo}</span>
            <h2 id="t-sinais" className={s.secaoTitulo}><T t={c.fases.titulo} /></h2>
            <p className={s.secaoSub}>{c.fases.sub}</p>
            <ol className={s.fases}>
              {c.fases.itens.map((f) => (
                <li key={f.idade} className={s.fase}>
                  <div className={s.faseTopo}>
                    <strong>{f.idade}</strong>
                    <span>{f.unidade}</span>
                  </div>
                  <ul className={s.faseEspera}>
                    {f.espera.map((e) => <li key={e}>{e}</li>)}
                  </ul>
                  <p className={s.faseAtencao}><span aria-hidden>💛</span> <strong>{c.fases!.atencaoRotulo}</strong> {f.atencao}</p>
                  <LinkWhatsOrigem mensagem={f.msg} slug={c.slug} nomeCampanha={`${c.nome}: ${f.idade} ${f.unidade}`} numero={WHATSAPP_TERAPIAS} className={s.faseBotao}>
                    {f.rotulo} →
                  </LinkWhatsOrigem>
                </li>
              ))}
            </ol>
            <p className={s.aviso}>Estes sinais não fecham diagnóstico. Só a avaliação de um profissional pode dizer o que é preciso.</p>
          </section>
        )}

        <div className={s.cuidadosFundo}>
          <section id="cuidados" className={s.secao} aria-labelledby="t-cuidados">
            <span className={s.rotulo}>{c.cuidados.rotulo}</span>
            <h2 id="t-cuidados" className={s.secaoTitulo}><T t={c.cuidados.titulo} /></h2>
            <p className={s.secaoSub}>{c.cuidados.sub}</p>
            <div className={s.cuidados}>
              {c.cuidados.itens.map((x) => (
                <article key={x.titulo} className={s.cuidado}>
                  <span className={s.cuidadoIcone} aria-hidden>{x.icone}</span>
                  <h3>{x.titulo}</h3>
                  <ul>{x.sinais.map((y) => <li key={y}>{y}</li>)}</ul>
                  <p><strong>{c.cuidados.comoRotulo}</strong> {x.como}</p>
                  <Whats nome={x.titulo} mensagem={`${c.mensagem.replace(/\.$/, "")} (${x.titulo.toLowerCase()}).`} className={s.botaoCartao}>Quero agendar</Whats>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section id="avaliacao" className={s.avaliacao} aria-labelledby="t-avaliacao">
          <div className={s.avaliacaoInterno}>
            <div>
              <span className={s.rotulo}>{c.avaliacao.rotulo}</span>
              <h2 id="t-avaliacao" className={s.secaoTituloEsq}><T t={c.avaliacao.titulo} /></h2>
              <ol className={s.passosAval}>
                {c.avaliacao.itens.map((p) => (
                  <li key={p.titulo}>
                    <span aria-hidden>{p.icone}</span>
                    <div>
                      <h3>{p.titulo}</h3>
                      <p>{p.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className={s.levar}>
                <strong>🎒 O que levar</strong>
                <ul>{c.avaliacao.levar.map((d) => <li key={d}>{d}</li>)}</ul>
              </div>
              <Whats nome="primeira avaliacao">{c.avaliacao.botao}</Whats>
            </div>
            <div className={s.avaliacaoFoto}>
              <Image src={c.avaliacao.foto.src} alt={c.avaliacao.foto.alt} width={c.avaliacao.foto.w} height={c.avaliacao.foto.h} sizes="(max-width: 900px) 90vw, 520px" />
              <p className={s.fotoLegenda}>{c.avaliacao.legenda}</p>
            </div>
          </div>
        </section>

        <section className={s.passosFundo} aria-labelledby="t-passos">
          <div className={s.secao}>
            <span className={s.rotuloClaro}>Simples assim</span>
            <h2 id="t-passos" className={s.tituloClaro}>Do WhatsApp ao primeiro atendimento</h2>
            <ol className={s.passos}>
              {c.passos.map((p, i) => (
                <li key={p.titulo}>
                  <span className={s.passoNum} aria-hidden>{i + 1}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </li>
              ))}
            </ol>
            <div className={s.centro}>
              <Whats nome="passo a passo" className={s.botaoClaro}>Começar pelo WhatsApp</Whats>
            </div>
          </div>
        </section>

        <section className={s.secao} aria-labelledby="t-junto">
          <div className={s.junto}>
            <div className={s.juntoFoto}>
              <Image src={c.junto.foto.src} alt={c.junto.foto.alt} width={c.junto.foto.w} height={c.junto.foto.h} sizes="(max-width: 900px) 90vw, 560px" />
            </div>
            <div className={s.juntoTexto}>
              <span className={s.rotulo}>Tudo no mesmo endereço</span>
              <h2 id="t-junto" className={s.secaoTituloEsq}><T t={c.junto.titulo} /></h2>
              <p>{c.junto.texto}</p>
              <ul className={s.juntoLista}>
                {c.junto.itens.map((j) => (
                  <li key={j.slug}><Link href={`/${j.slug}`}><strong>{j.nome}</strong><span>{j.texto}</span></Link></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={s.depo} aria-labelledby="t-depo">
          <div className={s.secao}>
            <span className={s.rotulo}>Quem já conhece a Vittalis</span>
            <h2 id="t-depo" className={s.secaoTitulo}>O que as <em>famílias</em> dizem da nossa equipe</h2>
            <a href={BRAND.mapsUrl} target="_blank" rel="noopener noreferrer" className={s.notaGoogle}>
              <span className={s.notaG} aria-hidden>G</span>
              <strong>{NOTA_GOOGLE.nota}</strong>
              <span className={s.estrelas} aria-label="5 estrelas">★★★★★</span>
              <span>{NOTA_GOOGLE.total} avaliações no Google</span>
            </a>
            <div className={s.avals}>
              {AVAL.map((a) => (
                <figure key={a.nome} className={s.aval}>
                  <span className={s.estrelas} aria-label="5 estrelas">★★★★★</span>
                  <blockquote>“{a.texto}”</blockquote>
                  <figcaption>{a.nome} · avaliação da clínica no Google</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={s.secao} aria-labelledby="t-buscas">
          <span className={s.rotulo}>{c.buscas.rotulo}</span>
          <h2 id="t-buscas" className={s.secaoTitulo}><T t={c.buscas.titulo} /></h2>
          <div className={s.buscas}>
            {c.buscas.itens.map((b) => (
              <div key={b.busca} className={s.busca}>
                <h3>🔎 {b.busca}</h3>
                <p>{b.resposta}</p>
              </div>
            ))}
          </div>
          <p className={s.bairros}><strong>Perto de você:</strong> {BAIRROS.join(" · ")}.</p>
        </section>

        <section id="duvidas" className={s.secao} aria-labelledby="t-duvidas">
          <h2 id="t-duvidas" className={s.secaoTitulo}><T t={c.perguntas.titulo} /></h2>
          <div className={s.duvidas}><Perguntas itens={c.perguntas.itens} /></div>
          <div className={s.centro}>
            <Whats nome="duvidas">Perguntar no WhatsApp</Whats>
          </div>
        </section>

        <div className={s.finalFundo}>
          <section id="contato" className={s.final} aria-labelledby="t-final">
            <div className={s.finalTexto}>
              <h2 id="t-final">{c.final.titulo}<span>{c.final.sub}</span></h2>
              <p>{c.final.texto}</p>
              <Whats nome="final" className={s.botaoGrande}>{c.botaoGrande}</Whats>
              <ul className={s.finalInfo}>
                <li>📍 {BRAND.street}, Jardim Renascença, São Luís</li>
                <li>🕗 {HORARIOS.semana} · {HORARIOS.sabado}</li>
                <li><a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">🗺️ Abrir no Google Maps</a></li>
              </ul>
            </div>
            <div className={s.finalForm}>
              <h3>{c.final.formTitulo}</h3>
              <p>Deixe seu nome e WhatsApp. A conversa já abre com a sua mensagem pronta.</p>
              <FormularioLP slug={c.slug} nome={c.nome} mensagem={c.mensagem} legenda={c.formulario.legenda} opcoes={c.formulario.opcoes} frase={c.formulario.frase} botao={c.final.formBotao} />
            </div>
          </section>
        </div>
      </main>

      <footer className={s.rodape}>
        <div className={s.rodapeInterno}>
          <DadosEmpresa cores={{ texto: "#c8d6d6", titulo: "#fff", link: "#fff" }} />
          <p className={s.rodapeFim}>
            © {BRAND.name} · Atendimento particular · Imagens ilustrativas ·{" "}
            <Link href="/politica-de-privacidade">Política de privacidade</Link> · <Link href="/">Site da Vittalis</Link>
          </p>
        </div>
      </footer>

      <div className={s.barraWhats}>
        <Whats nome="barra" className={s.barraBotao}>{c.botaoGrande}</Whats>
      </div>
    </div>
  );
}

/** Metadados de SEO da landing (title, description, canonical, Open Graph). */
export function metadataLP(c: ConteudoLP): Metadata {
  const url = `${SITE_URL}/${c.slug}`;
  return {
    title: c.seo.titulo,
    description: c.seo.descricao,
    alternates: { canonical: url },
    keywords: c.seo.palavras,
    robots: { index: true, follow: true },
    openGraph: { type: "website", locale: "pt_BR", siteName: BRAND.name, url, title: c.seo.titulo, description: c.seo.descricao, images: [{ url: `${SITE_URL}${c.capa.foto.src}`, alt: c.capa.foto.alt }] },
  };
}

/** Página completa: dados estruturados (clínica e perguntas) + a landing. */
export function PaginaLP({ c }: { c: ConteudoLP }) {
  const clinica = {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: `${c.nome} · ${BRAND.name}`,
    description: c.seo.descricao,
    url: `${SITE_URL}/${c.slug}`,
    medicalSpecialty: c.seo.especialidade,
    telephone: BRAND.commercialPhoneTel.replace("tel:", ""),
    address: { "@type": "PostalAddress", streetAddress: BRAND.street, addressLocality: BRAND.city, addressRegion: BRAND.state, postalCode: BRAND.cep, addressCountry: "BR" },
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
    mainEntity: c.perguntas.itens.map((p) => ({ "@type": "Question", name: p.pergunta, acceptedAnswer: { "@type": "Answer", text: p.resposta } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(clinica) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
      <Landing c={c} />
    </>
  );
}
