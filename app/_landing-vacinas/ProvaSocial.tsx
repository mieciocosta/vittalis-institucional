import { ENDERECO } from "@/lib/config/contato";
import { VideoVacina } from "../vacinas/VideoVacina";
import v from "./vacinas.module.css";

// ═══════════════════════════════════════════════════════════════
// PROVA SOCIAL DAS PÁGINAS DE VACINA (pedido do master, 06/12: "veja se
// as landing pages de vacinação estão bem elaboradas para gerar vendas").
// A /vacinacao, que recebe o Google Ads, não tinha nenhuma prova de que
// a clínica é boa: nem a nota do Google, nem os depoimentos em vídeo que
// já rodam nos anúncios do Meta. Os vídeos são os mesmos da página
// /vacinas (preload="none": só baixam quando a pessoa toca no play).
// ═══════════════════════════════════════════════════════════════

/** Nota do Perfil da Empresa no Google (4,9 em dez/2026). Leva às avaliações. */
export function NotaGoogle() {
  return (
    <a href={ENDERECO.mapsUrl} target="_blank" rel="noopener noreferrer" className={v.notaGoogle}>
      <span className={v.notaEstrelas} aria-hidden>★★★★★</span>
      <span>
        <strong>4,9 no Google</strong> · veja as avaliações das famílias
      </span>
    </a>
  );
}

export type VideoFamilia = { src: string; poster: string; titulo: string; legenda: string };

export const VIDEOS = {
  familia: {
    src: "/videos/vacinacao-depoimento-familia.mp4",
    poster: "/videos/vacinacao-depoimento-familia.jpg",
    titulo: "A família do Samuel",
    legenda: "Os pais contam por que vacinam o bebê aqui",
  },
  zoster: {
    src: "/videos/vacinacao-depoimento-zoster.mp4",
    poster: "/videos/vacinacao-depoimento-zoster.jpg",
    titulo: "Herpes zóster aos 50",
    legenda: "Vandelúcia conta por que se vacinou na Vittalis",
  },
  plano: {
    src: "/videos/vacinacao-plano-vacinal.mp4",
    poster: "/videos/vacinacao-plano-vacinal.jpg",
    titulo: "Tudo planejado desde o começo",
    legenda: "Como a equipe organiza as vacinas da família",
  },
  casa: {
    src: "/videos/vacinacao-em-casa.mp4",
    poster: "/videos/vacinacao-em-casa.jpg",
    titulo: "Vacinação em casa",
    legenda: "Um dia de vacina em domicílio, do começo ao fim",
  },
  rotavirus: {
    src: "/videos/vacinacao-rotavirus.mp4",
    poster: "/videos/vacinacao-rotavirus.jpg",
    titulo: "Rotavírus, a vacina de gotinha",
    legenda: "A nossa equipe explica a vacina do bebê",
  },
} satisfies Record<string, VideoFamilia>;

/** Seção de vídeos reais (famílias e equipe da clínica). */
export function VideosFamilias({ videos, titulo, intro, classes, auto = false }: {
  videos: VideoFamilia[];
  /** Começa sozinho, sem som, quando aparece na tela (revista do Plano Vacinal). */
  auto?: boolean;
  titulo: string;
  intro: string;
  classes: { secao: string; container: string; cabeca: string; etiqueta: string; titulo: string; intro: string };
}) {
  return (
    <section className={classes.secao} aria-labelledby="videos-familias">
      <div className={classes.container}>
        <div className={classes.cabeca}>
          <p className={classes.etiqueta}>Quem já vacina com a gente</p>
          <h2 id="videos-familias" className={classes.titulo}>{titulo}</h2>
          <p className={classes.intro}>{intro}</p>
        </div>
        <div className={v.videosGrade}>
          {videos.map((x) => <VideoVacina key={x.src} {...x} auto={auto} />)}
        </div>
      </div>
    </section>
  );
}
