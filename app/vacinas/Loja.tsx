"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { trackEvent } from "@/lib/analytics";
import { API_LOJA } from "@/lib/content/revistaPlano";
import { CATALOGO, IDADES, TIPOS, avista, itemPorId, parcelas, reais, type Idade, type ItemCarrinhoVacina, type Tipo } from "@/lib/content/lojaVacinas";
import l from "./loja.module.css";

// ═══════════════════════════════════════════════════════════════
// Loja da /vacinas (08/12, pedido do master: "uma verdadeira loja", no jeito
// do catálogo da Beep). Cada vacina com preço e "Adicionar"; carrinho lateral
// com quantidade e total; no fim "Comprar pelo site" (InfinitePay pelo
// VittaHub, quando estiver ligado) ou "Finalizar com a Enfermagem" (WhatsApp
// com o carrinho escrito). O carrinho fica guardado no aparelho.
// ═══════════════════════════════════════════════════════════════

const SLUG = "vacinas-familia";
const CHAVE = "vt_vacinas_carrinho";

type Ctx = {
  /** De qual página é a loja (vai na mensagem do WhatsApp e no rastreio). */
  origem: { slug: string; nome: string };
  itens: ItemCarrinhoVacina[];
  adicionar: (id: string) => void;
  mudar: (id: string, d: number) => void;
  tirar: (id: string) => void;
  limpar: () => void;
  abrir: () => void;
  tem: (id: string) => boolean;
};
const LojaCtx = createContext<Ctx | null>(null);
const useLoja = () => useContext(LojaCtx)!;

export const totalDe = (itens: ItemCarrinhoVacina[]) => itens.reduce((s, it) => s + (itemPorId(it.id)?.preco ?? 0) * it.qtd, 0);

const ORIGEM_PADRAO = { slug: SLUG, nome: "loja de vacinas" };

/** 15/12: a mesma loja serve outras páginas (Saúde da Mulher...): `origem` diz de onde veio o carrinho. */
export function LojaProvider({ children, origem = ORIGEM_PADRAO }: { children: ReactNode; origem?: { slug: string; nome: string } }) {
  const [itens, setItens] = useState<ItemCarrinhoVacina[]>([]);
  const [aberto, setAberto] = useState(false);
  const [pagamentoOnline, setPagamentoOnline] = useState<boolean | null>(null);
  const [resultado, setResultado] = useState<{ status: string; total?: string; pedido?: string } | null>(null);

  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(CHAVE) || "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage só existe no navegador (página estática)
      if (Array.isArray(v)) setItens(v.filter((i) => i && itemPorId(i.id)).slice(0, 20));
    } catch { /* sem armazenamento: tudo bem */ }
    fetch(`${API_LOJA}/status`).then((x) => x.json()).then((d) => setPagamentoOnline(Boolean(d.pagamento_online))).catch(() => setPagamentoOnline(false));
  }, []);
  // Voltou do checkout da InfinitePay: ?pedido=...&transaction_nsu=...&slug=...
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const pedido = q.get("pedido");
    if (!pedido) return;
    const extra = new URLSearchParams();
    for (const k of ["transaction_nsu", "slug"]) { const v = q.get(k); if (v) extra.set(k, v); }
    fetch(`${API_LOJA}/pedido/${encodeURIComponent(pedido)}?${extra}`).then((x) => x.json()).then((d) => {
      if (!d?.status) return;
      setResultado(d);
      if (d.status === "pago") { setItens([]); trackEvent("purchase", { pedido }); }
    }).catch(() => {});
  }, []);
  useEffect(() => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch { /* ok */ } }, [itens]);

  const ctx = useMemo<Ctx>(() => ({
    origem,
    itens,
    adicionar: (id) => {
      setItens((v) => (v.some((i) => i.id === id) ? v.map((i) => (i.id === id ? { ...i, qtd: Math.min(6, i.qtd + 1) } : i)) : [...v, { id, qtd: 1 }]));
      trackEvent("add_to_cart", { item: id });
    },
    mudar: (id, d) => setItens((v) => v.map((i) => (i.id === id ? { ...i, qtd: Math.min(6, Math.max(1, i.qtd + d)) } : i))),
    tirar: (id) => setItens((v) => v.filter((i) => i.id !== id)),
    limpar: () => setItens([]),
    abrir: () => setAberto(true),
    tem: (id) => itens.some((i) => i.id === id),
  }), [itens, origem]);

  return (
    <LojaCtx.Provider value={ctx}>
      {children}
      {resultado && (
        <div className={l.retorno} role="status">
          <strong>{resultado.status === "pago" ? "Pagamento confirmado!" : "Pedido recebido"}</strong>
          <span>{resultado.status === "pago"
            ? `Recebemos ${resultado.total ?? "o seu pagamento"}. A Enfermagem vai chamar você no WhatsApp para marcar o dia.`
            : "Ainda não recebemos a confirmação do pagamento. Se já pagou, a Enfermagem confere e chama você no WhatsApp."}</span>
          <button onClick={() => setResultado(null)} aria-label="Fechar aviso">×</button>
        </div>
      )}
      {aberto && <Gaveta onFechar={() => setAberto(false)} pagamentoOnline={pagamentoOnline} />}
    </LojaCtx.Provider>
  );
}

