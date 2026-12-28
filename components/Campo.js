import estilos from "@/styles/Formulario.module.css"

export default function Campo({ id, rotulo, erro, dica, inteiro = false, children }) {
  return (
    <div className={`${estilos.campo} ${inteiro ? estilos.inteiro : ""}`}>
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {dica && !erro && <span className={estilos.dica}>{dica}</span>}
      {erro && (
        <span id={`${id}-erro`} className={estilos.erro} role="alert">
          {erro}
        </span>
      )}
    </div>
  )
}
