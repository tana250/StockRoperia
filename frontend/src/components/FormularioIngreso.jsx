import { useState } from 'react'

const ingresoVacio = { ropaId: '', cantidad: '', vencimiento: '', garantia: '' }

export default function FormularioIngreso({ ropas, proveedores, onSubmit, enviando }) {
  const [fecha, setFecha] = useState('')
  const [proveedorId, setProveedorId] = useState('')
  const [numeros, setNumeros] = useState([{ ...ingresoVacio }])

  const cambiarNumero = (index, campo, valor) => {
    setNumeros((actuales) =>
      actuales.map((item, i) => (i === index ? { ...item, [campo]: valor } : item)),
    )
  }

  const agregarNumero = () => {
    setNumeros((actuales) => [...actuales, { ...ingresoVacio }])
  }

  const quitarNumero = (index) => {
    setNumeros((actuales) => actuales.filter((_, i) => i !== index))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const numerosValidos = numeros
      .filter((item) => item.ropaId !== '' && item.cantidad !== '')
      .map((item) => ({
        ropaId: Number(item.ropaId),
        cantidad: Number(item.cantidad),
        vencimiento: item.vencimiento || null,
        garantia: item.garantia || null,
      }))

    onSubmit({
      fecha,
      proveedorId: Number(proveedorId),
      numeros: numerosValidos,
    })

    setFecha('')
    setProveedorId('')
    setNumeros([{ ...ingresoVacio }])
  }

  return (
    <form className="formulario" onSubmit={handleSubmit}>
      <h2>Crear Ingreso de Ropa</h2>

      <label className="formulario-campo">
        Fecha:
        <input
          type="date"
          value={fecha}
          onChange={(event) => setFecha(event.target.value)}
          required
        />
      </label>

      <label className="formulario-campo">
        Proveedor:
        <select
          value={proveedorId}
          onChange={(event) => setProveedorId(event.target.value)}
          required
        >
          <option value="">-- Seleccionar --</option>
          {(proveedores || []).map((proveedor) => (
            <option key={proveedor.id} value={proveedor.id}>
              {proveedor.nombre}
            </option>
          ))}
        </select>
      </label>

      <h3>Ropa ingresada</h3>

      {numeros.map((item, index) => (
        <div key={index} className="formulario-campo">
          <select
            value={item.ropaId}
            onChange={(event) => cambiarNumero(index, 'ropaId', event.target.value)}
            required
          >
            <option value="">-- Ropa --</option>
            {(ropas || []).map((ropa) => (
              <option key={ropa.id} value={ropa.id}>
                {ropa.id} - {ropa.nombre} - {ropa.categoria}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            placeholder="Cantidad"
            value={item.cantidad}
            onChange={(event) => cambiarNumero(index, 'cantidad', event.target.value)}
            required
          />

          <label>
            Vencimiento: 
            <input
              type="date"
              value={item.vencimiento}
              onChange={(event) => cambiarNumero(index, 'vencimiento', event.target.value)}
              aria-label="Vencimiento"
            />
          </label>

          <label>
            Garantía: 
            <input
              type="date"
              value={item.garantia}
              onChange={(event) => cambiarNumero(index, 'garantia', event.target.value)}
              aria-label="Garantía"
            />
          </label>

          <button
            type="button"
            onClick={() => quitarNumero(index)}
            disabled={numeros.length === 1}
          >
            Quitar
          </button>
        </div>
      ))}

      <button type="button" onClick={agregarNumero}>
        Agregar ropa
      </button>

      <button type="submit" disabled={enviando}>
        Crear Ingreso
      </button>
    </form>
  )
}
