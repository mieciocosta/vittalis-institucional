"use client";
import { useEffect } from "react";

/** Quem abre o link do mês (ex.: pela prévia no WhatsApp) cai no cartão daquele mês na revista. */
export function VaiPraRevista({ destino }: { destino: string }) {
  useEffect(() => { window.location.replace(destino); }, [destino]);
  return null;
}
