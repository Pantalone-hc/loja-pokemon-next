import ContatoForm from "./ContatoForm"
import pagina from "@/styles/Pagina.module.css"

export const metadata = {
  title: "Contato",
  description:
    "Entre em contato com a Toca do Treinador para dúvidas, encomendas ou venda da sua coleção de cartas Pokémon.",
  alternates: { canonical: "/contato" },
}

export default function ContatoPage() {
  return (
    <div className={`container ${pagina.media}`}>
      <h1>Fale com a gente</h1>
      <p className={pagina.intro}>
        Procurando uma carta que não está no site? Quer vender sua coleção? Manda uma mensagem que a
        gente responde rapidinho.
      </p>
      <ContatoForm />
    </div>
  )
}
