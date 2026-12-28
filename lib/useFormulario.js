import { useState } from "react"
import { validar } from "./validacao"

export function useFormulario(schema, valoresIniciais) {
  const [valores, setValores] = useState(valoresIniciais)
  const [erros, setErros] = useState({})

  const onChange = e => {
    const { name, value } = e.target
    setValores(v => ({ ...v, [name]: value }))
    if (erros[name]) setErros(atual => ({ ...atual, [name]: undefined }))
  }

  const onBlur = e => {
    const { name } = e.target
    if (!valores[name]) return
    const resultado = validar(schema, valores)
    setErros(atual => ({ ...atual, [name]: resultado.erros[name] }))
  }

  const validarTudo = () => {
    const resultado = validar(schema, valores)
    setErros(resultado.erros)
    return resultado.ok ? resultado.dados : null
  }

  const campo = nome => ({
    id: nome,
    name: nome,
    value: valores[nome],
    onChange,
    onBlur,
    "aria-invalid": erros[nome] ? true : undefined,
    "aria-describedby": erros[nome] ? `${nome}-erro` : undefined,
  })

  const limpar = () => {
    setValores(valoresIniciais)
    setErros({})
  }

  return { valores, erros, setErros, campo, validarTudo, limpar }
}
