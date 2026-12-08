"use client";

import { useEffect, useState } from "react";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { trackEvent } from "@/lib/analytics";
import { API_LOJA, detalheItem, reais, type ItemCarrinho } from "@/lib/content/revistaPlano";
import r from "./revista.module.css";

// 🛒 Carrinho da revista (07/12, pedido do master). Dois caminhos:
//   💳 Comprar pelo site: pede nome e telefone (pra Enfermagem montar a agenda
//      do bebê), o VittaHub cria o pagamento na InfinitePay e a página abre o checkout.
//   Pedir ajuda à Enfermagem pelo WhatsApp: abre o WhatsApp da central com o carrinho escrito.

export function totalAvista(itens: ItemCarrinho[]) {
  return itens.reduce((s, it) => s + (detalheItem(it)?.opcao.avista ?? 0) * it.qtd, 0);
}

export function totalCarrinho(itens: ItemCarrinho[]) {
  return itens.reduce((s, it) => s + (detalheItem(it)?.opcao.total ?? 0) * it.qtd, 0);
}

function textoAjuda(itens: ItemCarrinho[]) {
  const linhas = itens.map((it) => {
    const d = detalheItem(it);
    return d ? `• ${it.qtd > 1 ? `${it.qtd}x ` : ""}Plano ${d.plano.faixa} · ${d.opcao.nome} (${reais(d.opcao.total)})` : "";
  }).filter(Boolean);
  return `Olá! Montei meu carrinho na Revista do Plano Vacinal e quero ajuda da Enfermagem pra fechar:\n${linhas.join("\n")}\nTotal: ${reais(totalCarrinho(itens))} em até 10x ou ${reais(totalAvista(itens))} à vista`;
}

