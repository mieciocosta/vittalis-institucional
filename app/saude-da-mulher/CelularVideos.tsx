"use client";

import { useRef, useState } from "react";
import m from "./mulher.module.css";

// 15/12, pedido do master: "o celular do lado rolando o vídeo", como na revista do Plano Vacinal.
// Abre no depoimento do herpes zóster e passa pros outros sozinho; o toque no alto-falante liga o som.
const VIDEOS = [
  { src: "/videos/vacinacao-depoimento-zoster.mp4", poster: "/videos/vacinacao-depoimento-zoster.jpg", legenda: "Depoimento real: herpes zóster" },
  { src: "/videos/vacinacao-em-casa.mp4", poster: "/videos/vacinacao-em-casa.jpg", legenda: "Vacinação em casa" },
  { src: "/videos/vacinacao-clinica.mp4", poster: "/videos/vacinacao-clinica.jpg", legenda: "2 vacinadoras, menos dor" },
  { src: "/videos/vacinacao-loop.mp4", poster: "/videos/vacinacao-loop.jpg", legenda: "Na clínica Vittalis" },
];

export function CelularVideos() {
  const [i, setI] = useState(0);
  const [som, setSom] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  const v = VIDEOS[i];
  const proximo = () => setI((x) => (x + 1) % VIDEOS.length);
  const alternarSom = () => {
    const el = ref.current;
    setSom((s) => !s);
    if (el) { el.muted = som; if (!som) { el.currentTime = 0; el.play().catch(() => {}); } }
  };
  return (
    <div className={m.celular}>
      <span className={m.celularEntalhe} aria-hidden />
      <video ref={ref} key={v.src} src={v.src} poster={v.poster} autoPlay muted={!som} playsInline preload="metadata" onEnded={proximo} onError={proximo} aria-label={v.legenda} />
      <span className={m.celularLegenda}>{v.legenda}</span>
      <button type="button" className={m.celularSom} onClick={alternarSom} aria-label={som ? "Tirar o som" : "Ligar o som"}>
        <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden>{som
          ? <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4ZM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6Z" />
          : <path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm12.6 3 2.7-2.7-1.4-1.4-2.7 2.7-2.7-2.7-1.4 1.4 2.7 2.7-2.7 2.7 1.4 1.4 2.7-2.7 2.7 2.7 1.4-1.4-2.7-2.7Z" />}
        </svg>
      </button>
      <button type="button" className={m.celularProximo} onClick={proximo} aria-label="Próximo vídeo">›</button>
    </div>
  );
}
