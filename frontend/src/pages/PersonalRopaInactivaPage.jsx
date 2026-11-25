import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { usePersonalRopaInactiva } from '../hooks/usePersonalRopaInactiva'

export default function PersonalRopaInactivaPage() {
  const { data, loading, error, refetch, crear } = usePersonalRopaInactiva()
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
        titulo="Crear Personal Ropa Inactiva"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
          { campo: 'personalRopaActivaId', etiqueta: 'Personal Ropa Activa ID', tipo: 'number' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Personal Ropa Inactiva"
        enviando={enviando}
      />

      <ListPage
        titulo="Personal Ropa Inactiva"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID' },
          { campo: 'personalRopaActivaId', etiqueta: 'Personal Ropa Activa ID' },
          { campo: 'fecha', etiqueta: 'Fecha' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
