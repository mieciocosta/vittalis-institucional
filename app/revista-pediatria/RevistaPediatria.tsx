import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND, waLink } from "@/lib/brand";
import { ENDERECO, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { reais } from "@/lib/content/revistaPlano";
import { COMO_FUNCIONA, CONSULTA, FAQ_PED, HISTORIA_PED, INCLUI, PARA_QUEM } from "@/lib/content/revistaPediatria";
import { getByCategory } from "@/lib/specialties";
// Mesmo acabamento da revista do Plano Vacinal (11/12, pedido do master: "o site da Pediatria parecido
// com a da vacinação"). Seções pedidas: capa, história, serviços e tudo sobre a consulta e valores.
import r from "../revista-plano-vacinal/revista.module.css";
import t from "../revista-terapias/terapias.module.css";
import p from "./pediatria.module.css";

// Pediatria leva ao WhatsApp do setor de consultas e terapias (decisão da direção de 10/11).
const wa = (m: string) => waLink(m, WHATSAPP_TERAPIAS);
const MSG = "Olá! Vi a Revista da Pediatria no site e quero agendar a consulta pediátrica com retorno.";
const MOMENTOS = [10, 1, 2, 3, 5, 6, 7, 9];
const MSG_DUVIDA = "Olá! Vi a Revista da Pediatria no site e tenho uma dúvida.";

function IconeWhats() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

function IconeCheck() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
}

function Abertura({ num, capitulo, foto, titulo, frase }: { num: string; capitulo: string; foto: string; titulo: ReactNode; frase: string }) {
  return (
    <div className={r.abertura}>
      <img src={foto} alt="" aria-hidden className={r.aberturaFoto} loading="lazy" width={1536} height={1024} />
      <div className={r.aberturaVeu} />
      <div className={r.aberturaDentro}>
        <p className={r.aberturaCapitulo}><span>{num}</span> {capitulo}</p>
        <p className={r.aberturaTitulo}>{titulo}</p>
        <p className={r.aberturaFrase}>{frase}</p>
      </div>
    </div>
  );
}

/** Faixa de desejo entre os capítulos, a mesma das outras revistas. */
function Desejo({ foto, frase, chamada, href }: { foto: string; frase: string; chamada: string; href: string }) {
  return (
    <aside className={r.desejo}>
      <div className={`${r.container} ${r.desejoDentro}`}>
        <img src={foto} alt="" aria-hidden loading="lazy" width={160} height={160} />
        <div>
          <p className={r.desejoFrase}>{frase}</p>
          <p className={r.desejoProva}><span aria-hidden>★★★★★</span> 4,9 no Google · Retorno incluído · Desde 2019</p>
        </div>
        <a href={href} className={r.capaBotaoPrincipal}>{chamada}</a>
      </div>
    </aside>
  );
}

/** O cartão com os valores (usado na capa e na seção da consulta). */
function CartaoValor() {
  const parcela = CONSULTA.credito;
  return (
    <article className={`${t.planoCartao} ${t.planoTop} ${p.cartao}`}>
      <span className={t.planoSelo}><small>★ ★ ★</small><b>Valor de</b><b>campanha</b></span>
      <p className={t.planoMarca}>Pediatria Vittalis</p>
      <h3 className={t.planoNome}>{CONSULTA.nome}</h3>
      <p className={t.planoDetalhe}>Consulta + retorno com a pediatra</p>
      <div className={t.planoPreco}>
        <p className={t.planoDe}>De <s>{reais(CONSULTA.normal)}</s> por</p>
        <div className={t.planoLinha}><span>💠 À vista</span><strong>{reais(CONSULTA.avista)}</strong></div>
        <div className={t.planoLinha}><span>💳 No crédito</span><strong>{reais(parcela)}</strong></div>
      </div>
      <p className={p.economia}>Você economiza {reais(CONSULTA.normal - CONSULTA.avista)} à vista</p>
      <a className={r.capaBotaoPrincipal} href={wa(MSG)} target="_blank" rel="noopener noreferrer"><IconeWhats /> Quero agendar</a>
    </article>
  );
}

