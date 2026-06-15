"use client"

import { useState } from "react"
import { ArrowRight, ShieldCheck, Loader2, CheckCircle2, AlertTriangle } from "lucide-react"
import { MaskedNumberInput } from "./MaskedNumberInput"

type Status = "idle" | "loading" | "success" | "error"

const fieldClass =
  "w-full bg-transparent border-b border-[var(--line-dark)] py-3 text-paper placeholder:text-moss/60 focus:border-lime focus:outline-none transition-colors"

const labelClass = "eyebrow block text-moss mb-1"

export function LeadForm() {
  const [status, setStatus] = useState<Status>("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus("loading")
    setMessage("")

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        body: new FormData(form),
      })
      if (!res.ok) throw new Error("request failed")
      setStatus("success")
      setMessage("Recebido. Um especialista retorna em até 1 dia útil.")
      form.reset()
    } catch {
      setStatus("error")
      setMessage("Algo falhou no envio. Tente novamente ou fale pelo WhatsApp.")
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-sm border border-[var(--line-dark)] bg-ink-soft p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="display text-3xl text-paper">Contato registrado.</h3>
        <p className="text-moss">{message}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="eyebrow mt-2 text-lime hover:opacity-70 transition-opacity"
        >
          Enviar outro →
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor="name" className={labelClass}>
          Nome
        </label>
        <input id="name" name="name" type="text" required placeholder="Seu nome" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          E-mail corporativo
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="voce@empresa.com"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          Telefone
        </label>
        <input id="phone" name="phone" type="tel" required placeholder="(00) 00000-0000" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Empresa
        </label>
        <input id="company" name="company" type="text" placeholder="Razão social" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="consumption" className={labelClass}>
          Conta mensal (R$)
        </label>
        <MaskedNumberInput name="consumption" placeholder="5.000,00" className={fieldClass} />
      </div>

      <div className="sm:col-span-2 flex items-start gap-3 pt-2">
        <input
          id="terms"
          name="terms"
          type="checkbox"
          required
          className="mt-1 h-4 w-4 accent-lime"
        />
        <label htmlFor="terms" className="text-sm text-moss">
          Concordo com os termos e a política de privacidade da Neoenergia.
        </label>
      </div>

      <div className="sm:col-span-2 flex flex-col gap-4 pt-2">
        <button type="submit" disabled={status === "loading"} className="btn btn-lime w-full justify-center disabled:opacity-60">
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Enviando
            </>
          ) : (
            <>
              Falar com um especialista <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>

        {status === "error" && (
          <p className="flex items-center gap-2 text-sm text-lime">
            <AlertTriangle className="h-4 w-4" /> {message}
          </p>
        )}

        <p className="flex items-center gap-2 text-xs text-moss/70">
          <ShieldCheck className="h-4 w-4 text-lime" /> Dados protegidos · suporte dedicado
        </p>
      </div>
    </form>
  )
}
