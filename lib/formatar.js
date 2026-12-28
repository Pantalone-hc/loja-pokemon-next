export const formatarPreco = valor =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

export const formatarData = iso =>
  new Date(iso).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })

export const formatarDataHora = iso =>
  new Date(iso).toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    dateStyle: "short",
    timeStyle: "short",
  })
