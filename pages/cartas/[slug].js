import Link from "next/link"
import Image from "next/image"
import Seo from "@/components/Seo"
import Comentarios from "@/components/Comentarios"
import { getCarta, getCartas } from "@/lib/cartas"
import { formatarPreco } from "@/lib/formatar"
import estilos from "@/styles/Carta.module.css"

export default function CartaPage({ carta }) {
  return (
    <>
      <Seo
        title={carta.titulo}
        description={carta.descricao}
        image={carta.imagem}
        pathname={`/cartas/${carta.slug}`}
      />
      <div className="container">
        <article className={estilos.artigo}>
          <div className={estilos.foto}>
            <Image
              src={carta.imagem}
              alt={carta.titulo}
              width={640}
              height={890}
              sizes="(max-width: 760px) 100vw, 500px"
              priority
            />
          </div>

          <div>
            <Link href="/cartas" className={estilos.voltar}>
              ← voltar para o catálogo
            </Link>
            <h1>{carta.titulo}</h1>
            <p className={estilos.preco}>{formatarPreco(carta.preco)}</p>

            <dl className={estilos.detalhes}>
              <dt>Coleção</dt>
              <dd>{carta.colecao}</dd>
              <dt>Tipo</dt>
              <dd>{carta.tipo}</dd>
              <dt>Estado</dt>
              <dd>{carta.estado}</dd>
              <dt>Estoque</dt>
              <dd>{carta.estoque > 0 ? `${carta.estoque} un.` : "Esgotado"}</dd>
              <dt>Atualizado</dt>
              <dd>{carta.data}</dd>
            </dl>

            <div className="conteudo-markdown" dangerouslySetInnerHTML={{ __html: carta.html }} />

            <Link href="/contato" className={estilos.botao}>
              Quero essa carta
            </Link>
          </div>
        </article>

        <Comentarios slug={carta.slug} />
      </div>
    </>
  )
}

export async function getStaticPaths() {
  const { cartas } = await getCartas()
  return {
    paths: cartas.map(carta => ({ params: { slug: carta.slug } })),
    fallback: "blocking",
  }
}

export async function getStaticProps({ params }) {
  const { carta } = await getCarta(params.slug)

  if (!carta) {
    return { notFound: true, revalidate: 60 }
  }

  return { props: { carta }, revalidate: 60 }
}
