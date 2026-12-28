import { comAutenticacao } from "@/lib/auth"
import { apenasMetodo } from "@/lib/api"

export default comAutenticacao(async (req, res, usuario) => {
  if (!apenasMetodo(req, res, "GET")) return
  res.setHeader("Cache-Control", "no-store")
  return res.status(200).json({ usuario })
})
