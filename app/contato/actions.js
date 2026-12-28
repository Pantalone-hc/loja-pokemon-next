"use server"

import { cookies } from "next/headers"
import { contatoSchema, validar } from "@/lib/validacao"
import { salvarMensagem } from "@/lib/db"
import { COOKIE_SESSAO, verificarToken } from "@/lib/auth"

export async function enviarMensagem(estadoAnterior, formData) {
  const entrada = {
    nome: formData.get("nome") ?? "",
    email: formData.get("email") ?? "",
    telefone: formData.get("telefone") ?? "",
    assunto: formData.get("assunto") ?? "",
    mensagem: formData.get("mensagem") ?? "",
  }

  const { ok, dados, erros } = validar(contatoSchema, entrada)
  if (!ok) {
    return { status: "erro", erros, mensagem: "Confira os campos destacados." }
  }

  try {
    const sessao = await verificarToken((await cookies()).get(COOKIE_SESSAO)?.value)

    await salvarMensagem({ ...dados, usuarioId: sessao?.id ?? null })
    return { status: "ok", erros: {}, mensagem: "Mensagem enviada! A gente responde em até 1 dia útil." }
  } catch (erro) {
    console.error("falha ao salvar mensagem", erro)
    return {
      status: "erro",
      erros: {},
      mensagem: "Não foi possível enviar agora. Tente de novo ou chama no Instagram.",
    }
  }
}
