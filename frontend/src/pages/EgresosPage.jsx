import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useEgresos } from '../hooks/useEgresos'

export default function EgresosPage() {
  const { data, loading, error, refetch, crear } = useEgresos()
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async (datos) => {
    setEnviando(true)

    try {
      await crear(datos)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div>
      <Formulario
        titulo="Crear Egreso de Ropa"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso ID', tipo: 'number' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Egreso"
        enviando={enviando}
      />

      <ListPage
        titulo="Egresos de Ropa"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID' },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso ID' },
          { campo: 'fecha', etiqueta: 'Fecha' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
