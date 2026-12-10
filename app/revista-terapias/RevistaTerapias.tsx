import Link from "next/link";
import { BRAND, waLink } from "@/lib/brand";
import { ENDERECO, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { reais } from "@/lib/content/revistaPlano";
import {
  CASULO, CONQUISTAS_TEXTO, DIFERENCIAIS, FAQ_TER, HISTORIA_TER, NA_PRATICA, PLANOS_TER, SERVICOS_TER,
} from "@/lib/content/revistaTerapias";
import t from "./terapias.module.css";

// Revista Plano Terapêutico (10/12, pedido do master). Mesmo jeito da revista do Plano Vacinal:
// capítulos numerados, azul-noite com dourado, e todo botão leva ao WhatsApp do setor de terapias.

const MSG = "Olá! Vi a Revista do Plano Terapêutico no site e quero saber mais sobre a Terapia Casulo Vittalis.";
const MSG_PLANO = "Olá! Vi a Revista do Plano Terapêutico no site e quero montar o plano terapêutico do meu filho.";
const wa = (m: string) => waLink(m, WHATSAPP_TERAPIAS);

const CONQUISTAS = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `/images/revista-terapias/conquista-${n}.webp`);

function Etiqueta({ num, children, clara }: { num: string; children: React.ReactNode; clara?: boolean }) {
  return <p className={`${t.etiqueta} ${clara ? t.etiquetaClara : ""}`}><span>{num}</span>{children}</p>;
}

function IconeWhats() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