/** Ícone do carrinho (topo da página). */
export function BotaoCarrinho({ className }: { className?: string }) {
  const { itens, abrir } = useLoja();
  const n = itens.reduce((s, i) => s + i.qtd, 0);
  return (
    <button className={`${l.topoCarrinho} ${className ?? ""}`} onClick={abrir} aria-label={`Abrir o carrinho (${n})`}>
      <IconeCarrinho />
      {n > 0 && <b>{n}</b>}
    </button>
  );
}

/** Preço + "Adicionar" numa linha (lista de vacinas de cada fase). */
export function PrecoAdicionar({ id }: { id: string }) {
  const { adicionar, tem } = useLoja();
  const it = itemPorId(id);
  if (!it) return null;
  const ja = tem(id);
  return (
    <span className={l.linhaPreco}>
      <span className={l.linhaValor}>
        {it.de && <s>{reais(it.de)}</s>}
        <strong>{reais(it.preco)}</strong>
        <em className={l.avistaMini}>{reais(avista(it.preco))} à vista</em>
      </span>
      <button className={ja ? l.botaoAdicionado : l.botaoAdicionar} onClick={() => adicionar(id)}>
        {ja ? "✓ No carrinho" : <><IconeCarrinho /> Adicionar</>}
      </button>
    </span>
  );
}

/** Só o botão de pôr no carrinho (tabelas de preço da Saúde da Mulher, 15/12). */
export function BotaoAdicionar({ id }: { id: string }) {
  const { adicionar, tem } = useLoja();
  const ja = tem(id);
  return (
    <button className={ja ? l.botaoAdicionado : l.botaoAdicionar} onClick={() => adicionar(id)}>
      {ja ? "✓ No carrinho" : <><IconeCarrinho /> Adicionar</>}
    </button>
  );
}

function Cartao({ id }: { id: string }) {
  const { adicionar, tem } = useLoja();
  const it = itemPorId(id)!;
  const ja = tem(id);
  const p = parcelas(it.preco);
  return (
    <article className={`${l.cartao} ${ja ? l.cartaoNoCarrinho : ""}`}>
      <div className={l.cartaoSelos}>
        <span className={l.selo}>{TIPOS.find((t) => t.id === it.tipo)?.nome.replace("Vacinas avulsas", "Avulsa").replace("Pacotes", "Pacote")}</span>
        {it.de && <span className={l.seloPromo}>Promoção de dezembro</span>}
      </div>
      <h3>{it.nome}</h3>
      <p className={l.cartaoDesc}>{it.desc}</p>
      <div className={l.cartaoPe}>
        <div className={l.cartaoPreco}>
          {it.de && <s>{reais(it.de)}</s>}
          <strong>{reais(it.preco)}</strong>
          <small>{p > 1 ? `em até ${p}x de ${reais(it.preco / p)} no cartão` : "no cartão"}</small>
          <span className={l.avista}><b>{reais(avista(it.preco))}</b> à vista no Pix · 10% off</span>
        </div>
        <button className={ja ? l.botaoAdicionado : l.botaoAdicionar} onClick={() => adicionar(id)}>
          {ja ? "✓ Adicionado" : <><IconeCarrinho /> Adicionar</>}
        </button>
      </div>
    </article>
  );
}

