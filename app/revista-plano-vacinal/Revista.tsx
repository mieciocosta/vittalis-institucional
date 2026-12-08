"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { BRAND } from "@/lib/brand";
import { ENDERECO, WHATSAPP_EXIBICAO } from "@/lib/config/contato";
import {
  AMPLIACAO, API_LOJA, BENEFICIOS, BRINCO, DESTAQUES, GEL, HISTORIA, PASSOS, PLANOS, PRINCIPIOS, reais,
  type ItemCarrinho, type Opcao, type Plano,
} from "@/lib/content/revistaPlano";
import { VIDEOS, VideosFamilias } from "../_landing-vacinas/ProvaSocial";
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
            ? <>✅ <strong>Pagamento confirmado!</strong> {resultado.itens.map((i) => i.descricao).join(" + ")} · {resultado.total}. A nossa Enfermagem vai te chamar no WhatsApp pra montar a agenda do bebê. 💙</>
            : <>⏳ <strong>Ainda não recebemos a confirmação do pagamento.</strong> Se você já pagou, ela chega em instantes. Qualquer dúvida, fale com a Enfermagem no WhatsApp.</>}
        </div>
      )}
      {/* ── CAPA ─────────────────────────────────────── */}
      <header className={r.capa}>
        <div className={r.capaTopo}>
          <img src="/images/logo-vertical.png" alt="Vittalis Saúde" className={r.logo} />
          <p className={r.lema}>Cuidar é o nosso propósito</p>
        </div>
        <div className={r.capaCorpo}>
          <div>
            <p className={r.edicao}>Revista · Edição 2026</p>
            <h1 className={r.capaTitulo}>
              Planejamento <span>Vacinal</span>
            </h1>
            <p className={r.capaFaixa}>♡ Benefícios exclusivos ♡</p>
            <ul className={r.destaques}>
              {DESTAQUES.map((d) => (
                <li key={d.titulo}>
                  <span className={r.destaqueIcone} aria-hidden>{d.icone}</span>
                  <span>
                    <strong>{d.titulo}</strong>
                    <small>{d.texto}</small>
                  </span>
                </li>
              ))}
            </ul>
            <a href="#planos" className={r.botaoOuro}>Ver os planos e valores ↓</a>
          </div>
          <img src="/images/revista/gemeos.webp" alt="Dois bebês sorrindo" className={r.capaFoto} width={669} height={814} fetchPriority="high" />
        </div>
      </header>

      {/* ── NOSSA HISTÓRIA ──────────────────────────── */}
      <section className={r.secao}>
        <div className={r.container}>
          <p className={r.etiqueta}>Nossa história ♡</p>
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
        titulo="Veja como é vacinar com a gente"
        intro="Famílias de verdade e a nossa equipe, na clínica e em casa. Toque pra assistir."
        classes={{ secao: r.secao, container: r.container, cabeca: r.cabecaVideos, etiqueta: r.etiqueta, titulo: r.titulo, intro: r.introVideos }}
      />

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
                <span className={r.escudo} aria-hidden>🛡️</span>
                <span className={r.opcaoNome}>
                  <strong>{o.nome}</strong>
                  <small>{o.detalhe}</small>
                </span>
                <span className={r.opcaoValor}>
                  <small>Investimento total</small>
                  <strong>{reais(o.total)}</strong>
                  <span className={r.parcela}>em até {o.parcelas}x sem juros de {reais(o.total / o.parcelas)}</span>
                </span>
              </button>
            ))}
          </div>

          <p className={r.bonus}>🏠 <strong>Bônus:</strong> atendimento domiciliar</p>

          <div className={r.contratar}>
            <p className={r.escolhido}>
              Você escolheu: <strong>Plano {plano.faixa} · {opcao.nome}</strong> · {reais(opcao.total)} ou {opcao.parcelas}x de {reais(opcao.total / opcao.parcelas)}
            </p>
            <button className={r.botaoContratar} onClick={colocarNoCarrinho}>🛒 Colocar no carrinho</button>
            <LinkWhatsOrigem mensagem={mensagemDuvida(plano, opcao)} slug={SLUG} nomeCampanha={`Revista: dúvida ${plano.faixa}`} className={r.botaoAjuda}>
              👩‍⚕️ Tirar dúvida com a Enfermagem
            </LinkWhatsOrigem>
            <p className={r.notaPreco}>
              Valores de dezembro de 2026. Antes de começar, a enfermagem confere a carteira de vacinação do bebê.
            </p>
          </div>
        </div>
      </section>

      {/* ── BENEFÍCIOS ───────────────────────────────── */}
      <section className={`${r.secao} ${r.secaoEscura}`}>
        <div className={r.container}>
          <p className={r.etiquetaClara}>♡ Porque somos referência</p>
          <h2 className={r.tituloClaro}>Alguns dos nossos benefícios</h2>
          <ul className={r.beneficios}>
            {BENEFICIOS.map((b) => (
              <li key={b.titulo} className={b.foto ? r.beneficioFoto : undefined}>
                {b.foto && <img src={b.foto} alt="" loading="lazy" />}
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

      {/* ── BRINCO ───────────────────────────────────── */}
      <section className={`${r.secao} ${r.secaoRosa}`}>
        <div className={`${r.container} ${r.brinco}`}>
          <img src={BRINCO.foto} alt="Menina sorrindo com brinco e ursinho" loading="lazy" />
          <div>
            <p className={r.etiquetaRosa}>👑 {BRINCO.subtitulo}</p>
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
            <p><strong>Você é muito corajoso!</strong> Cada vacina vira uma conquista, com certificado e balão. 🎈</p>
          </div>
        </div>
      </section>

      {/* ── RODAPÉ ───────────────────────────────────── */}
      <footer className={r.rodape}>
        <div className={r.container}>
          <img src="/images/logo-horizontal-branco.png" alt="Vittalis Saúde" className={r.logoRodape} />
          <p><strong>Nosso endereço</strong><br />{BRAND.street}<br />São Luís, MA · <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">Ver no mapa</a></p>
          <p><strong>Agendamentos e vacinas</strong><br />WhatsApp {WHATSAPP_EXIBICAO}</p>
          <p><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">@vittalissaudeslz</a> · <Link href="/">vittalissaude.com.br</Link></p>
          <p className={r.legal}>{BRAND.legalName} · CNPJ {BRAND.cnpj}</p>
        </div>
      </footer>

      {/* Barra fixa: o carrinho (ou o plano escolhido, com o carrinho vazio) */}
      <div className={r.barra}>
        {qtdCarrinho > 0 ? (
          <>
            <span><small>🛒 {qtdCarrinho === 1 ? "1 plano no carrinho" : `${qtdCarrinho} planos no carrinho`}</small><strong>{reais(totalCarrinho(carrinho))}</strong></span>
            <button className={r.barraBotao} onClick={() => { setAcabouDeColocar(false); setCarrinhoAberto(true); }}>Ver carrinho</button>
          </>
        ) : (
          <>
            <span><small>Plano {plano.faixa}</small><strong>{opcao.parcelas}x {reais(opcao.total / opcao.parcelas)}</strong></span>
            <button className={r.barraBotao} onClick={colocarNoCarrinho}>🛒 Colocar no carrinho</button>
          </>
        )}
      </div>

      {/* No computador, o carrinho fica num botão flutuante no alto */}
      {qtdCarrinho > 0 && (
        <button className={r.carFlutua} onClick={() => { setAcabouDeColocar(false); setCarrinhoAberto(true); }} aria-label="Abrir o carrinho">
          🛒 <b>{qtdCarrinho}</b> · {reais(totalCarrinho(carrinho))}
        </button>
      )}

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
