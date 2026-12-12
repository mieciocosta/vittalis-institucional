import Link from "next/link";
import type { ReactNode } from "react";
import { BRAND, waLink } from "@/lib/brand";
import { ENDERECO, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { reais } from "@/lib/content/revistaPlano";
import {
  CASULO, CONQUISTAS_TEXTO, DIFERENCIAIS, FAQ_TER, HISTORIA_TER, NA_PRATICA, PLANOS_TER, SERVICOS_TER,
} from "@/lib/content/revistaTerapias";
import { getByCategory } from "@/lib/specialties";
// O mesmo acabamento da revista do Plano Vacinal (10/12, pedido do master: "quero que a revista de
// terapia fique tão linda como a de vacinas"): capa em tela cheia, aberturas de capítulo, colagem com o
// selo de 2019, faixa de números, jornada em arcos, citação, faixas de desejo, quadros dourados.
import r from "../revista-plano-vacinal/revista.module.css";
import t from "./terapias.module.css";

const MSG = "Olá! Vi a Revista do Plano Terapêutico no site e quero saber mais sobre a Terapia Casulo Vittalis.";
const MSG_PLANO = "Olá! Vi a Revista do Plano Terapêutico no site e quero montar o plano terapêutico do meu filho.";
const wa = (m: string) => waLink(m, WHATSAPP_TERAPIAS);

/** Fotos dos diferenciais, na ordem de DIFERENCIAIS. */
const FOTOS_DIF = [
  "/images/otim/n_neuropsicologia.webp",
  "/images/revista-terapias/conquista-2.webp",
  "/images/revista-terapias/conquista-5.webp",
  "/images/otim/multidisciplinar_02.webp",
  "/images/otim/n_nutricao_infantil.webp",
  "/images/otim/psicopedagogia_02.webp",
  "/images/revista-terapias/presentes.webp",
];

/** Fotos da jornada (Na prática), na ordem de NA_PRATICA. */
const FOTOS_PRATICA = [
  { foto: "/images/otim/n_psicologia_infantil.webp", alt: "Terapeuta conversando com um menino na sala de terapia" },
  { foto: "/images/revista-terapias/historia.webp", alt: "Pai e filha recebidos na Vittalis com o certificado" },
  { foto: "/images/otim/n_terapia_ocupacional_sensorial.webp", alt: "Menino na rede de integração sensorial com a terapeuta" },
  { foto: "/images/revista-terapias/presentes.webp", alt: "Sacolas de presente com balões da Vittalis" },
  { foto: "/images/revista-terapias/na-pratica.webp", alt: "Menino com balão e certificado da Vittalis" },
];
const MARCOS = ["WhatsApp", "Na clínica", "1 hora", "Ao fim", "Depois"];

const CONQUISTAS = [1, 2, 3, 4, 5, 6, 7, 8];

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

/** Abertura de capítulo em tela cheia, a mesma da revista do Plano Vacinal. */
function Abertura({ num, capitulo, foto, titulo, frase, ladoEsquerdo }: { num: string; capitulo: string; foto: string; titulo: ReactNode; frase: string; ladoEsquerdo?: boolean }) {
  return (
    <div className={`${r.abertura} ${ladoEsquerdo ? r.aberturaLado : ""}`}>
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

/** Faixa de desejo entre os capítulos. */
function Desejo({ foto, frase, chamada }: { foto: string; frase: string; chamada: string }) {
  return (
    <aside className={r.desejo}>
      <div className={`${r.container} ${r.desejoDentro}`}>
        <img src={foto} alt="" aria-hidden loading="lazy" width={160} height={160} />
        <div>
          <p className={r.desejoFrase}>{frase}</p>
          <p className={r.desejoProva}><span aria-hidden>★★★★★</span> 4,9 no Google · Uma criança por vez · Sessões de 1 hora</p>
        </div>
        <a href="#plano" className={r.capaBotaoPrincipal}>{chamada}</a>
      </div>
    </aside>
  );
}

export function RevistaTerapias() {
  return (
    <main className={`${r.pagina} ${t.ter}`}>
      {/* ── TOPO FIXO ── */}
      <nav className={r.topo} aria-label="Navegação da revista">
        <div className={r.topoDentro}>
          <img src="/images/logo-vertical-branco.png" alt="Vittalis Saúde" className={r.topoLogo} />
          <div className={r.topoLinks}>
            <a href="#historia">História</a>
            <a href="#casulo">Terapia Casulo</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#plano">Plano</a>
            <a href="#conquistas">Conquistas</a>
            <a href="#servicos">Serviços</a>
          </div>
          <a className={t.topoWhats} href={wa(MSG)} target="_blank" rel="noopener noreferrer" aria-label="Falar com a equipe de Terapias no WhatsApp"><IconeWhats /></a>
        </div>
      </nav>

      {/* ── CAPA ── */}
      <header id="topo" className={r.capaImpacto}>
        <img src="/images/otim/psico_capa.webp" alt="Terapeuta da Vittalis brincando com fantoches com uma menina" className={`${r.capaImpactoFoto} ${t.capaFoto}`} width={1500} height={1000} fetchPriority="high" />
        <img src="/images/otim/psico_capa.webp" alt="" aria-hidden className={`${r.capaImpactoDesfoque} ${t.capaFoto}`} width={1500} height={1000} />
        <div className={r.capaImpactoVeu} />
        <div className={`${r.capaImpactoDentro} ${t.capaDentro}`}>
          <div className={r.capaImpactoTexto}>
            <p className={r.capaImpactoSelo}>Plano Terapêutico · Vittalis Saúde</p>
            <h1 className={r.lxCapaTitulo}>Cada criança é única, e cada conquista <em>importa</em></h1>
            <p className={r.capaImpactoSub}>Conheça a Terapia Casulo Vittalis: uma criança por vez, sessões de uma hora e um cuidado que acompanha o ritmo do seu pequeno. Um mundo de descobertas, preparado com muito carinho para você e para ele.</p>
            <ul className={r.capaSelos}>
              <li><IconeCheck /> Uma criança por vez</li>
              <li><IconeCheck /> Sessões de 1 hora</li>
              <li><IconeCheck /> Desde 2019 em São Luís</li>
              <li><IconeCheck /> 4,9 no Google</li>
            </ul>
          </div>
        </div>
      </header>

      {/* ── 01 · NOSSA HISTÓRIA ── */}
      <Abertura
        num="01" capitulo="Nossa história" foto="/images/otim/n_desenvolvimento_infantil.webp"
        titulo={<>As famílias pediram mais, e nós <em>crescemos juntos</em></>}
        frase="Da vacinação às terapias: o mesmo carinho que as famílias de São Luís conhecem desde 2019."
      />
      <section id="historia" className={r.hsSecao}>
        <div className={r.container}>
          <div className={r.hsTopo}>
            <div className={r.hsColagem}>
              <img className={r.hsFotoGrande} src="/images/revista-terapias/historia.webp" alt="Pai e filha com o certificado de presença da Vittalis" loading="lazy" width={860} height={840} />
              <img className={r.hsFotoPequena} src="/images/revista-terapias/casulo-1.webp" alt="Terapeuta e menino brincando no tapete da sala de terapia" loading="lazy" width={948} height={574} />
              <span className={r.hsSelo}><small>desde</small><b>2019</b><small>São Luís</small></span>
            </div>
            <div>
              <p className={r.lxEtiqueta}><span>01</span> Nossa essência</p>
              <h2 className={r.lxTitulo}>Desde 2019, <em>cuidando de vidas</em></h2>
              <p className={r.hsLead}>{HISTORIA_TER[0]}</p>
              <div className={r.lxTexto}>{HISTORIA_TER.slice(1).map((p) => <p key={p.slice(0, 20)}>{p}</p>)}</div>
            </div>
          </div>
        </div>

        <div className={r.hsNumeros}>
          <div className={r.container}>
            <ul>
              <li><b>2019</b><span>o começo de tudo, em São Luís</span></li>
              <li><b>4,9<i>★</i></b><span>nota das famílias no Google</span></li>
              <li><b>1:1</b><span>uma criança por vez</span></li>
              <li><b>60′</b><span>de sessão, sem pressa</span></li>
            </ul>
          </div>
        </div>

        {/* Como acontece o cuidado na prática, em cinco arcos com foto */}
        <div className={r.jrFaixa} id="pratica">
          <div className={r.container}>
            <div className={r.jrCabeca}>
              <p className={r.sbEtiqueta}><span>✦</span> Na prática</p>
              <h3 className={r.jrTitulo}>Como acontece o <em>cuidado na prática</em></h3>
            </div>
            <ol className={`${r.jrLista} ${t.jrCinco}`}>
              {NA_PRATICA.map((j, i) => (
                <li key={j.titulo} className={r.jrItem}>
                  <div className={r.jrFoto}>
                    <img src={FOTOS_PRATICA[i].foto} alt={FOTOS_PRATICA[i].alt} loading="lazy" />
                    <span className={r.jrNum}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className={r.jrTexto}>
                    <span className={r.jrMarco}>{MARCOS[i]}</span>
                    <strong>{j.titulo}</strong>
                    <p>{j.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <figure className={r.hsCitacao}>
          <div className={r.container}>
            <span aria-hidden className={r.hsAspas}>&ldquo;</span>
            <blockquote>{HISTORIA_TER[1]} {HISTORIA_TER[2]}</blockquote>
            <figcaption>Vittalis Saúde</figcaption>
          </div>
        </figure>
      </section>

      {/* ── 02 · TERAPIA CASULO ── */}
      <Desejo foto="/images/revista-terapias/conquista-3.webp" frase="Imagine o seu pequeno evoluindo no próprio ritmo, com uma equipe que celebra cada conquista." chamada="Quero um plano para o meu filho" />
      <Abertura
        num="02" capitulo="Nosso método" foto="/images/otim/n_terapia_ocupacional.webp"
        titulo={<>Terapia Casulo: <em>segurança</em> para florescer</>}
        frase="Um encontro individualizado, acolhedor e estratégico, no ritmo de cada criança."
      />
      <section id="casulo" className={r.lxSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>02</span> Nosso método</p>
            <h2 className={r.lxTitulo}>O que é a <em>Terapia Casulo Vittalis?</em></h2>
            <p className={r.lxSub}>{CASULO.texto}</p>
          </div>
          <div className={t.casulo}>
            <div className={t.casuloFotos}>
              <img src="/images/revista-terapias/casulo-1.webp" alt="Terapeuta e menino brincando com cartas no tapete" loading="lazy" width={948} height={574} />
              <img src="/images/revista-terapias/casulo-2.webp" alt="Terapeuta e menino montando atividade no chão da sala de terapia" loading="lazy" width={948} height={566} />
            </div>
            <div className={t.pilares}>
              {CASULO.pilares.map((p, i) => (
                <article key={p.titulo} className={t.pilar}>
                  <span className={t.pilarNum}>{i === 0 ? "1:1" : "60′"}</span>
                  <h3>{p.titulo}</h3>
                  <p>{p.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · DIFERENCIAIS ── */}
      <Abertura
        num="03" capitulo="Cuidado completo" foto="/images/otim/n_musicoterapia.webp"
        titulo={<>Sete cuidados que fazem <em>a diferença</em></>}
        frase="Da recepção à despedida, um carinho que faz a criança se sentir única."
      />
      <section id="diferenciais" className={r.lxSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>03</span> Diferenciais</p>
            <h2 className={r.lxTitulo}>Diferenciais que <em>fazem a diferença</em></h2>
          </div>
          <ul className={r.lxBeneficios}>
            {DIFERENCIAIS.map((d, i) => (
              <li key={d.titulo}>
                <img src={FOTOS_DIF[i]} alt="" loading="lazy" width={1200} height={800} />
                <div>
                  <span className={r.lxNum}>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{d.titulo}</strong>
                  <span className={r.lxBeneficioTexto}>{d.texto}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 04 · O PLANO ── */}
      <Desejo foto="/images/revista-terapias/presentes.webp" frase="Presente, foto e resumo depois de cada sessão: a família acompanha cada passo do pequeno." chamada="Quero esse cuidado para o meu filho" />
      <section id="plano" className={`${r.final} ${t.plano}`}>
        <div className={r.container}>
          <p className={r.sbEtiqueta}><span>04</span> Plano Terapêutico</p>
          <h2 className={r.lxTituloClaro}>Um plano feito para <em>o seu pequeno</em></h2>
          <p>Cada criança tem a sua história. A equipe de Terapias ouve a família e monta o plano com as terapias, a frequência e os objetivos certos para ela.</p>
          {PLANOS_TER.length > 0 ? (
            <div className={t.planos}>
              {PLANOS_TER.map((p) => (
                <article key={p.id} className={`${t.planoCartao} ${p.destaque ? t.planoTop : ""}`}>
                  {p.destaque && <span className={t.planoSelo}><small>★ ★ ★</small><b>O mais</b><b>escolhido</b></span>}
                  <p className={t.planoMarca}>Plano Terapêutico</p>
                  <h3 className={t.planoNome}>{p.nome}</h3>
                  <p className={t.planoDetalhe}>{p.detalhe}</p>
                  <ul className={t.planoItens}>{p.itens.map((i) => <li key={i}>✓ {i}</li>)}</ul>
                  <div className={t.planoPreco}>
                    {p.de ? <p className={t.planoDe}>De <s>{reais(p.de)}</s> por</p> : null}
                    <div className={t.planoLinha}><span>💠 Pix à vista</span><strong>{reais(p.avista)}</strong></div>
                    <div className={t.planoLinha}><span>💳 No crédito</span><strong>{reais(p.credito)}</strong><small>em {p.parcelas}x de {reais(p.credito / p.parcelas)} sem juros</small></div>
                  </div>
                  <a className={r.capaBotaoPrincipal} href={wa(`Olá! Vi a Revista do Plano Terapêutico no site e quero o ${p.nome} (${reais(p.avista)} no Pix ou ${reais(p.credito)} no crédito).`)} target="_blank" rel="noopener noreferrer">Quero este plano</a>
                </article>
              ))}
            </div>
          ) : (
            <div className={t.convite}>
              <ul>
                <li><b>1</b><span>Conte para a equipe como está o seu pequeno</span></li>
                <li><b>2</b><span>Montamos juntos o plano e os horários</span></li>
                <li><b>3</b><span>Primeiro encontro com acolhimento e anamnese</span></li>
              </ul>
              <div className={r.finalBotoes}>
                <a className={r.capaBotaoPrincipal} href={wa(MSG_PLANO)} target="_blank" rel="noopener noreferrer"><IconeWhats /> Quero um plano para o meu filho</a>
              </div>
              <p className={t.conviteNota}>Atendimento pelo WhatsApp da equipe de Terapias.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── CADA CONQUISTA IMPORTA (quadros dourados, como os formandos do Plano Vacinal) ── */}
      <section id="conquistas" className={r.fmSecao} aria-labelledby="cq-titulo">
        <div className={r.container}>
          <p className={r.fmEtiqueta}>🏆 Terapia Casulo Vittalis</p>
          <h2 id="cq-titulo" className={r.fmTitulo}>Cada conquista do seu pequeno <em>importa</em></h2>
          <p className={r.fmSub}>{CONQUISTAS_TEXTO.titulo} {CONQUISTAS_TEXTO.texto}</p>
          <div className={r.fmGrade}>
            {CONQUISTAS.map((n, k) => (
              <figure key={n} className={r.fmQuadro} style={{ animationDelay: `${k * 0.6}s` }}>
                <img src={`/images/revista-terapias/conquista-${n}.webp`} alt="Criança com o certificado e o balão da Vittalis" loading="lazy" width={600} height={550} />
                <figcaption>⭐ Mais uma conquista</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ── 05 · SERVIÇOS ── */}
      <section id="servicos" className={r.svSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>05</span> Tudo num lugar só</p>
            <h2 className={r.lxTitulo}>Todos os nossos <em>serviços</em></h2>
            <p className={r.lxSub}>Cuidado completo em um só lugar. Todos os nossos serviços são destinados ao público infantil e adulto.</p>
          </div>
          <div className={r.svGrade}>
            <article className={`${r.svCartao} ${r.svGrande}`}>
              <img src="/images/otim/n_terapia_ocupacional_sensorial.webp" alt="Terapeuta e menino na rede de integração sensorial" loading="lazy" width={1536} height={1024} />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>🧩 Terapias</p>
                <h3>Cada conquista <em>importa</em></h3>
                <p>Desenvolvimento infantil, ABA, fono, psicologia, terapia ocupacional e muito mais.</p>
                <div className={r.svBotoes}>{getByCategory("terapia").map((e) => <Link key={e.slug} href={`/${e.slug}`}>{e.name}</Link>)}</div>
              </div>
            </article>
          </div>
          <div className={r.svGrade}>
            <article className={r.svCartao}>
              <img src="/images/otim/n_neuropediatria.webp" alt="Neuropediatra da Vittalis com um menino" loading="lazy" width={1774} height={887} />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>🩺 Consultas médicas</p>
                <h3>Especialistas que <em>acolhem</em></h3>
                <p>Neuropediatra, pediatra e outras especialidades, com tempo para ouvir a sua família.</p>
                <div className={r.svBotoes}>{getByCategory("medica").map((e) => <Link key={e.slug} href={`/${e.slug}`}>{e.name}</Link>)}</div>
              </div>
            </article>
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
          </div>
          <div className={t.servicos}>
            {SERVICOS_TER.map((s) => (
              <article key={s.area} className={t.servico} style={{ ["--sv" as string]: s.cor }}>
                <h3><span aria-hidden>{s.icone}</span>{s.area}</h3>
                <ul>{s.itens.map(([n, d]) => <li key={n}><strong>{n}</strong><span>{d}</span></li>)}</ul>
              </article>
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
            {FAQ_TER.map((f, i) => (
              <details key={f.p} open={i === 0}><summary>{f.p}</summary><p>{f.r}</p></details>
            ))}
          </div>
          <p className={r.faqMais}>
            Ficou outra dúvida?{" "}
            <a className={r.linkAzul} href={wa("Olá! Vi a Revista do Plano Terapêutico no site e tenho uma dúvida.")} target="_blank" rel="noopener noreferrer">Pergunte à equipe de Terapias no WhatsApp</a>
          </p>
        </div>
      </section>

      {/* ── CHAMADA FINAL ── */}
      <section className={r.final}>
        <div className={r.container}>
          <h2 className={r.lxTituloClaro}>Será uma alegria acolher <em>o seu pequeno</em></h2>
          <p>Fale com a equipe de Terapias e marque o primeiro encontro. Cada nova conquista, a gente celebra junto da sua família.</p>
          <div className={r.finalBotoes}>
            <a className={r.capaBotaoPrincipal} href={wa(MSG_PLANO)} target="_blank" rel="noopener noreferrer">Quero um plano para o meu filho</a>
            <a className={r.botaoClaro} href={wa(MSG)} target="_blank" rel="noopener noreferrer"><IconeWhats /> Falar com a equipe</a>
          </div>
        </div>
      </section>

      <section className={r.igSecao} aria-label="Instagram da Vittalis">
        <div className={r.igCartao}>
          <span className={r.igIcone} aria-hidden>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" /></svg>
          </span>
          <div className={r.igTexto}>
            <strong>Acompanhe a Vittalis no Instagram</strong>
            <span>Bastidores, conquistas dos pequenos e o dia a dia da clínica.</span>
          </div>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className={r.igBotao}>Seguir @vittalissaudeslz</a>
        </div>
      </section>

      <footer className={r.rodape}>
        <div className={r.container}>
          <img src="/images/logo-vertical-branco.png" alt="Vittalis Saúde" className={r.logoRodape} />
          <p><strong>Nosso endereço</strong><br />{BRAND.street}<br />São Luís, MA · <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">Ver no mapa</a></p>
          <p><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">@vittalissaudeslz</a> · <Link href="/">vittalissaude.com.br</Link></p>
          <p className={r.legal}>{BRAND.legalName} · CNPJ {BRAND.cnpj}<br />{BRAND.legalAddress}<br /><Link href="/politica-de-privacidade">Política de privacidade</Link></p>
        </div>
      </footer>
    </main>
  );
}
