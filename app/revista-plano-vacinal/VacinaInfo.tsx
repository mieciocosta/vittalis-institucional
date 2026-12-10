"use client";

import { useEffect, useState } from "react";
import { PLANOS } from "@/lib/content/revistaPlano";
import r from "./revista.module.css";

// Guia de cada vacina (08/12, pedido do master: "botões flutuantes e chiques que ao clicar falem tudo sobre a
// vacina, idade, público e esquema... e sempre deixa a opção de voltar ao menu principal"). Texto pela
// recomendação da SBIm, sem marca comercial e sem promessa de resultado.

type Info = { icone: string; protege: string; esquema: string; publico: string; como: string; nota?: string };

/** 10/12, pedido do master: a diferença entre a vacina da rede pública e a da Vittalis, em cada vacina. */
export const DIFERENCA: Record<string, { sus: string; nossa: string }> = {
  "BCG": { sus: "Oferecida na maternidade e nos postos.", nossa: "Hoje só existe na rede pública. A Enfermagem confere se o bebê já tomou." },
  "Hepatite B": { sus: "Dose ao nascer e depois dentro da pentavalente de células inteiras.", nossa: "Dose ao nascer (bônus do plano) e depois dentro da hexavalente acelular, com menos reação." },
  "Anticorpo contra o VSR": { sus: "Oferecido só para grupos específicos, como prematuros e bebês com doenças de risco, pelos critérios do Ministério.", nossa: "Para todo bebê no 1º ano de vida, conforme indicação, na opção Com anticorpo VSR." },
  "Hexavalente": { sus: "Não existe na rotina. O bebê toma a pentavalente de células inteiras e a poliomielite em outra picada. A de células inteiras costuma dar mais febre, dor e reações.", nossa: "Hexavalente acelular: 6 doenças numa só picada, com menos febre e menos dor." },
  "Pentacelular": { sus: "Pentavalente de células inteiras, sem a pólio (que vai em outra picada), com mais reações.", nossa: "Penta acelular, já com a poliomielite inativada junto: menos picadas e menos reações." },
  "Rotavírus": { sus: "Monovalente: protege contra 1 cepa do vírus, em 2 doses.", nossa: "Pentavalente: protege contra 5 cepas do vírus, em 3 doses." },
  "Pneumocócica 20": { sus: "Usou a Pneumo 10 (10 tipos) por anos. Desde junho de 2026 está trocando pela Pneumo 20, conforme o estoque chega a cada município.", nossa: "Pneumo 20 em todas as doses, sem depender de estoque: 20 tipos de pneumococo." },
  "Meningocócica B": { sus: "Não faz parte da rotina do bebê.", nossa: "Aplicada aos 3 e 5 meses, com reforço: proteção contra o meningococo B, um dos que mais causam meningite em bebês." },
  "Meningocócica ACWY": { sus: "Para o bebê, a rotina usa principalmente a Meningocócica C, que protege contra 1 tipo.", nossa: "ACWY desde os 3 meses: protege contra 4 tipos de meningococo (A, C, W e Y)." },
  "Influenza": { sus: "Aplicada na campanha anual, nos postos, conforme o estoque.", nossa: "Aplicada em casa, na data marcada pela Enfermagem, com a vacina da temporada." },
  "Febre Amarela": { sus: "Oferecida nos postos.", nossa: "A mesma proteção, aplicada em casa e no mês certo, sem fila." },
  "Tríplice Viral": { sus: "Aos 12 meses; aos 15 meses vem na tetra viral (junto com a catapora).", nossa: "A mesma proteção, no calendário certo, aplicada em casa." },
  "Varicela": { sus: "1 dose aos 15 meses (na tetra viral) e a outra só aos 4 anos.", nossa: "As 2 doses já aos 12 e 15 meses: o bebê fica protegido bem mais cedo." },
  "Hepatite A": { sus: "1 dose, aos 15 meses.", nossa: "Esquema completo de 2 doses (12 e 18 meses), como recomenda a SBIm." },
};


