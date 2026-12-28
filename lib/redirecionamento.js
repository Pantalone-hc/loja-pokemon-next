export function destinoSeguro(valor, padrao = "/minha-conta") {
  if (typeof valor !== "string") return padrao
  if (!valor.startsWith("/") || valor.startsWith("//") || valor.startsWith("/\\")) return padrao
  return valor
}
