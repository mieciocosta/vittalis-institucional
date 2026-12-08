"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { BRAND } from "@/lib/brand";
import { ENDERECO, WHATSAPP_EXIBICAO } from "@/lib/config/contato";
import {
  AMPLIACAO, API_LOJA, BENEFICIOS, BRINCO, CHAMADA_FINAL, CUIDADO, FAQ, GEL, HERO, HISTORIA, PASSOS, PLANOS, PRINCIPIOS, SEGURANCA, reais,
  type ItemCarrinho, type Opcao, type Plano,
} from "@/lib/content/revistaPlano";
import { NotaGoogle, VIDEOS, VideosFamilias } from "../_landing-vacinas/ProvaSocial";
import { CALENDARIOS_SBIM, DEPOIMENTOS } from "@/lib/content/vacinacao";
import { getByCategory } from "@/lib/specialties";
import { Carrinho, totalCarrinho } from "./Carrinho";
import r from "./revista.module.css";

const SLUG = "revista-plano-vacinal";

function mensagemDuvida(p: Plano, o: Opcao) {
  return `Olá! Vi a Revista do Plano Vacinal no site e tenho uma dúvida sobre o Plano ${p.faixa} · ${o.nome} (${reais(o.total)}).`;
}

const CHAVE_CARRINHO = "vt_revista_carrinho";
function lerCarrinho(): ItemCarrinho[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_CARRINHO) || "[]");
    return Array.isArray(v) ? v.filter((i) => i && i.plano && i.opcao).slice(0, 6) : [];
  } catch { return []; }
}

type Resultado = { status: string; total: string; itens: { descricao: string; qtd: number }[] } | null;

