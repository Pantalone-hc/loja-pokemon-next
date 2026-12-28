import { createSchema, createYoga } from "graphql-yoga"
import { GraphQLError } from "graphql"
import { tokenDoCabecalho, verificarToken } from "@/lib/auth"
import { comentarioSchema, validar } from "@/lib/validacao"
import {
  buscarComentario,
  buscarUsuarioPorId,
  criarComentario,
  listarComentarios,
  removerComentario,
} from "@/lib/db"

const typeDefs = /* GraphQL */ `
  type Comentario {
    id: ID!
    slug: String!
    texto: String!
    autor: String!
    criadoEm: String!
    meu: Boolean!
  }

  type Query {
    comentarios(slug: String!): [Comentario!]!
  }

  type Mutation {
    adicionarComentario(slug: String!, texto: String!): Comentario!
    removerComentario(id: ID!): ID!
  }
`

function exigirLogin(usuario) {
  if (!usuario) {
    throw new GraphQLError("Você precisa estar logado.", {
      extensions: { code: "UNAUTHENTICATED", http: { status: 401 } },
    })
  }
}

const paraGraphQL = (comentario, usuario) => ({
  id: comentario.id,
  slug: comentario.slug,
  texto: comentario.texto,
  autor: comentario.autor,
  criadoEm: comentario.criadoEm,
  meu: !!usuario && comentario.usuarioId === usuario.id,
})

const resolvers = {
  Query: {
    comentarios: async (_, { slug }, { usuario }) => {
      const lista = await listarComentarios(slug)
      return lista.map(c => paraGraphQL(c, usuario))
    },
  },
  Mutation: {
    adicionarComentario: async (_, args, { usuario }) => {
      exigirLogin(usuario)

      const { ok, dados, erros } = validar(comentarioSchema, args)
      if (!ok) {
        throw new GraphQLError(Object.values(erros)[0], { extensions: { code: "BAD_USER_INPUT" } })
      }

      const comentario = await criarComentario({
        slug: dados.slug,
        texto: dados.texto,
        usuarioId: usuario.id,
        autor: usuario.nome,
      })
      return paraGraphQL(comentario, usuario)
    },

    removerComentario: async (_, { id }, { usuario }) => {
      exigirLogin(usuario)

      const comentario = await buscarComentario(id)
      if (!comentario) throw new GraphQLError("Comentário não encontrado.")
      if (comentario.usuarioId !== usuario.id) {
        throw new GraphQLError("Você só pode apagar seus próprios comentários.", {
          extensions: { code: "FORBIDDEN", http: { status: 403 } },
        })
      }

      await removerComentario(id)
      return id
    },
  },
}

const yoga = createYoga({
  schema: createSchema({ typeDefs, resolvers }),
  graphqlEndpoint: "/api/graphql",
  landingPage: false,
  logging: "warn",
  context: async ({ request }) => {
    const sessao = await verificarToken(tokenDoCabecalho(request.headers.get("cookie") ?? ""))
    const usuario = sessao ? await buscarUsuarioPorId(sessao.id) : null
    return { usuario }
  },
})

export const config = {
  api: { bodyParser: false },
}

export default yoga
