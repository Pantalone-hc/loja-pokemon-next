import Seo from "@/components/Seo"
import estilos from "@/styles/Sobre.module.css"

export default function Sobre() {
  return (
    <>
      <Seo
        title="A loja"
        description="Conheça a Toca do Treinador, loja de cartas Pokémon TCG com cartas avulsas e produtos selados."
        pathname="/sobre"
      />
      <div className={`container ${estilos.texto}`}>
        <h1>A loja</h1>
        <p>
          A Toca do Treinador começou como uma mesa numa feira de quadrinhos e hoje é uma lojinha
          física e online focada em Pokémon TCG. A ideia sempre foi a mesma: vender carta avulsa com
          preço honesto e descrição real do estado de cada uma.
        </p>
        <p>
          Toda sexta tem torneio casual na loja. Não precisa ser nenhum campeão, é só aparecer com
          seu deck.
        </p>

        <h2>Como classificamos as cartas</h2>
        <ul className={estilos.estados}>
          <li>
            <strong>NM</strong> quase nova, sem marcas visíveis
          </li>
          <li>
            <strong>LP</strong> pouco jogada, pequenos desgastes nas bordas
          </li>
          <li>
            <strong>MP</strong> moderadamente jogada, marcas visíveis mas sem dobras
          </li>
        </ul>

        <h2>Crie sua conta</h2>
        <p>
          Com uma conta você pode comentar nas cartas do catálogo, tirar dúvidas com outros
          treinadores e acompanhar tudo o que escreveu na página Minha conta.
        </p>
      </div>
    </>
  )
}
