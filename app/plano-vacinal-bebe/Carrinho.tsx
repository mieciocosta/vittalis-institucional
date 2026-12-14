"use client";

import { useEffect } from "react";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { detalheItem, type ItemCarrinho } from "@/lib/content/revistaPlano";
import r from "./revista.module.css";

// 🛒 Carrinho da página dos anúncios (13/12, pedido do master: "deveria ter carrinho e quando clicasse caísse
// direto no WhatsApp"). Mesmo carrinho da revista, SEM NENHUM VALOR: a família escolhe os planos e o botão
// abre o WhatsApp da central (7016) com o carrinho escrito. A Enfermagem envia o investimento por lá.

function linhas(itens: ItemCarrinho[]) {
  return itens.map((it) => {
    const d = detalheItem(it);
    if (!d) return "";
    return `• ${it.qtd > 1 ? `${it.qtd}x ` : ""}Plano Vacinal ${d.plano.faixa} · ${d.opcao.nome} (${d.opcao.detalhe})`;
  }).filter(Boolean).join("\n");
}

export const msgSacola = (itens: ItemCarrinho[]) =>
  `Olá! Montei o meu carrinho do Plano Vacinal pelo site:\n${linhas(itens)}\nQuero receber o investimento e fechar com a Enfermagem. 💙`;

export function Carrinho({ itens, setItens, onFechar, acabouDeColocar, slug }: {
  itens: ItemCarrinho[];
  setItens: (f: (v: ItemCarrinho[]) => ItemCarrinho[]) => void;
  onFechar: () => void;
  acabouDeColocar?: boolean;
  slug: string;
}) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") onFechar(); };
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [onFechar]);

  const mudarQtd = (i: number, d: number) =>
    setItens((v) => v.map((it, k) => (k === i ? { ...it, qtd: Math.min(4, Math.max(1, it.qtd + d)) } : it)));
  const tirar = (i: number) => setItens((v) => v.filter((_, k) => k !== i));

  return (
    <div className={r.carFundo} onClick={(e) => { if (e.target === e.currentTarget) onFechar(); }}>
      <div className={r.car} role="dialog" aria-label="Seu carrinho">
        <div className={r.carCab}>
          <strong>Seu carrinho</strong>
          <button className={r.carX} onClick={onFechar} aria-label="Fechar">×</button>
        </div>

        {itens.length === 0 ? (
          <p className={r.carVazio}>Seu carrinho está vazio. Escolha o plano do bebê e toque em Quero este plano.</p>
        ) : (
          <>
            {acabouDeColocar && <p className={r.carAdicionado}>✓ Plano no carrinho. Agora é só enviar para a Enfermagem no WhatsApp.</p>}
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

            <div className={r.cpPix}>
              <p className={r.cpCartaoTxt}>A Enfermagem recebe o seu carrinho no WhatsApp e envia o investimento e as condições de dezembro: <strong>Pix à vista ou cartão em até 10x sem juros</strong>.</p>
              <LinkWhatsOrigem mensagem={msgSacola(itens)} slug={slug} nomeCampanha="Plano Vacinal: enviou a sacola" className={r.cpWhats}>
                Enviar meu carrinho no WhatsApp
              </LinkWhatsOrigem>
              <p className={r.notaPreco}>O carrinho já vai escrito na mensagem. É só tocar em enviar.</p>
            </div>

            <p className={r.cpSeguro}>🔒 Antes de começar, a Enfermagem confere a carteira de vacinação do bebê.</p>
            <button className={r.carVoltar} onClick={onFechar}>← Continuar vendo os planos</button>
          </>
        )}
      </div>
    </div>
  );
}
