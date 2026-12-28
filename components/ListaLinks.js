import Link from "next/link"
import estilos from "./ListaLinks.module.css"

export default function ListaLinks({ itens }) {
  return (
    <ul className={estilos.lista}>
      {itens.map(item => (
        <li key={item.slug}>
          <Link href={`/cartas/${item.slug}`}>
            <span className={estilos.titulo}>{item.titulo}</span>
            <time dateTime={item.dataISO}>atualizado em {item.data}</time>
          </Link>
        </li>
      ))}
    </ul>
  )
}
