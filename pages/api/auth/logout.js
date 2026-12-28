import { cookieDeLogout } from "@/lib/auth"
import { apenasMetodo } from "@/lib/api"

export default function handler(req, res) {
  if (!apenasMetodo(req, res, "POST")) return
  res.setHeader("Set-Cookie", cookieDeLogout())
  return res.status(200).json({ ok: true })
}
