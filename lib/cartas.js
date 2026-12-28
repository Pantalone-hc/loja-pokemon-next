import { ApolloClient, HttpLink, InMemoryCache, gql } from "@apollo/client"
import { marked } from "marked"
import cartasLocais from "@/data/cartas.json"

const STRAPI_URL = process.env.STRAPI_URL?.replace(/\/$/, "")

const NO_BUILD = process.env.NEXT_PHASE === "phase-production-build"
const PODE_USAR_LOCAL = NO_BUILD || process.env.NODE_ENV !== "production"

const TEMPO_LIMITE_MS = NO_BUILD ? 20000 : 5000

const fetchComLimite = (url, opcoes) =>
  fetch(url, { ...opcoes, signal: AbortSignal.timeout(TEMPO_LIMITE_MS) })

const CAMPOS = gql`
  fragment CamposCarta on Carta {
    documentId
    titulo
    slug
    dataAtualizacao
    preco
    colecao
    tipo
    estado
    estoque
    imagem
    descricao
  }
`

const QUERY_CARTAS = gql`
  ${CAMPOS}
  query Cartas {
    cartas(sort: ["dataAtualizacao:desc"], pagination: { limit: 100 }) {
      ...CamposCarta
    }
  }
`

const QUERY_CARTA = gql`
  ${CAMPOS}
  query Carta($slug: String!) {
    cartas(filters: { slug: { eq: $slug } }) {
      ...CamposCarta
      conteudo
    }
  }
`

let client
function strapiClient() {
  if (!client) {
    client = new ApolloClient({
      link: new HttpLink({ uri: `${STRAPI_URL}/graphql`, fetch: fetchComLimite }),
      cache: new InMemoryCache(),
      defaultOptions: { query: { fetchPolicy: "no-cache" } },
    })
  }
  return client
}

function normalizar(carta) {
  const [ano, mes, dia] = carta.dataAtualizacao.split("-")
  return {
    slug: carta.slug,
    titulo: carta.titulo,
    dataISO: carta.dataAtualizacao,
    data: `${dia}/${mes}/${ano}`,
    preco: Number(carta.preco),
    colecao: carta.colecao,
    tipo: carta.tipo ?? "",
    estado: carta.estado ?? "",
    estoque: carta.estoque ?? 0,
    imagem: carta.imagem,
    descricao: carta.descricao,
    ...(carta.conteudo !== undefined && { html: marked.parse(carta.conteudo ?? "") }),
  }
}

export async function getCartas({ usarLocal = PODE_USAR_LOCAL } = {}) {
  if (STRAPI_URL) {
    try {
      const { data } = await strapiClient().query({ query: QUERY_CARTAS })
      return { cartas: data.cartas.map(normalizar), fonte: "strapi" }
    } catch (erro) {
      if (!usarLocal) throw erro
      console.warn("[strapi] falha ao buscar cartas, usando dados locais:", erro.message)
    }
  }
  const cartas = cartasLocais.map(({ conteudo, ...resto }) => normalizar(resto))
  return { cartas, fonte: "local" }
}

export async function getCarta(slug) {
  if (STRAPI_URL) {
    try {
      const { data } = await strapiClient().query({ query: QUERY_CARTA, variables: { slug } })
      const [carta] = data.cartas
      return { carta: carta ? normalizar(carta) : null, fonte: "strapi" }
    } catch (erro) {
      if (!PODE_USAR_LOCAL) throw erro
      console.warn("[strapi] falha ao buscar carta, usando dados locais:", erro.message)
    }
  }
  const carta = cartasLocais.find(c => c.slug === slug)
  return { carta: carta ? normalizar(carta) : null, fonte: "local" }
}
