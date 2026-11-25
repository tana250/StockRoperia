import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useRopa } from '../hooks/useRopa'
import { useTiposRopa } from '../hooks/useTiposRopa'

export default function RopaPage() {
  const { data: dataRopa, error: errorRopa, refetch: refetchRopa, crear: crearRopa } = useRopa()
  const { data: dataTiposRopa,  error: errorTipoRopa, refetch: refetchTipoRopa, crear: crearTipoRopa } = useTiposRopa()
  const [enviando, setEnviando] = useState(false)

  const handleCrearTipoRopa = async (datos) => {
    setEnviando(true)

    try {
      await crearTipoRopa(datos)
    } finally {
      setEnviando(false)
    }
  }

  const handleCrearRopa = async (datos) => {
    setEnviando(true)

    try {
      await crearRopa(datos)
    } finally {
      setEnviando(false)
    }
  }

  const opcionesTipoId = (dataTiposRopa || []).map((tipo) => ({
    valor: tipo.id,
    etiqueta: tipo.tipo,
  }))

  return (
    <div>

      <Formulario
        titulo="Crear Tipo de Ropa"
        campos={[
          { campo: 'tipo', etiqueta: 'Tipo: ', tipo: 'text' },
        ]}
        onSubmit={handleCrearTipoRopa}
        submitLabel="Crear Tipo de Ropa"
        enviando={enviando}
      />

      <ListPage
        titulo="Tipos de Ropa"
        items={dataTiposRopa}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'tipo', etiqueta: 'Tipo: ' },
        ]}
        error={errorTipoRopa}
        onRefetch={refetchTipoRopa}
      />

      <Formulario
        titulo="Crear Ropa"
        campos={[
          { campo: 'nombre', etiqueta: 'Nombre: ', tipo: 'text' },
          { campo: 'tipoId', etiqueta: 'Tipo: ', tipo: 'select', opciones: opcionesTipoId },
        ]}
        onSubmit={handleCrearRopa}
        submitLabel="Crear Ropa"
        enviando={enviando}
      />

      <ListPage
        titulo="Ropa"
        items={dataRopa}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'nombre', etiqueta: 'Nombre: ' },
          { campo: 'tipo', etiqueta: 'Tipo: ' },
        ]}
        error={errorRopa}
        onRefetch={refetchRopa}
      />

    </div>
  )
}
