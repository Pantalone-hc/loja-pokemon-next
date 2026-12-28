import { useState } from "react"
import { ApolloProvider } from "@apollo/client/react"
import Layout from "@/components/Layout"
import { SessaoProvider } from "@/components/SessaoProvider"
import { criarApolloClient } from "@/lib/apollo-browser"
import "@/styles/global.css"

export default function App({ Component, pageProps }) {
  const [apolloClient] = useState(criarApolloClient)

  return (
    <ApolloProvider client={apolloClient}>
      <SessaoProvider>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </SessaoProvider>
    </ApolloProvider>
  )
}