export function RevistaTerapias() {
  return (
    <main className={t.pagina}>
      {/* ── TOPO FIXO ── */}
      <nav className={t.topo} aria-label="Navegação da revista">
        <div className={t.topoDentro}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={t.topoLogo} />
          <div className={t.topoLinks}>
            <a href="#historia">História</a>
            <a href="#casulo">Terapia Casulo</a>
            <a href="#pratica">Na prática</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#plano">Plano</a>
            <a href="#servicos">Serviços</a>
          </div>
          <a className={t.topoWhats} href={wa(MSG)} target="_blank" rel="noopener noreferrer" aria-label="Falar com a equipe de Terapias no WhatsApp"><IconeWhats /></a>
        </div>
      </nav>

      {/* ── CAPA ── */}
      <header className={t.capa}>
        <img src="/images/otim/psico_capa.webp" alt="Terapeuta da Vittalis brincando com fantoches com uma menina" className={t.capaFoto} width={1500} height={1000} fetchPriority="high" />
        <div className={t.capaVeu} />
        <div className={t.capaDentro}>
          <p className={t.capaSelo}>Plano Terapêutico · Vittalis Saúde</p>
          <h1 className={t.capaTitulo}>Um mundo de <em>descobertas</em></h1>
          <p className={t.capaSub}>Conheça a <strong>Terapia Casulo Vittalis</strong>. Uma proposta preparada com muito carinho para você e o seu pequeno.</p>
          <ul className={t.capaSelos}>
            <li>✓ Uma criança por vez</li>
            <li>✓ Sessões de 1 hora</li>
            <li>✓ Desde 2019 em São Luís</li>
            <li>✓ 4,9 no Google</li>
          </ul>
          <span className={t.capaFrase}>Cada criança é única</span>
        </div>
      </header>

      {/* ── 01 · NOSSA HISTÓRIA ── */}
      <section id="historia" className={t.secao}>
        <div className={t.container}>
          <div className={t.duas}>
            <div className={t.fotoMoldura}>
              <img src="/images/revista-terapias/historia.webp" alt="Pai e filha com o certificado de presença da Vittalis" loading="lazy" width={860} height={840} />
              <span className={t.seloAno}><small>desde</small><b>2019</b><small>São Luís</small></span>
            </div>
            <div>
              <Etiqueta num="01">Nossa essência</Etiqueta>
              <h2 className={t.titulo}>Nossa história: desde 2019, <em>cuidando de vidas</em></h2>
              <p className={t.lead}>{HISTORIA_TER[0]}</p>
              {HISTORIA_TER.slice(1).map((p) => <p key={p.slice(0, 20)} className={t.texto}>{p}</p>)}
              <div className={t.servicosChips}>
                <span>Nossos serviços</span>
                <b>💚 Terapias</b><b>🩺 Consultas Médicas</b><b>👥 Consultas Multidisciplinares</b><b>💉 Vacinação</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 · O QUE É A TERAPIA CASULO ── */}
      <section id="casulo" className={`${t.secao} ${t.secaoEscura}`}>
        <div className={t.container}>
          <div className={t.cabeca}>
            <Etiqueta num="02" clara>Nosso método</Etiqueta>
            <h2 className={`${t.titulo} ${t.tituloClaro}`}>O que é a <em>Terapia Casulo Vittalis?</em></h2>
            <p className={t.subClaro}>{CASULO.texto}</p>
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

      {/* ── 03 · NA PRÁTICA ── */}
      <section id="pratica" className={t.secao}>
        <div className={t.container}>
          <div className={t.duas}>
            <div>
              <Etiqueta num="03">Na prática</Etiqueta>
              <h2 className={t.titulo}>Como acontece o <em>cuidado na prática?</em></h2>
              <ol className={t.passos}>
                {NA_PRATICA.map((p, i) => (
                  <li key={p.titulo}>
                    <span className={t.passoNum}>{String(i + 1).padStart(2, "0")}</span>
                    <div><strong>{p.titulo}</strong><p>{p.texto}</p></div>
                  </li>
                ))}
              </ol>
            </div>
            <div className={`${t.fotoMoldura} ${t.fotoAlta}`}>
              <img src="/images/revista-terapias/na-pratica.webp" alt="Menino com balão da Vittalis e o certificado de presença" loading="lazy" width={756} height={1090} />
            </div>
          </div>
        </div>
      </section>

      {/* ── 04 · DIFERENCIAIS ── */}
      <section id="diferenciais" className={`${t.secao} ${t.secaoMarfim}`}>
        <div className={t.container}>
          <div className={t.cabeca}>
            <Etiqueta num="04">Cuidado completo</Etiqueta>
            <h2 className={t.titulo}>Diferenciais que <em>fazem a diferença</em></h2>
          </div>
          <div className={t.difGrade}>
            <ul className={t.difLista}>
              {DIFERENCIAIS.map((d) => (
                <li key={d.titulo}><span aria-hidden>{d.icone}</span><div><strong>{d.titulo}</strong><p>{d.texto}</p></div></li>
              ))}
            </ul>
            <figure className={t.presentes}>
              <img src="/images/revista-terapias/presentes.webp" alt="Sacolas de presente com balões da Vittalis Saúde" loading="lazy" width={842} height={679} />
              <figcaption>💛 Presentes preparados com carinho</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* ── 05 · O PLANO TERAPÊUTICO ── */}
      <section id="plano" className={`${t.secao} ${t.secaoEscura}`}>
        <div className={t.container}>
          <div className={t.cabeca}>
            <Etiqueta num="05" clara>Plano Terapêutico</Etiqueta>
            <h2 className={`${t.titulo} ${t.tituloClaro}`}>Um plano feito para <em>o seu pequeno</em></h2>
            <p className={t.subClaro}>Cada criança tem a sua história. A equipe de Terapias ouve a família e monta o plano com as terapias, a frequência e os objetivos certos para ela.</p>
          </div>
          {PLANOS_TER.length > 0 ? (
            <div className={t.planos}>
              {PLANOS_TER.map((p) => (
                <article key={p.id} className={`${t.plano} ${p.destaque ? t.planoTop : ""}`}>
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
                  <a className={t.botaoOuro} href={wa(`Olá! Vi a Revista do Plano Terapêutico no site e quero o ${p.nome} (${reais(p.avista)} no Pix ou ${reais(p.credito)} no crédito).`)} target="_blank" rel="noopener noreferrer">Quero este plano</a>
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
              <a className={t.botaoOuro} href={wa(MSG_PLANO)} target="_blank" rel="noopener noreferrer"><IconeWhats /> Quero um plano para o meu filho</a>
              <p className={t.conviteNota}>Atendimento pelo WhatsApp da equipe de Terapias.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── 06 · CADA CONQUISTA IMPORTA ── */}
      <section id="conquistas" className={t.secao}>
        <div className={t.container}>
          <div className={t.cabeca}>
            <Etiqueta num="06">Terapia Casulo Vittalis</Etiqueta>
            <h2 className={t.titulo}>Cada conquista do seu pequeno <em>importa</em></h2>
            <p className={t.sub}>Alguns registros especiais dos nossos pequenos.</p>
          </div>
          <div className={t.conquistas}>
            {CONQUISTAS.map((src) => (
              <figure key={src} className={t.quadro}>
                <img src={src} alt="Criança com o certificado e o balão da Vittalis" loading="lazy" width={600} height={550} />
              </figure>
            ))}
          </div>
          <blockquote className={t.citacao}>
            <strong>{CONQUISTAS_TEXTO.titulo}</strong>
            <span>{CONQUISTAS_TEXTO.texto}</span>
          </blockquote>
        </div>
      </section>

      {/* ── 07 · TODOS OS SERVIÇOS ── */}
      <section id="servicos" className={`${t.secao} ${t.secaoMarfim}`}>
        <div className={t.container}>
          <div className={t.cabeca}>
            <Etiqueta num="07">Serviços</Etiqueta>
            <h2 className={t.titulo}>Todos os nossos <em>serviços</em></h2>
            <p className={t.sub}>Cuidado completo em um só lugar.</p>
          </div>
          <div className={t.servicos}>
            {SERVICOS_TER.map((s) => (
              <article key={s.area} className={t.servico} style={{ ["--sv" as string]: s.cor }}>
                <h3><span aria-hidden>{s.icone}</span>{s.area}</h3>
                <ul>{s.itens.map(([n, d]) => <li key={n}><strong>{n}</strong><span>{d}</span></li>)}</ul>
              </article>
            ))}
          </div>
          <p className={t.servicosNota}>Todos os nossos serviços são destinados ao público infantil e adulto.</p>
        </div>
      </section>

      {/* ── PERGUNTAS ── */}
      <section className={t.secao}>
        <div className={`${t.container} ${t.estreito}`}>
          <div className={t.cabeca}>
            <Etiqueta num="✦">Dúvidas</Etiqueta>
            <h2 className={t.titulo}>Perguntas <em>frequentes</em></h2>
          </div>
          <div className={t.faq}>
            {FAQ_TER.map((f) => (
              <details key={f.p}><summary>{f.p}</summary><p>{f.r}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CHAMADA FINAL ── */}
      <section className={t.final}>
        <div className={t.container}>
          <h2 className={`${t.titulo} ${t.tituloClaro}`}>Será uma alegria acolher <em>o seu pequeno</em></h2>
          <p className={t.subClaro}>Fale com a equipe de Terapias e marque o primeiro encontro.</p>
          <a className={t.botaoOuro} href={wa(MSG)} target="_blank" rel="noopener noreferrer"><IconeWhats /> Falar com a equipe de Terapias</a>
        </div>
      </section>

      <section className={t.ig} aria-label="Instagram da Vittalis">
        <div className={t.igCartao}>
          <div><strong>Acompanhe a Vittalis no Instagram</strong><span>Bastidores, conquistas dos pequenos e o dia a dia da clínica.</span></div>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">Seguir @vittalissaudeslz</a>
        </div>
      </section>

      <footer className={t.rodape}>
        <div className={t.container}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={t.logoRodape} />
          <p><strong>Nosso endereço</strong><br />{BRAND.street}<br />São Luís, MA · <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">Ver no mapa</a></p>
          <p><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">@vittalissaudeslz</a> · <Link href="/">vittalissaude.com.br</Link></p>
          <p className={t.legal}>{BRAND.legalName} · CNPJ {BRAND.cnpj}<br />{BRAND.legalAddress}<br /><Link href="/politica-de-privacidade">Política de privacidade</Link></p>
        </div>
      </footer>

    </main>
  );
}