export function Carrinho({ itens, setItens, onFechar, pagamentoOnline, acabouDeColocar }: {
  acabouDeColocar?: boolean;
  itens: ItemCarrinho[];
  setItens: (f: (v: ItemCarrinho[]) => ItemCarrinho[]) => void;
  onFechar: () => void;
  pagamentoOnline: boolean | null;
}) {
  const [etapa, setEtapa] = useState<"itens" | "dados">("itens");
  const [nome, setNome] = useState("");
  const [tel, setTel] = useState("");
  const [bebe, setBebe] = useState("");
  const [nasc, setNasc] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");
  const total = totalCarrinho(itens);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape" && !enviando) onFechar(); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [enviando, onFechar]);

  const mudarQtd = (i: number, d: number) =>
    setItens((v) => v.map((it, k) => (k === i ? { ...it, qtd: Math.min(4, Math.max(1, it.qtd + d)) } : it)));
  const tirar = (i: number) => setItens((v) => v.filter((_, k) => k !== i));

  const pagar = async () => {
    setErro("");
    const digitos = tel.replace(/\D/g, "");
    if (nome.trim().length < 3) return setErro("Escreva o nome de quem está comprando.");
    if (digitos.length < 10 || digitos.length > 13) return setErro("Escreva o telefone com DDD.");
    // A aba abre já no toque (senão o celular bloqueia a janela depois da espera)
    const janela = window.open("", "_blank");
    setEnviando(true);
    try {
      const resp = await fetch(`${API_LOJA}/pedido`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itens, cliente: { nome: nome.trim(), telefone: digitos, bebe: bebe.trim(), nascimento: nasc || undefined } }),
      });
      const d = await resp.json().catch(() => ({}));
      if (!resp.ok || !d.url) throw new Error(d.error || "Não consegui abrir o pagamento agora.");
      trackEvent("begin_checkout", { valor: String(total) });
      if (janela) janela.location.href = d.url;
      else window.location.href = d.url;
      try { localStorage.setItem("vt_revista_pedido", d.pedido); } catch { /* sem armazenamento: tudo bem */ }
      setEnviando(false);
    } catch (e) {
      janela?.close();
      setErro((e as Error).message || "Não consegui abrir o pagamento agora.");
      setEnviando(false);
    }
  };

  return (
    <div className={r.carFundo} onClick={(e) => { if (e.target === e.currentTarget && !enviando) onFechar(); }}>
      <div className={r.car} role="dialog" aria-label="Seu carrinho">
        <div className={r.carCab}>
          <strong>Seu carrinho</strong>
          <button className={r.carX} onClick={onFechar} aria-label="Fechar">×</button>
        </div>

        {itens.length === 0 ? (
          <p className={r.carVazio}>Seu carrinho está vazio. Escolha o plano do bebê e toque em Colocar no carrinho.</p>
        ) : etapa === "itens" ? (
          <>
            {acabouDeColocar && <p className={r.carAdicionado}>Plano colocado no carrinho</p>}
            <ul className={r.carItens}>
              {itens.map((it, i) => {
                const d = detalheItem(it);
                if (!d) return null;
                return (
                  <li key={`${it.plano}-${it.opcao}`}>
                    <span className={r.carNome}>
                      <strong>Plano Vacinal {d.plano.faixa}</strong>
                      <small>{d.opcao.nome} · {d.opcao.detalhe}</small>
                      <button className={r.carTirar} onClick={() => tirar(i)}>Tirar</button>
                    </span>
                    <span className={r.carQtd}>
                      <button onClick={() => mudarQtd(i, -1)} aria-label="Menos um" disabled={it.qtd <= 1}>−</button>
                      <b>{it.qtd}</b>
                      <button onClick={() => mudarQtd(i, 1)} aria-label="Mais um" disabled={it.qtd >= 4}>+</button>
                    </span>
                    <b className={r.carValor}>{reais(d.opcao.total * it.qtd)}</b>
                  </li>
                );
              })}
            </ul>
            <div className={r.carTotal}>
              <span>Total</span>
              <strong>{reais(total)}</strong>
              <small>ou em até 10x de {reais(total / 10)}</small>
              <small className={r.avista}>À vista no Pix: {reais(totalAvista(itens))}</small>
            </div>
            {pagamentoOnline && (
              <button className={r.botaoContratar} onClick={() => setEtapa("dados")}>Comprar pelo site</button>
            )}
            <LinkWhatsOrigem mensagem={textoAjuda(itens)} slug="revista-plano-vacinal" nomeCampanha="Revista: carrinho pediu ajuda" className={r.botaoAjuda}>
              Pedir ajuda à Enfermagem pelo WhatsApp
            </LinkWhatsOrigem>
            <p className={r.notaPreco}>
              {pagamentoOnline === false
                ? "Fale com a nossa Enfermagem no WhatsApp: ela confere a carteira do bebê e envia o pagamento."
                : "Na ajuda, a Enfermagem responde no WhatsApp com o carrinho que você montou."}
            </p>
            <button className={r.carVoltar} onClick={onFechar}>← Continuar vendo a revista</button>
          </>
        ) : (
          <>
            <p className={r.carResumo}>{itens.length === 1 ? "1 plano" : `${itens.length} planos`} · <strong>{reais(total)}</strong></p>
            <div className={r.carForm}>
              <label>Seu nome<input value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" maxLength={120} /></label>
              <label>WhatsApp com DDD<input value={tel} onChange={(e) => setTel(e.target.value)} inputMode="tel" autoComplete="tel" placeholder="(98) 9 0000-0000" maxLength={20} /></label>
              <label>Nome do bebê <span>(opcional)</span><input value={bebe} onChange={(e) => setBebe(e.target.value)} maxLength={120} /></label>
              <label>Data de nascimento do bebê <span>(opcional)</span><input type="date" value={nasc} onChange={(e) => setNasc(e.target.value)} /></label>
            </div>
            <p className={r.notaLgpd}>Usamos esses dados só pra Enfermagem montar a agenda de vacinas do bebê (LGPD).</p>
            {erro && <p className={r.carErro}>{erro}</p>}
            <button className={r.botaoContratar} onClick={pagar} disabled={enviando}>
              {enviando ? "Abrindo o pagamento…" : `Ir para o pagamento · ${reais(total)}`}
            </button>
            <p className={r.notaPreco}>Pagamento seguro pela InfinitePay: Pix ou cartão de crédito.</p>
            <button className={r.carVoltar} onClick={() => setEtapa("itens")} disabled={enviando}>← Voltar ao carrinho</button>
          </>
        )}
      </div>
    </div>
  );
}
