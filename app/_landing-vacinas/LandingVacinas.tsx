import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { ENDERECO, HORARIOS, SITE_URL } from "@/lib/config/contato";
import { RESSALVA } from "@/lib/content/campanhas";
import { BAIRROS_ATENDIDOS, DEPOIMENTOS, FOTO, FOTO_CLINICA, GRUPOS_VACINAS, INTERESSES, NOTA_VACINAS, PASSOS, PERGUNTAS, PERGUNTAS_SEO, PRODUTOS, VARIANTES, type SlugVariante } from "@/lib/content/vacinacao";

// Perguntas da página: as de busca local (SEO, 06/12) primeiro, depois as gerais.
const TODAS_PERGUNTAS = [...PERGUNTAS_SEO, ...PERGUNTAS];
import { LinkRastreado } from "../campanhas/_componentes/Rastreio";
import { Perguntas } from "../campanhas/_componentes/Perguntas";
import { RodapeLegal } from "../campanhas/_componentes/RodapeLegal";
import { Ico } from "../campanhas/_componentes/Icones";
import { fonteTitulo } from "../campanhas/_componentes/fonteTitulo";
import { FormularioVacina } from "./FormularioVacina";
import { LinkWhatsOrigem } from "./LinkWhatsOrigem";
import { MESES_MENSAL, valoresDoMes } from "@/lib/content/revistaMensal";
import { PAGINAS_VACINAS } from "@/lib/content/vacinasPaginas";
import { CATALOGO, avista, itemPorId, parcelas, reais, type Idade } from "@/lib/content/lojaVacinas";
import { PLANOS } from "@/lib/content/revistaPlano";
import { NotaGoogle, VideosFamilias, VIDEOS } from "./ProvaSocial";
import s from "../campanhas/_componentes/campanha.module.css";
import v from "./vacinas.module.css";

// ═══════════════════════════════════════════════════════════════
// LANDING DE VACINAÇÃO (pedido do master, 28/10): /vacinacao,
// /planos-vacinais e /pacotes-de-vacinas são a mesma página, com título,
// ordem dos cards e opção do formulário diferentes (lib/content/vacinacao.ts).
//
// Feita para Google Ads e Meta Ads: HTML estático (abre rápido em 4G), um
// objetivo só (WhatsApp com a mensagem pronta e identificada), nenhum pop-up.
// Usa o visual e os componentes das campanhas (campanha.module.css).
// ═══════════════════════════════════════════════════════════════

/** Título com o trecho de destaque em turquesa e itálico, como na home. */
function Titulo({ texto, destaque }: { texto: string; destaque: string }) {
  const i = texto.indexOf(destaque);
  if (i < 0) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i)}
      <em>{destaque}</em>
      {texto.slice(i + destaque.length)}
    </>
  );
}

export function metadadosDaVariante(slug: SlugVariante): Metadata {
  const p = VARIANTES[slug];
  const url = `${SITE_URL}/${slug}`;
  const imagem = `${SITE_URL}/images/campanhas/${FOTO.arquivo.replace("-hero", "-og")}.jpg`;
  return {
    title: p.meta.titulo,
    description: p.meta.descricao,
    keywords: null,
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: "Vittalis Saúde",
      url,
      title: p.meta.titulo,
      description: p.meta.descricao,
      images: [{ url: imagem, width: 1200, height: 630, alt: FOTO.alt }],
    },
    twitter: { card: "summary_large_image", title: p.meta.titulo, description: p.meta.descricao, images: [imagem] },
  };
}

/** Dados estruturados: a clínica (MedicalClinic) e as perguntas (FAQPage). */
function dadosEstruturados(slug: SlugVariante) {
  const p = VARIANTES[slug];
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalClinic",
      "@id": `${SITE_URL}/#clinica`,
      name: BRAND.name,
      legalName: BRAND.legalName,
      taxID: BRAND.cnpj,
      description: p.meta.descricao,
      url: `${SITE_URL}/${slug}`,
      image: `${SITE_URL}/images/campanhas/${FOTO.arquivo}-1280.webp`,
      telephone: BRAND.commercialPhoneTel.replace("tel:", ""),
      email: BRAND.email,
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
      areaServed: [
        { "@type": "City", name: "São Luís" },
        { "@type": "City", name: "São José de Ribamar" },
        { "@type": "City", name: "Paço do Lumiar" },
        { "@type": "City", name: "Raposa" },
      ],
      medicalSpecialty: "Vacinação",
      availableService: GRUPOS_VACINAS.flatMap((g) => g.vacinas.map((x) => ({ "@type": "MedicalProcedure", name: x.nome, description: x.texto }))),
      sameAs: [BRAND.instagram],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: TODAS_PERGUNTAS.map((q) => ({ "@type": "Question", name: q.pergunta, acceptedAnswer: { "@type": "Answer", text: q.resposta } })),
    },
  ];
}

