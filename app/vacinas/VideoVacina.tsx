"use client";

import { useEffect, useRef, useState } from "react";
import s from "./vacinas.module.css";

/**
 * Vídeo da clínica em pé (9:16). Por padrão só baixa quando a pessoa toca no play
 * (preload="none"), para a página continuar leve no 4G.
 *
 * Com `auto` (revista do Plano Vacinal, 08/12, pedido do master: "manter os vídeos
 * rodando conforme a página vai rolando"): começa sozinho, sem som e em loop, quando
 * metade dele aparece na tela, e pausa quando sai. Tocar liga o som com os controles.
 */
export function VideoVacina({ src, poster, titulo, legenda, auto = false }: { src: string; poster: string; titulo: string; legenda: string; auto?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);
  const [comSom, setComSom] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!auto || !v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.5 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [auto]);

  if (auto) {
    return (
      <figure className={s.videoCard}>
        <div className={s.videoMoldura}>
          <video
            ref={ref}
            src={src}
            poster={poster}
            preload="metadata"
            muted={!comSom}
            loop={!comSom}
            playsInline
            controls={comSom}
            className={s.video}
            aria-label={titulo}
          />
          {!comSom && (
            <button
              type="button"
              className={s.videoSom}
              aria-label={`Ouvir com som: ${titulo}`}
              onClick={() => {
                const v = ref.current;
                if (!v) return;
                setComSom(true);
                v.muted = false;
                v.currentTime = 0;
                v.play().catch(() => {});
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" fill="currentColor" /></svg>
              Ouvir com som
            </button>
          )}
        </div>
        <figcaption>
          <strong>{titulo}</strong>
          <span>{legenda}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className={s.videoCard}>
      <div className={s.videoMoldura}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          preload="none"
          playsInline
          controls={tocando}
          className={s.video}
          onEnded={() => setTocando(false)}
          aria-label={titulo}
        />
        {!tocando && (
          <button
            type="button"
            className={s.videoPlay}
            aria-label={`Assistir: ${titulo}`}
            onClick={() => {
              setTocando(true);
              ref.current?.play().catch(() => {});
            }}
          >
            <span className={s.videoPlayIcone} aria-hidden>
              <svg width="26" height="26" viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
            </span>
            <span className={s.videoPlayRotulo} aria-hidden>Assistir</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>{titulo}</strong>
        <span>{legenda}</span>
      </figcaption>
    </figure>
  );
}
