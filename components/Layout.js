import Header from "./Header"
import Footer from "./Footer"
import { site } from "@/lib/site"

export default function Layout({ children }) {
  return (
    <>
      <Header titulo={site.titulo} />
      <main style={{ minHeight: "60vh" }}>{children}</main>
      <Footer titulo={site.titulo} instagram={site.instagram} />
    </>
  )
}
