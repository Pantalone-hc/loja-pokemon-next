"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useSessao } from "./SessaoProvider"
import estilos from "./Header.module.css"

const LINKS = [
  { href: "/", texto: "Início" },
  { href: "/cartas", texto: "Catálogo" },
  { href: "/sobre", texto: "A loja" },
  { href: "/contato", texto: "Contato" },
]

export default function Header({ titulo }) {
  const [aberto, setAberto] = useState(false)
  const pathname = usePathname()
  const { usuario, carregando } = useSessao()

  const ativo = href => (href === "/" ? pathname === "/" : pathname?.startsWith(href))

  return (
    <header className={estilos.topo}>
      <div className={`container ${estilos.barra}`}>
        <Link href="/" className={estilos.logo}>
          <span aria-hidden="true" />
          {titulo}
        </Link>

        <button
          className={estilos.botaoMenu}
          onClick={() => setAberto(!aberto)}
          aria-expanded={aberto}
          aria-controls="menu-principal"
        >
          {aberto ? "Fechar" : "Menu"}
        </button>

        <nav id="menu-principal" className={`${estilos.menu} ${aberto ? estilos.aberto : ""}`}>
          {LINKS.map(link => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={ativo(link.href) ? "page" : undefined}
              onClick={() => setAberto(false)}
            >
              {link.texto}
            </Link>
          ))}

          {!carregando &&
            (usuario ? (
              <Link
                href="/minha-conta"
                className={estilos.conta}
                aria-current={ativo("/minha-conta") ? "page" : undefined}
                onClick={() => setAberto(false)}
              >
                Olá, {usuario.nome.split(" ")[0]}
              </Link>
            ) : (
              <Link href="/login" className={estilos.conta} onClick={() => setAberto(false)}>
                Entrar
              </Link>
            ))}
        </nav>
      </div>
    </header>
  )
}
