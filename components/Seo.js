import Head from "next/head"
import { site } from "@/lib/site"

export default function Seo({ title, description, image, pathname = "" }) {
  const titulo = title ? `${title} | ${site.titulo}` : site.titulo
  const descricao = description || site.descricao
  const imagem = site.url + (image || site.imagem)
  const url = site.url + pathname

  return (
    <Head>
      <title>{titulo}</title>
      <meta name="description" content={descricao} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={titulo} />
      <meta property="og:description" content={descricao} />
      <meta property="og:image" content={imagem} />
      <meta property="og:url" content={url} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  )
}
