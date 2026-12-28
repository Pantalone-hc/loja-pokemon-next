import { useMemo, useState } from "react"
import Seo from "@/components/Seo"
import CartaItem from "@/components/CartaItem"
import { getCartas } from "@/lib/cartas"
import estilos from "@/styles/Catalogo.module.css"
import pagina from "@/styles/Pagina.module.css"

export default function Catalogo({ cartas, fonte }) {
  const [ordem, setOrdem] = useState("recentes")

  const lista = useMemo(() => {
    const copia = [...cartas]
    if (ordem === "menor") copia.sort((a, b) => a.preco - b.preco)
    if (ordem === "maior") copia.sort((a, b) => b.preco - a.preco)
    return copia
  }, [cartas, ordem])

  return (
    <>
      <Seo
        title="Catálogo"
        description="Todas as cartas Pokémon avulsas e produtos selados disponíveis na Toca do Treinador."
        pathname="/cartas"
      />
      <div className="container">
        <div className={estilos.topo}>
          <div>
            <h1>Catálogo</h1>
            <p>
              {cartas.length} produtos disponíveis
              <span className={estilos.fonte}>
                {fonte === "strapi" ? "dados do Strapi CMS" : "dados locais"}
              </span>
            </p>
          </div>
          <label>
            Ordenar por{" "}
            <select value={ordem} onChange={e => setOrdem(e.target.value)}>
              <option value="recentes">mais recentes</option>
              <option value="menor">menor preço</option>
              <option value="maior">maior preço</option>
            </select>
          </label>
        </div>

        <div className={pagina.grade}>
          {lista.map(carta => (
            <CartaItem key={carta.slug} carta={carta} />
          ))}
        </div>
      </div>
    </>
  )
}

export async function getStaticProps() {
  const { cartas, fonte } = await getCartas()
  return { props: { cartas, fonte }, revalidate: 60 }
}
