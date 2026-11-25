import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useProveedores } from '../hooks/useProveedores'

export default function ProveedoresPage() {
  const { data, loading, error, refetch, crear } = useProveedores()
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
        titulo="Crear Proveedor"
        campos={[
          { campo: 'nombre', etiqueta: 'Nombre', tipo: 'text' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Proveedor"
        enviando={enviando}
      />

      <ListPage
        titulo="Proveedores"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID' },
          { campo: 'nombre', etiqueta: 'Nombre' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
