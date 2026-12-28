import Link from "next/link"
import Image from "next/image"
import Seo from "@/components/Seo"
import CartaItem from "@/components/CartaItem"
import ListaLinks from "@/components/ListaLinks"
import { getCartas } from "@/lib/cartas"
import banner from "@/public/banner-loja.jpg"
import estilos from "@/styles/Home.module.css"

export default function Home({ cartas }) {
  const destaques = cartas.slice(0, 4)

  return (
    <>
      <Seo pathname="/" />

      <section className={estilos.hero}>
        <Image src={banner} alt="" fill priority placeholder="blur" sizes="100vw" />
        <div className={`container ${estilos.texto}`}>
          <h1>Cartas Pokémon com preço justo</h1>
          <p>
            Avulsas para completar seu deck, produtos selados e acessórios. Todas as cartas são
            conferidas antes do envio.
          </p>
          <Link href="/cartas">Ver catálogo</Link>
        </div>
      </section>

      <div className="container">
        <section className={estilos.secao}>
          <div className={estilos.cabecalho}>
            <h2>Chegaram agora</h2>
            <Link href="/cartas">ver todas</Link>
          </div>
          <div className={estilos.grade}>
            {destaques.map((carta, i) => (
              <CartaItem key={carta.slug} carta={carta} prioridade={i < 2} />
            ))}
          </div>
        </section>

        <section className={estilos.secao}>
          <h2>Últimas atualizações do catálogo</h2>
          <ListaLinks itens={cartas} />
        </section>
      </div>
    </>
  )
}

export async function getStaticProps() {
  const { cartas } = await getCartas()
  return {
    props: { cartas },
    revalidate: 60,
  }
}
