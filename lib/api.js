export function apenasMetodo(req, res, metodo) {
  if (req.method !== metodo) {
    res.setHeader("Allow", metodo)
    res.status(405).json({ erro: `Use ${metodo}.` })
    return false
  }
  return true
}

export function erroInterno(res, erro) {
  console.error(erro)
  return res.status(500).json({ erro: "Erro no servidor. Tente de novo em instantes." })
}
