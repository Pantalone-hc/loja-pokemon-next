import { comAutenticacao } from "@/lib/auth"
import { listarComentariosDoUsuario } from "@/lib/db"
import { apenasMetodo, erroInterno } from "@/lib/api"

export default comAutenticacao(async (req, res, usuario) => {
  if (!apenasMetodo(req, res, "GET")) return
  try {
    const comentarios = await listarComentariosDoUsuario(usuario.id)
    return res.status(200).json({ comentarios })
  } catch (erro) {
    return erroInterno(res, erro)
  }
})
