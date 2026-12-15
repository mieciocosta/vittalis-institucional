"use client";

import { useRef, useState } from "react";
import s from "../vacinas/vacinas.module.css";
import m from "./mulher.module.css";

/** 15/12, pedido do master: na capa, no lugar do vídeo da clínica, o depoimento do herpes zóster.
 *  Começa sozinho, sem som e em loop; o toque liga o som do começo, com os controles. */
export function CapaDepoimento() {
  const ref = useRef<HTMLVideoElement>(null);
  const [comSom, setComSom] = useState(false);
  return (
    <div className={`${s.capaVideo} ${m.depo}`}>
      <video ref={ref} src="/videos/vacinacao-depoimento-zoster.mp4" poster="/videos/vacinacao-depoimento-zoster.jpg" autoPlay muted={!comSom} loop={!comSom} playsInline controls={comSom} preload="metadata" aria-label="Depoimento: Vandelúcia conta por que tomou a vacina do herpes zóster na Vittalis" />
      {!comSom && (
        <button type="button" className={m.depoSom} onClick={() => { const v = ref.current; if (!v) return; setComSom(true); v.muted = false; v.currentTime = 0; v.play().catch(() => {}); }}>
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4ZM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6Z"/></svg> Ouvir com som
        </button>
      )}
      {!comSom && <span className={m.depoRotulo}>Depoimento real</span>}
    </div>
  );
}
