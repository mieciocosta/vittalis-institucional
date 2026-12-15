import { itemPorId, parcelas, reais, avista } from "@/lib/content/lojaVacinas";
import { BotaoAdicionar } from "../vacinas/Loja";
import m from "./mulher.module.css";

/** Tabela de preços da revista Saúde da Mulher (15/12, pedido do master: "tabela individuais e também
 *  com os combos"). Preço normal riscado, no cartão e à vista no Pix; cada linha põe no carrinho. */
export function TabelaPrecos({ ids, titulo, sub, id }: { ids: string[]; titulo: string; sub: string; id: string }) {
  return (
    <div id={id} className={m.tabBloco}>
      <h3 className={m.tabTitulo}>{titulo}</h3>
      <p className={m.tabSub}>{sub}</p>
      <div className={m.tabRolagem}>
        <table className={m.tab}>
          <thead>
            <tr><th>Vacina</th><th>Normal</th><th>No cartão</th><th>À vista no Pix</th><th><span className={m.oculto}>Carrinho</span></th></tr>
          </thead>
          <tbody>
            {ids.map((i) => {
              const it = itemPorId(i);
              if (!it) return null;
              const n = parcelas(it.preco);
              return (
                <tr key={i}>
                  <td data-rotulo="Vacina"><strong>{it.nome}</strong><small>{it.desc}</small></td>
                  <td data-rotulo="Normal">{it.de ? <s>{reais(it.de)}</s> : "—"}</td>
                  <td data-rotulo="No cartão"><b>{reais(it.preco)}</b>{n > 1 && <small>em até {n}x de {reais(it.preco / n)}</small>}</td>
                  <td data-rotulo="À vista no Pix"><b className={m.tabAvista}>{reais(avista(it.preco))}</b><small>10% de desconto</small></td>
                  <td className={m.tabAcao}><BotaoAdicionar id={i} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
