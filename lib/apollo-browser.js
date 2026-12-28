import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client"

export function criarApolloClient() {
  return new ApolloClient({
    ssrMode: typeof window === "undefined",
    link: new HttpLink({ uri: "/api/graphql", credentials: "same-origin" }),
    cache: new InMemoryCache(),
  })
}
