"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { guardarLeadSemEsperar } from "@/lib/planilha";
import { linkWhatsApp, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { comOrigem } from "@/lib/campanhas/origem";
import { EXEMPLO_TELEFONE, TAMANHO_TELEFONE, mascararTelefone, telefoneCompleto } from "@/lib/telefone";
import s from "../fonoaudiologia/fono.module.css";

// Formulário curto das landing pages de especialidade (mesmo molde do da
// fono): grava na planilha da equipe sem esperar e abre o WhatsApp do setor de
// terapias no mesmo toque. Conta generate_lead e click_whatsapp (conversão do
// Google Ads, lib/analytics.ts).

export function FormularioLP({ slug, nome, mensagem, legenda, opcoes, frase, botao }: { slug: string; nome: string; mensagem: string; legenda: string; opcoes: string[]; frase: string; botao: string }) {
  const [quem, setQuem] = useState("");
  const [fone, setFone] = useState("");
  const [escolha, setEscolha] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (quem.trim().length < 2) return setErro("Digite seu nome.");
    if (!telefoneCompleto(fone)) return setErro(`Digite o WhatsApp com DDD, por exemplo ${EXEMPLO_TELEFONE}.`);
    setErro("");
    trackEvent("generate_lead", { source: `form_${slug}` });
    guardarLeadSemEsperar({
      formulario: "especialidade",
      nome: quem.trim(),
      telefone: fone,
      campanha: slug,
      campanha_nome: `Página de ${nome}`,
      consentimento: false,
      detalhes: escolha || undefined,
    });
    const extra = escolha ? ` ${frase.replace("{x}", escolha.toLowerCase())}` : "";
    const msg = `Olá! Meu nome é ${quem.trim()}. ${mensagem.replace(/^Olá! /, "")}${extra} Meu telefone: ${fone}`;
    trackEvent("click_whatsapp", { source: `form_${slug}` });
    window.open(linkWhatsApp({ mensagem: comOrigem(msg), numero: WHATSAPP_TERAPIAS }), "_blank");
  }

  return (
    <form className={s.form} onSubmit={enviar} noValidate>
      <label className={s.formCampo}>
        <span>Seu nome</span>
        <input type="text" autoComplete="name" maxLength={80} value={quem} onChange={(e) => setQuem(e.target.value)} placeholder="Como podemos te chamar?" />
      </label>
      <label className={s.formCampo}>
        <span>Seu WhatsApp com DDD</span>
        <input type="tel" inputMode="tel" autoComplete="tel" maxLength={TAMANHO_TELEFONE} value={fone} onChange={(e) => setFone(mascararTelefone(e.target.value))} placeholder={EXEMPLO_TELEFONE} />
      </label>
      {opcoes.length > 0 && (
        <fieldset className={s.formIdades}>
          <legend>{legenda}</legend>
          <div>
            {opcoes.map((o) => (
              <button type="button" key={o} aria-pressed={escolha === o} className={escolha === o ? s.idadeAtiva : undefined} onClick={() => setEscolha(escolha === o ? "" : o)}>{o}</button>
            ))}
          </div>
        </fieldset>
      )}
      {erro && <p role="alert" className={s.formErro}>{erro}</p>}
      <button type="submit" className={s.formBotao}>{botao}</button>
      <p className={s.formNota}>A conversa continua no WhatsApp. Seus dados ficam só com a equipe da Vittalis (LGPD).</p>
    </form>
  );
}
