export default function EntityCard({ item, fields }) {
  if (!item) {
    return null
  }

  return (
    <div className="tarjeta-entidad">
      {fields.map((campo) => (
        <div key={campo.campo} className="tarjeta-campo">
          <span className="tarjeta-etiqueta">{campo.etiqueta}</span>
          <span className="tarjeta-valor">{item[campo.campo] ?? '—'}</span>
        </div>
      ))}
    </div>
  )
}
