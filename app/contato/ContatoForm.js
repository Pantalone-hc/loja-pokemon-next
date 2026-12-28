"use client"

import { useActionState, useEffect } from "react"
import Campo from "@/components/Campo"
import { useFormulario } from "@/lib/useFormulario"
import { ASSUNTOS, contatoSchema } from "@/lib/validacao"
import { enviarMensagem } from "./actions"
import form from "@/styles/Formulario.module.css"

const INICIAL = { nome: "", email: "", telefone: "", assunto: "", mensagem: "" }

export default function ContatoForm() {
  const [estado, acao, enviando] = useActionState(enviarMensagem, { status: null, erros: {} })
  const { erros, setErros, campo, validarTudo, limpar } = useFormulario(contatoSchema, INICIAL)

  useEffect(() => {
    if (estado.status === "erro") setErros(estado.erros)
    if (estado.status === "ok") limpar()
  }, [estado])

  const handleSubmit = e => {
    if (!validarTudo()) e.preventDefault()
  }

  return (
    <form className={form.form} action={acao} onSubmit={handleSubmit} noValidate>
      <Campo id="nome" rotulo="Nome *" erro={erros.nome}>
        <input type="text" autoComplete="name" {...campo("nome")} />
      </Campo>

      <Campo id="email" rotulo="E-mail *" erro={erros.email}>
        <input type="email" autoComplete="email" {...campo("email")} />
      </Campo>

      <Campo id="telefone" rotulo="WhatsApp" erro={erros.telefone}>
        <input type="tel" autoComplete="tel" placeholder="(11) 91234-5678" {...campo("telefone")} />
      </Campo>

      <Campo id="assunto" rotulo="Assunto *" erro={erros.assunto}>
        <select {...campo("assunto")}>
          <option value="">Selecione...</option>
          {Object.entries(ASSUNTOS).map(([valor, texto]) => (
            <option key={valor} value={valor}>
              {texto}
            </option>
          ))}
        </select>
      </Campo>

      <Campo id="mensagem" rotulo="Mensagem *" erro={erros.mensagem} inteiro>
        <textarea rows={6} {...campo("mensagem")} />
      </Campo>

      {estado.status && (
        <p className={`${form.aviso} ${estado.status === "ok" ? form.ok : ""}`} role="status">
          {estado.mensagem}
        </p>
      )}

      <button type="submit" className={form.botao} disabled={enviando}>
        {enviando ? "Enviando..." : "Enviar mensagem"}
      </button>
    </form>
  )
}