/** O catálogo com busca e filtros, como o da Beep. `ids` limita a lista (páginas de um público só). */
export function Catalogo({ ids, rotulo = "Loja de vacinas", titulo = "Escolha, coloque no carrinho e agende", sub, semIdade = false, semFiltros = false }: { ids?: string[]; rotulo?: string; titulo?: string; sub?: string; semIdade?: boolean; semFiltros?: boolean } = {}) {
  const [tipo, setTipo] = useState<Tipo | "todas">("todas");
  const [idade, setIdade] = useState<Idade | "todas">("todas");
  const [busca, setBusca] = useState("");
  const { itens, abrir } = useLoja();
  const norm = (t: string) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const lista = (ids ? ids.map((id) => CATALOGO.find((i) => i.id === id)!).filter(Boolean) : CATALOGO).filter((i) =>
    (tipo === "todas" || i.tipo === tipo) &&
    (idade === "todas" || i.idades.includes(idade)) &&
    (!busca.trim() || norm(`${i.nome} ${i.desc}`).includes(norm(busca.trim()))),
  );
  const n = itens.reduce((s, i) => s + i.qtd, 0);
  return (
    <section id="loja" className={l.loja} aria-labelledby="t-loja">
      <div className={l.lojaInterno}>
        <p className={l.lojaRotulo}>{rotulo}</p>
        <h2 id="t-loja" className={l.lojaTitulo}>{titulo}</h2>
        <p className={l.lojaSub}>{sub ?? "Valores da promoção de dezembro, para atendimento na clínica ou em casa. A enfermagem confere a caderneta antes de cada dose."}</p>

        <div className={l.lojaGrade} style={semFiltros ? { gridTemplateColumns: "1fr" } : undefined}>
          {!semFiltros && <aside className={l.filtros} aria-label="Filtros">
            <label className={l.busca}>
              <span className={l.oculto}>Buscar vacina</span>
              <input value={busca} onChange={(e) => setBusca(e.target.value)} placeholder="Busque pelo nome da vacina…" />
            </label>
            {!semIdade && <>
            <p className={l.filtroTitulo}>Para quem</p>
            <div className={l.chips}>
              <button className={idade === "todas" ? l.chipAtivo : l.chip} onClick={() => setIdade("todas")}>Todas</button>
              {IDADES.map((i) => (
                <button key={i.id} className={idade === i.id ? l.chipAtivo : l.chip} onClick={() => setIdade(i.id)}>{i.nome}</button>
              ))}
            </div>
            </>}
            <p className={l.filtroTitulo}>Tipo</p>
            <div className={l.chips}>
              <button className={tipo === "todas" ? l.chipAtivo : l.chip} onClick={() => setTipo("todas")}>Tudo</button>
              {TIPOS.map((t) => (
                <button key={t.id} className={tipo === t.id ? l.chipAtivo : l.chip} onClick={() => setTipo(t.id)}>{t.nome}</button>
              ))}
            </div>
            <p className={l.filtroNota}>Pix ou cartão. Atendimento em São Luís, São José de Ribamar e Paço do Lumiar.</p>
            <VideoGiratorio />
          </aside>}

          <div>
            <p className={l.contagem}>{lista.length} {lista.length === 1 ? "opção" : "opções"}</p>
            <div className={l.cartoes}>
              {lista.map((i) => <Cartao key={i.id} id={i.id} />)}
              {lista.length === 0 && <p className={l.vazio}>Nada com esse nome. A nossa enfermagem te ajuda no WhatsApp.</p>}
            </div>
          </div>
        </div>
      </div>
      {n > 0 && (
        <button className={l.barraCarrinho} onClick={abrir}>
          <span><IconeCarrinho /> {n === 1 ? "1 item" : `${n} itens`} · <strong>{reais(totalDe(itens))}</strong></span>
          <span>Ver carrinho →</span>
        </button>
      )}
    </section>
  );
}

function textoWhats(itens: ItemCarrinhoVacina[], paciente?: string, origem = ORIGEM_PADRAO) {
  const linhas = itens.map((it) => {
    const i = itemPorId(it.id);
    return i ? `• ${it.qtd > 1 ? `${it.qtd}x ` : ""}${i.nome} (${reais(i.preco * it.qtd)})` : "";
  }).filter(Boolean);
  const t = totalDe(itens);
  return `Olá! Montei meu carrinho na ${origem.nome} do site e quero agendar${paciente ? ` para ${paciente}` : ""}:\n${linhas.join("\n")}\nTotal: ${reais(t)} no cartão ou ${reais(avista(t))} à vista (10% de desconto)`;
}