// ═══ Preços na landing (08/12, pedido do master: "tudo com preço" e "10% de desconto à vista") ═══
// Mesmos valores da loja da /vacinas (lib/content/lojaVacinas.ts) e da revista (lib/content/revistaPlano.ts).
const menorPreco = (f: (i: (typeof CATALOGO)[number]) => boolean) => Math.min(...CATALOGO.filter(f).map((i) => i.preco));
const temIdade = (i: (typeof CATALOGO)[number], ...idades: Idade[]) => idades.some((x) => i.idades.includes(x));
const planoMenor = Math.min(...PLANOS.flatMap((pl) => pl.opcoes.map((o) => o.total)));
const planoMenorAvista = Math.min(...PLANOS.flatMap((pl) => pl.opcoes.map((o) => o.avista)));
const comAvista = (v: number) => `a partir de ${reais(v)} · ${reais(avista(v))} à vista`;
const VALOR_PRODUTO: Record<string, string> = {
  "plano-bebe": `a partir de 10x de ${reais(planoMenor / 10)} · ${reais(planoMenorAvista)} à vista`,
  "idade-certa": `vacinas a partir de ${reais(menorPreco((i) => i.tipo === "individual" && temIdade(i, "crianca", "adolescente")))}`,
  "pacote-mensal": `pacotes a partir de ${reais(menorPreco((i) => i.tipo === "pacote" && temIdade(i, "bebe")))} por mês`,
  gestante: `vacinas a partir de ${reais(menorPreco((i) => temIdade(i, "gestante")))}`,
  "adulto-50": `vacinas a partir de ${reais(menorPreco((i) => temIdade(i, "idoso")))}`,
  domicilio: "taxa de domicílio isenta no Plano Vacinal",
};
/** Vacina da lista "Vacinas que aplicamos" → item da loja (preço). */
const LOJA_POR_VACINA: Record<string, string> = {
  "Vacina contra Hepatite B": "hepb-infantil",
  "Vacina Hexavalente acelular": "hexa",
  "Vacina Pentavalente acelular": "penta",
  "Vacina contra Rotavírus": "rota",
  "Vacina Pneumocócica conjugada": "pneumo15",
  "Vacina Meningocócica B": "menb",
  "Vacina Meningocócica ACWY": "menacwy",
  "Anticorpo contra o VSR": "vsr-bebe",
  "Vacina contra Gripe (Influenza)": "gripe",
  "Vacina contra Febre Amarela": "febre-amarela",
  "Vacina Tríplice Viral e Tetra Viral": "triplice-viral",
  "Vacina contra Varicela (catapora)": "varicela",
  "Vacina contra Hepatite A": "hepa-infantil",
  "Vacina HPV": "hpv",
  "Vacina contra Dengue": "dengue",
  "Vacina dTpa (tríplice bacteriana)": "dtpa",
  "Vacina dTpa na gestação": "dtpa",
  "Vacina contra Gripe na gestação": "gripe",
  "Vacina contra o VSR na gestação": "vsr",
  "Vacina contra Herpes-zóster": "herpes",
  "Vacina Pneumocócica para adultos": "pneumo20",
  "Vacina contra o VSR para adultos": "vsr",
  "Vacina contra Hepatite A e B": "hepab",
  "Vacinas para viagem": "febre-amarela",
};
const ATALHOS = [
  { href: "#planos", rotulo: "Planos e pacotes" },
  { href: "#precos-planos", rotulo: "Preços dos planos" },
  { href: "#vacinas-aplicadas", rotulo: "Vacinas e preços" },
  { href: "#como-funciona", rotulo: "Como funciona" },
  { href: "#onde-estamos", rotulo: "Na clínica ou em casa" },
  { href: "#perguntas", rotulo: "Dúvidas" },
];

