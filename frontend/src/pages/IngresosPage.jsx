import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useIngresos } from '../hooks/useIngresos'
import { useProveedores } from '../hooks/useProveedores'
import { useRopa } from '../hooks/useRopa'

export default function IngresosPage() {
  const { data, loading, error, refetch, crear } = useIngresos()
  const { data: ropas } = useRopa()
  const { data: proveedores } = useProveedores()
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async (datos) => {
    setEnviando(true)

    try {
      await crear(datos)
    } finally {
      setEnviando(false)
    }
  }

  const opcionesRopaId = (ropas || []).map((ropa) => ({
    valor: ropa.id,
    etiqueta: ropa.nombre,
  }))

  const opcionesProveedorId = (proveedores || []).map((proveedor) => ({
    valor: proveedor.id,
    etiqueta: proveedor.nombre,
  }))

  return (
    <div>
      <Formulario
        titulo="Crear Ingreso de Ropa"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
          { campo: 'ropaId', etiqueta: 'Ropa', tipo: 'select', opciones: opcionesRopaId },
          { campo: 'proveedorId', etiqueta: 'Proveedor', tipo: 'select', opciones: opcionesProveedorId },
          { campo: 'numero', etiqueta: 'Número', tipo: 'number' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Ingreso"
        enviando={enviando}
      />

      <ListPage
        titulo="Ingresos de Ropa"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID' },
          { campo: 'fecha', etiqueta: 'Fecha' },
          { campo: 'ropaId', etiqueta: 'Ropa ID' },
          { campo: 'proveedorId', etiqueta: 'Proveedor ID' },
          { campo: 'numero', etiqueta: 'Número' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