export function RevistaPediatria() {
  return (
    <main className={`${r.pagina} ${t.ter} ${p.ped}`}>
      {/* ── TOPO FIXO ── */}
      <nav className={r.topo} aria-label="Navegação da revista">
        <div className={r.topoDentro}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={r.topoLogo} />
          <div className={r.topoLinks}>
            <a href="#historia">História</a>
            <a href="#servicos">Serviços</a>
            <a href="#consulta">A consulta e valores</a>
          </div>
          <a className={t.topoWhats} href={wa(MSG)} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp"><IconeWhats /></a>
        </div>
      </nav>

      {/* ── CAPA ── */}
      <header id="topo" className={r.capaImpacto}>
        <img src="/images/revista-pediatria/capa.webp" alt="Pediatra da Vittalis sorrindo para um bebê na consulta" className={`${r.capaImpactoFoto} ${p.capaFoto}`} width={2096} height={1024} fetchPriority="high" />
        <img src="/images/revista-pediatria/capa.webp" alt="" aria-hidden className={`${r.capaImpactoDesfoque} ${p.capaFoto}`} width={2096} height={1024} />
        <div className={r.capaImpactoVeu} />
        <div className={`${r.capaImpactoDentro} ${p.capaDentro}`}>
          <div className={r.capaImpactoTexto}>
            <p className={r.capaImpactoSelo}>Pediatria · Vittalis Saúde</p>
            <h1 className={r.lxCapaTitulo}>Cuidar do seu filho <em>sem pressa</em></h1>
            <p className={r.capaImpactoSub}>Consulta pediátrica com tempo para ouvir a família, exame completo e retorno incluído. Do recém-nascido ao adolescente, em São Luís.</p>
            <ul className={r.capaSelos}>
              <li><IconeCheck /> Retorno incluído</li>
              <li><IconeCheck /> Do recém-nascido ao adolescente</li>
              <li><IconeCheck /> Desde 2019 em São Luís</li>
              <li><IconeCheck /> 4,9 no Google</li>
            </ul>
            <div className={p.capaPreco}>
              <span>Valor de campanha</span>
              <s>{reais(CONSULTA.normal)}</s>
              <b>{reais(CONSULTA.avista)} <small>à vista</small></b>
              <i>ou {reais(CONSULTA.credito)} no crédito · com retorno</i>
            </div>
            <a className={r.capaBotaoPrincipal} href="#consulta">Ver tudo sobre a consulta</a>
          </div>
        </div>
      </header>

      {/* ── 01 · HISTÓRIA ── */}
      <Abertura
        num="01" capitulo="Nossa história" foto="/images/otim/n_desenvolvimento_infantil.webp"
        titulo={<>As famílias pediram mais, e nós <em>crescemos juntos</em></>}
        frase="Da vacinação à pediatria: o mesmo carinho que as famílias de São Luís conhecem desde 2019."
      />
      <section id="historia" className={r.hsSecao}>
        <div className={r.container}>
          <div className={r.hsTopo}>
            <div className={r.hsColagem}>
              <img className={r.hsFotoGrande} src="/images/revista-pediatria/conquista-8.webp" alt="Mãe e bebê com o certificado de presença da Vittalis" loading="lazy" width={600} height={720} />
              <img className={r.hsFotoPequena} src="/images/revista-pediatria/dra.webp" alt="Pediatra da Vittalis no consultório" loading="lazy" width={1080} height={1308} />
              <span className={r.hsSelo}><small>desde</small><b>2019</b><small>São Luís</small></span>
            </div>
            <div>
              <p className={r.lxEtiqueta}><span>01</span> Nossa essência</p>
              <h2 className={r.lxTitulo}>Desde 2019, <em>cuidando de vidas</em></h2>
              <p className={r.hsLead}>{HISTORIA_PED[0]}</p>
              <div className={r.lxTexto}>{HISTORIA_PED.slice(1).map((x) => <p key={x.slice(0, 20)}>{x}</p>)}</div>
            </div>
          </div>
        </div>
        <div className={r.hsNumeros}>
          <div className={r.container}>
            <ul>
              <li><b>2019</b><span>o começo de tudo, em São Luís</span></li>
              <li><b>4,9<i>★</i></b><span>nota das famílias no Google</span></li>
              <li><b>0 a 18</b><span>anos: do recém-nascido ao adolescente</span></li>
              <li><b>+1</b><span>retorno já incluído na consulta</span></li>
            </ul>
          </div>
        </div>
        <figure className={r.hsCitacao}>
          <div className={r.container}>
            <span aria-hidden className={r.hsAspas}>&ldquo;</span>
            <blockquote>{HISTORIA_PED[2]}</blockquote>
            <figcaption>Vittalis Saúde</figcaption>
          </div>
        </figure>
      </section>

      <Desejo foto="/images/revista-pediatria/conquista-10.webp" frase="Imagine sair da consulta sabendo exatamente o que fazer, e com o retorno já garantido." chamada="Ver os valores" href="#valores" />

      {/* ── 02 · SERVIÇOS ── */}
      <section id="servicos" className={r.svSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>02</span> Tudo num lugar só</p>
            <h2 className={r.lxTitulo}>Todos os nossos <em>serviços</em></h2>
            <p className={r.lxSub}>Consultas, vacinação e terapias no mesmo endereço, com uma equipe que conversa entre si.</p>
          </div>
          <div className={r.svGrade}>
            <article className={`${r.svCartao} ${r.svGrande}`}>
              <img src="/images/otim/pediatria_02.webp" alt="Pediatra examinando um menino" loading="lazy" width={1200} height={675} />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>🩺 Consultas médicas</p>
                <h3>Especialistas que <em>acolhem</em></h3>
                <p>Pediatria, neuropediatria e outras especialidades, com tempo para ouvir a sua família.</p>
                <div className={r.svBotoes}>{getByCategory("medica").map((e) => <Link key={e.slug} href={`/${e.slug}`}>{e.name}</Link>)}</div>
              </div>
            </article>
          </div>
          <div className={r.svGrade}>
            <article className={r.svCartao}>
              <img src="/images/revista/beneficio-simultanea.webp" alt="Duas vacinadoras da Vittalis vacinando um bebê no colo da mãe" loading="lazy" width={1500} height={1000} />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>💉 Vacinação</p>
                <h3>Proteção com <em>menos dor</em></h3>
                <p>Duas vacinadoras, na clínica ou na sua casa, com o calendário do bebê planejado.</p>
                <div className={r.svBotoes}>
                  <Link href="/revista-plano-vacinal">Revista Plano Vacinal</Link>
                  <Link href="/vacinas">Vacinas para toda a família</Link>
                </div>
              </div>
            </article>
            <article className={r.svCartao}>
              <img src="/images/otim/n_terapia_ocupacional_sensorial.webp" alt="Terapeuta e menino na rede de integração sensorial" loading="lazy" width={1536} height={1024} />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>🧩 Terapias</p>
                <h3>Cada conquista <em>importa</em></h3>
                <p>Fono, psicologia, terapia ocupacional, ABA e muito mais.</p>
                <div className={r.svBotoes}>
                  <Link href="/revista-terapias">Revista Plano Terapêutico</Link>
                  {getByCategory("terapia").slice(0, 3).map((e) => <Link key={e.slug} href={`/${e.slug}`}>{e.name}</Link>)}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── 03 · A CONSULTA E VALORES ── */}
      <Abertura
        num="03" capitulo="A consulta pediátrica" foto="/images/otim/pediatria_01.webp"
        titulo={<>Tudo sobre a consulta, <em>e os valores</em></>}
        frase="Conversa com calma, exame completo e um retorno já incluído."
      />
      <section id="consulta" className={r.lxSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>03</span> O que está incluído</p>
            <h2 className={r.lxTitulo}>Uma consulta <em>completa</em></h2>
          </div>
          <ul className={p.inclui}>
            {INCLUI.map((x) => (
              <li key={x.titulo}><span aria-hidden>{x.icone}</span><strong>{x.titulo}</strong><p>{x.texto}</p></li>
            ))}
          </ul>

          <div className={p.duas}>
            <div>
              <h3 className={p.sub}>Quando levar o seu filho</h3>
              <ul className={p.lista}>{PARA_QUEM.map((x) => <li key={x}><IconeCheck /> {x}</li>)}</ul>
            </div>
            <div>
              <h3 className={p.sub}>Como funciona</h3>
              <ol className={p.passos}>
                {COMO_FUNCIONA.map((x, i) => <li key={x.titulo}><b>{i + 1}</b><div><strong>{x.titulo}</strong><span>{x.texto}</span></div></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <Desejo foto="/images/revista-pediatria/conquista-1.webp" frase="Uma pediatra que ouve com calma, um espaço feito para crianças e um mimo na saída." chamada="Quero agendar" href={wa(MSG)} />
      <section id="valores" className={`${r.final} ${t.plano}`}>
        <div className={r.container}>
          <p className={r.sbEtiqueta}><span>✦</span> Valores</p>
          <h2 className={r.lxTituloClaro}>Consulta pediátrica <em>com retorno</em></h2>
          <p>Valor de campanha, com o retorno incluído.</p>
          <div className={`${t.planos} ${p.planos}`}><CartaoValor /></div>
        </div>
      </section>

      {/* ── CADA CONSULTA É UM MOMENTO (quadros dourados, como os formandos do Plano Vacinal) ── */}
      <section id="momentos" className={r.fmSecao} aria-labelledby="mm-titulo">
        <div className={r.container}>
          <p className={r.fmEtiqueta}>🎈 Na Vittalis</p>
          <h2 id="mm-titulo" className={r.fmTitulo}>Cada consulta vira <em>um momento especial</em></h2>
          <p className={r.fmSub}>Certificado de presença, balão e um mimo na saída: as crianças saem sorrindo e querem voltar.</p>
          <div className={r.fmGrade}>
            {MOMENTOS.map((n, k) => (
              <figure key={n} className={r.fmQuadro} style={{ animationDelay: `${k * 0.6}s` }}>
                <img src={`/images/revista-pediatria/conquista-${n}.webp`} alt="Criança com o certificado e o balão da Vittalis" loading="lazy" width={600} height={720} />
                <figcaption>⭐ Saiu sorrindo</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── DÚVIDAS ── */}
      <section id="duvidas" className={r.lxSecaoCreme}>
        <div className={r.container}>
          <p className={r.lxEtiqueta}>Dúvidas frequentes</p>
          <h2 className={r.lxTitulo}>Perguntas que as famílias fazem</h2>
          <div className={r.faq}>
            {FAQ_PED.map((f, i) => <details key={f.p} open={i === 0}><summary>{f.p}</summary><p>{f.r}</p></details>)}
          </div>
          <p className={r.faqMais}>
            Ficou outra dúvida?{" "}
            <a className={r.linkAzul} href={wa(MSG_DUVIDA)} target="_blank" rel="noopener noreferrer">Pergunte à equipe no WhatsApp</a>
          </p>
        </div>
      </section>

      <section className={r.final}>
        <div className={r.container}>
          <h2 className={r.lxTituloClaro}>Será uma alegria acolher <em>o seu pequeno</em></h2>
          <p>Fale com a equipe e agende a consulta pediátrica com retorno.</p>
          <div className={r.finalBotoes}>
            <a className={r.capaBotaoPrincipal} href={wa(MSG)} target="_blank" rel="noopener noreferrer"><IconeWhats /> Agendar a consulta</a>
          </div>
        </div>
      </section>

      <footer className={r.rodape}>
        <div className={r.container}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={r.logoRodape} />
          <p><strong>Nosso endereço</strong><br />{BRAND.street}<br />São Luís, MA · <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">Ver no mapa</a></p>
          <p><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">@vittalissaudeslz</a> · <Link href="/">vittalissaude.com.br</Link></p>
          <p className={r.legal}>{BRAND.legalName} · CNPJ {BRAND.cnpj}<br />{BRAND.legalAddress}<br /><Link href="/politica-de-privacidade">Política de privacidade</Link><br />Imagens ilustrativas.</p>
        </div>
      </footer>
    </main>
  );
}