export function LandingVacinas({ variante }: { variante: SlugVariante }) {
  const p = VARIANTES[variante];
  const produtos = p.ordem.map((id) => PRODUTOS.find((x) => x.id === id)).filter((x) => x !== undefined);
  const geral = { mensagem: p.mensagemGeral, slug: p.slug, nomeCampanha: p.nome };

  return (
    <div className={`${s.pagina} ${fonteTitulo.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados(variante)) }} />
      <a href="#conteudo" className={s.pular}>Pular para o conteúdo</a>

      <header className={`${s.topo} ${v.topoFixo}`}>
        <div className={s.topoInterno}>
          <Link href="/" aria-label="Vittalis Saúde, página inicial">
            <Image src="/images/campanhas/logo-topo-compacta.png" alt="Vittalis Saúde" width={600} height={182} className={s.logo} unoptimized loading="eager" />
          </Link>
          {/* 08/12, pedido do master: os mesmos botões do topo da /vacinas aqui em cima */}
          <nav className={v.topoAcoes} aria-label="Atalhos">
            <Link href="/vacinas#loja" className={v.topoLink}>Loja de vacinas</Link>
            <Link href="/revista-plano-vacinal" className={v.topoLink}>Planos do bebê</Link>
            <Link href="/vacinas#loja" className={v.topoSacola} aria-label="Ver a loja de vacinas">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2.5 3.5h2.6l2.4 11.2h11l2-8H6.4" /></svg>
            </Link>
            <LinkWhatsOrigem {...geral} nomeCampanha={`${p.nome}: topo`} className={v.topoAgendar}>
              <Ico nome="whats" tamanho={18} /> Agendar vacina
            </LinkWhatsOrigem>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        {/* 1. Topo: título, 3 pontos, WhatsApp e o mini-formulário à vista */}
        <section className={`${s.hero} ${v.heroImpacto}`} aria-labelledby="titulo-vacinacao">
          {/* 08/12, pedido do master: "a primeira parte tem que causar impacto" (igual à /vacinas) */}
          <Image src="/images/otim/vac_familia.webp" alt="" fill priority sizes="100vw" className={v.heroFundo} />
          <div className={`${s.container} ${s.heroGrade}`}>
            <div>
              <p className={s.selo}>{p.selo}</p>
              <h1 id="titulo-vacinacao" className={`${s.titulo} ${fonteTitulo.className}`}>
                <Titulo texto={p.titulo} destaque={p.destaque} />
              </h1>
              <p className={s.subtitulo}>{p.subtitulo}</p>
              <ul className={s.pontos}>
                {p.pontos.map((ponto) => (
                  <li key={ponto} className={s.ponto}>
                    <span className={s.pontoIcone}><Ico nome="check" tamanho={18} /></span>
                    {ponto}
                  </li>
                ))}
              </ul>
              <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoPrimario} ${v.botaoGrande}`}>
                <Ico nome="whats" tamanho={24} /> Falar no WhatsApp
              </LinkWhatsOrigem>
              <p className={v.dicaHero}>Resposta da equipe no horário de atendimento.</p>
              <NotaGoogle />
            </div>

            <div className={s.heroLado}>
              <FormularioVacina slug={p.slug} nomePagina={p.nome} interesses={INTERESSES} interessePadrao={p.interessePadrao} />
            </div>
          </div>
        </section>

        {/* Menu das partes da página, logo abaixo da capa e grudado no topo ao rolar (08/12, pedido do master) */}
        <nav className={v.atalhos} aria-label="Partes da página">
          <div className={v.atalhosTrilho}>
            {ATALHOS.map((x) => <a key={x.href} href={x.href} className={v.atalho}>{x.rotulo}</a>)}
            <Link href="/vacinas#loja" className={`${v.atalho} ${v.atalhoLoja}`}>Loja de vacinas</Link>
          </div>
        </nav>

        {/* 2. Um card por produto, cada um com o próprio WhatsApp */}
        <section className={s.secao} aria-labelledby="planos">
          <div className={s.container}>
            <div className={s.secaoCabeca}>
              <p className={s.etiqueta}>Planos e pacotes</p>
              <h2 id="planos" className={s.secaoTitulo}>Escolha o cuidado da sua família</h2>
              <p className={s.secaoIntro}>Toque no plano e a conversa abre no WhatsApp já dizendo o que você quer saber.</p>
            </div>
            <ul className={v.produtos}>
              {produtos.map((x) => (
                <li key={x.id} className={v.produto}>
                  <div className={v.produtoTopo}>
                    <span className={s.cartaoIcone}><Ico nome={x.icone} tamanho={24} /></span>
                    <h3 className={v.produtoNome}>{x.nome}</h3>
                  </div>
                  <p className={s.cardTexto}>{x.resumo}</p>
                  <ul className={v.produtoItens}>
                    {x.itens.map((item) => (
                      <li key={item}><Ico nome="check" tamanho={18} /> {item}</li>
                    ))}
                  </ul>
                  {(x.valor || VALOR_PRODUTO[x.id]) && <p className={v.produtoValor}>{x.valor || VALOR_PRODUTO[x.id]}</p>}
                  <LinkWhatsOrigem
                    mensagem={x.mensagem}
                    slug={p.slug}
                    nomeCampanha={`${p.nome}: ${x.nome}`}
                    className={`${s.botao} ${s.botaoSecundario} ${v.produtoBotao}`}
                    ariaLabel={`Quero saber mais sobre ${x.nome} pelo WhatsApp`}
                  >
                    <Ico nome="whats" tamanho={20} /> Quero saber mais
                  </LinkWhatsOrigem>
                </li>
              ))}
            </ul>
            <p className={s.ressalva}><Ico nome="info" tamanho={20} /> {RESSALVA}</p>
          </div>
        </section>

        {/* 2-preços. Os dois planos do bebê com preço (08/12, pedido do master: "tudo com preço") */}
        <section className={`${s.secao} ${s.secaoClara}`} aria-labelledby="precos-planos">
          <div className={s.container}>
            <div className={s.secaoCabeca}>
              <p className={s.etiqueta}>Planos vacinais do bebê</p>
              <h2 id="precos-planos" className={s.secaoTitulo}>Quanto custa o <em>Plano Vacinal</em></h2>
              <p className={s.secaoIntro}>Em até 10x sem juros no cartão, ou um valor menor à vista no Pix.</p>
            </div>
            <ul className={v.planosPreco}>
              {PLANOS.flatMap((pl) => pl.opcoes.map((o) => ({ pl, o }))).map(({ pl, o }) => (
                <li key={`${pl.id}-${o.id}`} className={`${v.planoPreco} ${o.id === "maxima" ? v.planoPrecoMax : ""}`}>
                  {o.id === "maxima" && <span className={v.planoSelo}>Proteção mais completa</span>}
                  <p className={v.planoFaixa}>Plano {pl.faixa}</p>
                  <h3 className={v.planoNome}>{o.nome}</h3>
                  <p className={v.planoDetalhe}>{o.detalhe}</p>
                  <p className={v.planoDe}>De <s>{reais(o.de)}</s> por</p>
                  <p className={v.planoValor}><small>em até {o.parcelas}x sem juros de</small><strong>{reais(o.total / o.parcelas)}</strong><span>ou {reais(o.total)} no total</span></p>
                  <p className={v.planoAvista}>À vista no Pix: <b>{reais(o.avista)}</b></p>
                  <LinkWhatsOrigem
                    mensagem={`Olá! Quero o Plano Vacinal ${pl.faixa} · ${o.nome}.`}
                    slug={p.slug}
                    nomeCampanha={`${p.nome}: plano ${pl.faixa} ${o.nome}`}
                    className={`${s.botao} ${s.botaoPrimario} ${v.produtoBotao}`}
                  >
                    <Ico nome="whats" tamanho={20} /> Quero este plano
                  </LinkWhatsOrigem>
                  <Link href="/revista-plano-vacinal#planos" className={v.vacinaLink}>Ver todas as vacinas deste plano</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 2-mensal. Pacote Mensal mês a mês, com o valor normal riscado e o valor do mês (11/12, pedido do master:
            "isso coloca agora na landing page"; a mesma tabela da Revista do Pacote Mensal). Aqui é destino de anúncio:
            a palavra "desconto" fica de fora (check:campanhas), o "De ~~X~~ por Y" diz o mesmo. */}
        {variante === "pacotes-de-vacinas" && (
          <section className={s.secao} aria-labelledby="precos-mensal">
            <div className={s.container}>
              <div className={s.secaoCabeca}>
                <p className={s.etiqueta}>Plano Mensal</p>
                <h2 id="precos-mensal" className={s.secaoTitulo}>O pacote de cada <em>mês</em>, do nascer aos 18 meses</h2>
                <p className={s.secaoIntro}>Você paga só as vacinas do mês do bebê, com valor especial à vista.</p>
              </div>
              <ul className={v.planosPreco}>
                {MESES_MENSAL.map((m) => {
                  const { normal, comDesconto } = valoresDoMes(m);
                  const vsr = m.itens.find((i) => i.opcional);
                  return (
                    <li key={m.id} className={`${v.planoPreco} ${m.combo ? v.planoPrecoMax : ""}`}>
                      {m.combo && <span className={v.planoSelo}>Combo do mês</span>}
                      <p className={v.planoFaixa}>{m.mes}</p>
                      <h3 className={v.planoNome}>{m.titulo}</h3>
                      <p className={v.planoDetalhe}>{m.itens.filter((i) => !i.opcional).map((i) => i.nome).join(" + ")}</p>
                      <p className={v.planoDe}>De <s>{reais(normal)}</s> por</p>
                      <p className={v.planoValor}><small>à vista</small><strong>{reais(comDesconto)}</strong></p>
                      {m.combo?.credito && <p className={v.planoAvista}>💳 ou {reais(m.combo.credito)} no crédito em até {m.combo.parcelas ?? 6}x sem juros</p>}
                      {m.combo && <p className={v.planoAvista}>🏠 {m.combo.bonus}</p>}
                      {vsr && <p className={v.planoAvista}>Opcional: {vsr.nome}, {reais(vsr.avista)} à vista</p>}
                      <LinkWhatsOrigem
                        mensagem={`Olá! Quero o Plano Mensal de ${m.mes.toLowerCase()} do meu bebê.`}
                        slug={p.slug}
                        nomeCampanha={`${p.nome}: mensal ${m.mes}`}
                        className={`${s.botao} ${s.botaoPrimario} ${v.produtoBotao}`}
                      >
                        <Ico nome="whats" tamanho={20} /> Quero o pacote de {m.mes.toLowerCase()}
                      </LinkWhatsOrigem>
                    </li>
                  );
                })}
              </ul>
              <p className={`${v.centro}`} style={{ marginTop: 18 }}>
                <Link href="/revista-plano-mensal" className={v.vacinaLink}>Ver a Revista do Plano Mensal</Link>
              </p>
            </div>
          </section>
        )}

        {/* 2a. Prova social em vídeo (06/12): os mesmos depoimentos dos anúncios */}
        <VideosFamilias
          videos={[VIDEOS.familia, VIDEOS.zoster, VIDEOS.plano, VIDEOS.casa]}
          titulo="Famílias de São Luís que vacinam na Vittalis"
          intro="Gente de verdade, na nossa clínica e em casa, com a nossa equipe."
          classes={{ secao: s.secao, container: s.container, cabeca: s.secaoCabeca, etiqueta: s.etiqueta, titulo: s.secaoTitulo, intro: s.secaoIntro }}
        />

        {/* Botões a mais (08/12, pedido do master: "senti falta de botões na landing de vacinação") */}
        <div className={`${s.container} ${v.centro} ${v.ctaDepoisVideos}`}>
          <LinkWhatsOrigem {...geral} nomeCampanha={`${p.nome}: depois dos vídeos`} className={`${s.botao} ${s.botaoPrimario}`}>
            <Ico nome="whats" tamanho={22} /> Quero vacinar com a Vittalis
          </LinkWhatsOrigem>
        </div>

        {/* 2b. Vacinas que aplicamos (SEO local, 06/12): uma seção por vacina,
            pelo nome genérico, como as clínicas do topo do Google. */}
        <section className={`${s.secao} ${s.secaoClara}`} aria-labelledby="vacinas-aplicadas">
          <div className={s.container}>
            <div className={s.secaoCabeca}>
              <p className={s.etiqueta}>Vacinas</p>
              <h2 id="vacinas-aplicadas" className={s.secaoTitulo}>Vacinas que aplicamos em São Luís</h2>
              <p className={s.secaoIntro}>Do bebê ao adulto 50+, na clínica no Jardim Renascença ou em domicílio.</p>
            </div>
            {GRUPOS_VACINAS.map((g) => (
              <div key={g.titulo} className={v.grupoVacinas}>
                <h3 className={v.grupoTitulo}><Ico nome={g.icone} tamanho={22} /> {g.titulo}</h3>
                <ul className={v.listaVacinas}>
                  {g.vacinas.map((x) => (
                    <li key={x.nome} className={v.vacina}>
                      <h4 className={v.vacinaNome}>{x.nome}</h4>
                      <p className={v.vacinaPara}>{x.para}</p>
                      <p className={s.cardTexto}>{x.texto}</p>
                      <PrecoVacina nome={x.nome} />
                      {x.pagina && <Link href={`/vacinas/${x.pagina}`} className={v.vacinaLink}>Saiba mais sobre a {x.nome.replace("Vacina ", "vacina ")} em São Luís</Link>}
                      <LinkWhatsOrigem mensagem={`Olá! Vi a página de vacinação da Vittalis e quero agendar: ${x.nome}.`} slug={p.slug} nomeCampanha={`${p.nome}: vacina ${x.nome}`} className={v.vacinaBotao}>
                        <Ico nome="whats" tamanho={18} /> Agendar esta vacina
                      </LinkWhatsOrigem>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <p className={s.ressalva}><Ico nome="info" tamanho={20} /> {NOTA_VACINAS}</p>
            <div className={v.centro}>
              <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoPrimario}`}>
                <Ico nome="whats" tamanho={22} /> Saber quais vacinas estão em atraso
              </LinkWhatsOrigem>
            </div>
          </div>
        </section>

        {/* 3. Como funciona */}
        <section className={`${s.secao} ${s.secaoClara}`} aria-labelledby="como-funciona">
          <div className={s.container}>
            <div className={s.secaoCabeca}>
              <p className={s.etiqueta}>Simples assim</p>
              <h2 id="como-funciona" className={s.secaoTitulo}>Como funciona</h2>
            </div>
            <ol className={s.passos}>
              {PASSOS.map((passo, i) => (
                <li key={passo.titulo} className={s.passo}>
                  <span className={s.passoNumero}>
                    <Ico nome={passo.icone} tamanho={26} />
                    <b aria-hidden="true">{i + 1}</b>
                  </span>
                  <div>
                    <h3 className={s.cardTitulo}>{passo.titulo}</h3>
                    <p className={s.cardTexto}>{passo.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={v.centro}>
              <LinkWhatsOrigem {...geral} nomeCampanha={`${p.nome}: como funciona`} className={`${s.botao} ${s.botaoPrimario}`}>
                <Ico nome="whats" tamanho={22} /> Começar agora pelo WhatsApp
              </LinkWhatsOrigem>
            </div>
          </div>
        </section>

        {/* 4. Prova social: foto, endereço, horário e depoimentos reais (se houver) */}
        <section className={s.secao} aria-labelledby="onde-estamos">
          <div className={s.container}>
            <div className={s.secaoCabeca}>
              <p className={s.etiqueta}>Onde estamos</p>
              <h2 id="onde-estamos" className={s.secaoTitulo}>Na clínica ou na sua casa</h2>
            </div>
            <div className={v.onde}>
              <Image
                src={`/images/campanhas/${FOTO_CLINICA.arquivo}.webp`}
                alt={FOTO_CLINICA.alt}
                width={FOTO_CLINICA.largura}
                height={FOTO_CLINICA.altura}
                sizes="(min-width: 1024px) 560px, 100vw"
                className={v.foto}
                loading="lazy"
              />
              <div className={s.contatoInfo}>
                <div className={s.contatoItem}>
                  <span className={s.contatoIcone}><Ico nome="local" /></span>
                  <div>
                    <p className={s.contatoRotulo}>Endereço</p>
                    <p className={s.contatoTexto}>{BRAND.legalAddress}</p>
                    <LinkRastreado href={ENDERECO.mapsUrl} evento="click_maps" slug={p.slug} nomeCampanha={p.nome} externo className={s.contatoLink}>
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
                <div className={s.contatoItem}>
                  <span className={s.contatoIcone}><Ico nome="casa" /></span>
                  <div>
                    <p className={s.contatoRotulo}>Vacinação em domicílio</p>
                    <p className={s.contatoTexto}>Em São Luís, com dia e horário combinados pelo WhatsApp.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={`${v.centro} ${v.ctaDuplo}`}>
              <LinkWhatsOrigem mensagem="Olá! Quero agendar a vacinação em casa." slug={p.slug} nomeCampanha={`${p.nome}: agendar em casa`} className={`${s.botao} ${s.botaoPrimario}`}>
                <Ico nome="whats" tamanho={22} /> Agendar vacinação em casa
              </LinkWhatsOrigem>
              <LinkWhatsOrigem mensagem="Olá! Quero agendar a vacinação na clínica." slug={p.slug} nomeCampanha={`${p.nome}: agendar na clínica`} className={`${s.botao} ${v.botaoClaroBorda}`}>
                Agendar na clínica
              </LinkWhatsOrigem>
            </div>

            <div className={v.bairros}>
              <h3 className={v.grupoTitulo}><Ico nome="local" tamanho={22} /> Vacinação em domicílio nos bairros de São Luís e região</h3>
              <ul className={v.listaBairros}>
                {BAIRROS_ATENDIDOS.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>

            {DEPOIMENTOS.length > 0 && (
              <h3 className={v.grupoTitulo}><span className={v.notaEstrelas} aria-hidden>★★★★★</span> O que as famílias dizem no Google</h3>
            )}
            {DEPOIMENTOS.length > 0 && (
              <ul className={v.depoimentos} aria-label="Avaliações de famílias no Google">
                {DEPOIMENTOS.map((d) => (
                  <li key={d.autor + d.texto} className={v.depoimento}>
                    <blockquote>
                      <p>{d.texto}</p>
                      <footer>{d.autor}{d.detalhe ? `, ${d.detalhe}` : ""}</footer>
                    </blockquote>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* 5. Perguntas frequentes */}
        <section className={`${s.secao} ${s.secaoClara}`} aria-labelledby="perguntas">
          <div className={s.container}>
            <div className={s.secaoCabeca}>
              <p className={s.etiqueta}>Dúvidas</p>
              <h2 id="perguntas" className={s.secaoTitulo}>Perguntas frequentes</h2>
            </div>
            <Perguntas itens={TODAS_PERGUNTAS} />
            <div className={v.centro}>
              <LinkWhatsOrigem {...geral} nomeCampanha={`${p.nome}: dúvidas`} className={`${s.botao} ${s.botaoPrimario}`}>
                <Ico nome="whats" tamanho={22} /> Tirar minha dúvida no WhatsApp
              </LinkWhatsOrigem>
            </div>
          </div>
        </section>

        {/* 6. Chamada final */}
        <section className={s.chamada} aria-labelledby="chamada-final">
          <div className={s.container}>
            <h2 id="chamada-final" className={s.chamadaTitulo}>Vamos montar o calendário da sua família?</h2>
            <p className={s.chamadaTexto}>Chame a equipe no WhatsApp e conte o que você procura.</p>
            <div className={s.botoesChamada}>
              <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoClaro}`}>
                <Ico nome="whats" tamanho={20} /> Falar no WhatsApp
              </LinkWhatsOrigem>
              <a href="#formulario" className={`${s.botao} ${s.botaoContorno}`}>Preencher o formulário</a>
            </div>
          </div>
        </section>
      </main>

      <RodapeLegal />

      {/* Botão fixo do WhatsApp no celular, em todas as seções */}
      <nav className={`${s.barraMobile} ${v.barraUnica}`} aria-label="Ação rápida">
        <LinkWhatsOrigem {...geral} className={`${s.botao} ${s.botaoPrimario}`}>
          <Ico nome="whats" tamanho={22} /> Falar no WhatsApp
        </LinkWhatsOrigem>
      </nav>
    </div>
  );
}

function PrecoVacina({ nome }: { nome: string }) {
  if (nome === "Vacina BCG") return <p className={v.vacinaPreco}><span>Indisponível na rede privada no momento</span></p>;
  const it = itemPorId(LOJA_POR_VACINA[nome] ?? "");
  if (!it) return null;
  const n = parcelas(it.preco);
  return (
    <p className={v.vacinaPreco}>
      <strong>{reais(it.preco)}</strong>
      <span>{n > 1 ? `em até ${n}x · ` : ""}{reais(avista(it.preco))} à vista</span>
      <Link href="/vacinas#loja" className={v.vacinaLoja}>Ver na loja de vacinas</Link>
    </p>
  );
}
