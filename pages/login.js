import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import Seo from "@/components/Seo"
import Campo from "@/components/Campo"
import { useSessao } from "@/components/SessaoProvider"
import { useFormulario } from "@/lib/useFormulario"
import { loginSchema } from "@/lib/validacao"
import { destinoSeguro } from "@/lib/redirecionamento"
import form from "@/styles/Formulario.module.css"
import pagina from "@/styles/Pagina.module.css"

const INICIAL = { email: "", senha: "" }

export default function Login() {
  const router = useRouter()
  const { atualizar } = useSessao()
  const { erros, setErros, campo, validarTudo } = useFormulario(loginSchema, INICIAL)
  const [enviando, setEnviando] = useState(false)
  const [falha, setFalha] = useState(null)

  const handleSubmit = async e => {
    e.preventDefault()
    setFalha(null)

    const dados = validarTudo()
    if (!dados) return

    setEnviando(true)
    try {
      const resposta = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dados),
      })
      const corpo = await resposta.json()

      if (!resposta.ok) {
        if (corpo.erros) setErros(corpo.erros)
        setFalha(corpo.erro ?? "Confira os campos destacados.")
        return
      }

      await atualizar()
      router.push(destinoSeguro(router.query.proximo))
    } catch {
      setFalha("Não foi possível conectar. Tente de novo.")
    } finally {
      setEnviando(false)
    }
  }

  return (
    <>
      <Seo title="Entrar" pathname="/login" />
      <div className={`container ${pagina.estreita}`}>
        <h1>Entrar</h1>
        <p className={pagina.intro}>Acesse sua conta para comentar nas cartas.</p>

        <form className={`${form.form} ${form.coluna}`} onSubmit={handleSubmit} noValidate>
          <Campo id="email" rotulo="E-mail" erro={erros.email}>
            <input type="email" autoComplete="email" {...campo("email")} />
          </Campo>

          <Campo id="senha" rotulo="Senha" erro={erros.senha}>
            <input type="password" autoComplete="current-password" {...campo("senha")} />
          </Campo>

          {falha && <p className={form.aviso}>{falha}</p>}

          <button type="submit" className={form.botao} disabled={enviando}>
            {enviando ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p className={pagina.rodapeForm}>
          Ainda não tem conta?{" "}
          <Link href={{ pathname: "/cadastro", query: router.query }}>Criar conta</Link>
        </p>
      </div>
    </>
  )
}
