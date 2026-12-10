"use client";

import { useEffect, useState } from "react";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { trackEvent } from "@/lib/analytics";
import { API_PIX, PIX_RESERVA, detalheItem, reais, type ItemCarrinho } from "@/lib/content/revistaPlano";
import r from "./revista.module.css";

// 🛒 Carrinho da revista. 10/12, pedido do master: "como você já tem o Pix dentro do CRM, coloca essa
// opção caso o cliente queira fechar. Se for no cartão de crédito, ele é direcionado para a equipe. E no
// Pix ele também é direcionado para a equipe." Dois caminhos, os dois terminam no WhatsApp da Enfermagem:
//   💠 Pix à vista: a chave Pix da clínica (a MESMA do 💠 Pix do VittaHub, lida de /api/publico/pix),
//      um toque copia só a chave; depois "Já paguei" leva o comprovante pra equipe.
//   💳 Cartão em até 10x: abre o WhatsApp com o carrinho escrito pra equipe mandar o link do cartão.
// O pagamento pela InfinitePay saiu da tela (fica no VittaHub, sem uso aqui).

export function totalAvista(itens: ItemCarrinho[]) {
  return itens.reduce((s, it) => s + (detalheItem(it)?.opcao.avista ?? 0) * it.qtd, 0);
}

export function totalCarrinho(itens: ItemCarrinho[]) {
  return itens.reduce((s, it) => s + (detalheItem(it)?.opcao.total ?? 0) * it.qtd, 0);
}

function linhasDoCarrinho(itens: ItemCarrinho[], noPix: boolean) {
  return itens.map((it) => {
    const d = detalheItem(it);
    if (!d) return "";
    const v = (noPix ? d.opcao.avista : d.opcao.total) * it.qtd;
    return `• ${it.qtd > 1 ? `${it.qtd}x ` : ""}Plano Vacinal ${d.plano.faixa} · ${d.opcao.nome} (${reais(v)})`;
  }).filter(Boolean).join("\n");
}

const msgPix = (itens: ItemCarrinho[]) =>
  `Olá! Fechei o Plano Vacinal pela Revista e paguei no Pix à vista:\n${linhasDoCarrinho(itens, true)}\nValor pago: ${reais(totalAvista(itens))}\nVou enviar o comprovante aqui pra Enfermagem montar a agenda do bebê. 💙`;

const msgCartao = (itens: ItemCarrinho[]) => {
  const t = totalCarrinho(itens);
  return `Olá! Quero fechar o Plano Vacinal pela Revista no cartão de crédito:\n${linhasDoCarrinho(itens, false)}\nTotal: ${reais(t)} em 10x de ${reais(t / 10)} sem juros\nPode me enviar o link de pagamento?`;
};

const msgDuvida = (itens: ItemCarrinho[]) =>
  `Olá! Montei meu carrinho na Revista do Plano Vacinal e tenho uma dúvida antes de fechar:\n${linhasDoCarrinho(itens, false)}`;

type Pix = { chave: string; tipo?: string; favorecido?: string };

function chaveBonita(p: Pix) {
  const d = p.chave.replace(/\D/g, "");
  if (/^\d{14}$/.test(p.chave)) return d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
  return p.chave;
}

function Preco({ v }: { v: number }) {
  const [int, cent] = v.toFixed(2).split(".");
  return <span className={r.cpPreco}><small>R$</small>{Number(int).toLocaleString("pt-BR")}<small>,{cent}</small></span>;
}