export function Revista() {
  const [planoId, setPlanoId] = useState<Plano["id"]>("ate9");
  const [opcaoId, setOpcaoId] = useState<Opcao["id"]>("essencial");
  const plano = PLANOS.find((p) => p.id === planoId)!;
  const opcao = plano.opcoes.find((o) => o.id === opcaoId)!;
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);
  const [carrinhoAberto, setCarrinhoAberto] = useState(false);
  const [pagamentoOnline, setPagamentoOnline] = useState<boolean | null>(null);
  const [resultado, setResultado] = useState<Resultado>(null);
  const [acabouDeColocar, setAcabouDeColocar] = useState(false);

  // Carrinho guardado no aparelho (volta do pagamento ou fecha e abre a página)
  // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage só existe no navegador (a página é gerada estática)
  useEffect(() => { setCarrinho(lerCarrinho()); }, []);
  useEffect(() => {
    try { localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho)); } catch { /* sem armazenamento: tudo bem */ }
  }, [carrinho]);
  // O pagamento pelo site está ligado? (sem o InfiniteTag no VittaHub, só a ajuda da Enfermagem)
  useEffect(() => {
    fetch(`${API_LOJA}/status`).then((x) => x.json()).then((d) => setPagamentoOnline(Boolean(d.pagamento_online))).catch(() => setPagamentoOnline(false));
  }, []);
  // Voltou do checkout: ?pedido=...&transaction_nsu=...&slug=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pedido = q.get("pedido");
    if (!pedido) return;
    const extra = new URLSearchParams();
    for (const k of ["transaction_nsu", "slug"]) { const v = q.get(k); if (v) extra.set(k, v); }
    fetch(`${API_LOJA}/pedido/${encodeURIComponent(pedido)}?${extra}`).then((x) => x.json()).then((d) => {
      if (!d?.status) return;
      setResultado(d);
      if (d.status === "pago") setCarrinho([]);
    }).catch(() => {});
  }, []);

  // Compra rápida (08/12, pedido do master: "fácil de comprar"): o cartão já leva o plano certo pro carrinho
  const colocarDireto = (p: Plano["id"], o: Opcao["id"]) => {
    setPlanoId(p); setOpcaoId(o);
    setCarrinho((v) => {
      const i = v.findIndex((it) => it.plano === p && it.opcao === o);
      if (i >= 0) return v.map((it, k) => (k === i ? { ...it, qtd: Math.min(4, it.qtd + 1) } : it));
      return [...v, { plano: p, opcao: o, qtd: 1 }];
    });
    setAcabouDeColocar(true);
    setCarrinhoAberto(true);
  };
  const verCalendario = (p: Plano["id"], o: Opcao["id"]) => {
    setPlanoId(p); setOpcaoId(o);
    document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" });
  };

  const colocarNoCarrinho = () => {
    setCarrinho((v) => {
      const i = v.findIndex((it) => it.plano === planoId && it.opcao === opcaoId);
      if (i >= 0) return v.map((it, k) => (k === i ? { ...it, qtd: Math.min(4, it.qtd + 1) } : it));
      return [...v, { plano: planoId, opcao: opcaoId, qtd: 1 }];
    });
    setAcabouDeColocar(true);
    setCarrinhoAberto(true);
  };
  const qtdCarrinho = carrinho.reduce((s, it) => s + it.qtd, 0);

  return (
    <main className={r.pagina}>
      {resultado && (
        <div className={resultado.status === "pago" ? r.resultadoOk : r.resultadoEspera} role="status">
          {resultado.status === "pago"
            ? <><strong>Pagamento confirmado!</strong> {resultado.itens.map((i) => i.descricao).join(" + ")} · {resultado.total}. A nossa Enfermagem vai te chamar no WhatsApp pra montar a agenda do bebê. 💙</>
            : <>⏳ <strong>Ainda não recebemos a confirmação do pagamento.</strong> Se você já pagou, ela chega em instantes. Qualquer dúvida, fale com a Enfermagem no WhatsApp.</>}
        </div>
      )}
      {/* ── TOPO FIXO (07/12, referência Beep: menu simples + carrinho sempre à mão) ── */}
      <nav className={r.topo} aria-label="Navegação da revista">
        <div className={r.topoDentro}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={r.topoLogo} />
          <div className={r.topoLinks}>
            <a href="#historia">História</a>
            <a href="#beneficios">Benefícios</a>
            <a href="#escolha">Planos e valores</a>
            <a href="#sbim">SBIm</a>
            <a href="#servicos">Serviços</a>
          </div>
          <button className={r.topoCarrinho} onClick={() => { setAcabouDeColocar(false); setCarrinhoAberto(true); }} aria-label="Abrir o carrinho">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /><path d="M2.5 3.5h2.6l2.4 11.2h11l2-8H6.4" /></svg>{qtdCarrinho > 0 && <b>{qtdCarrinho}</b>}
          </button>
        </div>
      </nav>

      {/* ── CAPA (texto e imagem gerados no ChatGPT, pedido do master) ── */}
      <header className={r.capaImpacto}>
        {/* 08/12, pedido do master: "quero uma imagem de impacto", "quero vídeos" e "a página precisa vender por si só" */}
        <img src="/images/revista/hero.webp" alt="Duas vacinadoras da Vittalis atendendo mãe e bebê em casa" className={r.capaImpactoFoto} width={1200} height={800} fetchPriority="high" />
        <div className={r.capaImpactoVeu} />
        <div className={r.capaImpactoDentro}>
          <div className={r.capaImpactoTexto}>
            <p className={r.capaImpactoSelo}>Promoção de dezembro · Plano Vacinal do bebê</p>
            <h1 className={r.capaImpactoTitulo}>Todas as vacinas do seu bebê, <em>com menos dor</em> e sem sair de casa</h1>
            <p className={r.capaImpactoSub}>{HERO.subtitulo}</p>
            <div className={r.ofertas}>
              {PLANOS.map((p) => {
                const o = p.opcoes.find((x) => x.id === "essencial") ?? p.opcoes[0];
                const de = o.de;
                return (
                  <a key={p.id} href="#escolha" className={r.oferta}>
                    <span className={r.ofertaFaixa}>Plano {p.faixa}</span>
                    <span className={r.ofertaDe}>De <s>{reais(de)}</s> por</span>
                    <strong className={r.ofertaPor}>{o.parcelas}x {reais(o.total / o.parcelas)}</strong>
                    <span className={r.ofertaAvista}>ou {reais(o.avista)} à vista</span>
                  </a>
                );
              })}
            </div>
            <div className={r.capaImpactoBotoes}>
              <a href="#escolha" className={r.capaBotaoPrincipal}>Escolher meu plano</a>
              <LinkWhatsOrigem mensagem="Olá! Vi a Revista do Plano Vacinal no site e quero falar com a Enfermagem." slug={SLUG} nomeCampanha="Revista: capa" className={r.capaBotaoWhats}>
                <IconeWhats /> Falar com a Enfermagem
              </LinkWhatsOrigem>
            </div>
            <ul className={r.capaSelos}>
              <li><IconeCheck /> 2 vacinadoras, menos dor</li>
              <li><IconeCheck /> Na clínica ou em casa</li>
              <li><IconeCheck /> Desde 2019 em São Luís</li>
              <li><IconeCheck /> 4,9 no Google</li>
            </ul>
          </div>
          <VideosCapa />
        </div>
      </header>

      {/* Ordem (08/12, pedido do master): 1 capa com imagem e vídeo, 2 história com as famílias, 3 benefícios, 4 brinco, 5 planos, depois SBIm e todos os serviços. */}
      {/* ── NOSSA HISTÓRIA ──────────────────────────── */}
      <section id="historia" className={r.secao}>
        <div className={r.container}>
          <p className={r.etiqueta}><span className={r.capitulo}>01</span> Nossa história</p>
          <h2 className={r.titulo}>Vacinação humanizada desde 2019</h2>
          <div className={r.historia}>
            {HISTORIA.map((t) => <p key={t.slice(0, 20)}>{t}</p>)}
          </div>
          <p className={r.ampliacao}>{AMPLIACAO}</p>
          <h3 className={r.subtitulo}>Princípios que guiam a Vittalis Saúde</h3>
          <ul className={r.principios}>
            {PRINCIPIOS.map((p) => (
              <li key={p.titulo}><strong>{p.titulo}</strong><span>{p.texto}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── VÍDEOS (07/12, pedido do master: vídeos de vacinação antes dos valores) ── */}
      <VideosFamilias
        videos={[VIDEOS.familia, VIDEOS.plano, VIDEOS.casa]}
        titulo="As famílias que cuidamos"
        intro="Clientes de verdade contando como foi, na clínica e em casa. Toque pra assistir."
        classes={{ secao: r.secao, container: r.container, cabeca: r.cabecaVideos, etiqueta: r.etiqueta, titulo: r.titulo, intro: r.introVideos }}
      />

      {/* ── O QUE AS FAMÍLIAS DIZEM (avaliações reais do Google, como a Beep faz com os depoimentos) ── */}
      <section className={`${r.secao} ${r.secaoBranca}`}>
        <div className={r.container}>
          <p className={r.etiqueta}>O que as famílias dizem</p>
          <h2 className={r.titulo}>Quem vacina com a gente recomenda</h2>
          <div className={r.notaLinha}><NotaGoogle /></div>
          <ul className={r.depoimentos}>
            {DEPOIMENTOS.map((d) => (
              <li key={d.autor}>
                <span className={r.estrelas} aria-hidden>★★★★★</span>
                <p>{d.texto}</p>
                <small><strong>{d.autor}</strong> · {d.detalhe}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CUIDADO QUE VAI ATÉ VOCÊ ─────────────────── */}
      <section id="beneficios" className={r.secao}>
        <div className={r.container}>
          <p className={r.etiqueta}><span className={r.capitulo}>02</span> Nossos benefícios</p>
          <h2 className={r.titulo}>Vacinar o seu bebê pode ser leve</h2>
          <ul className={r.cuidado}>
            {CUIDADO.map((c, i) => (
              <li key={c.titulo}>
                <span className={r.cuidadoIcone} aria-hidden><IconeCuidado n={i} /></span>
                <strong>{c.titulo}</strong>
                <span>{c.texto}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── BENEFÍCIOS ───────────────────────────────── */}
      <section className={`${r.secao} ${r.secaoEscura}`}>
        <div className={r.container}>
          <p className={r.etiquetaClara}>Porque somos referência</p>
          <h2 className={r.tituloClaro}>Alguns dos nossos benefícios</h2>
          <ul className={r.beneficios}>
            {BENEFICIOS.map((b, i) => (
              <li key={b.titulo} className={b.foto ? r.beneficioFoto : undefined}>
                {b.foto && <img src={b.foto} alt="" loading="lazy" />}
                <span className={r.beneficioNum} aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                <strong>{b.titulo}</strong>
                <span>{b.texto}</span>
              </li>
            ))}
          </ul>
          <div className={r.gel}>
            <img src={GEL.foto} alt="Bebê com gel adesivo na testa" loading="lazy" />
            <div>
              <h3>{GEL.titulo}</h3>
              <p>{GEL.texto}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEGURANÇA EM 3 PASSOS ────────────────────── */}
      <section id="como-funciona" className={`${r.secao} ${r.secaoBranca}`}>
        <div className={r.container}>
          <p className={r.etiqueta}>Como funciona</p>
          <h2 className={r.titulo}>A segurança que você merece, no ambiente em que você confia</h2>
          <ol className={r.seguranca}>
            {SEGURANCA.map((s, i) => (
              <li key={s.titulo}>
                <img src={s.foto} alt="" loading="lazy" width={1200} height={800} />
                <div>
                  <span className={r.segNumero}>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{s.titulo}</h3>
                  <p>{s.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── BRINCO ───────────────────────────────────── */}
      <section id="brinco" className={`${r.secao} ${r.secaoRosa}`}>
        <div className={`${r.container} ${r.brinco}`}>
          <img src={BRINCO.foto} alt="Vacinadoras da Vittalis aplicando o brinco numa bebê no colo da mãe" loading="lazy" />
          <div>
            <p className={r.etiquetaRosa}><span className={r.capitulo}>03</span> {BRINCO.subtitulo}</p>
            <h2 className={r.tituloRosa}>{BRINCO.titulo}</h2>
            <ul>{BRINCO.itens.map((i) => <li key={i}>{i}</li>)}</ul>
            <LinkWhatsOrigem
              mensagem="Olá! Vi a Revista do Plano Vacinal no site e quero saber da aplicação de brinco."
              slug={SLUG}
              nomeCampanha="Revista: brinco"
              className={r.botaoRosa}
            >
              Agendar a aplicação de brinco
            </LinkWhatsOrigem>
          </div>
        </div>
      </section>

      {/* ── ESCOLHA RÁPIDA: os 4 planos lado a lado, cada um com o botão de comprar ── */}
      <section id="escolha" className={`${r.secao} ${r.secaoEscolha}`}>
        <div className={r.container}>
          <p className={`${r.etiqueta} ${r.centro}`}><span className={r.capitulo}>04</span> Planos Vacinais · promoção de dezembro</p>
          <h2 className={`${r.titulo} ${r.centro}`}>Qual plano é o do seu bebê?</h2>
          <p className={r.escolhaSub}>Escolha a faixa de idade. Quer a proteção mais completa? Inclua o anticorpo contra o VSR, que protege contra a bronquiolite.</p>
          <div className={r.premiumGrade}>
            {PLANOS.map((p) => <CartaoPlano key={p.id} plano={p} onComprar={colocarDireto} onVer={verCalendario} />)}
          </div>
          <ul className={r.premiumInclui}>
            <li><IconeCheck /> Todas as vacinas da faixa, no calendário certo</li>
            <li><IconeCheck /> Atendimento em casa sem taxa</li>
            <li><IconeCheck /> Sempre 2 vacinadoras</li>
            <li><IconeCheck /> Certificado de coragem e formatura</li>
          </ul>
          <p className={r.escolhaAjuda}>
            Na dúvida sobre qual escolher?{" "}
            <LinkWhatsOrigem mensagem="Olá! Vi a Revista do Plano Vacinal no site e quero ajuda pra escolher o plano do meu bebê." slug={SLUG} nomeCampanha="Revista: ajuda pra escolher" className={r.linkAzul}>
              A Enfermagem te ajuda no WhatsApp
            </LinkWhatsOrigem>
          </p>
        </div>
      </section>

      {/* ── PLANOS ───────────────────────────────────── */}
      <section id="planos" className={`${r.secao} ${r.secaoPlanos}`}>
        <div className={r.container}>
          <p className={r.etiqueta}>Escolha o plano do seu bebê</p>
          <h2 className={r.titulo}>{plano.titulo}</h2>

          <div className={r.abas} role="tablist" aria-label="Faixa do plano">
            {PLANOS.map((p) => (
              <button key={p.id} role="tab" aria-selected={p.id === planoId} className={p.id === planoId ? r.abaAtiva : r.aba} onClick={() => setPlanoId(p.id)}>
                {p.faixa}
              </button>
            ))}
          </div>

          <div className={r.planoGrade}>
            <ol className={r.calendario}>
              {plano.etapas.map((e) => (
                <li key={e.idade}>
                  <span className={r.idade}>{e.idade}</span>
                  <ul>
                    {e.doses.map((d) => {
                      const fora = d.soMaxima && opcaoId === "essencial";
                      return (
                        <li key={d.nome} className={fora ? r.doseFora : undefined}>
                          <span>{d.nome}{d.nota && <em> ({d.nota})</em>}{d.soMaxima && <em> · só na Proteção Máxima</em>}</span>
                          {d.valor ? <b>{reais(d.valor)}</b> : null}
                        </li>
                      );
                    })}
                  </ul>
                </li>
              ))}
            </ol>

            <div className={r.ladoPlano}>
              <img src={plano.foto} alt="Bebê sorrindo" className={r.fotoPlano} loading="lazy" />
              <div className={r.beneficiosPlano}>
                <p className={r.beneficiosTitulo}>Benefícios exclusivos</p>
                <ul>{plano.beneficios.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </div>
          </div>

          <div className={r.opcoes} role="radiogroup" aria-label="Opção do plano">
            {plano.opcoes.map((o) => (
              <button
                key={o.id}
                role="radio"
                aria-checked={o.id === opcaoId}
                className={`${r.opcao} ${o.id === "maxima" ? r.opcaoOuro : r.opcaoAzul} ${o.id === opcaoId ? r.opcaoMarcada : ""}`}
                onClick={() => setOpcaoId(o.id)}
              >
                <span className={r.escudo} aria-hidden><IconeCheck /></span>
                <span className={r.opcaoNome}>
                  <strong>{o.nome}</strong>
                  <small>{o.detalhe}</small>
                </span>
                <span className={r.opcaoValor}>
                  <small>De <s>{reais(o.de)}</s> por</small>
                  <strong>{reais(o.total)}</strong>
                  <span className={r.parcela}>em até {o.parcelas}x sem juros de {reais(o.total / o.parcelas)}</span>
                  <span className={r.avista}>ou {reais(o.avista)} à vista</span>
                </span>
              </button>
            ))}
          </div>

          <p className={r.bonus}><strong>Bônus:</strong> atendimento domiciliar</p>

          <div className={r.contratar}>
            <p className={r.escolhido}>
              Você escolheu: <strong>Plano {plano.faixa} · {opcao.nome}</strong> · {reais(opcao.total)} em até {opcao.parcelas}x de {reais(opcao.total / opcao.parcelas)} ou {reais(opcao.avista)} à vista
            </p>
            <button className={r.botaoContratar} onClick={colocarNoCarrinho}>Colocar no carrinho</button>
            <LinkWhatsOrigem mensagem={mensagemDuvida(plano, opcao)} slug={SLUG} nomeCampanha={`Revista: dúvida ${plano.faixa}`} className={r.botaoAjuda}>
              <IconeWhats /> Tirar dúvida com a Enfermagem
            </LinkWhatsOrigem>
            <p className={r.notaPreco}>
              Valores de dezembro de 2026. Antes de começar, a enfermagem confere a carteira de vacinação do bebê.
            </p>
          </div>
        </div>
      </section>

      {/* ── COMO CONTRATAR ───────────────────────────── */}
      <section className={r.secao}>
        <div className={r.container}>
          <p className={r.etiqueta}>Simples assim</p>
          <h2 className={r.titulo}>Como contratar</h2>
          <ol className={r.passos}>
            {PASSOS.map((p, i) => (
              <li key={p.titulo}><span>{i + 1}</span><strong>{p.titulo}</strong><small>{p.texto}</small></li>
            ))}
          </ol>
          <div className={r.formatura}>
            <img src="/images/revista/certificado.webp" alt="Bebê com o certificado de coragem" loading="lazy" />
            <div>
              <strong>Você é muito corajoso!</strong>
              <p>Cada vacina vira uma conquista. As duas vacinadoras entregam o Certificado de Coragem e um balão, e no fim do plano o bebê ganha a formatura, com foto, beca e certificado.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 · SBIm (08/12, pedido do master: "dizer e mostrar que seguimos as diretrizes da SBIm") ── */}
      <section id="sbim" className={`${r.secao} ${r.secaoSbim}`}>
        <div className={r.container}>
          <div className={r.sbimTopo}>
            <div>
              <p className={r.etiqueta}><span className={r.capitulo}>05</span> Diretrizes oficiais</p>
              <h2 className={r.titulo}>O calendário do seu bebê segue a SBIm</h2>
              <p className={r.sbimTexto}>Cada vacina do plano tem a idade e o intervalo recomendados pela Sociedade Brasileira de Imunizações (SBIm) e pelo Ministério da Saúde. Antes de começar, a nossa Enfermagem confere a carteira de vacinação e ajusta o calendário ao que o bebê já tomou.</p>
            </div>
            <ul className={r.sbimPilares}>
              <li><strong>Idade certa</strong><span>Cada dose no mês que a SBIm recomenda</span></li>
              <li><strong>Intervalos respeitados</strong><span>Entre as doses da mesma vacina</span></li>
              <li><strong>Carteira conferida</strong><span>Pela Enfermagem, antes da 1ª dose</span></li>
              <li><strong>Cadeia de frio</strong><span>Vacina guardada e levada entre 2 °C e 8 °C</span></li>
            </ul>
          </div>
          <p className={r.sbimDocs}>Consulte os calendários oficiais da SBIm:</p>
          <ul className={r.sbimGrade}>
            {CALENDARIOS_SBIM.map((c) => (
              <li key={c.titulo}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  <span className={r.sbimSigla} aria-hidden>{c.sigla}</span>
                  <span><strong>{c.titulo}</strong><small>{c.para}</small></span>
                  <em>Abrir PDF</em>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 06 · TODOS OS NOSSOS SERVIÇOS (08/12, pedido do master: "lista de todos os nossos serviços") ── */}
      <section id="servicos" className={`${r.secao} ${r.secaoBranca}`}>
        <div className={r.container}>
          <p className={r.etiqueta}><span className={r.capitulo}>06</span> Tudo num lugar só</p>
          <h2 className={r.titulo}>Todos os nossos serviços</h2>
          <p className={r.servicosSub}>Da primeira vacina às consultas e terapias: a Vittalis acompanha o crescimento do seu filho.</p>
          <div className={r.servicos}>
            <div className={r.servicosGrupo}>
              <h3>Vacinação</h3>
              <ul>
                <li><a href="#escolha">Planos Vacinais do bebê</a></li>
                <li><Link href="/vacinas">Vacinas avulsas para toda a família</Link></li>
                <li><Link href="/pacotes-de-vacinas">Pacotes de vacinas</Link></li>
                <li><Link href="/vacinas">Vacinação em casa ou na clínica</Link></li>
                <li><a href="#brinco">Aplicação de brinco humanizada</a></li>
                <li><a href="#beneficios">Gel adesivo para aliviar a febre</a></li>
              </ul>
            </div>
            <div className={r.servicosGrupo}>
              <h3>Consultas médicas</h3>
              <ul>{getByCategory("medica").map((e) => <li key={e.slug}><Link href={`/${e.slug}`}>{e.name}</Link></li>)}</ul>
            </div>
            <div className={r.servicosGrupo}>
              <h3>Terapias</h3>
              <ul>{getByCategory("terapia").map((e) => <li key={e.slug}><Link href={`/${e.slug}`}>{e.name}</Link></li>)}</ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── DÚVIDAS FREQUENTES ──────────────────────── */}
      <section id="duvidas" className={`${r.secao} ${r.secaoBranca}`}>
        <div className={r.container}>
          <p className={r.etiqueta}>Dúvidas frequentes</p>
          <h2 className={r.titulo}>Perguntas que as famílias fazem</h2>
          <div className={r.faq}>
            {FAQ.map((f, i) => (
              <details key={f.p} open={i === 0}>
                <summary>{f.p}</summary>
                <p>{f.r}</p>
              </details>
            ))}
          </div>
          <p className={r.faqMais}>
            Ficou outra dúvida?{" "}
            <LinkWhatsOrigem mensagem="Olá! Vi a Revista do Plano Vacinal no site e tenho uma dúvida." slug={SLUG} nomeCampanha="Revista: dúvidas" className={r.linkAzul}>
              Pergunte à nossa Enfermagem no WhatsApp
            </LinkWhatsOrigem>
          </p>
        </div>
      </section>

      {/* ── CHAMADA FINAL ────────────────────────────── */}
      <section className={r.final}>
        <div className={r.container}>
          <h2>{CHAMADA_FINAL.titulo}</h2>
          <p>{CHAMADA_FINAL.texto}</p>
          <div className={r.finalBotoes}>
            <a href="#planos" className={r.botaoOuro}>Escolher o plano</a>
            <LinkWhatsOrigem mensagem="Olá! Vi a Revista do Plano Vacinal no site e quero ajuda da Enfermagem pra escolher o plano." slug={SLUG} nomeCampanha="Revista: chamada final" className={r.botaoClaro}>
              <IconeWhats /> Pedir ajuda à Enfermagem
            </LinkWhatsOrigem>
          </div>
        </div>
      </section>

      {/* ── RODAPÉ ───────────────────────────────────── */}
      <footer className={r.rodape}>
        <div className={r.container}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={r.logoRodape} />
          <p><strong>Nosso endereço</strong><br />{BRAND.street}<br />São Luís, MA · <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">Ver no mapa</a></p>
          <p><strong>Agendamentos e vacinas</strong><br />WhatsApp {WHATSAPP_EXIBICAO}</p>
          <p><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">@vittalissaudeslz</a> · <Link href="/">vittalissaude.com.br</Link></p>
          <p className={r.legal}>{BRAND.legalName} · CNPJ {BRAND.cnpj}<br />{BRAND.legalAddress}<br /><Link href="/politica-de-privacidade">Política de privacidade</Link></p>
        </div>
      </footer>

      {/* Barra fixa: o carrinho (ou o plano escolhido, com o carrinho vazio) */}
      <div className={r.barra}>
        {qtdCarrinho > 0 ? (
          <>
            <span><small>{qtdCarrinho === 1 ? "1 plano no carrinho" : `${qtdCarrinho} planos no carrinho`}</small><strong>{reais(totalCarrinho(carrinho))}</strong></span>
            <button className={r.barraBotao} onClick={() => { setAcabouDeColocar(false); setCarrinhoAberto(true); }}>Ver carrinho</button>
          </>
        ) : (
          <>
            <span><small>Plano {plano.faixa}</small><strong>{opcao.parcelas}x {reais(opcao.total / opcao.parcelas)}</strong></span>
            <button className={r.barraBotao} onClick={colocarNoCarrinho}>Colocar no carrinho</button>
          </>
        )}
      </div>

      {carrinhoAberto && (
        <Carrinho
          itens={carrinho}
          setItens={setCarrinho}
          onFechar={() => setCarrinhoAberto(false)}
          pagamentoOnline={pagamentoOnline}
          acabouDeColocar={acabouDeColocar}
        />
      )}
    </main>
  );
}

function IconeWhats() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

function IconeCheck() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
  );
}

/** Vídeos reais de vacinação passando um atrás do outro na capa (08/12, "quero vídeos"). */
const VIDEOS_CAPA = [
  { src: "/videos/vacinacao-crianca.mp4", poster: "/videos/vacinacao-crianca.jpg", legenda: "2 vacinadoras, menos dor" },
  { src: "/videos/vacinacao-em-casa.mp4", poster: "/videos/vacinacao-em-casa.jpg", legenda: "Vacinação em casa" },
  { src: "/videos/vacinacao-plano-vacinal.mp4", poster: "/videos/vacinacao-plano-vacinal.jpg", legenda: "Tudo planejado" },
  { src: "/videos/vacinacao-clinica.mp4", poster: "/videos/vacinacao-clinica.jpg", legenda: "Na clínica" },
];

function VideosCapa() {
  const [i, setI] = useState(0);
  const v = VIDEOS_CAPA[i];
  const proximo = () => setI((x) => (x + 1) % VIDEOS_CAPA.length);
  return (
    <div className={r.capaVideo}>
      <video key={v.src} src={v.src} poster={v.poster} autoPlay muted playsInline preload="metadata" onEnded={proximo} onError={proximo} aria-label={v.legenda} />
      <span className={r.capaVideoLegenda}>{v.legenda}</span>
      <button className={r.capaVideoProximo} onClick={proximo} aria-label="Próximo vídeo">›</button>
    </div>
  );
}

/** Ícones dos 4 cuidados, no lugar dos emojis (08/12, pedido do master: "não precisa ter emojis"). */
function IconeCuidado({ n }: { n: number }) {
  const p = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (n === 0) return <svg {...p}><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></svg>;
  if (n === 1) return <svg {...p}><path d="M12 21s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z" /></svg>;
  if (n === 2) return <svg {...p}><circle cx="8" cy="8" r="3" /><circle cx="16" cy="8" r="3" /><path d="M2 20c0-3 3-5 6-5s6 2 6 5" /><path d="M14 15.5c.6-.3 1.3-.5 2-.5 3 0 6 2 6 5" /></svg>;
  return <svg {...p}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2 9 2 12 0v-5" /></svg>;
}

/** Cartão premium de cada faixa, com a chave do anticorpo contra o VSR (Essencial × Máxima). */
function CartaoPlano({ plano, onComprar, onVer }: { plano: Plano; onComprar: (p: Plano["id"], o: Opcao["id"]) => void; onVer: (p: Plano["id"], o: Opcao["id"]) => void }) {
  const [vsr, setVsr] = useState(false);
  const o = plano.opcoes.find((x) => x.id === (vsr ? "maxima" : "essencial")) ?? plano.opcoes[0];
  const essencial = plano.opcoes.find((x) => x.id === "essencial") ?? plano.opcoes[0];
  const maxima = plano.opcoes.find((x) => x.id === "maxima") ?? plano.opcoes[0];
  const extra = (maxima.total - essencial.total) / maxima.parcelas;
  return (
    <article className={`${r.premiumCartao} ${plano.id === "ate18" ? r.premiumDestaque : ""}`}>
      {plano.id === "ate18" && <span className={r.premiumSelo}>O mais completo</span>}
      <p className={r.premiumFaixa}>Plano Vacinal</p>
      <h3 className={r.premiumNome}>{plano.faixa}</h3>
      <p className={r.premiumDe}>De <s>{reais(o.de)}</s></p>
      <p className={r.premiumPor}><small>por {o.parcelas}x de</small><strong>{reais(o.total / o.parcelas)}</strong><span>sem juros no cartão</span></p>
      <p className={r.premiumAvista}>ou <b>{reais(o.avista)}</b> à vista no Pix</p>
      <label className={r.premiumVsr}>
        <input type="checkbox" checked={vsr} onChange={(e) => setVsr(e.target.checked)} />
        <span className={r.premiumChave} aria-hidden />
        <span>Incluir o anticorpo contra o VSR <small>+ {reais(extra)} por mês · proteção contra a bronquiolite</small></span>
      </label>
      <button className={r.premiumComprar} onClick={() => onComprar(plano.id, o.id)}>Quero este plano</button>
      <button className={r.premiumVer} onClick={() => onVer(plano.id, o.id)}>Ver todas as vacinas incluídas</button>
    </article>
  );
}
