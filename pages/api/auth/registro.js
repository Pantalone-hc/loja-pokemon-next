import bcrypt from "bcryptjs"
import { cadastroSchema, validar } from "@/lib/validacao"
import { buscarUsuarioPorEmail, criarUsuario } from "@/lib/db"
import { criarToken, cookieDeSessao } from "@/lib/auth"
import { apenasMetodo, erroInterno } from "@/lib/api"

export default async function handler(req, res) {
  if (!apenasMetodo(req, res, "POST")) return

  const { ok, dados, erros } = validar(cadastroSchema, req.body ?? {})
  if (!ok) return res.status(400).json({ erros })

  try {
    if (await buscarUsuarioPorEmail(dados.email)) {
      return res.status(409).json({ erros: { email: "Já existe uma conta com esse e-mail." } })
    }

    const senhaHash = await bcrypt.hash(dados.senha, 10)
    const usuario = await criarUsuario({ nome: dados.nome, email: dados.email, senhaHash })

    res.setHeader("Set-Cookie", cookieDeSessao(await criarToken(usuario)))
    return res.status(201).json({ usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email } })
  } catch (erro) {
    return erroInterno(res, erro)
  }
}
