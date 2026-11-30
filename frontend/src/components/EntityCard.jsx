export default function EntityCard({ item, fields }) {
  if (!item) {
    return null
  }

  const renderValor = (campo) => {
    const valor = item[campo.campo]

    if (campo.lista || Array.isArray(valor)) {
      const lista = Array.isArray(valor) ? valor : []

      if (lista.length === 0) {
        return '—'
      }

      return lista
        .map((elemento) => {
          if (elemento && typeof elemento === 'object') {
            return elemento[campo.campoItem || 'nombre'] ?? elemento.tipo ?? elemento.id
          }

          return elemento
        })
        .join(', ')
    }

    return valor ?? '—'
  }

  return (
    <div className="tarjeta-entidad">
      {fields.map((campo) => (
        <div key={campo.campo} className="tarjeta-campo">
          <span className="tarjeta-etiqueta">{campo.etiqueta}</span>
          <span className="tarjeta-valor">{renderValor(campo)}</span>
        </div>
      ))}
    </div>
  )
}
