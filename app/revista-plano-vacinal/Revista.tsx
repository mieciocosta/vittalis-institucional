"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { LinkWhatsOrigem } from "../_landing-vacinas/LinkWhatsOrigem";
import { MESES_MENSAL, valoresDoMes, type MesMensal } from "@/lib/content/revistaMensal";
import { BRAND } from "@/lib/brand";
import { ENDERECO, WHATSAPP_EXIBICAO, SITE_URL } from "@/lib/config/contato";
import {
  AMPLIACAO, API_LOJA, VSR_CREDITO, BENEFICIOS, BRINCO, CHAMADA_FINAL, FAQ, GEL, HISTORIA, PASSOS, PLANOS, reais,
  type ItemCarrinho, type Opcao, type Plano,
} from "@/lib/content/revistaPlano";
import { VIDEOS, VideosFamilias } from "../_landing-vacinas/ProvaSocial";
import { CALENDARIOS_SBIM, DEPOIMENTOS } from "@/lib/content/vacinacao";
import { getByCategory } from "@/lib/specialties";
import { Carrinho, totalCarrinho } from "./Carrinho";
import { GuiaVacina, ListaVacinas } from "./VacinaInfo";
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

/* Calendário SBIm Criança 2026/2027 (versão de 17/06/2026), principais vacinas até os 6 anos.
   "d" = dose, "r" = reforço. Pedido do master (08/12): "coloca a tabela mais atualizada da SBIm". */
const SB_COLUNAS = ["Ao nascer", "1 m", "2 m", "3 m", "4 m", "5 m", "6 m", "7 m", "9 m", "12 m", "15 m", "18 m", "4 a 6 anos"];
const SB_ATE_18 = 11;
const SB_LINHAS: { v: string; obs?: string; d: Record<number, "d" | "r"> }[] = [
  { v: "BCG", d: { 0: "d" } },
  { v: "Hepatite B", obs: "com a vacina combinada", d: { 0: "d", 2: "d", 4: "d", 6: "d" } },
  { v: "Anticorpo contra o VSR", obs: "nirsevimabe, dose única no 1º ano", d: { 0: "d" } },
  { v: "Rotavírus", d: { 2: "d", 4: "d", 6: "d" } },
  { v: "Tríplice bacteriana (DTPa)", d: { 2: "d", 4: "d", 6: "d", 10: "r", 12: "r" } },
  { v: "Haemophilus influenzae b", d: { 2: "d", 4: "d", 6: "d", 10: "r" } },
  { v: "Poliomielite inativada", d: { 2: "d", 4: "d", 6: "d", 10: "r", 12: "r" } },
  { v: "Pneumocócica conjugada", obs: "VPC20 ou VPC15", d: { 2: "d", 4: "d", 6: "d", 9: "r" } },
  { v: "Meningocócica B", d: { 3: "d", 5: "d", 9: "r" } },
  { v: "Meningocócica ACWY", d: { 3: "d", 5: "d", 9: "r", 12: "r" } },
  { v: "Influenza (gripe)", obs: "2 doses no 1º ano, depois todo ano", d: { 6: "d", 7: "d" } },
  { v: "Febre amarela", d: { 8: "d", 12: "r" } },
  { v: "Tríplice viral", d: { 9: "d", 10: "d" } },
  { v: "Varicela", d: { 9: "d", 10: "d" } },
  { v: "Hepatite A", d: { 9: "d", 11: "d" } },
];

// 14/12, pedido do master: a revista com preço do Plano Mensal fica igual à página sem preço
// (fotos, textos, vídeos e convites), mantendo os valores.
const BENEFICIOS_MENSAL = BENEFICIOS.map((b) => /buzzy/i.test(b.titulo)
  ? { ...b, texto: "A abelhinha Buzzy é um aparelho importado que ameniza a dor local da picada, com frio e vibração. Mais conforto para o bebê." }
  : b);

const PASSOS_MENSAL = [
  { titulo: "Escolha o mês", texto: "As vacinas do mês do bebê, ou só o anticorpo contra o VSR." },
  { titulo: "Chame a Enfermagem", texto: "No WhatsApp, a Enfermagem tira as dúvidas e confirma as vacinas do mês." },
  { titulo: "Pague só o mês", texto: "Pix à vista ou cartão de crédito, só das vacinas daquele mês." },
  { titulo: "Agenda do bebê", texto: "A enfermagem confere a carteira de vacinação e marca a data, em casa ou na clínica." },
];

const FAQ_MENSAL = [
  { p: "O que é o Plano Mensal?", r: "É a forma de vacinar o bebê mês a mês: você faz só as vacinas do mês, com o calendário organizado pela nossa enfermagem, lembretes, duas vacinadoras e atendimento em casa ou na clínica." },
  { p: "Qual a diferença para o Plano Vacinal?", r: "No Plano Vacinal você garante todas as vacinas até os 18 meses de uma vez. No Plano Mensal você faz mês a mês, no seu ritmo. Nos dois a Enfermagem cuida de cada data." },
  { p: "Posso fazer só o anticorpo contra o VSR?", r: "Pode. Ele tem o mês próprio e pode ser feito sozinho, sem as vacinas do mês, conforme a indicação para o bebê." },
  ...FAQ.filter((f) => !/plano de 0 a 9|Proteção Máxima|O que é o Plano Vacinal|formas de pagamento/i.test(f.p)),
  { p: "Quais são as formas de pagamento?", r: "Pix à vista ou cartão de crédito, só das vacinas daquele mês. A Enfermagem confirma as vacinas pelo WhatsApp e já marca a agenda do bebê." },
];

const JORNADA = [
  { marco: "2019", titulo: "O começo", texto: "Nasce a Vittalis, com a vacinação humanizada, segura e acolhedora como propósito.", foto: "/images/revista/historia.webp", alt: "A história da Vittalis" },
  { marco: "Conforto", titulo: "Menos dor", texto: "Buzzy, ambientes lúdicos e duas vacinadoras para a criança sofrer menos.", foto: "/images/revista/beneficio-buzzy.webp", alt: "Vacinação com menos dor na Vittalis" },
  { marco: "Em casa", titulo: "A equipe vai até você", texto: "As vacinas chegam na sua casa, na caixa térmica, com o mesmo cuidado da clínica.", foto: "/images/revista/beneficio-domiciliar.webp", alt: "Vacinação em casa com a Vittalis" },
  { marco: "Hoje", titulo: "Toda a família", texto: "Consultas médicas, atendimento multidisciplinar e terapias, além das vacinas.", foto: "/images/revista/beneficio-clinica.webp", alt: "A clínica Vittalis" },
];

/* Pediatria e Neuropediatria em destaque na seção de serviços (08/12). Fotos das landing pages. */
const SV_MEDICOS = [
  { slug: "pediatria", area: "👶 Pediatria", selo: "Acompanha o plano", titulo: "Cada fase do crescimento, com quem conhece o seu bebê", foto: "/images/otim/inicio_hero.webp", alt: "Pediatra da Vittalis com um bebê",
    texto: "Consultas sem pressa, do recém-nascido ao adolescente, junto com o calendário de vacinas.",
    itens: ["Puericultura completa", "Crescimento e marcos do desenvolvimento", "Alimentação, sono e rotina"] },
  { slug: "neuropediatria", area: "🧠 Neuropediatria", selo: "Desenvolvimento", titulo: "Fala, movimentos e comportamento acompanhados de perto", foto: "/images/otim/n_neuropediatria.webp", alt: "Neuropediatra da Vittalis atendendo uma criança",
    texto: "A médica ouve a história da família, avalia a criança e explica os próximos passos.",
    itens: ["Avaliação do desenvolvimento", "Atraso na fala, sono e crises", "Terapias no mesmo endereço"] },
];

