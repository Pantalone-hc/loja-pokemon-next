import { usuarioDaRequisicao } from "@/lib/auth"
import { apenasMetodo, erroInterno } from "@/lib/api"

export default async function handler(req, res) {
  if (!apenasMetodo(req, res, "GET")) return
  res.setHeader("Cache-Control", "no-store")
  try {
    const usuario = await usuarioDaRequisicao(req)
    return res.status(200).json({ usuario: usuario && { nome: usuario.nome } })
  } catch (erro) {
    return erroInterno(res, erro)
  }
}
