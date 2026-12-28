import estilos from "./Footer.module.css"

export default function Footer({ titulo, instagram }) {
  return (
    <footer className={estilos.rodape}>
      <div className="container">
        <div className={estilos.colunas}>
          <div>
            <h4>{titulo}</h4>
            <p>Cartas avulsas, produtos selados e acessórios de Pokémon TCG.</p>
            <p>Envio para todo o Brasil pelos Correios.</p>
          </div>
          <div>
            <h4>Horário</h4>
            <p>Seg a sex: 10h às 19h</p>
            <p>Sábado: 10h às 16h</p>
          </div>
          <div>
            <h4>Redes</h4>
            <p>
              <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer">
                @{instagram}
              </a>
            </p>
          </div>
        </div>
        <small>
          © {new Date().getFullYear()} {titulo}. Pokémon e os nomes das cartas são marcas
          registradas de seus respectivos donos. Site feito com Next.js.
        </small>
      </div>
    </footer>
  )
}
