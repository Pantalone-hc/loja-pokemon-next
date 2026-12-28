import Header from "@/components/Header"
import Footer from "@/components/Footer"
import { SessaoProvider } from "@/components/SessaoProvider"
import { site } from "@/lib/site"
import "@/styles/global.css"

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.titulo, template: `%s | ${site.titulo}` },
  description: site.descricao,
  icons: { icon: "/icone.png" },
  openGraph: { images: [site.imagem] },
}

export const viewport = { themeColor: "#1d2133" }

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <SessaoProvider>
          <Header titulo={site.titulo} />
          <main style={{ minHeight: "60vh" }}>{children}</main>
          <Footer titulo={site.titulo} instagram={site.instagram} />
        </SessaoProvider>
      </body>
    </html>
  )
}
