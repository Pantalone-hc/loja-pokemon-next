import bcrypt from "bcryptjs"
import { loginSchema, validar } from "@/lib/validacao"
import { buscarUsuarioPorEmail } from "@/lib/db"
import { criarToken, cookieDeSessao } from "@/lib/auth"
import { apenasMetodo, erroInterno } from "@/lib/api"

export default async function handler(req, res) {
  if (!apenasMetodo(req, res, "POST")) return

  const { ok, dados, erros } = validar(loginSchema, req.body ?? {})
  if (!ok) return res.status(400).json({ erros })

  try {
    const usuario = await buscarUsuarioPorEmail(dados.email)
    const senhaConfere = usuario && (await bcrypt.compare(dados.senha, usuario.senhaHash))

    if (!senhaConfere) {
      return res.status(401).json({ erro: "E-mail ou senha incorretos." })
    }

    res.setHeader("Set-Cookie", cookieDeSessao(await criarToken(usuario)))
    return res.status(200).json({ usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email } })
  } catch (erro) {
    return erroInterno(res, erro)
  }
}