export function Revista({ mensal = false }: { mensal?: boolean } = {}) {
  // 11/12, pedido do master: a Revista do Pacote Mensal é uma cópia desta, com outra capa e a escolha
  // trocada pelo pacote mensal; o resto (história, benefícios, passo a passo, calendário) fica igual.
  const slug = mensal ? "revista-pacote-mensal" : SLUG;
  const nomeRev = mensal ? "Revista do Plano Mensal de vacinas" : "Revista do Plano Vacinal";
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
      {/* ── TOPO FIXO ── */}
      <nav className={r.topo} aria-label="Navegação da revista">
        <div className={r.topoDentro}>
          <img src="/images/logo-vertical-branco.png" alt="Vittalis Saúde" className={r.topoLogo} />
          <div className={r.topoLinks}>
            <a href="#historia">História</a>
            <a href="#beneficios">Benefícios</a>
            <a href="#brinco">Brinco</a>
            <a href="#escolha">Planos</a>
            <a href="#servicos">Serviços</a>
            <a href="#sbim">SBIm</a>
          </div>
          <button className={r.topoCarrinho} onClick={() => { setAcabouDeColocar(false); setCarrinhoAberto(true); }} aria-label="Abrir a sacola">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>{qtdCarrinho > 0 && <b>{qtdCarrinho}</b>}
          </button>
        </div>
      </nav>

      {/* ── CAPA (08/12, pedido do master: imagem e vídeo, sem preço na capa, para pais da alta sociedade) ── */}
      <header id="topo" className={`${r.capaImpacto} ${mensal ? r.capaMensal : ""}`}>
        {/* 08/12, pedido do master: na capa só a mãe, o pai e o bebê; o cenário do lado esquerdo
            fica desfocado e escuro pro texto, mas as pessoas ficam nítidas. */}
        {mensal ? (
          /* 11/12, pedido do master: no celular e no tablet a família aparece inteira (pai, bebê e mãe). */
          <picture>
            <source media="(max-width: 900px)" srcSet="/images/otim/vac_familia.webp" />
            <img src="/images/revista/capa-mensal.webp" alt="Pai, mãe e bebê sorrindo juntos no tapete de casa" className={r.capaImpactoFoto} width={2292} height={941} fetchPriority="high" />
          </picture>
        ) : (<>
          <img src="/images/revista/capa-familia.webp" alt="Mãe, pai e bebê sorrindo juntos no sofá de casa" className={r.capaImpactoFoto} width={1568} height={882} fetchPriority="high" />
          <img src="/images/revista/capa-familia.webp" alt="" aria-hidden className={r.capaImpactoDesfoque} width={1568} height={882} />
        </>)}
        <div className={r.capaImpactoVeu} />
        <CelularCapa />
        <div className={r.capaImpactoDentro}>
          <div className={r.capaImpactoTexto}>
            {mensal ? (<>
              <p className={r.capaImpactoSelo}>Plano Mensal de vacinas · Vittalis Saúde</p>
              <h1 className={r.lxCapaTitulo}>As vacinas do bebê, <em>mês a mês</em></h1>
              <p className={r.capaImpactoSub}>As vacinas de cada mês com menos dor, duas vacinadoras e o conforto da sua casa. Você paga só o mês da vacina, e a nossa enfermagem cuida de cada data.</p>
            </>) : (<>
              <p className={r.capaImpactoSelo}>Plano Vacinal do bebê · Vittalis Saúde</p>
              <h1 className={r.lxCapaTitulo}>O primeiro cuidado da vida dele merece ser <em>inesquecível</em></h1>
              <p className={r.capaImpactoSub}>Todas as vacinas do bebê, com menos dor, duas vacinadoras e o conforto da sua casa. Um calendário pensado em cada detalhe pela nossa enfermagem.</p>
            </>)}
            {/* 10/12, pedido do master: sem os botões Conhecer os planos e Falar com a Enfermagem na capa: a revista apresenta o plano primeiro.
                14/12: no Plano Mensal a capa tem os botões, igual à página sem preço. */}
            {mensal && <div className={r.finalBotoes} style={{ justifyContent: "flex-start", margin: "18px 0 6px" }}>
              <LinkWhatsOrigem mensagem={`Olá! Vi a ${nomeRev} no site e quero falar com a Enfermagem.`} slug={slug} nomeCampanha="Revista mensal: capa" className={r.capaBotaoPrincipal}><IconeWhats /> Falar com a Enfermagem</LinkWhatsOrigem>
              <a href="#escolha" className={r.botaoClaro} style={{ color: "#fff", borderColor: "rgba(255,255,255,.75)" }}>Ver as vacinas de cada mês</a>
            </div>}
            <ul className={r.capaSelos}>
              <li><IconeCheck /> 2 vacinadoras, menos dor</li>
              <li><IconeCheck /> Em casa ou na clínica</li>
              <li><IconeCheck /> Desde 2019 em São Luís</li>
              <li><IconeCheck /> 4,9 no Google</li>
            </ul>
          </div>
        </div>
      </header>

      {/* Um celular só, que desce junto com a página trocando o vídeo de cada capítulo
          (08/12, pedido do master: "o mesmo celular iria descendo"). */}
      <CelularFlutuante />
      <GuiaVacina />

      {/* ── 01 · NOSSA HISTÓRIA, com as famílias que cuidamos ── */}
      <Abertura
        num="01" capitulo="Nossa história" foto="/images/revista/hero.webp"
        titulo={mensal ? <>A cada mês, uma vacina com <em>carinho</em></> : <>Quem cuida do seu bebê também cuida de <em>você</em></>}
        frase={mensal
          ? "Desde 2019 cuidamos das vacinas de cada mês dos bebês de São Luís, com duas vacinadoras, em casa ou na clínica."
          : "Duas vacinadoras, o tempo que for preciso e um carinho que as famílias de São Luís conhecem desde 2019."}
      />
      {/* 01 · NOSSA HISTÓRIA (08/12, pedido do master: "essa parte está muito simples").
          Colagem de fotos com o selo de 2019, texto de revista com letra capitular, números da casa,
          a jornada em 4 passos, a citação em faixa escura e os princípios em cartões. */}
      <section id="historia" className={`${r.hsSecao} ${mensal ? r.hsMensal : ""}`}>
        <div className={r.container}>
          <div className={r.hsTopo}>
            <div className={r.hsColagem}>
              <img className={r.hsFotoGrande} src="/images/revista/historia.webp" alt="Família sendo recebida na recepção da Vittalis Saúde" loading="lazy" width={800} height={1000} />
              <img className={r.hsFotoPequena} src={mensal ? "/images/revista/beneficio-massagem.webp" : "/images/revista/beneficio-clinica.webp"} alt={mensal ? "Pai, mãe e bebê com as duas vacinadoras da Vittalis" : "Mãe e bebê na sala de vacinação da Vittalis"} loading="lazy" width={1200} height={800} />
              <span className={r.hsSelo}><small>desde</small><b>2019</b><small>São Luís</small></span>
            </div>
            <div>
              <p className={r.lxEtiqueta}><span>01</span> Nossa história</p>
              <h2 className={r.lxTitulo}>Desde 2019, vacinação com <em>carinho</em> e excelência</h2>
              <p className={r.hsLead}>{HISTORIA[0]}</p>
              <div className={r.lxTexto}>{HISTORIA.slice(1).map((t) => <p key={t.slice(0, 20)}>{t}</p>)}</div>
            </div>
          </div>
        </div>

        <div className={r.hsNumeros}>
          <div className={r.container}>
            <ul>
              {mensal ? (<>
                <li><b>2019</b><span>desde então, cuidando dos bebês de São Luís</span></li>
                <li><b>4,9<i>★</i></b><span>a nota que as famílias nos dão no Google</span></li>
                <li><b>2</b><span>vacinadoras juntas: mais rápido e com menos dor</span></li>
                <li><b>Em casa</b><span>ou na clínica, no horário da sua família</span></li>
              </>) : (<>
                <li><b>2019</b><span>o começo de tudo, em São Luís</span></li>
                <li><b>4,9<i>★</i></b><span>nota das famílias no Google</span></li>
                <li><b>2</b><span>vacinadoras em cada aplicação</span></li>
                <li><b>Casa</b><span>ou clínica, você escolhe onde</span></li>
              </>)}
            </ul>
          </div>
        </div>

        {/* A nossa jornada (08/12, "não gostei, ou um ou outro, mais estilo e premium"): ficou só a
            jornada, em quatro capítulos com foto; os princípios saíram. */}
        {/* 14/12: no Plano Mensal sem a faixa A nossa jornada ("ficou muito repetido"), igual à página sem preço. */}
        {!mensal && <div className={r.jrFaixa}>
          <div className={r.container}>
            <div className={r.jrCabeca}>
              <p className={r.sbEtiqueta}><span>✦</span> A nossa jornada</p>
              <h3 className={r.jrTitulo}>Cada passo pensado para <em>a sua família</em></h3>
            </div>
            <ol className={r.jrLista}>
              {JORNADA.map((j, i) => (
                <li key={j.marco} className={r.jrItem}>
                  <div className={r.jrFoto}>
                    <img src={j.foto} alt={j.alt} loading="lazy" />
                    <span className={r.jrNum}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className={r.jrTexto}>
                    <span className={r.jrMarco}>{j.marco}</span>
                    <strong>{j.titulo}</strong>
                    <p>{j.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>}

        <figure className={r.hsCitacao}>
          <div className={r.container}>
            <span aria-hidden className={r.hsAspas}>&ldquo;</span>
            <blockquote>{AMPLIACAO}</blockquote>
            <figcaption>Vittalis Saúde</figcaption>
          </div>
        </figure>

      </section>

      {mensal && <Desejo foto="/images/revista/historia.webp" frase="Desde 2019 cuidando dos bebês de São Luís. Agora é a vez do seu." chamada="Quero conhecer o Plano Mensal" />}

      {/* 10/12, pedido do master: "esse vídeo explica muita coisa sobre os benefícios; coloca em destaque logo no início"; 2ª ordem: "quero esse vídeo depois da história da clínica". */}
      <section className={r.bnDestaque} aria-labelledby="bn-titulo">
        <div className={r.bnDentro}>
          <div className={r.bnTexto}>
            <p className={r.bnEtiqueta}>✦ Em 1 minuto</p>
            <h2 id="bn-titulo" className={r.bnTitulo}>Benefícios exclusivos <em>Vittalis</em></h2>
            <p className={r.bnSub}>Veja tudo o que o seu bebê ganha em cada vacinação: menos dor, mais acolhimento e uma equipe que cuida de cada detalhe.</p>
            <p className={r.bnDica}>▶ Toque no vídeo para assistir com som</p>
          </div>
          <div className={r.bnVideo}>
            <video src="/videos/beneficios-vittalis.mp4" poster="/videos/beneficios-vittalis.jpg" controls playsInline preload="metadata" aria-label="Benefícios exclusivos da Vittalis" />
          </div>
        </div>
      </section>

      <VideosFamilias
        videos={mensal
          ? [VIDEOS.familia, VIDEOS.plano, VIDEOS.casa, VIDEOS.rotavirus,
            { src: "/videos/vacinacao-clinica.mp4", poster: "/videos/vacinacao-clinica.jpg", titulo: "Vacina na clínica", legenda: "Duas vacinadoras e o bebê sorrindo no colo da mãe" },
            { src: "/videos/vacinacao-planejamento.mp4", poster: "/videos/vacinacao-planejamento.jpg", titulo: "O planejamento vacinal", legenda: "A enfermagem mostra como organiza cada vacina do bebê" }]
          : [VIDEOS.familia, VIDEOS.plano, VIDEOS.casa, VIDEOS.rotavirus]}
        auto
        titulo="As famílias que cuidamos"
        intro="Clientes de verdade contando como foi, na clínica e em casa. Toque no vídeo pra ouvir com som."
        classes={{ secao: r.lxSecaoCreme, container: r.container, cabeca: r.lxCabeca, etiqueta: r.lxEtiqueta, titulo: r.lxTitulo, intro: r.lxSub }}
      />


      {/* ── 02 · BENEFÍCIOS, cada um com a sua foto (08/12, "imagens reais dos benefícios") ── */}
      <Desejo foto={mensal ? "/images/revista/familias/nova-04.webp?v=2" : "/images/revista/beneficio-simultanea.webp"} frase={mensal ? "Agora imagine tudo isso em cada mês, sem a sua família se preocupar com nada." : "Agora imagine tudo isso, do primeiro dia aos 18 meses, sem a sua família se preocupar com nada."} chamada="Quero esse cuidado para o meu bebê" />

      <Abertura
        num="02" capitulo="Benefícios exclusivos" foto="/images/revista/beneficio-calmo.webp"
        titulo={<>Treze cuidados que transformam a vacina em <em>carinho</em></>}
        frase="Menos dor, mais calma e um ambiente pensado para a mãe e para o bebê, do começo ao fim."
      />
      <section id="beneficios" className={r.lxSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>02</span> Benefícios exclusivos</p>
            <h2 className={r.lxTitulo}>Tudo pensado para o <em>conforto</em> do seu bebê</h2>
          </div>
          <ul className={r.lxBeneficios}>
            {(mensal ? BENEFICIOS_MENSAL : BENEFICIOS).map((b, i) => (
              <li key={b.titulo}>
                {b.foto && <img src={b.foto} alt="" loading="lazy" width={1200} height={800} />}
                <div>
                  <span className={r.lxNum}>{String(i + 1).padStart(2, "0")}</span>
                  <strong>{b.titulo}</strong>
                  <span className={r.lxBeneficioTexto}>{b.texto}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className={r.lxGel}>
            <img src={GEL.foto} alt="Vacinadora aplicando o gel adesivo na testa do bebê" loading="lazy" width={1200} height={800} />
            <div>
              <p className={r.lxEtiqueta}>Cuidado a mais</p>
              <h3>{GEL.titulo}</h3>
              <p>{GEL.texto}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 · APLICAÇÃO DE BRINCO ── */}
      <Desejo foto="/images/revista/beneficio-formatura.webp" frase="Treze cuidados em cada vacina, e no final a formatura com beca, fotos e certificado." chamada={mensal ? "Quero tudo isso para o meu bebê" : "Quero o plano com tudo isso"} />

      <Abertura
        num="03" capitulo="Aplicação de brinco" foto="/images/revista/brinco.webp" ladoEsquerdo
        titulo={<>O primeiro <em>brilho</em> da sua princesa</>}
        frase="Laserterapia, brincos estéreis banhados a ouro 18 quilates, de marcas mundiais e um presente para guardar o momento."
      />
      {/* 03 · BRINCO como vitrine de joalheria (08/12, "aqui também não ficou bom"). */}
      <section id="brinco" className={r.brSecao}>
        <div className={r.container}>
          <div className={r.brGrade}>
            <div className={r.brVitrine}>
              <img className={r.brJoia} src="/images/revista/brinco-joias.webp" alt="Porta-joias com brincos delicados para bebê" loading="lazy" width={800} height={1000} />
              <img className={r.brBebe} src="/images/revista/brinco-zoom.webp" alt="Brinco de ouro já aplicado na orelhinha da bebê" loading="lazy" width={700} height={700} />
            </div>
            <div>
              <p className={r.lxEtiquetaClara}><span>03</span> {BRINCO.subtitulo}</p>
              <h2 className={r.lxTituloClaro}>Aplicação de <em>brinco</em></h2>
              <p className={r.brLead}>O primeiro brilho dela merece o mesmo cuidado da vacina: uma técnica delicada, no conforto da sua casa, e um presente para guardar o momento.</p>
              <ul className={r.brItens}>
                {BRINCO_DETALHES.map((d) => (
                  <li key={d.titulo}>
                    <span className={r.brIcone} aria-hidden>✦</span>
                    <div><strong>{d.titulo}</strong><small>{d.texto}</small></div>
                  </li>
                ))}
              </ul>
              <LinkWhatsOrigem mensagem={`Olá! Vi a ${nomeRev} no site e quero saber da aplicação de brinco.`} slug={slug} nomeCampanha="Revista: brinco" className={r.capaBotaoPrincipal}>
                Agendar a aplicação de brinco
              </LinkWhatsOrigem>
            </div>
          </div>
        </div>
      </section>

      <Desejo foto="/images/revista/brinco-zoom.webp" frase={mensal ? "O brinco é a lembrança. A proteção de cada vacina é o presente que fica para a vida toda." : "O brinco é a lembrança. A proteção do Plano Vacinal é o presente que fica para a vida toda."} chamada={mensal ? "Quero o Plano Mensal" : "Ver a coleção Plano Vacinal"} />

      {/* ── 04 · PLANOS VACINAIS: a loja (08/12, "uma verdadeira loja, que gere desejo") ── */}
      <Abertura
        num="04" capitulo={mensal ? "O Plano Mensal" : "A coleção Plano Vacinal"} foto="/images/revista/beneficio-formatura.webp"
        titulo={<>Do primeiro dia à <em>formatura</em></>}
        frase="Cada vacina no mês certo, em casa, com a mesma equipe, até o dia de celebrar com beca e certificado."
      />
      <section id="escolha" className={r.lxLoja}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiquetaClara}><span>04</span> {mensal ? "O Plano Mensal" : "A coleção Plano Vacinal"}</p>
            {mensal ? (<>
              <h2 className={r.lxTituloClaro}>As vacinas de cada <em>mês</em></h2>
              <p className={r.lxSubClaro}>Você paga só as vacinas do mês do bebê, à vista ou no crédito.</p>
            </>) : (<>
              <h2 className={r.lxTituloClaro}>Escolha o plano do <em>seu bebê</em></h2>
              <p className={r.lxSubClaro}>Valores especiais de dezembro. Personalize com o anticorpo contra o VSR, que protege contra a bronquiolite.</p>
            </>)}
          </div>
          {mensal ? (
            <TrilhoMeses slug={slug} nomeRev={nomeRev} />
          ) : (
            <div className={r.premiumGrade}>
              {PLANOS.map((p) => <CartaoPlano key={p.id} plano={p} onComprar={colocarDireto} />)}
            </div>
          )}
          {!mensal && <ul className={r.premiumInclui}>
            <li><IconeCheck /> Todas as vacinas da faixa, no calendário certo</li>
            <li><IconeCheck /> Atendimento em casa sem taxa</li>
            <li><IconeCheck /> Sempre 2 vacinadoras</li>
            <li><IconeCheck /> Certificado de coragem e formatura</li>
          </ul>}
          <p className={r.lxNotaPreco}>Valores de dezembro de 2026. Antes de começar, a Enfermagem confere a carteira de vacinação do bebê.</p>
          {/* 11/12, pedido do master: plano anual e pacote mensal em páginas separadas, com uma ponte entre elas. */}
          <p className={r.lxAjudaClara}>
            {mensal
              ? <>Quer economizar mais? O plano anual sai mais barato no total. <a className={r.lxLinkOuro} href="/revista-plano-vacinal#escolha">Conheça os Planos Vacinais →</a></>
              : <>Prefere pagar mês a mês? <a className={r.lxLinkOuro} href="/revista-plano-mensal">Conheça o Plano Mensal →</a></>}
          </p>
        </div>
      </section>

      {/* 10/12, pedido do master: fotos das formaturas do Plano Vacinal dos nossos clientes, em quadros flutuantes; 2ª ordem: "logo abaixo dos planos com orçamento, para gerar desejo", com bordas douradas. */}
      <section className={r.fmSecao} aria-labelledby="fm-titulo">
        <div className={r.container}>
          <p className={r.fmEtiqueta}>🎓 Nossos formandos</p>
          {mensal ? (<>
            {/* 14/12, pedido do master: no lugar do mural (tinha bebê chorando), as fotos dos formandos */}
            <h2 id="fm-titulo" className={r.fmTitulo}>Formatura do <em>esquema vacinal</em></h2>
            <p className={r.fmSub}>Após concluir todo o esquema vacinal até os 18 meses, o bebê ganha a sua formatura, com beca, canudo, certificado e muita festa. Olha só alguns dos nossos pequenos formandos:</p>
          </>) : (<>
            <h2 id="fm-titulo" className={r.fmTitulo}>Formatura do <em>Plano Vacinal</em></h2>
            <p className={r.fmSub}>Cada bebê que completa o plano ganha a sua formatura, com beca, canudo e muita festa. Olha só alguns dos nossos pequenos formandos:</p>
          </>)}
          <div className={r.fmGrade}>
            {[["ana-liz", "Ana Liz"], ["madalena", "Madalena"], ["aurora", "Aurora"], ["murilo", "Murilo"], ["rebeca", "Rebeca"], ["cecilia", "Cecília"], ["matteo", "Matteo"], ["enrico", "Noah Enrico"], ["heloisa", "Heloísa"], ["lara", "Lara"], ["arthur", "Arthur"], ["catarina", "Catarina"]].map(([f, n], k) => (
              <figure key={f} className={r.fmQuadro} style={{ animationDelay: `${k * 0.6}s` }}>
                <img src={`/images/revista/formandos/${f}.jpg`} alt={`Formatura do Plano Vacinal de ${n} na Vittalis`} loading="lazy" width={800} height={800} />
                <figcaption>🎓 {n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {mensal && <Desejo foto="/images/revista/formatura.webp" frase="O seu bebê também pode ter a formatura dele, com beca, canudo e muita festa." chamada="Quero a formatura do meu bebê" />}

      <section className={r.lxLoja}>
        <div className={r.container}>
          <CalendarioBebe onComprar={colocarNoCarrinho} />
          <p className={r.lxAjudaClara}>
            Na dúvida sobre qual escolher?{" "}
            <LinkWhatsOrigem mensagem={`Olá! Vi a ${nomeRev} no site e quero ajuda pra escolher o plano do meu bebê.`} slug={slug} nomeCampanha="Revista: ajuda pra escolher" className={r.lxLinkOuro}>
              A Enfermagem te ajuda no WhatsApp
            </LinkWhatsOrigem>
          </p>
        </div>
      </section>


      {/* ── DETALHES DE CADA PLANO + COMO CONTRATAR (organizado: só o calendário e os 4 passos) ── */}
      {/* DETALHES (08/12, "muito morto, não gera desejo"): o quanto o plano compensa em barras, cada mês num
          cartão com o valor avulso e o "como contratar" numa faixa escura com os passos ligados. */}
      <section id="planos" className={r.dtSecao}>
        {/* 08/12, "coloca imagem de fundo e vídeo": o topo roda um vídeo da equipe atrás do título e os
            cartões dos meses ficam em cima da foto da família, desfocada. */}
        <div className={r.dtComo}>
          <div className={r.container}>
            <div className={r.lxCabeca}>
              <p className={r.lxEtiquetaClara}>Simples assim</p>
              <h2 className={r.lxTituloClaro}>Como <em>contratar</em></h2>
            </div>
            <ol className={r.dtPassos}>
              {(mensal ? PASSOS_MENSAL : PASSOS).map((p, i) => (
                <li key={p.titulo}><span>{i + 1}</span><strong>{p.titulo}</strong><small>{p.texto}</small></li>
              ))}
            </ol>
            {mensal && <div style={{ textAlign: "center", marginTop: 26 }}>
              <LinkWhatsOrigem mensagem={`Olá! Vi a ${nomeRev} no site e quero começar agora.`} slug={slug} nomeCampanha="Revista mensal: como contratar" className={r.capaBotaoPrincipal}><IconeWhats /> Quero começar agora</LinkWhatsOrigem>
            </div>}
          </div>
        </div>
      </section>

      {/* ── 05 · TODOS OS NOSSOS SERVIÇOS ── */}
      <Desejo foto="/images/revista/beneficio-carteira.webp" frase={mensal ? "A família escolhe o mês, a Enfermagem cuida de cada data. Vocês só aproveitam." : "A família escolhe o plano, a Enfermagem cuida de cada data. Vocês só aproveitam."} chamada={mensal ? "Quero as vacinas do mês" : "Escolher o plano do meu bebê"} />

      <Abertura
        num="05" capitulo="Tudo num lugar só" foto="/images/revista/beneficio-clinica.webp"
        titulo={<>Da primeira vacina a cada fase do <em>crescimento</em></>}
        frase="Consultas, terapias e vacinas para toda a família, na clínica ou na sua casa."
      />
      {/* 05 · SERVIÇOS (08/12, "muito seca, não gera desejo; coloca imagem e botões flutuantes que levam às
          landing pages"). Três vitrines com foto, uma frase e cada serviço como botão de vidro. */}
      <section id="servicos" className={r.svSecao}>
        <div className={r.container}>
          <div className={r.lxCabeca}>
            <p className={r.lxEtiqueta}><span>05</span> Tudo num lugar só</p>
            <h2 className={r.lxTitulo}>Atendimento para <em>toda a família</em></h2>
            <p className={r.lxSub}>Da primeira vacina às consultas e terapias, a mesma equipe acompanhando cada fase do crescimento do seu filho.</p>
          </div>
          <div className={r.svGrade}>
            <article className={`${r.svCartao} ${r.svGrande}`}>
              <img src="/images/revista/beneficio-simultanea.webp" alt="Duas vacinadoras da Vittalis vacinando um bebê no colo da mãe" loading="lazy" width={1500} height={1000} />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>💉 Vacinação</p>
                <h3>Proteção em casa, com <em>menos dor</em></h3>
                <p>Duas vacinadoras, Buzzy e a caixa térmica a 4 °C, na sua sala ou na clínica.</p>
                <div className={r.svBotoes}>
                  <a href="#escolha">Planos Vacinais do bebê</a>
                  <Link href="/vacinas">Vacinas para toda a família</Link>
                  <Link href="/pacotes-de-vacinas">Pacotes de vacinas</Link>
                  <a href="#brinco">Aplicação de brinco</a>
                  <a href="#beneficios">Gel para febre</a>
                </div>
              </div>
            </article>
          </div>

          {/* 08/12, "coloca em evidência Pediatra e Neuropediatra, já que trata de plano vacinal": os dois médicos
              que acompanham o bebê do plano ganham vitrine própria, com as fotos das landing pages. */}
          <div className={r.svMedicosCabeca}>
            <span>✦ Para o bebê do Plano Vacinal</span>
            <h3>Quem cuida do seu bebê <em>além da vacina</em></h3>
          </div>
          <div className={r.svMedicos}>
            {SV_MEDICOS.map((m) => (
              <Link key={m.slug} href={`/${m.slug}`} className={r.svMedico}>
                <div className={r.svMedicoFoto}>
                  <img src={m.foto} alt={m.alt} loading="lazy" />
                  <span className={r.svSelo}>{m.selo}</span>
                </div>
                <div className={r.svMedicoTexto}>
                  <p className={r.svArea}>{m.area}</p>
                  <h4>{m.titulo}</h4>
                  <p>{m.texto}</p>
                  <ul>{m.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                  <span className={r.svMedicoBotao}>Conhecer a {m.area.replace(/^\S+ /, "")} →</span>
                </div>
              </Link>
            ))}
          </div>

          <div className={r.svGrade}>
            <article className={r.svCartao}>
              <img src="/images/otim/clinica_geral_01.webp" alt="Consulta médica na Vittalis" loading="lazy" />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>🩺 Outras consultas médicas</p>
                <h3>Especialistas que <em>acolhem</em></h3>
                <p>Consultas particulares, com tempo para ouvir a sua família.</p>
                <div className={r.svBotoes}>{getByCategory("medica").filter((e) => e.slug !== "pediatria" && e.slug !== "neuropediatria").map((e) => <Link key={e.slug} href={`/${e.slug}`}>{e.name}</Link>)}</div>
              </div>
            </article>
            <article className={r.svCartao}>
              <img src="/images/otim/psico_capa.webp" alt="Psicóloga da Vittalis brincando com fantoches com uma menina" loading="lazy" />
              <div className={r.svVeu} />
              <div className={r.svTexto}>
                <p className={r.svArea}>🧩 Terapias</p>
                <h3>Cada conquista <em>importa</em></h3>
                <p>Desenvolvimento infantil, ABA, fono, psicologia e muito mais, num só lugar.</p>
                <div className={r.svBotoes}>{getByCategory("terapia").map((e) => <Link key={e.slug} href={`/${e.slug}`}>{e.name}</Link>)}</div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── 06 · SBIm ── */}
      <Desejo foto="/images/revista/beneficio-calmo.webp" frase={mensal ? "Uma clínica completa ao lado da sua família, e o primeiro passo começa pelas vacinas do mês." : "Uma clínica completa ao lado da sua família, e o primeiro passo começa pelo Plano Vacinal."} chamada={mensal ? "Começar pelo Plano Mensal" : "Começar pelo Plano Vacinal"} />

      {/* 06 · SBIm (08/12, "seguimos as diretrizes da SBIm; melhore, deixe premium; coloca a tabela
          mais atualizada de imunização infantil"). Tabela própria montada do calendário SBIm Criança
          2026/2027, com as colunas do plano destacadas, e os PDFs oficiais embaixo. */}
      <section id="sbim" className={r.sbSecao}>
        <div className={r.container}>
          <div className={r.sbTopo}>
            <div>
              <p className={r.sbEtiqueta}><span>06</span> Diretrizes oficiais</p>
              <h2 className={r.sbTitulo}>Seguimos as diretrizes da <em>Sociedade Brasileira de Imunizações</em></h2>
              <p className={r.sbTexto}>Cada vacina do plano na idade e no intervalo que a SBIm recomenda. Antes da 1ª dose, a nossa Enfermagem confere a carteira do bebê e ajusta o calendário ao que ele já tomou.</p>
            </div>
            <div className={r.sbSelo} aria-hidden>
              <span>SBIm</span>
              <strong>2026/2027</strong>
              <small>Calendário Criança</small>
            </div>
          </div>

          <ul className={r.sbPilares}>
            <li><b>01</b><strong>Idade certa</strong><span>Cada dose no mês recomendado</span></li>
            <li><b>02</b><strong>Intervalos respeitados</strong><span>Entre as doses da mesma vacina</span></li>
            <li><b>03</b><strong>Carteira conferida</strong><span>Pela Enfermagem, antes de começar</span></li>
            <li><b>04</b><strong>Cadeia de frio</strong><span>Vacina guardada entre 2 °C e 8 °C</span></li>
          </ul>

          <div className={r.sbQuadro}>
            <div className={r.sbQuadroTopo}>
              <div>
                <p>Calendário de Vacinação SBIm Criança · 2026/2027</p>
                <h3>Do nascimento aos <em>6 anos</em></h3>
              </div>
              <ul className={r.sbLegenda}>
                <li><i className={r.sbDose} /> Dose</li>
                <li><i className={r.sbReforco}>R</i> Reforço</li>
                <li><i className={r.sbFaixa} /> Dentro do Plano Vacinal Vittalis</li>
              </ul>
            </div>
            <p className={r.sbDeslize} aria-hidden>Deslize para o lado para ver todos os meses →</p>
            {/* 10/12, pedido do master: no celular a tabela vira uma lista, uma vacina por cartão, com as idades. */}
            <ul className={r.sbLista}>
              {SB_LINHAS.map((l) => (
                <li key={l.v}>
                  <strong>{l.v}</strong>
                  {l.obs && <small>{l.obs}</small>}
                  <span className={r.sbListaIdades}>
                    {SB_COLUNAS.map((c, i) => {
                      const d = l.d[i];
                      if (d !== "d" && d !== "r") return null;
                      return <em key={c} className={`${d === "r" ? r.sbListaR : ""} ${i <= SB_ATE_18 ? r.sbListaPlano : ""}`}>{c}{d === "r" ? " · reforço" : ""}</em>;
                    })}
                  </span>
                </li>
              ))}
            </ul>
            <div className={r.sbRolagem} tabIndex={0} aria-label="Tabela do calendário de vacinação SBIm. Role para o lado.">
              <table className={r.sbTabela}>
                <thead>
                  <tr>
                    <th scope="col">Vacina</th>
                    {SB_COLUNAS.map((c, i) => (
                      <th key={c} scope="col" className={i <= SB_ATE_18 ? r.sbNoPlano : undefined}>{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SB_LINHAS.map((l) => (
                    <tr key={l.v}>
                      <th scope="row">{l.v}{l.obs && <small>{l.obs}</small>}</th>
                      {SB_COLUNAS.map((c, i) => {
                        const d = l.d[i];
                        return (
                          <td key={c} className={i <= SB_ATE_18 ? r.sbNoPlano : undefined}>
                            {d === "d" && <i className={r.sbDose} aria-label="dose" />}
                            {d === "r" && <i className={r.sbReforco} aria-label="reforço">R</i>}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={r.sbNota}>Resumo das principais vacinas do Calendário SBIm Criança 2026/2027, feito pela Vittalis. O documento oficial completo, com todas as observações, está nos PDFs abaixo. A Enfermagem ajusta cada data à carteira do seu bebê.</p>
            <div className={r.sbQuadroBotoes}>
              <a href="#escolha" className={r.capaBotaoPrincipal}>Quero esse calendário em casa</a>
              <a href="https://sbim.org.br/images/crianca-Calend-SBIm-2026-27-260619.pdf_2026-06-19.pdf" target="_blank" rel="noopener noreferrer" className={r.sbBotaoLinha}>Ver o PDF oficial da SBIm ↗</a>
            </div>
          </div>

          <p className={r.sbDocs}>Todos os calendários oficiais da SBIm</p>
          <ul className={r.sbGrade}>
            {CALENDARIOS_SBIM.map((c) => (
              <li key={c.titulo}>
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  <span className={r.sbSigla} aria-hidden>{c.sigla}</span>
                  <span><strong>{c.titulo}</strong><small>{c.para}</small></span>
                  <em>PDF ↗</em>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── DÚVIDAS FREQUENTES ──────────────────────── */}
      <Desejo foto="/images/revista/beneficio-certificado.webp" frase="Seguir a SBIm com duas vacinadoras, em casa e com menos dor. É assim que a Vittalis cuida." chamada={mensal ? "Garantir as vacinas do meu bebê" : "Garantir o plano do meu bebê"} />

      <section id="duvidas" className={r.lxSecaoCreme}>
        <div className={r.container}>
          <p className={r.lxEtiqueta}>Dúvidas frequentes</p>
          <h2 className={r.lxTitulo}>Perguntas que as famílias fazem</h2>
          <div className={r.faq}>
            {(mensal ? FAQ_MENSAL : FAQ).map((f, i) => (
              <details key={f.p} open={i === 0}>
                <summary>{f.p}</summary>
                <p>{f.r}</p>
              </details>
            ))}
          </div>
          <p className={r.faqMais}>
            Ficou outra dúvida?{" "}
            <LinkWhatsOrigem mensagem={`Olá! Vi a ${nomeRev} no site e tenho uma dúvida.`} slug={slug} nomeCampanha="Revista: dúvidas" className={r.linkAzul}>
              Pergunte à nossa Enfermagem no WhatsApp
            </LinkWhatsOrigem>
          </p>
        </div>
      </section>

      {mensal && <Desejo foto="/images/revista/acompanhamento.webp" frase="Ainda com dúvida? A nossa Enfermagem responde rapidinho no WhatsApp." chamada="Ver as vacinas de cada mês" />}

      {/* AVALIAÇÕES no fim, em palco (08/12, "essas avaliações podem ser no final e de forma mais
          espetacular"): a nota 4,9 grande e as avaliações correndo em duas faixas. */}
      <section className={r.avSecao} aria-label="Avaliações das famílias no Google">
        <div className={r.container}>
          <div className={r.avTopo}>
            <p className={r.sbEtiqueta}><span>✦</span> O que dizem as famílias</p>
            <div className={r.avNota}>
              <strong>4,9</strong>
              <div>
                <span className={r.avEstrelas} aria-hidden>★★★★★</span>
                <p>nota das famílias no Google</p>
              </div>
            </div>
            <h2 className={r.avTitulo}>Quem vacina com a Vittalis <em>volta e indica</em></h2>
          </div>
        </div>
        <div className={r.avFaixas}>
          {[0, 1].map((linha) => {
            const lista = linha === 0 ? DEPOIMENTOS : [...DEPOIMENTOS].reverse();
            return (
              <div key={linha} className={`${r.avFaixa} ${linha ? r.avVolta : ""}`}>
                <ul className={r.avTrilho}>
                  {[...lista, ...lista].map((d, i) => (
                    <li key={i} className={r.avCartao} aria-hidden={i >= lista.length || undefined}>
                      <span className={r.avEstrelas} aria-hidden>★★★★★</span>
                      <p>{d.texto}</p>
                      <div className={r.avAutor}>
                        <span aria-hidden>{d.autor.charAt(0)}</span>
                        <div><strong>{d.autor}</strong><small>Avaliação no Google</small></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <div className={r.container}>
          <div className={r.avBotoes}>
            <a href="#escolha" className={r.capaBotaoPrincipal}>Quero fazer parte dessas famílias</a>
            <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer" className={r.avLink}>Ver todas as avaliações no Google ↗</a>
          </div>
        </div>
      </section>

      {/* ── CHAMADA FINAL ────────────────────────────── */}
      <section className={r.final}>
        <div className={r.container}>
          <h2 className={r.lxTituloClaro}>{CHAMADA_FINAL.titulo}</h2>
          <p>{mensal ? "Escolha as vacinas do mês, fale com a nossa enfermagem no WhatsApp e conte com a gente em cada fase do crescimento do seu pequeno, com carinho, segurança e tranquilidade." : CHAMADA_FINAL.texto}</p>
          <div className={r.finalBotoes}>
            <a href="#escolha" className={r.capaBotaoPrincipal}>{mensal ? "Ver as vacinas do mês" : "Escolher o plano"}</a>
            <LinkWhatsOrigem mensagem={`Olá! Vi a ${nomeRev} no site e quero ajuda da Enfermagem pra escolher o plano.`} slug={slug} nomeCampanha="Revista: chamada final" className={r.botaoClaro}>
              <IconeWhats /> Pedir ajuda à Enfermagem
            </LinkWhatsOrigem>
          </div>
        </div>
      </section>

      {/* 10/12, pedido do master: botão em destaque pro Instagram da clínica. */}
      <section className={r.igSecao} aria-label="Instagram da Vittalis">
        <div className={r.igCartao}>
          <span className={r.igIcone} aria-hidden>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="#fff" stroke="none" /></svg>
          </span>
          <div className={r.igTexto}>
            <strong>Acompanhe a Vittalis no Instagram</strong>
            <span>Bastidores, dicas de vacinação e o dia a dia das famílias que cuidamos.</span>
          </div>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className={r.igBotao}>Seguir @vittalissaudeslz</a>
        </div>
      </section>

      {/* ── RODAPÉ ───────────────────────────────────── */}
      <footer className={r.rodape}>
        <div className={r.container}>
          <img src="/images/logo-vertical-branco.png" alt="Vittalis Saúde" className={r.logoRodape} />
          <p><strong>Nosso endereço</strong><br />{BRAND.street}<br />São Luís, MA · <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer">Ver no mapa</a></p>
          <p><strong>Agendamentos e vacinas</strong><br />WhatsApp {WHATSAPP_EXIBICAO}</p>
          <p><a href={BRAND.instagram} target="_blank" rel="noopener noreferrer">@vittalissaudeslz</a> · <Link href="/">vittalissaude.com.br</Link></p>
          <p className={r.legal}>{BRAND.legalName} · CNPJ {BRAND.cnpj}<br />{BRAND.legalAddress}<br /><Link href="/politica-de-privacidade">Política de privacidade</Link></p>
        </div>
      </footer>

      {/* Barra fixa: o carrinho (ou o plano escolhido, com o carrinho vazio) */}
      {/* 10/12, pedido do master: sem a barra "A coleção Vittalis · Ver os planos"; ela só aparece com plano no carrinho. */}
      {qtdCarrinho > 0 && (
      <div className={r.barra}>
          <>
            <span><small>{qtdCarrinho === 1 ? "1 plano no carrinho" : `${qtdCarrinho} planos no carrinho`}</small><strong>{reais(totalCarrinho(carrinho))}</strong></span>
            <button className={r.barraBotao} onClick={() => { setAcabouDeColocar(false); setCarrinhoAberto(true); }}>Ver carrinho</button>
          </>
      </div>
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

/** Abertura de capítulo no tom da capa (08/12, pedido do master: "gostei mais da capa", "falta gerar desejo nas
 *  outras páginas" e "manter os vídeos rodando conforme a página vai rolando"). Foto em tela cheia com véu à
 *  esquerda, título grande e um vídeo que começa sozinho, sem som, quando aparece na tela. */
function Abertura({ num, capitulo, foto, titulo, frase, video, ladoEsquerdo }: {
  num: string; capitulo: string; foto: string; titulo: ReactNode; frase: string;
  video?: { src: string; poster: string; legenda: string };
  /** Texto à esquerda e foto limpa à direita (brinco: o véu de baixo escondia a orelha da bebê). */
  ladoEsquerdo?: boolean;
}) {
  return (
    <div className={`${r.abertura} ${ladoEsquerdo ? r.aberturaLado : ""}`}>
      <img src={foto} alt="" aria-hidden className={r.aberturaFoto} loading="lazy" width={1200} height={800} />
      <div className={r.aberturaVeu} />
      <div className={r.aberturaDentro}>
        <p className={r.aberturaCapitulo}><span>{num}</span> {capitulo}</p>
        <p className={r.aberturaTitulo}>{titulo}</p>
        <p className={r.aberturaFrase}>{frase}</p>
      </div>
      {video && <VideoAoRolar {...video} />}
    </div>
  );
}

function VideoAoRolar({ src, poster, legenda }: { src: string; poster: string; legenda: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <div className={r.aberturaVideo}>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={legenda} />
      <span>{legenda}</span>
    </div>
  );
}

const BRINCO_DETALHES = [
  // 08/12, pedido do master: "laserterapia, marcas mundiais e brincos estéreis e 18 quilates".
  { titulo: "Laserterapia", texto: "Laser de baixa intensidade para mais conforto na aplicação." },
  { titulo: "Banhado a ouro 18 quilates", texto: "Brincos banhados a ouro 18 quilates, delicados para a pele do bebê." },
  { titulo: "Brincos estéreis", texto: "Embalados um a um, abertos na hora da aplicação." },
  { titulo: "Marcas mundiais", texto: "As mesmas linhas usadas nas melhores clínicas do mundo." },
  { titulo: "Método de amenização da dor", texto: "Técnica delicada para ela sentir o mínimo." },
  { titulo: "Atendimento domiciliar", texto: "A equipe vai até a sua casa." },
  { titulo: "Presente personalizado", texto: "Uma lembrança para guardar o dia." },
  { titulo: "Lindos modelos", texto: "Vários modelos para você escolher." },
];


/** O celular que acompanha a leitura (08/12): fica fixo no canto, toca sem som o vídeo do capítulo que
 *  está na tela e troca sozinho ao rolar. Tocar liga o som; dá pra passar o vídeo e minimizar. */
const VIDEOS_CELULAR: { secao: string; src: string; poster: string; legenda: string }[] = [
  { secao: "topo", src: "/videos/vacinacao-crianca.mp4", poster: "/videos/vacinacao-crianca.jpg", legenda: "2 vacinadoras, menos dor" },
  { secao: "historia", src: "/videos/vacinacao-depoimento-familia.mp4", poster: "/videos/vacinacao-depoimento-familia.jpg", legenda: "A família do Samuel" },
  { secao: "beneficios", src: "/videos/vacinacao-em-casa.mp4", poster: "/videos/vacinacao-em-casa.jpg", legenda: "Vacinação em casa" },
  { secao: "escolha", src: "/videos/vacinacao-plano-vacinal.mp4", poster: "/videos/vacinacao-plano-vacinal.jpg", legenda: "Tudo planejado desde o começo" },
  { secao: "servicos", src: "/videos/vacinacao-clinica.mp4", poster: "/videos/vacinacao-clinica.jpg", legenda: "Na clínica" },
];

/** 10/12, pedido do master: "no celular, deixa esse celular fixo nessa parte de cima, onde tem o casal".
 *  Só no celular (CSS): um celular pequeno preso no alto da capa, que sobe junto com ela ao rolar. */
function CelularCapa() {
  const [som, setSom] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => { const v = ref.current; if (v) { v.muted = !som; v.play().catch(() => {}); } }, [som]);
  const v = VIDEOS_CELULAR[0];
  return (
    <aside className={r.celCapa} aria-label="Vídeo da Vittalis">
      <div className={r.celTela}>
        <span className={r.celNotch} aria-hidden />
        <video ref={ref} src={v.src} poster={v.poster} autoPlay muted={!som} loop playsInline preload="metadata" aria-label={v.legenda} />
        <div className={r.celBotoes}>
          <button type="button" onClick={() => setSom((x) => !x)} aria-label={som ? "Tirar o som" : "Ligar o som"}>{som ? "🔊" : "🔇"}</button>
        </div>
      </div>
    </aside>
  );
}

function CelularFlutuante() {
  const [i, setI] = useState(0);
  const [som, setSom] = useState(false);
  const [min, setMin] = useState(false);
  // 08/12, "ao dar o zoom e rolar a página o celular com vídeo se enrosca com as frases laterais": quando a
  // sobra ao lado do conteúdo (1240 px) não cabe o celular, ele vira a pílula "Vídeos"; tocar abre mesmo assim.
  const [apertado, setApertado] = useState(false);
  const [largura, setLargura] = useState<number | null>(null);
  const [abriuMesmo, setAbriuMesmo] = useState(false);
  const [pequeno, setPequeno] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const manual = useRef(0);

  useEffect(() => {
    const medir = () => {
      const vw = window.innerWidth;
      // 10/12, pedido do master: "pelo celular o vídeo pega boa parte da página". No celular começa
      // como a pílula "Vídeos" e, aberto, fica num celular pequeno no canto.
      if (vw <= 900) { setApertado(true); setLargura(null); setPequeno(true); return; }
      setPequeno(false);
      // Cabe na sobra ao lado do conteúdo (container de 1080 px), com folga de 28 px.
      const sobra = (vw - 1080) / 2 - 28;
      const ideal = Math.min(210, Math.max(110, (window.innerHeight - 84 - 250) * 0.47));
      const l = Math.min(ideal, sobra);
      setApertado(l < 100);
      setLargura(l >= 100 ? Math.round(l) : null);
    };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, []);
  const fechado = min || (apertado && !abriuMesmo);
  // No celular, enquanto a capa está na tela, o vídeo é o da capa (CelularCapa): a pílula espera.
  const [naCapa, setNaCapa] = useState(true);
  useEffect(() => {
    const ver = () => { const h = document.getElementById("topo"); setNaCapa(!!h && h.getBoundingClientRect().bottom > 80); };
    ver();
    window.addEventListener("scroll", ver, { passive: true });
    return () => window.removeEventListener("scroll", ver);
  }, []);

  // Troca o vídeo pelo capítulo que está no meio da tela.
  useEffect(() => {
    const ids = VIDEOS_CELULAR.slice(1).map((v) => v.secao);
    const olhar = () => {
      if (Date.now() - manual.current < 8000) return;
      const meio = window.innerHeight * 0.45;
      let atual = 0;
      ids.forEach((id, k) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < meio) atual = k + 1;
      });
      setI((x) => (x === atual ? x : atual));
    };
    olhar();
    window.addEventListener("scroll", olhar, { passive: true });
    return () => window.removeEventListener("scroll", olhar);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || fechado) return;
    v.muted = !som;
    v.play().catch(() => {});
  }, [i, som, fechado]);

  const v = VIDEOS_CELULAR[i];
  const proximo = () => { manual.current = Date.now(); setI((x) => (x + 1) % VIDEOS_CELULAR.length); };

  if (pequeno && naCapa && !abriuMesmo) return null;
  if (fechado) {
    return (
      <button type="button" className={r.celMini} onClick={() => { setMin(false); setAbriuMesmo(true); }} aria-label="Abrir os vídeos">
        <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
        <span>Vídeos</span>
      </button>
    );
  }
  return (
    <aside className={r.celular} aria-label="Vídeos da Vittalis" style={pequeno ? { width: 88 } : largura && !abriuMesmo ? { width: largura } : undefined}>
      <div className={r.celTela}>
        <span className={r.celNotch} aria-hidden />
        <video key={v.src} ref={ref} src={v.src} poster={v.poster} autoPlay muted={!som} playsInline preload="metadata" onEnded={proximo} onError={proximo} aria-label={v.legenda} />
        <span className={r.celLegenda}>{v.legenda}</span>
        <div className={r.celBotoes}>
          <button type="button" onClick={() => setSom((x) => !x)} aria-label={som ? "Tirar o som" : "Ligar o som"}>{som ? "🔊" : "🔇"}</button>
          <button type="button" onClick={proximo} aria-label="Próximo vídeo">›</button>
        </div>
        <button type="button" className={r.celFechar} onClick={() => setMin(true)} aria-label="Minimizar os vídeos">–</button>
      </div>
      <ol className={r.celPontos} aria-hidden>{VIDEOS_CELULAR.map((x, k) => <li key={x.src} className={k === i ? r.celPontoAtivo : undefined} />)}</ol>
    </aside>
  );
}


function VideoFundo({ src, poster }: { src: string; poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" />;
}


/** Faixa de desejo entre os capítulos (08/12, pedido do master: "gera desejo em todas as páginas, o intuito é
 *  vender"). Foto pequena, uma frase que leva ao plano, a prova da nota e o botão para a coleção. */
function Desejo({ foto, frase, chamada }: { foto: string; frase: string; chamada: string }) {
  return (
    <aside className={r.desejo}>
      <div className={`${r.container} ${r.desejoDentro}`}>
        <img src={foto} alt="" aria-hidden loading="lazy" width={160} height={160} />
        <div>
          <p className={r.desejoFrase}>{frase}</p>
          <p className={r.desejoProva}><span aria-hidden>★★★★★</span> 4,9 no Google · Atendimento em casa · 2 vacinadoras</p>
        </div>
        <a href="#escolha" className={r.capaBotaoPrincipal}>{chamada}</a>
      </div>
    </aside>
  );
}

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


/** Cada plano como um produto de vitrine (08/12, "uma verdadeira loja, que gere desejo"):
 *  foto grande, nome, o que vem no plano, preço riscado, parcelas, à vista e a chave do anticorpo contra o VSR. */
/** 11/12, pedido do master: "meses na horizontal, cada mês com uma imagem de bebê" e "cada um com sua beleza":
 *  um bebê e uma cor própria por mês (cor forte, cor clara). */
const ESTILO_MES: { foto: string; cor: string; claro: string }[] = [
  { foto: "nascer", cor: "#b5527a", claro: "#fbe3ec" },
  { foto: "vsr", cor: "#5b6fb8", claro: "#e5e9f8" },
  { foto: "2m", cor: "#3f7cb8", claro: "#e1edf9" },
  { foto: "3m", cor: "#2f8f83", claro: "#dcf2ee" },
  { foto: "4m", cor: "#c07a2c", claro: "#fbeedb" },
  { foto: "5m", cor: "#7c5bb5", claro: "#ece4f8" },
  { foto: "6m", cor: "#c25a48", claro: "#fbe4de" },
  { foto: "7m", cor: "#3d8a54", claro: "#e0f2e5" },
  { foto: "9m", cor: "#a8812f", claro: "#f6ecd4" },
  { foto: "12m", cor: "#d0466b", claro: "#fde2ea" },
  { foto: "13m", cor: "#4a6fb0", claro: "#e2e9f7" },
  { foto: "15m", cor: "#a3608a", claro: "#f5e3ee" },
  { foto: "16m", cor: "#2b7a8c", claro: "#dbeff3" },
  { foto: "18m", cor: "#8a6d3b", claro: "#f1e8d6" },
];

/** Os meses lado a lado, numa faixa que desliza (setas no computador, dedo no celular). */
function TrilhoMeses({ slug, nomeRev }: { slug: string; nomeRev: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rolar = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.8), behavior: "smooth" });
  };
  return (
    <div className={r.mesWrap}>
      <div className={r.mesMeses} aria-label="Ir para o mês">
        {MESES_MENSAL.map((m, k) => (
          <button key={m.id} type="button" style={{ ["--mc" as string]: ESTILO_MES[k % ESTILO_MES.length].cor }}
            onClick={() => document.getElementById(`mes-${m.id}`)?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" })}>
            {m.mes}
          </button>
        ))}
      </div>
      <div className={r.mesPista}>
        <button type="button" className={`${r.mesSeta} ${r.mesSetaE}`} onClick={() => rolar(-1)} aria-label="Meses anteriores">‹</button>
        <div ref={ref} className={r.mesTrilho}>
          {MESES_MENSAL.map((m, k) => <CartaoMes key={m.id} mes={m} estilo={ESTILO_MES[k % ESTILO_MES.length]} slug={slug} nomeRev={nomeRev} />)}
        </div>
        <button type="button" className={`${r.mesSeta} ${r.mesSetaD}`} onClick={() => rolar(1)} aria-label="Próximos meses">›</button>
      </div>
      <p className={r.mesDica}>Deslize para o lado e veja todos os meses →</p>
    </div>
  );
}

/** Nome do item do mês → nome(s) do guia de vacinas (botões que abrem tudo sobre a vacina). */
function nomesDoGuia(nome: string): string[] {
  if (/^bcg\s*\+\s*hepatite b/i.test(nome)) return ["BCG", "Hepatite B"];
  if (/penta ou hexa/i.test(nome)) return ["Pentacelular", "Hexavalente"];
  if (/^hexa/i.test(nome)) return ["Hexavalente"];
  if (/^penta/i.test(nome)) return ["Pentacelular"];
  return [nome];
}

/** Cartão de um mês do Plano Mensal, no mesmo desenho do cartão do Plano Vacinal (pv). */
function CartaoMes({ mes: m, estilo, slug, nomeRev }: { mes: MesMensal; estilo: { foto: string; cor: string; claro: string }; slug: string; nomeRev: string }) {
  const foto = `/images/revista/mensal/${estilo.foto}.webp?v=6`; // ?v muda a cada troca de foto (o cache do celular guardava a antiga)
  const num = m.mes.match(/\d+/)?.[0];
  const { normal, comDesconto } = valoresDoMes(m);
  const base = m.itens.filter((i) => !i.opcional);
  const extra = m.itens.filter((i) => i.opcional);
  return (
    <article id={`mes-${m.id}`} className={`${r.pv} ${r.mes} ${m.combo ? r.mesCombo : ""}`}
      style={{ ["--mc" as string]: estilo.cor, ["--mc2" as string]: estilo.claro }}>
      {m.combo && <span className={r.mesFita}>★ Combo do mês</span>}
      <div className={`${r.pvFoto} ${r.mesFoto}`}>
        <span className={r.mesNum} aria-hidden>{m.id === "vsr" ? <><b style={{ fontSize: 20 }}>VSR</b><small>sozinho</small></> : num ? <><b>{num}</b><small>{num === "1" ? "mês" : "meses"}</small></> : <><small>Ao</small><b style={{ fontSize: 17 }}>nascer</b></>}</span>
        <img src={foto} alt={`Bebê · Plano Mensal ${m.mes}`} loading="lazy" width={640} height={640} />
      </div>
      <div className={r.pvCorpo}>
        <p className={r.pvMarca}>Plano Mensal · {m.mes}</p>
        <h3 className={r.pvNome}>{m.titulo}</h3>
        <p className={r.mlNota}><span aria-hidden>★★★★★</span> 4,9 · famílias no Google</p>

        <ul className={r.pvInclui}>
          <li><b>{base.length}</b><span>{m.id === "vsr" ? "dose" : base.length === 1 ? "vacina" : "vacinas"}</span></li>
          <li><b>1</b><span>visita</span></li>
          <li><b>2</b><span>vacinadoras</span></li>
          <li><b>🏠</b><span>em casa</span></li>
        </ul>

        <p className={r.pvTitulo}>{m.id === "vsr" ? "O que inclui" : "As vacinas do mês"}</p>
        <ul style={{ listStyle: "none", margin: "0 0 6px", padding: 0, display: "grid", gap: 8, textAlign: "left" }}>
          {m.itens.map((i) => (
            <li key={i.nome} style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "6px 10px", fontSize: 14.5, color: "#0d2b3a", borderBottom: "1px dashed color-mix(in srgb, var(--mc) 35%, transparent)", paddingBottom: 7 }}>
              <span style={{ flex: "1 1 150px", minWidth: 0 }}><ListaVacinas nomes={nomesDoGuia(i.nome.replace(/\s*\(nirsevimabe\)/i, ""))} />{i.opcional && <><br /><small style={{ opacity: .75 }}>{i.opcional}</small></>}</span>
              <span style={{ textAlign: "right", whiteSpace: "nowrap", marginLeft: "auto" }}><b>{reais(i.avista)}</b><br /><small style={{ opacity: .75 }}>{i.credito ? `${reais(i.credito)} crédito` : "crédito: consulte"}</small></span>
            </li>
          ))}
        </ul>

        <div className={r.pvValor}>
          <div className={r.pvOrc}>
            <p className={r.pvOrcTopo}><span>Seu investimento</span><em>{m.combo ? m.combo.texto : base.length > 1 ? "As vacinas do mês juntas" : "Condição de dezembro"}</em></p>
            {/* 11/12, pedido do master: "sempre valor normal e valor com desconto" (sem a linha de economia). */}
            <p className={r.pvOrcDe}>Valor normal: <s>{reais(normal)}</s></p>
            <div className={r.pvLinhaPreco}>
              <span>{m.combo ? "Combo à vista" : "À vista"}</span>
              <strong>{reais(comDesconto)}</strong>
            </div>
            {/* 15/12, pedido do master: no combo, o crédito em até 6x sem juros */}
            {m.combo?.credito && (
              <div className={r.pvLinhaPreco} style={{ marginTop: 6 }}>
                <span>No crédito</span>
                <strong style={{ fontSize: "1.15em" }}>{reais(m.combo.credito)}</strong>
              </div>
            )}
            {m.combo?.credito && m.combo.parcelas && (
              <p className={r.pvOrcDe} style={{ marginTop: 4 }}>em até {m.combo.parcelas}x de {reais(m.combo.credito / m.combo.parcelas)} sem juros</p>
            )}
          </div>
          {m.combo && <div className={r.pvEcoSimples}><p className={r.pvEcoPct}>🏠 {m.combo.bonus}</p></div>}
          {m.nota && <div className={r.pvEcoSimples}><p className={r.pvEcoPct}>💳 {m.nota}</p></div>}
          {extra.length > 0 && <div className={r.pvEcoSimples}><p className={r.pvEcoPct}>Opcional: {extra.map((i) => `${i.nome}, ${reais(i.avista)} à vista`).join(" · ")}</p></div>}
        </div>

        {/* 15/12, pedido do master: a mensagem leva o link do mês escolhido, e o WhatsApp mostra a imagem dele (/escolhi/<mês>) */}
        <LinkWhatsOrigem mensagem={`Olá! Escolhi no site as vacinas de ${m.mes.toLowerCase()} do Plano Mensal do meu bebê:\n${SITE_URL}/escolhi/${m.id}`} slug={slug} nomeCampanha={`Revista mensal: ${m.mes}`} className={r.pvComprar}>
          Quero as vacinas deste mês
        </LinkWhatsOrigem>
        <p className={r.pvPagamentos}>💠 Pix à vista · 💳 cartão de crédito</p>
        <p className={r.mlSeguro}><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="currentColor" /></svg> Duas vacinadoras · Em casa ou na clínica</p>
      </div>
    </article>
  );
}

function CartaoPlano({ plano, onComprar }: { plano: Plano; onComprar: (p: Plano["id"], o: Opcao["id"]) => void }) {
  // 08/12, pedido do master: "cada um de uma cor está ruim, não gera desejo, não gostei da organização dos meses".
  // Os dois cartões no mesmo marfim com ouro (o 0 a 18 só ganha a moldura dourada e a fita), o calendário vira
  // uma linha do tempo de bolinhas com as vacinas por mês, e as duas opções viram uma chave simples.
  // 10/12, pedido do master: começa SEM o anticorpo (menor valor, "os pais não se assustam"); a chave inclui.
  const [escolha, setEscolha] = useState<Opcao["id"]>("essencial");
  const o = plano.opcoes.find((x) => x.id === escolha) ?? plano.opcoes[0];
  const doses = plano.etapas.reduce((n, e) => n + e.doses.filter((d) => !d.soMaxima).length, 0);
  const top = plano.id === "ate18";
  return (
    <article className={`${r.pv} ${top ? r.pvTop : ""}`}>
      {/* 10/12, pedido do master: no lugar da faixa em cima da testa do bebê, um selo de ouro no canto. */}
      {top && <span className={r.pvSelo} aria-label="O mais escolhido"><small>★ ★ ★</small><b>O mais</b><b>escolhido</b></span>}
      <div className={r.pvFoto}>
        <img src={plano.foto} alt={`Bebê sorrindo · Plano Vacinal ${plano.faixa}`} loading="lazy" width={640} height={800} />
        <span>{plano.rotuloFoto ?? (top ? "Coleção completa" : "Primeiros meses")}</span>
      </div>
      <div className={r.pvCorpo}>
        <p className={r.pvMarca}>{plano.marca ?? "Plano Vacinal"}</p>
        <h3 className={r.pvNome}>{plano.faixa}</h3>
        <p className={r.mlNota}><span aria-hidden>★★★★★</span> 4,9 · famílias no Google</p>

        <ul className={r.pvInclui}>
          <li><b>{doses}</b><span>doses</span></li>
          <li><b>{plano.etapas.length}</b><span>visitas</span></li>
          <li><b>2</b><span>vacinadoras</span></li>
          <li><b>🏠</b><span>em casa</span></li>
        </ul>

        <p className={r.pvTitulo}>O calendário do plano</p>
        <ol className={r.pvLinha}>
          {plano.etapas.map((e) => {
            const n = mesesDaIdade(e.idade);
            const vis = e.doses.filter((d) => escolha === "maxima" || !d.soMaxima);
            return (
              <li key={e.idade}>
                <span className={r.pvBola}>{n === 0 ? "✦" : n}</span>
                <small>{n === 0 ? "Ao nascer" : `${n} ${n === 1 ? "mês" : "meses"}`}</small>
                <p><ListaVacinas nomes={vis.map((d) => d.nome)} /></p>
              </li>
            );
          })}
        </ol>

        {/* 10/12: a escolha virou uma chave em destaque, desligada no começo; a frase embaixo explica. */}
        {!plano.semVsr && <>
        <button
          type="button"
          role="switch"
          aria-checked={escolha === "maxima"}
          className={`${r.vsrChave} ${escolha === "maxima" ? r.vsrLigada : ""}`}
          onClick={() => setEscolha((x) => (x === "maxima" ? "essencial" : "maxima"))}
        >
          <span className={r.vsrTexto}>
            <strong>🛡️ Incluir o anticorpo contra o VSR</strong>
            <small>Proteção extra contra a bronquiolite</small>
          </span>
          <span className={r.vsrTrilho} aria-hidden><span className={r.vsrBola} /></span>
        </button>
        <p className={r.vsrNota}>
          {escolha === "maxima"
            ? "✓ Anticorpo incluído: o bebê fica protegido contra a bronquiolite desde o nascimento. Toque na chave para ver o plano sem ele."
            : "Este é o plano com todas as vacinas, sem o anticorpo. Quer mais proteção contra a bronquiolite? Toque na chave para incluir e ver o novo valor."}
        </p>
        </>}
        {plano.semVsr && <p className={r.vsrNota}>Para quem já passou dos primeiros meses: todas as vacinas e os reforços de 1 ano, até os 18 meses.</p>}

        {/* 10/12, pedido do master: "coloca primeiro o orçamento e depois a economia" e "melhora esses números".
            1º o orçamento (de/por, Pix à vista em destaque, cartão em 10x), depois a economia e a comparação. */}
        {/* 10/12, 2ª ordem do master: "o valor do investimento no Pix e no crédito, o valor normal de cada um;
            no crédito o total em 10x de, a parcela sem juros; embaixo a economia; número no formato normal". */}
        <div className={r.pvValor}>
          <div className={r.pvOrc}>
            <p className={r.pvOrcTopo}><span>Seu investimento</span><em>Condição de dezembro</em></p>
            {/* 10/12: valor normal riscado (com o anticorpo, soma o valor do anticorpo) */}
            <p className={r.pvOrcDe}>De <s>{reais(plano.normal + (o.id === "maxima" ? VSR_CREDITO : 0))}</s> por</p>
            <div className={r.pvLinhaPreco}>
              <span>💠 Pix à vista</span>
              <strong>{reais(o.avista)}</strong>
            </div>
            <div className={r.pvLinhaPreco}>
              <span>💳 No crédito</span>
              <strong>{reais(o.total)}</strong>
              <small>em {o.parcelas}x de {reais(o.total / o.parcelas)} sem juros</small>
            </div>
          </div>
          <div className={r.pvEcoSimples}>
            <p className={r.pvEcoValor}>Você economiza <strong>{reais(plano.economia)}</strong></p>
            <p className={r.pvEcoPct}>em relação às vacinas avulsas, com a taxa domiciliar isenta</p>
          </div>
        </div>

        <button className={r.pvComprar} onClick={() => onComprar(plano.id, o.id)}>Quero este plano</button>
        <p className={r.pvPagamentos}>💠 Pix à vista · 💳 cartão em até 10x sem juros</p>
        <p className={r.mlSeguro}><svg width="14" height="14" viewBox="0 0 24 24" aria-hidden><path d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z" fill="currentColor" /></svg> Aplicação em casa sem taxa · Compra segura</p>
      </div>
    </article>
  );
}

/** Recurso novo (08/12, "recursos inovadores"): a família põe a data de nascimento e vê a data de cada etapa
 *  do plano, com o plano que faz mais sentido para a idade. Fica só no aparelho; nada é enviado. */
function mesesDaIdade(idade: string) {
  if (/nascer/i.test(idade)) return 0;
  const m = idade.match(/(\d+)/);
  return m ? Number(m[1]) : 0;
}
function CalendarioBebe({ onComprar }: { onComprar: () => void }) {
  // 08/12, pedido do master: "coloca também data prevista para o parto, pois tem caso que os pais fecham
  // sem o bebê ter nascido". Com a data prevista, todas as etapas contam a partir do parto.
  const [nasceu, setNasceu] = useState(true);
  const [nasc, setNasc] = useState("");
  const completo = PLANOS.find((p) => p.id === "ate18") ?? PLANOS[0];
  const d = nasc ? new Date(`${nasc}T12:00:00`) : null;
  const hoje = new Date();
  const hojeISO = hoje.toISOString().slice(0, 10);
  const idadeMeses = !nasceu || !d ? null : (hoje.getFullYear() - d.getFullYear()) * 12 + (hoje.getMonth() - d.getMonth()) - (hoje.getDate() < d.getDate() ? 1 : 0);
  const diasParaParto = !nasceu && d ? Math.round((d.getTime() - hoje.getTime()) / 86400000) : null;
  const sugestao = !nasceu
    ? (d ? "Fechando antes do parto, o plano já fica pronto para o primeiro dia: a opção com o anticorpo contra o VSR protege desde o nascimento, e a Enfermagem agenda cada etapa a partir da data do parto." : null)
    : idadeMeses == null || idadeMeses < 0 ? null
    : idadeMeses <= 6 ? "Pela idade, o Plano 0 a 18 meses cobre tudo o que vem pela frente, até os reforços de 1 ano."
    : idadeMeses <= 8 ? "O bebê já passou dos primeiros meses: a Enfermagem confere a carteira e ajusta o plano ao que falta."
    : idadeMeses <= 15 ? "Pela idade, o Plano de Renovação, de 12 a 18 meses, garante todos os reforços de 1 ano."
    : "Para essa idade, a Enfermagem monta um calendário sob medida com o que ainda falta.";
  const destaque = !nasceu
    ? (diasParaParto == null ? "" : diasParaParto > 1 ? `Faltam ${diasParaParto} dias para o parto.` : "O parto está chegando.")
    : idadeMeses == null || idadeMeses < 0 ? "" : idadeMeses === 0 ? "Recém-nascido." : `${idadeMeses} ${idadeMeses === 1 ? "mês" : "meses"}.`;
  const fmt = (m: number) => {
    if (!d) return "";
    const x = new Date(d); x.setMonth(x.getMonth() + m);
    return x.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).replace(".", "").replace(/ de /g, " ");
  };
  const trocar = (v: boolean) => { setNasceu(v); setNasc(""); };
  // A próxima etapa (08/12, "não está gerando desejo"): a data da próxima vacina em destaque, com a contagem.
  const proxima = d ? completo.etapas.find((e) => {
    const x = new Date(d); x.setMonth(x.getMonth() + mesesDaIdade(e.idade));
    return x.getTime() >= hoje.getTime() - 86400000;
  }) : undefined;
  const diasProxima = d && proxima ? (() => { const x = new Date(d); x.setMonth(x.getMonth() + mesesDaIdade(proxima.idade)); return Math.max(0, Math.ceil((x.getTime() - hoje.getTime()) / 86400000)); })() : null;
  return (
    <div className={r.calBebe}>
      <div className={r.calBebeFundo} aria-hidden />
      <div className={r.calBebeTopo}>
        <div>
          <p className={r.calBebeSelo}>✦ Exclusivo Vittalis</p>
          <h3>O calendário do <em>seu bebê</em></h3>
          <p>{nasceu ? "Coloque a data de nascimento e veja quando é cada etapa do plano." : "Ainda na barriga? Coloque a data prevista do parto e veja o calendário desde o primeiro dia."}</p>
          <div className={r.calBebeAbas} role="tablist" aria-label="O bebê já nasceu?">
            <button type="button" role="tab" aria-selected={nasceu} className={nasceu ? r.calBebeAbaAtiva : undefined} onClick={() => trocar(true)}>Já nasceu</button>
            <button type="button" role="tab" aria-selected={!nasceu} className={!nasceu ? r.calBebeAbaAtiva : undefined} onClick={() => trocar(false)}>Ainda vai nascer</button>
          </div>
        </div>
        <label className={r.calBebeCampo}>
          {nasceu ? "Data de nascimento" : "Data prevista do parto"}
          {nasceu
            ? <input key="nasc" type="date" value={nasc} onChange={(e) => setNasc(e.target.value)} max={hojeISO} />
            : <input key="parto" type="date" value={nasc} onChange={(e) => setNasc(e.target.value)} min={hojeISO} />}
        </label>
      </div>
      {proxima && (
        <div className={r.calBebeProxima}>
          <div>
            <small>{nasceu ? "Próxima etapa" : "Primeira etapa"}</small>
            <strong>{fmt(mesesDaIdade(proxima.idade))}</strong>
            <span>{proxima.idade} · {proxima.doses.map((x) => x.nome).join(" · ")}</span>
          </div>
          <div className={r.calBebeContagem}>
            <b>{diasProxima === 0 ? "Hoje" : diasProxima}</b>
            {diasProxima !== 0 && <small>{diasProxima === 1 ? "dia" : "dias"}</small>}
          </div>
          <button className={r.capaBotaoPrincipal} onClick={onComprar}>Garantir todas essas datas</button>
        </div>
      )}
      {!d && <p className={r.calBebeConvite}>👶 Coloque a data e veja, em segundos, o dia de cada vacina do seu bebê até os 18 meses.</p>}
            {sugestao && <p className={r.calBebeSugestao}><strong>{destaque}</strong> {sugestao}</p>}
      <ol className={r.calBebeLinha}>
        {completo.etapas.map((e) => {
          const m = mesesDaIdade(e.idade);
          const passou = idadeMeses != null && m < idadeMeses;
          return (
            <li key={e.idade} className={passou ? r.calBebePassou : undefined}>
              <time>{d ? fmt(m) : e.idade}</time>
              {d && <small>{e.idade}</small>}
              <span><ListaVacinas nomes={e.doses.map((x) => x.nome)} claro /></span>
            </li>
          );
        })}
      </ol>
      <p className={r.calBebeNota}>{nasceu ? "Datas aproximadas" : "Datas aproximadas, contadas a partir da data prevista do parto"}, pela recomendação da SBIm. A Enfermagem confirma cada uma conferindo a carteira de vacinação.</p>
    </div>
  );
}
