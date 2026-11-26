import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { usePersonal } from '../hooks/usePersonal'

export default function PersonalPage() {
  const { data, loading, error, refetch, crear } = usePersonal()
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
        titulo="Crear Personal"
        campos={[
          { campo: 'nombre', etiqueta: 'Nombre: ', tipo: 'text' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Personal"
        enviando={enviando}
      />

      <ListPage
        titulo="Personal"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'nombre', etiqueta: 'Nombre: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
