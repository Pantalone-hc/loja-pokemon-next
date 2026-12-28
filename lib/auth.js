import { SignJWT, jwtVerify } from "jose"
import { buscarUsuarioPorId } from "./db"
import { erroInterno } from "./api"

export const COOKIE_SESSAO = "toca_sessao"
const DURACAO_SEGUNDOS = 60 * 60 * 24 * 7

function chave() {
  const segredo = process.env.AUTH_SECRET
  if (!segredo || segredo.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("Defina AUTH_SECRET com pelo menos 32 caracteres.")
    }
    return new TextEncoder().encode("segredo-de-desenvolvimento-nao-use-em-producao")
  }
  return new TextEncoder().encode(segredo)
}

export async function criarToken(usuario) {
  return new SignJWT({ nome: usuario.nome })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(usuario.id)
    .setIssuedAt()
    .setExpirationTime(`${DURACAO_SEGUNDOS}s`)
    .sign(chave())
}

export async function verificarToken(token) {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, chave(), { algorithms: ["HS256"] })
    return { id: payload.sub, nome: payload.nome }
  } catch {
    return null
  }
}

export function cookieDeSessao(token) {
  const partes = [
    `${COOKIE_SESSAO}=${token}`,
    "Path=/",
    "HttpOnly",
    "SameSite=Lax",
    `Max-Age=${DURACAO_SEGUNDOS}`,
  ]
  if (process.env.NODE_ENV === "production") partes.push("Secure")
  return partes.join("; ")
}

export function cookieDeLogout() {
  return `${COOKIE_SESSAO}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
}

export function tokenDoCabecalho(cabecalho = "") {
  const par = cabecalho
    .split(";")
    .map(c => c.trim())
    .find(c => c.startsWith(`${COOKIE_SESSAO}=`))
  return par ? decodeURIComponent(par.slice(COOKIE_SESSAO.length + 1)) : null
}

export async function usuarioDaRequisicao(req) {
  const sessao = await verificarToken(tokenDoCabecalho(req.headers.cookie))
  if (!sessao) return null

  const usuario = await buscarUsuarioPorId(sessao.id)
  if (!usuario) return null

  return { id: usuario.id, nome: usuario.nome, email: usuario.email, criadoEm: usuario.criadoEm }
}

export function comAutenticacao(handler) {
  return async (req, res) => {
    let usuario
    try {
      usuario = await usuarioDaRequisicao(req)
    } catch (erro) {
      return erroInterno(res, erro)
    }
    if (!usuario) {
      return res.status(401).json({ erro: "Você precisa estar logado." })
    }
    return handler(req, res, usuario)
  }
}