export function Carrinho({ itens, setItens, onFechar, acabouDeColocar }: {
  acabouDeColocar?: boolean;
  itens: ItemCarrinho[];
  setItens: (f: (v: ItemCarrinho[]) => ItemCarrinho[]) => void;
  onFechar: () => void;
  pagamentoOnline?: boolean | null;
}) {
  const [modo, setModo] = useState<"pix" | "cartao" | null>(null);
  const [pix, setPix] = useState<Pix>(PIX_RESERVA);
  const [copiou, setCopiou] = useState(false);
  const total = totalCarrinho(itens);
  const totalPix = totalAvista(itens);
  const economia = total - totalPix;

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onFechar(); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onFechar]);

  // A chave vem do VittaHub (a mesma do 💠 Pix do CRM); se não responder, fica a reserva
  useEffect(() => {
    fetch(API_PIX).then((x) => x.json()).then((d) => { if (d?.chave) setPix(d); }).catch(() => {});
  }, []);

  const mudarQtd = (i: number, d: number) =>
    setItens((v) => v.map((it, k) => (k === i ? { ...it, qtd: Math.min(4, Math.max(1, it.qtd + d)) } : it)));
  const tirar = (i: number) => setItens((v) => v.filter((_, k) => k !== i));

  const copiar = async () => {
    const txt = pix.chave;
    let ok = false;
    try { await navigator.clipboard.writeText(txt); ok = true; } catch { /* celular antigo: tenta o outro jeito */ }
    if (!ok) {
      try {
        const t = document.createElement("textarea");
        t.value = txt; t.style.position = "fixed"; t.style.opacity = "0";
        document.body.appendChild(t); t.select(); ok = document.execCommand("copy"); t.remove();
      } catch { /* sem cópia: a chave fica à vista pra copiar à mão */ }
    }
    setCopiou(ok);
    trackEvent("revista_pix_copiado", { valor: String(totalPix) });
    if (ok) setTimeout(() => setCopiou(false), 4000);
  };

  return (
    <div className={r.carFundo} onClick={(e) => { if (e.target === e.currentTarget) onFechar(); }}>
      <div className={r.car} role="dialog" aria-label="Seu carrinho">
        <div className={r.carCab}>
          <strong>Sua sacola</strong>
          <button className={r.carX} onClick={onFechar} aria-label="Fechar">×</button>
        </div>

        {itens.length === 0 ? (
          <p className={r.carVazio}>Sua sacola está vazia. Escolha o plano do bebê e toque em Quero este plano.</p>
        ) : (
          <>
            {acabouDeColocar && <p className={r.carAdicionado}>✓ Plano na sacola. Falta só escolher como pagar.</p>}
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
                  </li>
                );
              })}
            </ul>

            <p className={r.cpTitulo}>Como você quer pagar?</p>
            <div className={r.cpOpcoes} role="radiogroup" aria-label="Forma de pagamento">
              <button type="button" role="radio" aria-checked={modo === "pix"} className={`${r.cpOpcao} ${modo === "pix" ? r.cpAtiva : ""}`} onClick={() => setModo("pix")}>
                <span className={r.cpSelo}>Melhor preço</span>
                <span className={r.cpNome}>💠 Pix à vista</span>
                <Preco v={totalPix} />
                <span className={r.cpObs}>economize {reais(economia)}</span>
              </button>
              <button type="button" role="radio" aria-checked={modo === "cartao"} className={`${r.cpOpcao} ${modo === "cartao" ? r.cpAtiva : ""}`} onClick={() => setModo("cartao")}>
                <span className={r.cpNome}>💳 Cartão de crédito</span>
                <span className={r.cpParc}>10x de <Preco v={total / 10} /></span>
                <span className={r.cpObs}>sem juros · total {reais(total)}</span>
              </button>
            </div>

            {modo === "pix" && (
              <div className={r.cpPix}>
                <ol className={r.cpPassos}>
                  <li><b>1</b> Copie a chave Pix da Vittalis</li>
                  <li><b>2</b> Pague <strong>{reais(totalPix)}</strong> no app do seu banco</li>
                  <li><b>3</b> Envie o comprovante pra Enfermagem no WhatsApp</li>
                </ol>
                <div className={r.cpChave}>
                  <small>Chave Pix {pix.tipo === "evp" ? "aleatória" : "(CNPJ)"}</small>
                  <code>{chaveBonita(pix)}</code>
                  <small>Favorecido: {pix.favorecido || "VITTALIS SAÚDE LTDA"}</small>
                </div>
                <button type="button" className={r.cpCopiar} onClick={copiar}>{copiou ? "✓ Chave copiada! Agora cole no seu banco" : "📋 Copiar chave Pix"}</button>
                <LinkWhatsOrigem mensagem={msgPix(itens)} slug="revista-plano-vacinal" nomeCampanha="Revista: pagou no Pix" className={r.cpWhats}>
                  Já paguei · enviar o comprovante
                </LinkWhatsOrigem>
                <p className={r.notaPreco}>A Enfermagem confirma o pagamento e já marca a agenda de vacinas do bebê.</p>
              </div>
            )}

            {modo === "cartao" && (
              <div className={r.cpPix}>
                <p className={r.cpCartaoTxt}>A nossa Enfermagem envia o link do cartão pelo WhatsApp: <strong>10x de {reais(total / 10)} sem juros</strong>, sem sair de casa.</p>
                <LinkWhatsOrigem mensagem={msgCartao(itens)} slug="revista-plano-vacinal" nomeCampanha="Revista: quer pagar no cartão" className={r.cpWhats}>
                  Fechar no cartão com a Enfermagem
                </LinkWhatsOrigem>
                <p className={r.notaPreco}>O atendimento é rápido: o carrinho já vai escrito na mensagem.</p>
              </div>
            )}

            {!modo && <p className={r.cpEscolha}>Toque numa das opções acima para continuar.</p>}

            <p className={r.cpSeguro}>🔒 Antes de começar, a Enfermagem confere a carteira de vacinação do bebê.</p>
            <LinkWhatsOrigem mensagem={msgDuvida(itens)} slug="revista-plano-vacinal" nomeCampanha="Revista: carrinho pediu ajuda" className={r.cpDuvida}>
              Tenho uma dúvida antes de fechar
            </LinkWhatsOrigem>
            <button className={r.carVoltar} onClick={onFechar}>← Continuar vendo a revista</button>
          </>
        )}
      </div>
    </div>
  );
}
