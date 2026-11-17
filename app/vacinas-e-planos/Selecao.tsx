"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { trackCampanha } from "@/lib/analytics";
import { capturarUtms } from "@/lib/campanhas/utm";
import { comOrigem } from "@/lib/campanhas/origem";
import { linkWhatsApp } from "@/lib/config/contato";
import { registrarCliquePlanilha } from "@/lib/planilha";
import { CATEGORIAS, ITENS, LOCAIS, SLUG_LOJA, type CategoriaId, type ItemLoja } from "@/lib/content/vacinasLoja";
import s from "./loja.module.css";

// Seleção de vacinas e planos (17/11). Fica só na memória da aba; nada vai
// pro servidor. O "Enviar pelo WhatsApp" monta a mensagem com tudo.

const reais = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function textoParcela(i: ItemLoja): string | null {
  if (i.preco == null) return null;
  if (i.parcelas <= 1) return "à vista";
  return `ou ${i.parcelas}x de ${reais(i.preco / i.parcelas)}`;
}

const MENSAGEM_DUVIDA = "Olá! Vim pela página de vacinas e planos da Vittalis e tenho uma dúvida.";

export function Selecao() {
  const [filtro, setFiltro] = useState<CategoriaId | "todas">("todas");
  const [qtd, setQtd] = useState<Record<string, number>>({});
  const [local, setLocal] = useState<string>(LOCAIS[0]);
  const [aberta, setAberta] = useState(false);

  useEffect(() => {
    if (!aberta) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberta(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberta]);

  const visiveis = filtro === "todas" ? ITENS : ITENS.filter((i) => i.categorias.includes(filtro));
  const escolhidos = useMemo(() => ITENS.filter((i) => (qtd[i.id] ?? 0) > 0), [qtd]);
  const nItens = escolhidos.reduce((n, i) => n + (qtd[i.id] ?? 0), 0);
  const total = escolhidos.reduce((t, i) => t + (i.preco ?? 0) * (qtd[i.id] ?? 0), 0);
  const aConsultar = escolhidos.filter((i) => i.preco == null).length;
  const maxParcelas = escolhidos.reduce((m, i) => (i.preco != null ? Math.max(m, i.parcelas) : m), 1);

  const mudar = (id: string, delta: number) =>
    setQtd((q) => {
      const n = Math.max(0, Math.min(9, (q[id] ?? 0) + delta));
      const novo = { ...q, [id]: n };
      if (n === 0) delete novo[id];
      return novo;
    });

  function mensagem(): string {
    const linhas = escolhidos.map((i) => {
      const q = qtd[i.id] ?? 1;
      const valor = i.preco != null ? ` · ${reais(i.preco * q)}` : " · valor a confirmar";
      return `• ${q > 1 ? `${q}x ` : ""}${i.nome}${valor}`;
    });
    const partes = ["Olá! Montei minha seleção no site da Vittalis:", "", ...linhas, ""];
    if (total > 0) partes.push(`Total: ${reais(total)}${aConsultar ? " + itens a confirmar" : ""}`);
    partes.push(`Prefiro: ${local}`);
    return partes.join("\n");
  }

  function enviar(e: React.MouseEvent<HTMLAnchorElement>) {
    e.currentTarget.href = linkWhatsApp({ mensagem: comOrigem(mensagem()) });
    trackCampanha("click_whatsapp", { campaign_slug: SLUG_LOJA, ...capturarUtms() });
    registrarCliquePlanilha("whatsapp", { slug: SLUG_LOJA, nome: `Vacinas e planos: ${escolhidos.map((i) => i.nome).join(", ")}`.slice(0, 180) });
  }

  return (
    <>
      <div className={s.filtros} role="tablist" aria-label="Filtrar por fase">
        <button type="button" role="tab" aria-selected={filtro === "todas"} className={filtro === "todas" ? s.filtroAtivo : s.filtro} onClick={() => setFiltro("todas")}>
          Todas
        </button>
        {CATEGORIAS.map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={filtro === c.id} className={filtro === c.id ? s.filtroAtivo : s.filtro} onClick={() => setFiltro(c.id)}>
            <span aria-hidden>{c.icone}</span> {c.rotulo}
          </button>
        ))}
      </div>

      <div className={s.grade}>
        {visiveis.map((i) => {
          const q = qtd[i.id] ?? 0;
          return (
            <article key={i.id} className={`${s.item} ${q ? s.itemEscolhido : ""}`}>
              <div className={s.itemFoto}>
                {i.imagem && <Image src={i.imagem} alt={i.alt ?? ""} width={600} height={420} sizes="(max-width: 700px) 100vw, 360px" />}
                {i.selo && <span className={s.itemSelo}>{i.selo}</span>}
              </div>
              <div className={s.itemCorpo}>
                <h3>{i.nome}</h3>
                <p className={s.itemPara}>{i.paraQuem}</p>
                <p className={s.itemDetalhe}>{i.detalhe}</p>
                <div className={s.itemValor}>
                  {i.preco != null ? (
                    <>
                      <strong>{reais(i.preco)}</strong>
                      <span>{textoParcela(i)}</span>
                    </>
                  ) : (
                    <strong className={s.itemConsultar}>Valor pelo WhatsApp</strong>
                  )}
                </div>
                {q === 0 ? (
                  <button type="button" className={s.adicionar} onClick={() => mudar(i.id, 1)}>
                    + Adicionar
                  </button>
                ) : (
                  <div className={s.quantidade} aria-label={`${i.nome}: ${q} na seleção`}>
                    <button type="button" onClick={() => mudar(i.id, -1)} aria-label={`Tirar um ${i.nome}`}>−</button>
                    <span>{q} na seleção</span>
                    <button type="button" onClick={() => mudar(i.id, 1)} aria-label={`Adicionar mais um ${i.nome}`}>+</button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Barra fixa embaixo: com a seleção, ou um convite pra falar com a equipe */}
      {nItens === 0 && (
        <div className={`${s.barra} ${s.barraVazia}`}>
          <span className={s.barraDica}>Toque em <b>+ Adicionar</b> para montar a sua seleção</span>
          <a
            href={linkWhatsApp({ mensagem: MENSAGEM_DUVIDA })}
            target="_blank"
            rel="noopener noreferrer"
            className={s.barraDuvida}
            onClick={(e) => {
              e.currentTarget.href = linkWhatsApp({ mensagem: comOrigem(MENSAGEM_DUVIDA) });
              trackCampanha("click_whatsapp", { campaign_slug: SLUG_LOJA, ...capturarUtms() });
              registrarCliquePlanilha("whatsapp", { slug: SLUG_LOJA, nome: "Vacinas e planos: dúvida" });
            }}
          >
            Tirar dúvida no WhatsApp
          </a>
        </div>
      )}
      {nItens > 0 && (
        <div className={s.barra}>
          <button type="button" className={s.barraResumo} onClick={() => setAberta(true)}>
            <span className={s.barraIcone} aria-hidden>💉<b>{nItens}</b></span>
            <span>
              <strong>{total > 0 ? reais(total) : "Valor a confirmar"}</strong>
              <small>{total > 0 && maxParcelas > 1 ? `em até ${maxParcelas}x · ` : ""}ver seleção</small>
            </span>
          </button>
          <a href={linkWhatsApp({ mensagem: mensagem() })} target="_blank" rel="noopener noreferrer" onClick={enviar} className={s.barraEnviar}>
            Enviar<span className={s.soComputador}> pelo WhatsApp</span>
          </a>
        </div>
      )}

      {aberta && (
        <div className={s.fundo} onClick={() => setAberta(false)}>
          <aside className={s.painel} role="dialog" aria-modal="true" aria-labelledby="t-selecao" onClick={(e) => e.stopPropagation()}>
            <div className={s.painelTopo}>
              <h2 id="t-selecao">Minha seleção</h2>
              <button type="button" className={s.fechar} onClick={() => setAberta(false)} aria-label="Fechar">✕</button>
            </div>
            <ul className={s.lista}>
              {escolhidos.map((i) => (
                <li key={i.id}>
                  <div>
                    <strong>{i.nome}</strong>
                    <small>{i.preco != null ? `${reais(i.preco * (qtd[i.id] ?? 1))}${i.parcelas > 1 ? ` · em até ${i.parcelas}x` : ""}` : "Valor pelo WhatsApp"}</small>
                  </div>
                  <div className={s.quantidadePequena}>
                    <button type="button" onClick={() => mudar(i.id, -1)} aria-label={`Tirar um ${i.nome}`}>−</button>
                    <span>{qtd[i.id]}</span>
                    <button type="button" onClick={() => mudar(i.id, 1)} aria-label={`Adicionar mais um ${i.nome}`}>+</button>
                  </div>
                </li>
              ))}
            </ul>
            <fieldset className={s.local}>
              <legend>Onde prefere ser atendido?</legend>
              {LOCAIS.map((l) => (
                <label key={l} className={local === l ? s.localAtivo : undefined}>
                  <input type="radio" name="local" value={l} checked={local === l} onChange={() => setLocal(l)} />
                  {l}
                </label>
              ))}
            </fieldset>
            <div className={s.total}>
              <span>Total</span>
              <strong>{total > 0 ? reais(total) : "a confirmar"}</strong>
            </div>
            {aConsultar > 0 && total > 0 && <p className={s.obs}>+ {aConsultar} {aConsultar === 1 ? "item" : "itens"} com valor a confirmar pela equipe.</p>}
            {total > 0 && maxParcelas > 1 && <p className={s.obs}>Parcelamento em até {maxParcelas}x no cartão. A equipe confirma as condições.</p>}
            <a href={linkWhatsApp({ mensagem: mensagem() })} target="_blank" rel="noopener noreferrer" onClick={enviar} className={s.enviarGrande}>
              Enviar minha seleção pelo WhatsApp
            </a>
            <button type="button" className={s.limpar} onClick={() => { setQtd({}); setAberta(false); }}>
              Limpar seleção
            </button>
          </aside>
        </div>
      )}
    </>
  );
}
