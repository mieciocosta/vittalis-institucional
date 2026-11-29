"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { guardarLeadSemEsperar } from "@/lib/planilha";
import { linkWhatsApp, WHATSAPP_TERAPIAS } from "@/lib/config/contato";
import { comOrigem } from "@/lib/campanhas/origem";
import { EXEMPLO_TELEFONE, TAMANHO_TELEFONE, mascararTelefone, telefoneCompleto } from "@/lib/telefone";
import s from "./fono.module.css";

// Formulário curto (nome, WhatsApp e idade), no mesmo molde do formulário das
// páginas de especialidade: grava na planilha da equipe sem esperar e abre o
// WhatsApp do setor de terapias no mesmo toque. Conta generate_lead e
// click_whatsapp (este último é a conversão do Google Ads, lib/analytics.ts).

const IDADES = ["Até 1 ano", "1 a 2 anos", "2 a 3 anos", "3 a 5 anos", "6 anos ou mais"];

export function FormularioFono() {
  const [nome, setNome] = useState("");
  const [fone, setFone] = useState("");
  const [idade, setIdade] = useState("");
  const [erro, setErro] = useState("");

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (nome.trim().length < 2) return setErro("Digite seu nome.");
    if (!telefoneCompleto(fone)) return setErro(`Digite o WhatsApp com DDD, por exemplo ${EXEMPLO_TELEFONE}.`);
    setErro("");
    trackEvent("generate_lead", { source: "form_fono" });
    guardarLeadSemEsperar({
      formulario: "especialidade",
      nome: nome.trim(),
      telefone: fone,
      campanha: "fonoaudiologia",
      campanha_nome: "Página de Fonoaudiologia Infantil",
      consentimento: false,
      detalhes: idade ? `Criança: ${idade}` : undefined,
    });
    const msg = `Olá! Meu nome é ${nome.trim()}. Vim pelo site da Vittalis e gostaria de agendar uma avaliação com a fonoaudiologia infantil.${idade ? ` Meu filho tem ${idade.toLowerCase()}.` : ""} Meu telefone: ${fone}`;
    trackEvent("click_whatsapp", { source: "form_fono" });
    window.open(linkWhatsApp({ mensagem: comOrigem(msg), numero: WHATSAPP_TERAPIAS }), "_blank");
  }

  return (
    <form className={s.form} onSubmit={enviar} noValidate>
      <label className={s.formCampo}>
        <span>Seu nome</span>
        <input type="text" autoComplete="name" maxLength={80} value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Como podemos te chamar?" />
      </label>
      <label className={s.formCampo}>
        <span>Seu WhatsApp com DDD</span>
        <input type="tel" inputMode="tel" autoComplete="tel" maxLength={TAMANHO_TELEFONE} value={fone} onChange={(e) => setFone(mascararTelefone(e.target.value))} placeholder={EXEMPLO_TELEFONE} />
      </label>
      <fieldset className={s.formIdades}>
        <legend>Idade do seu filho (opcional)</legend>
        <div>
          {IDADES.map((i) => (
            <button type="button" key={i} aria-pressed={idade === i} className={idade === i ? s.idadeAtiva : undefined} onClick={() => setIdade(idade === i ? "" : i)}>{i}</button>
          ))}
        </div>
      </fieldset>
      {erro && <p role="alert" className={s.formErro}>{erro}</p>}
      <button type="submit" className={s.formBotao}>Quero conversar com a fono</button>
      <p className={s.formNota}>A conversa continua no WhatsApp. Seus dados ficam só com a equipe da Vittalis (LGPD).</p>
    </form>
  );
}