export const VACINAS_INFO: Record<string, Info> = {
  "BCG": { icone: "🫁", protege: "Formas graves de tuberculose, como a meníngea e a disseminada.", esquema: "Dose única, de preferência logo ao nascer.", publico: "Recém-nascidos; crianças até 5 anos que ainda não tomaram.", como: "Injeção na pele do braço direito. Deixa uma pequena marquinha, o que é esperado.", nota: "Hoje está disponível na rede pública. A Enfermagem confere se o bebê já recebeu na maternidade." },
  "Hepatite B": { icone: "🩸", protege: "Hepatite B, infecção do fígado causada por vírus.", esquema: "1ª dose nas primeiras horas de vida; depois segue junto da vacina combinada (hexavalente).", publico: "Todas as idades, a partir do nascimento.", como: "Injeção no músculo da coxa, no bebê.", nota: "No Plano Vacinal Vittalis, a dose ao nascer é bônus." },
  "Anticorpo contra o VSR": { icone: "🌬️", protege: "Vírus sincicial respiratório (VSR), a principal causa de bronquiolite no bebê.", esquema: "Dose única no primeiro ano de vida, antes ou durante a época de mais casos.", publico: "Bebês no 1º ano de vida; crianças de risco até 2 anos, com indicação médica.", como: "Não é vacina: é um anticorpo pronto (nirsevimabe), que protege logo depois da aplicação. Injeção na coxa, com a dose pelo peso.", nota: "Vem na opção Com anticorpo VSR dos planos." },
  "Hexavalente": { icone: "🛡️", protege: "Seis doenças numa só picada: difteria, tétano, coqueluche, Haemophilus influenzae b, poliomielite e hepatite B.", esquema: "2, 4 e 6 meses. No plano, a 1ª dose é a hexavalente e as seguintes seguem com a pentacelular.", publico: "Bebês a partir de 2 meses.", como: "Injeção na coxa. É acelular: costuma dar menos febre e menos dor que a versão da rede pública." },
  "Pentacelular": { icone: "🛡️", protege: "Cinco doenças: difteria, tétano, coqueluche, Haemophilus influenzae b e poliomielite.", esquema: "4 e 6 meses, com reforço entre 15 e 18 meses.", publico: "Bebês e crianças pequenas.", como: "Injeção na coxa. Também acelular, com menos reação." },
  "Rotavírus": { icone: "🤢", protege: "Diarreia grave causada pelo rotavírus, que pode levar à desidratação.", esquema: "Pentavalente: 2, 4 e 6 meses.", publico: "Bebês nos primeiros meses. Tem idade certa para começar e para terminar.", como: "Gotinhas pela boca. Sem picada.", nota: "Se passar da idade, não dá mais para tomar. Por isso a data importa." },
  "Pneumocócica 20": { icone: "🫁", protege: "20 tipos de pneumococo, bactéria que causa pneumonia, meningite, otite e infecções graves.", esquema: "2, 4 e 6 meses, com reforço entre 12 e 15 meses.", publico: "Bebês a partir de 2 meses; também crianças maiores e adultos com indicação.", como: "Injeção na coxa.", nota: "A SBIm prefere as conjugadas de maior cobertura, como a de 20 tipos." },
  "Meningocócica B": { icone: "🧠", protege: "Meningite e infecção generalizada pelo meningococo do tipo B.", esquema: "3 e 5 meses, com reforço entre 12 e 15 meses.", publico: "Bebês a partir de 3 meses; crianças e adolescentes.", como: "Injeção na coxa. Pode dar febre nas primeiras horas; a Enfermagem orienta como cuidar." },
  "Meningocócica ACWY": { icone: "🧠", protege: "Meningite e infecção generalizada pelos meningococos A, C, W e Y.", esquema: "3 e 5 meses, reforço aos 12 meses, outro entre 5 e 6 anos e na adolescência.", publico: "Bebês, crianças, adolescentes e adultos.", como: "Injeção na coxa." },
  "Influenza": { icone: "🤧", protege: "Gripe e as complicações dela, como pneumonia.", esquema: "A partir de 6 meses. Na primeira vez, antes dos 9 anos, são 2 doses com 30 dias. Depois, 1 dose todo ano.", publico: "Todos a partir de 6 meses.", como: "Injeção na coxa no bebê. A vacina muda a cada ano, conforme os vírus que circulam." },
  "Febre Amarela": { icone: "🦠", protege: "Febre amarela, doença transmitida por mosquito.", esquema: "9 meses, com reforço aos 4 anos.", publico: "A partir de 9 meses.", como: "Injeção sob a pele. Vacina de vírus atenuado." },
  "Tríplice Viral": { icone: "🌡️", protege: "Sarampo, caxumba e rubéola.", esquema: "12 meses e 15 meses.", publico: "A partir de 1 ano.", como: "Injeção sob a pele. Vacina de vírus atenuado." },
  "Varicela": { icone: "🔴", protege: "Catapora.", esquema: "Duas doses, a partir de 12 meses.", publico: "A partir de 1 ano.", como: "Injeção sob a pele. Vacina de vírus atenuado." },
  "Hepatite A": { icone: "🦠", protege: "Hepatite A, infecção do fígado transmitida por água e alimentos.", esquema: "Duas doses: 12 e 18 meses.", publico: "A partir de 1 ano.", como: "Injeção no músculo." },
};

const chave = (nome: string) => nome.replace(/\s*\(.*\)$/, "").trim();

/** Em que meses a vacina aparece em cada plano (tirado do próprio plano). */
function nosPlanos(nome: string) {
  return PLANOS.map((p) => ({
    faixa: p.faixa,
    meses: p.etapas.filter((e) => e.doses.some((d) => chave(d.nome) === nome)).map((e) => e.idade),
  })).filter((p) => p.meses.length);
}

