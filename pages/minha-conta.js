import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/router"
import Seo from "@/components/Seo"
import { useSessao } from "@/components/SessaoProvider"
import { usuarioDaRequisicao } from "@/lib/auth"
import { listarComentariosDoUsuario } from "@/lib/db"
import { getCartas } from "@/lib/cartas"
import { formatarData, formatarDataHora } from "@/lib/formatar"
import estilos from "@/styles/MinhaConta.module.css"

export default function MinhaConta({ usuario, comentarios }) {
  const router = useRouter()
  const { atualizar } = useSessao()
  const [saindo, setSaindo] = useState(false)

  const sair = async () => {
    setSaindo(true)
    await fetch("/api/auth/logout", { method: "POST" })
    await atualizar()
    router.push("/")
  }

  return (
    <>
      <Seo title="Minha conta" pathname="/minha-conta" />
      <div className={`container ${estilos.pagina}`}>
        <div className={estilos.topo}>
          <div>
            <h1>Olá, {usuario.nome}</h1>
            <p>
              {usuario.email} · cliente desde {formatarData(usuario.criadoEm)}
            </p>
          </div>
          <button className={estilos.sair} onClick={sair} disabled={saindo}>
            {saindo ? "Saindo..." : "Sair da conta"}
          </button>
        </div>

        <h2>Seus comentários ({comentarios.length})</h2>

        {comentarios.length === 0 ? (
          <p className={estilos.vazio}>
            Você ainda não comentou em nenhuma carta. <Link href="/cartas">Ver o catálogo</Link>
          </p>
        ) : (
          <ul className={estilos.lista}>
            {comentarios.map(c => (
              <li key={c.id}>
                <Link href={`/cartas/${c.slug}`}>{c.tituloCarta}</Link>
                <time dateTime={c.criadoEm}>{formatarDataHora(c.criadoEm)}</time>
                <p>{c.texto}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export async function getServerSideProps({ req, res }) {
  const usuario = await usuarioDaRequisicao(req)

  if (!usuario) {
    return {
      redirect: { destination: "/login?proximo=/minha-conta", permanent: false },
    }
  }

  res.setHeader("Cache-Control", "private, no-store")

  const [lista, { cartas }] = await Promise.all([
    listarComentariosDoUsuario(usuario.id),
    getCartas({ usarLocal: true }),
  ])
  const titulos = Object.fromEntries(cartas.map(c => [c.slug, c.titulo]))

  const comentarios = lista.map(c => ({
    id: c.id,
    slug: c.slug,
    texto: c.texto,
    criadoEm: c.criadoEm,
    tituloCarta: titulos[c.slug] ?? c.slug,
  }))

  return { props: { usuario, comentarios } }
}
