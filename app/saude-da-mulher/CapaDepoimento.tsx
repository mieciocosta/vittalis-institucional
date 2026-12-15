"use client";

import { useRef, useState } from "react";
import m from "./mulher.module.css";

/** 15/12, pedido do master: na capa, o depoimento do herpes zóster. Fica logo abaixo dos botões,
 *  num cartão pequeno (a foto das 4 mulheres não pode ter nada por cima). Começa sozinho, sem
 *  som; o toque em "Ouvir" aumenta o vídeo e liga o som do começo, com os controles. */
export function CapaDepoimento() {
  const ref = useRef<HTMLVideoElement>(null);
  const [comSom, setComSom] = useState(false);
  const ouvir = () => { const v = ref.current; if (!v) return; setComSom(true); v.muted = false; v.currentTime = 0; v.play().catch(() => {}); };
  return (
    <div className={`${m.depo} ${comSom ? m.depoAberto : ""}`}>
      <video ref={ref} src="/videos/vacinacao-depoimento-zoster.mp4" poster="/videos/vacinacao-depoimento-zoster.jpg" autoPlay muted={!comSom} loop={!comSom} playsInline controls={comSom} preload="metadata" aria-label="Depoimento: Vandelúcia conta por que tomou a vacina do herpes zóster na Vittalis" onClick={comSom ? undefined : ouvir} />
      <div className={m.depoTexto}>
        <strong>Depoimento real</strong>
        <span>Vandelúcia conta por que tomou a vacina do herpes zóster na Vittalis.</span>
        {!comSom && (
          <button type="button" className={m.depoSom} onClick={ouvir}>
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden><path fill="currentColor" d="M8 5v14l11-7L8 5Z" /></svg> Assistir com som
          </button>
        )}
      </div>
    </div>
  );
}
