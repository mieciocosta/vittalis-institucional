"use client";

import { useEffect, useState } from "react";
import { LinkWhatsOrigem } from "./LinkWhatsOrigem";
import { trackCampanha } from "@/lib/analytics";
import { capturarUtms } from "@/lib/campanhas/utm";
import { comOrigem } from "@/lib/campanhas/origem";
import { registrarCliquePlanilha } from "@/lib/planilha";
import { linkWhatsApp } from "@/lib/config/contato";
import w from "./whatsExtras.module.css";

// ═══════════════════════════════════════════════════════════════
// As duas melhorias de WhatsApp das revistas (14/12, pedidos do master), prontas pras
// landing pages de saúde (Mulher, Idoso, Homem): "quero direcionar mais eles para o WhatsApp"
// e "ao apertar em qualquer título ela seja direcionada". Nada abre sozinho: a Meta barra
// página que redireciona sem o toque da pessoa, e o navegador bloqueia abrir o WhatsApp sem clique.
// ═══════════════════════════════════════════════════════════════

export function IconeWhats() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 15l-1.4 5.1 5.2-1.4A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7 3.9Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}

/** Todo título da página (h1, h2, h3) vira toque pro WhatsApp, com a mensagem dizendo o título. */
export function TitulosParaWhats({ slug, pagina, semIcone = false }: { slug: string; pagina: string; semIcone?: boolean }) {
  useEffect(() => {
    const raiz = document.querySelector("main");
    if (!raiz) return;
    raiz.setAttribute("data-titulos-whats", "1");
    if (!semIcone) raiz.classList.add(w.titulos);
    function toque(e: Event) {
      const alvo = e.target as HTMLElement | null;
      const titulo = alvo?.closest("h1, h2, h3") as HTMLElement | null;
      if (!titulo || alvo?.closest("a, button, summary, [role=dialog], footer")) return;
      const texto = (titulo.textContent || "").replace(/\s+/g, " ").trim().slice(0, 90);
      const mensagem = comOrigem(`Olá! Vi a página ${pagina} no site, na parte "${texto}", e quero mais informações.`);
      trackCampanha("click_whatsapp", { campaign_slug: slug, ...capturarUtms() });
      registrarCliquePlanilha("whatsapp", { slug, nome: `título: ${texto}` });
      const link = linkWhatsApp({ mensagem });
      // sem "noopener" no window.open: com ele o navegador devolve null e a página saía junto
      const aba = window.open(link, "_blank");
      if (aba) aba.opener = null; else window.location.href = link;
    }
    raiz.addEventListener("click", toque);
    return () => { raiz.removeEventListener("click", toque); raiz.removeAttribute("data-titulos-whats"); raiz.classList.remove(w.titulos); };
  }, [slug, pagina, semIcone]);
  return null;
}

/** Ao descer um terço da página (ou depois de 25 s), sobe o convite com o botão verde. Uma vez por visita. */
export function ConviteWhats({ slug, mensagem, texto }: { slug: string; mensagem: string; texto: string }) {
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    let ja = false;
    try { ja = sessionStorage.getItem("vit_convite_wa") === "1"; } catch {}
    if (ja) return;
    const abrir = () => {
      try { sessionStorage.setItem("vit_convite_wa", "1"); } catch {}
      setAberto(true); limpar();
    };
    const rolou = () => { if (scrollY > document.body.scrollHeight * 0.3) abrir(); };
    const t = setTimeout(abrir, 25000);
    function limpar() { clearTimeout(t); removeEventListener("scroll", rolou); }
    addEventListener("scroll", rolou, { passive: true });
    return limpar;
  }, []);
  if (!aberto) return null;
  return (
    <div className={w.convite} role="dialog" aria-label="Falar com a Enfermagem no WhatsApp">
      <button type="button" className={w.conviteFechar} onClick={() => setAberto(false)} aria-label="Fechar">×</button>
      <span className={w.conviteIcone}><IconeWhats /></span>
      <div>
        <strong>A Enfermagem está no WhatsApp agora</strong>
        <small>{texto}</small>
      </div>
      <LinkWhatsOrigem mensagem={mensagem} slug={slug} nomeCampanha="convite ao descer a página" className={w.conviteBotao}>
        <IconeWhats /> Quero mais informações
      </LinkWhatsOrigem>
    </div>
  );
}
