import { z } from "zod"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const email = z
  .string({ error: "Informe seu e-mail." })
  .trim()
  .toLowerCase()
  .regex(EMAIL_RE, "E-mail inválido.")

export const cadastroSchema = z
  .object({
    nome: z
      .string({ error: "Informe seu nome." })
      .trim()
      .min(3, "Informe seu nome (mínimo 3 letras).")
      .max(60, "Nome muito longo (máximo 60 caracteres)."),
    email,
    senha: z
      .string({ error: "Informe uma senha." })
      .min(8, "A senha precisa ter pelo menos 8 caracteres.")
      .max(72, "A senha pode ter no máximo 72 caracteres.")
      .regex(/[a-zA-Z]/, "A senha precisa ter pelo menos uma letra.")
      .regex(/\d/, "A senha precisa ter pelo menos um número."),
    confirmarSenha: z.string({ error: "Confirme a senha." }).min(1, "Confirme a senha."),
  })
  .refine(dados => dados.senha === dados.confirmarSenha, {
    message: "As senhas não conferem.",
    path: ["confirmarSenha"],
  })

export const loginSchema = z.object({
  email,
  senha: z.string({ error: "Informe sua senha." }).min(1, "Informe sua senha."),
})

export const comentarioSchema = z.object({
  slug: z.string().trim().min(1, "Carta inválida."),
  texto: z
    .string({ error: "Escreva um comentário." })
    .trim()
    .min(3, "O comentário precisa ter pelo menos 3 caracteres.")
    .max(500, "O comentário pode ter no máximo 500 caracteres."),
})

export const ASSUNTOS = {
  duvida: "Dúvida sobre uma carta",
  encomenda: "Encomendar carta",
  venda: "Quero vender minha coleção",
  outro: "Outro",
}

export const contatoSchema = z.object({
  nome: z.string().trim().min(3, "Informe seu nome (mínimo 3 letras).").max(60, "Nome muito longo."),
  email,
  telefone: z
    .string()
    .trim()
    .refine(valor => {
      if (!valor) return true
      const numeros = valor.replace(/\D/g, "")
      return numeros.length >= 10 && numeros.length <= 11
    }, "Use o formato (11) 91234-5678."),
  assunto: z.enum(Object.keys(ASSUNTOS), { error: "Escolha um assunto." }),
  mensagem: z
    .string()
    .trim()
    .min(10, "A mensagem precisa ter pelo menos 10 caracteres.")
    .max(2000, "A mensagem pode ter no máximo 2000 caracteres."),
})

export function validar(schema, entrada) {
  const resultado = schema.safeParse(entrada)
  if (resultado.success) return { ok: true, dados: resultado.data, erros: {} }

  const erros = {}
  for (const issue of resultado.error.issues) {
    const campo = issue.path[0] ?? "geral"
    if (!erros[campo]) erros[campo] = issue.message
  }
  return { ok: false, erros }
}
