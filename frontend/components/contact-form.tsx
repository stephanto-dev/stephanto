"use client";

import { useActionState } from "react";
import { contactFormAction } from "@/app/actions";

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(contactFormAction, null);
  const labelStyles = "text-sm font-medium text-foreground";

  return (
    <form className="grid gap-5" action={formAction}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="nome" className={labelStyles}>Nome</label>
          <input id="nome" name="nome" type="text" autoComplete="name" required className="form-field" />
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className={labelStyles}>E-mail</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="seu@email.com" required className="form-field" />
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="assunto" className={labelStyles}>Assunto</label>
        <input id="assunto" name="assunto" type="text" required className="form-field" />
      </div>
      <div className="grid gap-2">
        <label htmlFor="mensagem" className={labelStyles}>Mensagem</label>
        <textarea id="mensagem" name="mensagem" rows={6} required className="form-field resize-y" />
      </div>
      {state?.error && <p role="alert" className="text-sm text-red-800">{state.error}</p>}
      {state?.success && <p role="status" className="text-sm text-green-800">Formulário recebido.</p>}
      <button
        type="submit"
        disabled={isPending}
        className="signal-action cursor-pointer justify-self-start disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? "Enviando…" : "Enviar mensagem"}
      </button>
    </form>
  );
}
