import { useState } from 'react'

export default function Formulario({ titulo, campos, onSubmit, submitLabel, enviando }) {
  const [datos, setDatos] = useState({})

  const handleChange = (campo) => (event) => {
    setDatos({ ...datos, [campo.campo]: event.target.value })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    onSubmit(datos)

    setDatos({})
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>{titulo}</h2>

      {campos.map((campo) => {
        if (campo.tipo === 'select') {
          return (
            <label key={campo.campo} className="formulario-campo">
              {campo.etiqueta}
              <select
                value={datos[campo.campo] ?? ''}
                onChange={handleChange(campo)}
              >
                <option value="">-- Seleccionar --</option>
                {(campo.opciones || []).map((opcion) => (
                  <option key={opcion.valor} value={String(opcion.valor)}>
                    {opcion.etiqueta}
                  </option>
                ))}
              </select>
            </label>
          )
        }

        return (
          <label key={campo.campo} className="formulario-campo">
            {campo.etiqueta}
            <input
              type={campo.tipo || 'text'}
              value={datos[campo.campo] ?? ''}
              onChange={handleChange(campo)}
            />
          </label>
        )
      })}

      <button type="submit" disabled={enviando}>{submitLabel}</button>
    </form>
  )
}
