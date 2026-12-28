import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import { gql } from "@apollo/client"
import { useMutation, useQuery } from "@apollo/client/react"
import { useSessao } from "./SessaoProvider"
import { comentarioSchema, validar } from "@/lib/validacao"
import { formatarDataHora } from "@/lib/formatar"
import form from "@/styles/Formulario.module.css"
import estilos from "./Comentarios.module.css"

const COMENTARIOS = gql`
  query Comentarios($slug: String!) {
    comentarios(slug: $slug) {
      id
      texto
      autor
      criadoEm
      meu
    }
  }
`

const ADICIONAR = gql`
  mutation AdicionarComentario($slug: String!, $texto: String!) {
    adicionarComentario(slug: $slug, texto: $texto) {
      id
    }
  }
`

const REMOVER = gql`
  mutation RemoverComentario($id: ID!) {
    removerComentario(id: $id)
  }
`

export default function Comentarios({ slug }) {
  const router = useRouter()
  const { usuario, carregando: carregandoSessao } = useSessao()

  const [montado, setMontado] = useState(false)
  useEffect(() => setMontado(true), [])

  const [texto, setTexto] = useState("")
  const [erro, setErro] = useState(null)

  const { data, loading, error, refetch } = useQuery(COMENTARIOS, {
    variables: { slug },
    skip: !montado,
  })

  const opcoes = { refetchQueries: [{ query: COMENTARIOS, variables: { slug } }], awaitRefetchQueries: true }
  const [adicionar, { loading: enviando }] = useMutation(ADICIONAR, opcoes)
  const [remover] = useMutation(REMOVER, opcoes)

  useEffect(() => {
    if (montado && !carregandoSessao) refetch()
  }, [usuario, montado, carregandoSessao, refetch])

  const handleSubmit = async e => {
    e.preventDefault()
    setErro(null)

    const resultado = validar(comentarioSchema, { slug, texto })
    if (!resultado.ok) {
      setErro(resultado.erros.texto ?? Object.values(resultado.erros)[0])
      return
    }

    try {
      await adicionar({ variables: resultado.dados })
      setTexto("")
    } catch (falha) {
      setErro(falha.message)
    }
  }

  const apagar = async id => {
    if (!window.confirm("Apagar este comentário?")) return
    try {
      await remover({ variables: { id } })
    } catch (falha) {
      window.alert(falha.message)
    }
  }

  const comentarios = data?.comentarios ?? []

  return (
    <section className={estilos.secao} aria-labelledby="titulo-comentarios">
      <h2 id="titulo-comentarios">
        Comentários {comentarios.length > 0 && `(${comentarios.length})`}
      </h2>

      {usuario ? (
        <form className={`${form.form} ${form.coluna} ${estilos.form}`} onSubmit={handleSubmit} noValidate>
          <div className={form.campo}>
            <label htmlFor="comentario">Comentando como {usuario.nome}</label>
            <textarea
              id="comentario"
              rows={3}
              value={texto}
              maxLength={500}
              placeholder="Pergunte algo sobre a carta ou conte sua experiência..."
              onChange={e => {
                setTexto(e.target.value)
                if (erro) setErro(null)
              }}
              aria-invalid={erro ? true : undefined}
              aria-describedby={erro ? "comentario-erro" : undefined}
            />
            <span className={form.dica}>{texto.length}/500</span>
            {erro && (
              <span id="comentario-erro" className={form.erro} role="alert">
                {erro}
              </span>
            )}
          </div>
          <button type="submit" className={form.botao} disabled={enviando}>
            {enviando ? "Publicando..." : "Publicar comentário"}
          </button>
        </form>
      ) : (
        !carregandoSessao && (
          <p className={estilos.convite}>
            <Link href={{ pathname: "/login", query: { proximo: router.asPath } }}>Entre</Link> ou{" "}
            <Link href={{ pathname: "/cadastro", query: { proximo: router.asPath } }}>crie uma conta</Link>{" "}
            para comentar.
          </p>
        )
      )}

      {(loading || !montado) && <p className={estilos.status}>Carregando comentários...</p>}
      {error && <p className={estilos.status}>Não foi possível carregar os comentários.</p>}
      {montado && !loading && !error && comentarios.length === 0 && (
        <p className={estilos.status}>Ninguém comentou ainda. Seja o primeiro!</p>
      )}

      <ul className={estilos.lista}>
        {comentarios.map(c => (
          <li key={c.id}>
            <div className={estilos.cabecalho}>
              <strong>{c.autor}</strong>
              <time dateTime={c.criadoEm}>{formatarDataHora(c.criadoEm)}</time>
              {c.meu && (
                <button className={estilos.apagar} onClick={() => apagar(c.id)}>
                  apagar
                </button>
              )}
            </div>
            <p>{c.texto}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
