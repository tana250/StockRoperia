import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useRopa } from '../hooks/useRopa'
import { useTiposRopa } from '../hooks/useTiposRopa'
import { useTiposRopaAsignados } from '../hooks/useTiposRopaAsignados'

export default function RopaPage() {
  const { data, loading, error, refetch, crear } = useRopa()
  const { data: tipos , loading: loadingTipoRopa, error: errorTipoRopa, refetch : refetchTiposRopa, crear: crearTipoRopa} = useTiposRopa()
  const { data: asignados, loading: loadingAsignados, error: errorAsignados, refetch: refetchAsignados, crear: crearAsignado } = useTiposRopaAsignados()
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async (datos) => {
    setEnviando(true)

    try {
      await crear(datos)
    } finally {
      setEnviando(false)
    }
  }

  const handleCrearTipoRopa = async (datos) => {
    setEnviando(true)

    try {
      await crearTipoRopa(datos)
    } finally {
      setEnviando(false)
    }
  }

  const handleCrearAsignacion = async (datos) => {
    setEnviando(true)

    try {
      await crearAsignado(datos)
    } finally {
      setEnviando(false)
    }
  }

  const opcionesTipoRopaId = (tipos || []).map((tipo) => ({
    valor: tipo.id,
    etiqueta: tipo.tipo,
  }))

  const opcionesRopaId = (data || []).map((ropa) => ({
    valor: ropa.id,
    etiqueta: ropa.nombre,
  }))

  return (
    <div>
      <Formulario 
        titulo="Crear Tipo Ropa"
        campos={[ 
          {campo: 'tipo', etiqueta: 'Tipo: ', tipo: 'text'}
        ]}
        onSubmit={handleCrearTipoRopa}
        submitLabel="Crear tipo Ropa"
        enviando={enviando}
      />

      <ListPage
        titulo="Tipo Ropa"
        items={tipos}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'tipo', etiqueta: 'Tipo: ' },
        ]}
        loading={loadingTipoRopa}
        error={errorTipoRopa}
        onRefetch={refetchTiposRopa}
      />
      

      <Formulario
        titulo="Crear Ropa"
        campos={[
          { campo: 'nombre', etiqueta: 'Nombre: ', tipo: 'text' },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Ropa"
        enviando={enviando}
      />

      <ListPage
        titulo="Ropa"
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
        titulo="Asignar Tipo de Ropa"
        campos={[
          { campo: 'tipoRopaId', etiqueta: 'Tipo: ', tipo: 'select', opciones: opcionesTipoRopaId },
          { campo: 'ropaId', etiqueta: 'Ropa: ', tipo: 'select', opciones: opcionesRopaId },
        ]}
        onSubmit={handleCrearAsignacion}
        submitLabel="Asignar Tipo"
        enviando={enviando}
      />

      <ListPage
        titulo="Tipos de Ropa Asignados"
        items={asignados}
        fields={[
          { campo: 'id', etiqueta: 'ID' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
          { campo: 'tipo', etiqueta: 'Tipo: ' },
        ]}
        loading={loadingAsignados}
        error={errorAsignados}
        onRefetch={refetchAsignados}
      />
    </div>
  )
}