export function abrirVacina(nome: string) {
  window.dispatchEvent(new CustomEvent("vt-vacina", { detail: chave(nome) }));
}

/** Chip chique de uma vacina: toque abre o guia. */
export function ChipVacina({ nome, claro }: { nome: string; claro?: boolean }) {
  const k = chave(nome);
  const info = VACINAS_INFO[k];
  if (!info) return <span className={r.vcSemInfo}>{nome}</span>;
  return (
    <button type="button" className={`${r.vcChip} ${claro ? r.vcChipClaro : ""}`} onClick={() => abrirVacina(k)} aria-label={`Saiba tudo sobre ${k}`}>
      <span aria-hidden>{info.icone}</span>{k}<i aria-hidden>ⓘ</i>
    </button>
  );
}

export function ListaVacinas({ nomes, claro }: { nomes: string[]; claro?: boolean }) {
  return <span className={r.vcLista}>{nomes.map((n) => <ChipVacina key={n} nome={n} claro={claro} />)}</span>;
}

/** A janela do guia: montada uma vez na página. */
export function GuiaVacina() {
  const [nome, setNome] = useState<string | null>(null);
  useEffect(() => {
    const abrir = (e: Event) => setNome((e as CustomEvent<string>).detail);
    const tecla = (e: KeyboardEvent) => { if (e.key === "Escape") setNome(null); };
    window.addEventListener("vt-vacina", abrir);
    window.addEventListener("keydown", tecla);
    return () => { window.removeEventListener("vt-vacina", abrir); window.removeEventListener("keydown", tecla); };
  }, []);
  useEffect(() => {
    document.body.style.overflow = nome ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [nome]);
  if (!nome) return null;
  const info = VACINAS_INFO[nome];
  if (!info) return null;
  const planos = nosPlanos(nome);
  const todas = Object.keys(VACINAS_INFO);
  const i = todas.indexOf(nome);
  return (
    <div className={r.vcFundo} onClick={() => setNome(null)} role="presentation">
      <div className={r.vcJanela} role="dialog" aria-modal="true" aria-label={`Sobre a vacina ${nome}`} onClick={(e) => e.stopPropagation()}>
        <div className={r.vcTopo}>
          <button type="button" className={r.vcVoltar} onClick={() => setNome(null)}>← Voltar</button>
          <button type="button" className={r.vcFechar} onClick={() => setNome(null)} aria-label="Fechar">×</button>
        </div>
        <div className={r.vcCabeca}>
          <span className={r.vcIcone} aria-hidden>{info.icone}</span>
          <p>Guia da vacina</p>
          <h3>{nome}</h3>
        </div>
        <dl className={r.vcDados}>
          <div><dt>🛡️ Protege contra</dt><dd>{info.protege}</dd></div>
          <div><dt>🗓️ Esquema (SBIm)</dt><dd>{info.esquema}</dd></div>
          <div><dt>👶 Para quem</dt><dd>{info.publico}</dd></div>
          <div><dt>💉 Como é</dt><dd>{info.como}</dd></div>
        </dl>
        {info.nota && <p className={r.vcNota}>{info.nota}</p>}
        {DIFERENCA[nome] && (
          <div className={r.vcDif}>
            <p className={r.vcDifTitulo}>Mesmo nome não é a mesma vacina</p>
            <div className={r.vcDifGrade}>
              <div className={r.vcDifSus}><strong>🏥 Rede pública</strong><span>{DIFERENCA[nome].sus}</span></div>
              <div className={r.vcDifNossa}><strong>💎 Na Vittalis</strong><span>{DIFERENCA[nome].nossa}</span></div>
            </div>
            <p className={r.vcDifRodape}>As nossas vacinas são importadas, de laboratórios internacionais de ponta.</p>
          </div>
        )}
        {planos.length > 0 && (
          <div className={r.vcPlanos}>
            <p>✦ No Plano Vacinal Vittalis</p>
            {planos.map((p) => (
              <div key={p.faixa}><strong>Plano {p.faixa}</strong><span>{p.meses.join(" · ")}</span></div>
            ))}
          </div>
        )}
        <div className={r.vcNavega}>
          <button type="button" onClick={() => setNome(todas[(i - 1 + todas.length) % todas.length])}>‹ {todas[(i - 1 + todas.length) % todas.length]}</button>
          <button type="button" onClick={() => setNome(todas[(i + 1) % todas.length])}>{todas[(i + 1) % todas.length]} ›</button>
        </div>
        <div className={r.vcAcoes}>
          <a href="#escolha" className={r.capaBotaoPrincipal} onClick={() => setNome(null)}>Ver os planos</a>
          <a href="#topo" className={r.vcMenu} onClick={() => setNome(null)}>⌂ Voltar ao menu principal</a>
        </div>
        <p className={r.vcRodape}>Informação geral, pela recomendação da SBIm. A Enfermagem confere a carteira e orienta cada caso.</p>
      </div>
    </div>
  );
}
