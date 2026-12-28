import Link from "next/link"
import Seo from "@/components/Seo"

export default function NaoEncontrada() {
  return (
    <>
      <Seo title="Página não encontrada" />
      <div className="container" style={{ paddingTop: 60, textAlign: "center" }}>
        <h1>Página não encontrada</h1>
        <p>Parece que essa carta fugiu da pokébola.</p>
        <Link href="/">Voltar para o início</Link>
      </div>
    </>
  )
}
