import Link from "next/link"
import Image from "next/image"
import { formatarPreco } from "@/lib/formatar"
import estilos from "./CartaItem.module.css"

function avisoEstoque(estoque) {
  if (estoque === 0) return "Esgotado"
  if (estoque === 1) return "Última unidade"
  if (estoque === 2) return "Últimas 2 unidades"
  return null
}

export default function CartaItem({ carta, prioridade = false }) {
  const aviso = avisoEstoque(carta.estoque)

  return (
    <Link href={`/cartas/${carta.slug}`} className={estilos.card}>
      <div className={estilos.foto}>
        <Image
          src={carta.imagem}
          alt={carta.titulo}
          fill
          sizes="(max-width: 420px) 100vw, (max-width: 900px) 50vw, 260px"
          priority={prioridade}
        />
      </div>
      <div className={estilos.info}>
        <span className="etiqueta">{carta.colecao}</span>
        <h3>{carta.titulo}</h3>
        {aviso && <span className={estilos.aviso}>{aviso}</span>}
        <span className={estilos.preco}>{formatarPreco(carta.preco)}</span>
      </div>
    </Link>
  )
}