function Gaveta({ onFechar, pagamentoOnline }: { onFechar: () => void; pagamentoOnline: boolean | null }) {
  const { itens, mudar, tirar, limpar, origem } = useLoja();
  const [etapa, setEtapa] = useState<"itens" | "dados">("itens");
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [paciente, setPaciente] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const total = totalDe(itens);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && !enviando) onFechar(); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [enviando, onFechar]);

  const pagar = async () => {
    setErro("");
    const digitos = tel.replace(/\D/g, "");
    if (nome.trim().length < 3) return setErro("Escreva o nome de quem está comprando.");
    if (digitos.length < 10 || digitos.length > 13) return setErro("Escreva o WhatsApp com DDD.");
    const janela = window.open("", "_blank");
    setEnviando(true);
    try {
      const resp = await fetch(`${API_LOJA}/pedido`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itens: itens.map((i) => ({ tipo: "vacina", id: i.id, qtd: i.qtd })), cliente: { nome: nome.trim(), telefone: digitos, bebe: paciente.trim() }, origem: "vacinas" }),
      });
      const d = await resp.json().catch(() => ({}));
      if (!resp.ok || !d.url) throw new Error(d.error || "Não consegui abrir o pagamento agora.");
      trackEvent("begin_checkout", { valor: String(total) });
      if (janela) janela.location.href = d.url; else window.location.href = d.url;
      setEnviando(false);
    } catch (e) {
      janela?.close();
      setErro((e as Error).message);
      setEnviando(false);
    }
  };

  return (
    <div className={l.fundo} onClick={(e) => { if (e.target === e.currentTarget && !enviando) onFechar(); }}>
      <div className={l.gaveta} role="dialog" aria-label="Carrinho">
        <div className={l.gavetaCab}>
          <strong><IconeCarrinho /> Carrinho</strong>
          <button className={l.fechar} onClick={onFechar} aria-label="Fechar">×</button>
        </div>
        {itens.length === 0 ? (
          <div className={l.gavetaVazia}>
            <p>Seu carrinho está vazio.</p>
            <a href="#loja" className={l.botaoContorno} onClick={onFechar}>Ver as vacinas</a>
          </div>
        ) : etapa === "itens" ? (
          <>
            <div className={l.gavetaTopo}>
              <span>Total de itens: <b>{itens.reduce((s, i) => s + i.qtd, 0)}</b></span>
              <button className={l.limpar} onClick={limpar}>Limpar carrinho</button>
            </div>
            <ul className={l.gavetaItens}>
              {itens.map((it) => {
                const i = itemPorId(it.id)!;
                return (
                  <li key={it.id}>
                    <span className={l.gavetaNome}><strong>{i.nome}</strong><small>{i.desc}</small></span>
                    <span className={l.gavetaDir}>
                      <b>{reais(i.preco * it.qtd)}</b>
                      <span className={l.qtd}>
                        <button onClick={() => (it.qtd === 1 ? tirar(it.id) : mudar(it.id, -1))} aria-label={it.qtd === 1 ? "Tirar" : "Menos um"}>{it.qtd === 1 ? "×" : "−"}</button>
                        <em>{it.qtd}</em>
                        <button onClick={() => mudar(it.id, 1)} aria-label="Mais um" disabled={it.qtd >= 6}>+</button>
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <a href="#loja" className={l.botaoContorno} onClick={onFechar}>Adicionar mais itens +</a>
            <div className={l.gavetaTotal}><span>Total:</span><strong>{reais(total)}</strong></div>
            <p className={l.gavetaAvista}>À vista no Pix ou dinheiro: <b>{reais(avista(total))}</b> <span>10% de desconto</span></p>
            {total >= 500 && <p className={l.gavetaParcela}>ou {parcelas(total)}x de {reais(total / parcelas(total))} no cartão</p>}
            {pagamentoOnline ? (
              <>
                <button className={l.botaoPrincipal} onClick={() => setEtapa("dados")}>Comprar e agendar</button>
                <LinkWhatsOrigem mensagem={textoWhats(itens, undefined, origem)} slug={origem.slug} nomeCampanha={`${origem.nome}: carrinho no WhatsApp`} className={l.botaoContorno}>Prefiro fechar com a Enfermagem</LinkWhatsOrigem>
              </>
            ) : (
              <LinkWhatsOrigem mensagem={textoWhats(itens, undefined, origem)} slug={origem.slug} nomeCampanha={`${origem.nome}: carrinho no WhatsApp`} className={l.botaoPrincipal}>Agendar com a Enfermagem</LinkWhatsOrigem>
            )}
            <p className={l.gavetaNota}>{pagamentoOnline ? "Pagamento seguro: Pix ou cartão. Depois a enfermagem marca o dia e o horário com você." : "A enfermagem recebe o seu carrinho no WhatsApp, confere a caderneta, marca o dia e envia o pagamento."}</p>
          </>
        ) : (
          <>
            <p className={l.gavetaResumo}>{itens.length === 1 ? "1 item" : `${itens.length} itens`} · <strong>{reais(total)}</strong></p>
            <div className={l.form}>
              <label>Seu nome<input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" maxLength={120} /></label>
              <label>WhatsApp com DDD<input value={tel} onChange={(e) => setTel(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="(98) 9 0000-0000" maxLength={20} /></label>
              <label>Quem vai ser vacinado <span>(opcional)</span><input value={paciente} onChange={(e) => setPaciente(e.target.value)} maxLength={120} /></label>
            </div>
            <p className={l.gavetaNota}>Usamos esses dados só para marcar a vacinação (LGPD).</p>
            {erro && <p className={l.erro}>{erro}</p>}
            <button className={l.botaoPrincipal} onClick={pagar} disabled={enviando}>{enviando ? "Abrindo o pagamento…" : `Ir para o pagamento · ${reais(total)}`}</button>
            <button className={l.botaoContorno} onClick={() => setEtapa("itens")} disabled={enviando}>← Voltar ao carrinho</button>
          </>
        )}
      </div>
    </div>
  );
}

function IconeCarrinho() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 3h2.6l2.4 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2L21 7H6" />
    </svg>
  );
}

/** Vídeos de vacinação passando um atrás do outro, embaixo dos filtros
 * (08/12, pedido do master: "no canto esquerdo sempre passando um vídeo diferente de vacinação"). */
const VIDEOS_GIRO = [
  { src: "/videos/vacinacao-clinica.mp4", poster: "/videos/vacinacao-clinica.jpg", legenda: "Vacinação na clínica" },
  { src: "/videos/vacinacao-em-casa.mp4", poster: "/videos/vacinacao-em-casa.jpg", legenda: "Vacinação em casa" },
  { src: "/videos/vacinacao-crianca.mp4", poster: "/videos/vacinacao-crianca.jpg", legenda: "Com 2 vacinadoras, menos dor" },
  { src: "/videos/vacinacao-rotavirus.mp4", poster: "/videos/vacinacao-rotavirus.jpg", legenda: "Rotavírus, a vacina de gotinha" },
  { src: "/videos/vacinacao-planejamento.mp4", poster: "/videos/vacinacao-planejamento.jpg", legenda: "Calendário planejado" },
  { src: "/videos/vacinacao-loop.mp4", poster: "/videos/vacinacao-loop.jpg", legenda: "Momentos na Vittalis" },
];

function VideoGiratorio() {
  const [i, setI] = useState(0);
  const [som, setSom] = useState(false);
  const v = VIDEOS_GIRO[i];
  const proximo = () => setI((x) => (x + 1) % VIDEOS_GIRO.length);
  return (
    <div className={l.videoGiro}>
      <video
        key={v.src}
        src={v.src}
        poster={v.poster}
        autoPlay
        muted={!som}
        playsInline
        preload="metadata"
        onEnded={proximo}
        onError={proximo}
        aria-label={v.legenda}
      />
      <span className={l.videoLegenda}>{v.legenda}</span>
      <button className={l.videoSom} onClick={() => setSom((x) => !x)} aria-label={som ? "Tirar o som" : "Ligar o som"}>
        {som ? "Som ligado" : "Ligar o som"}
      </button>
      <button className={l.videoProximo} onClick={proximo} aria-label="Próximo vídeo">›</button>
    </div>
  );
}
