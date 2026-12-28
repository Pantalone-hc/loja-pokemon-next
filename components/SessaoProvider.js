"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"

const SessaoContext = createContext({ usuario: null, carregando: true, atualizar: async () => {} })

export function SessaoProvider({ children }) {
  const [usuario, setUsuario] = useState(null)
  const [carregando, setCarregando] = useState(true)

  const atualizar = useCallback(async () => {
    try {
      const resposta = await fetch("/api/auth/sessao", { cache: "no-store" })
      const dados = await resposta.json()
      setUsuario(dados.usuario)
    } catch {
      setUsuario(null)
    } finally {
      setCarregando(false)
    }
  }, [])

  useEffect(() => {
    atualizar()
  }, [atualizar])

  return (
    <SessaoContext.Provider value={{ usuario, carregando, atualizar }}>
      {children}
    </SessaoContext.Provider>
  )
}

export const useSessao = () => useContext(SessaoContext)
