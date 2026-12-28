import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import Seo from "@/components/Seo"
import Campo from "@/components/Campo"
import { useSessao } from "@/components/SessaoProvider"
import { useFormulario } from "@/lib/useFormulario"
import { cadastroSchema } from "@/lib/validacao"
import { destinoSeguro } from "@/lib/redirecionamento"
import form from "@/styles/Formulario.module.css"
import pagina from "@/styles/Pagina.module.css"

const INICIAL = { nome: "", email: "", senha: "", confirmarSenha: "" }

export default function Cadastro() {
  const router = useRouter()
  const { atualizar } = useSessao()
  const { erros, setErros, campo, validarTudo } = useFormulario(cadastroSchema, INICIAL)
  const [enviando, setEnviando] = useState(false)
  const [falha, setFalha] = useState(null)

  const handleSubmit = async e => {
    e.preventDefault()
    setFalha(null)

    const dados = validarTudo()
    if (!dados) return

    setEnviando(true)
    try {
      const resposta = await fetch("/api/auth/registro", {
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
      <Seo title="Criar conta" pathname="/cadastro" />
      <div className={`container ${pagina.estreita}`}>
        <h1>Criar conta</h1>
        <p className={pagina.intro}>
          Com uma conta você pode comentar nas cartas e acompanhar suas conversas com a loja.
        </p>

        <form className={`${form.form} ${form.coluna}`} onSubmit={handleSubmit} noValidate>
          <Campo id="nome" rotulo="Nome *" erro={erros.nome}>
            <input type="text" autoComplete="name" {...campo("nome")} />
          </Campo>

          <Campo id="email" rotulo="E-mail *" erro={erros.email}>
            <input type="email" autoComplete="email" {...campo("email")} />
          </Campo>

          <Campo
            id="senha"
            rotulo="Senha *"
            erro={erros.senha}
            dica="Mínimo de 8 caracteres, com letras e números."
          >
            <input type="password" autoComplete="new-password" {...campo("senha")} />
          </Campo>

          <Campo id="confirmarSenha" rotulo="Confirme a senha *" erro={erros.confirmarSenha}>
            <input type="password" autoComplete="new-password" {...campo("confirmarSenha")} />
          </Campo>

          {falha && <p className={form.aviso}>{falha}</p>}

          <button type="submit" className={form.botao} disabled={enviando}>
            {enviando ? "Criando conta..." : "Criar conta"}
          </button>
        </form>

        <p className={pagina.rodapeForm}>
          Já tem conta?{" "}
          <Link href={{ pathname: "/login", query: router.query }}>Entrar</Link>
        </p>
      </div>
    </>
  )
}
