import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useIngresos } from '../hooks/useIngresos'
import { useProveedores } from '../hooks/useProveedores'
import { useRopa } from '../hooks/useRopa'

export default function IngresosProveedoresPage() {
  const { data, loading, error, refetch, crear } = useProveedores()
  const [enviando, setEnviando] = useState(false)

  const { data: ingresos, loading: loadingIngresos, error: errorIngresos, refetch: refetchIngresos, crear: crearIngreso } = useIngresos()
    const { data: ropas } = useRopa()
  
    const handleCrearIngreso = async (datos) => {
      setEnviando(true)
  
      try {
        await crearIngreso(datos)
      } finally {
        setEnviando(false)
      }
    }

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

  const opcionesProveedorId = (data || []).map((proveedor) => ({
    valor: proveedor.id,
    etiqueta: proveedor.nombre,
  }))

  return (
    <div>
      <Formulario
        titulo="Crear Proveedor"
        campos={[
          { campo: 'nombre', etiqueta: 'Nombre: ', tipo: 'text' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Proveedor"
        enviando={enviando}
      />

      <ListPage
        titulo="Proveedores"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'nombre', etiqueta: 'Nombre: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />

      <Formulario
        titulo="Crear Ingreso de Ropa"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha: ', tipo: 'date' },
          { campo: 'ropaId', etiqueta: 'Ropa: ', tipo: 'select', opciones: opcionesRopaId },
          { campo: 'proveedorId', etiqueta: 'Proveedor: ', tipo: 'select', opciones: opcionesProveedorId },
          { campo: 'cantidad', etiqueta: 'Cantidad: ', tipo: 'number' },
        ]}
        onSubmit={handleCrearIngreso}
        submitLabel="Crear Ingreso"
        enviando={enviando}
      />

      <ListPage
        titulo="Ingresos de Ropa"
        items={ingresos}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'fecha', etiqueta: 'Fecha: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
          { campo: 'proveedor', etiqueta: 'Proveedor: ' },
          { campo: 'cantidad', etiqueta: 'Cantidad: ' },
        ]}
        loading={loadingIngresos}
        error={errorIngresos}
        onRefetch={refetchIngresos}
      />
    </div>
  )
}
