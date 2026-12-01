import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { useCategorias } from '../hooks/useCategorias'
import { useRopa } from '../hooks/useRopa'

export default function RopaPage() {
  const { data, loading, error, refetch, crear } = useRopa()
  const {
    data: categorias,
    loading: loadingCategorias,
    error: errorCategorias,
    refetch: refetchCategorias,
    crear: crearCategoria,
  } = useCategorias()
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async (datos) => {
    setEnviando(true)

    try {
      await crear(datos)
    } finally {
      setEnviando(false)
    }
  }

  const handleCrearCategoria = async (datos) => {
    setEnviando(true)

    try {
      await crearCategoria(datos)
    } finally {
      setEnviando(false)
    }
  }

  const opcionesCategoriaId = (categorias || []).map((categoria) => ({
    valor: categoria.id,
    etiqueta: categoria.nombre,
  }))

  return (
    <div>
      <Formulario
        titulo="Crear Categoría"
        campos={[{ campo: 'nombre', etiqueta: 'Nombre: ', tipo: 'text' }]}
        onSubmit={handleCrearCategoria}
        submitLabel="Crear Categoría"
        enviando={enviando}
      />

      <ListPage
        titulo="Categorías"
        items={categorias}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'nombre', etiqueta: 'Nombre: ' },
        ]}
        loading={loadingCategorias}
        error={errorCategorias}
        onRefetch={refetchCategorias}
      />

      <Formulario
        titulo="Crear Ropa"
        campos={[
          { campo: 'nombre', etiqueta: 'Nombre: ', tipo: 'text' },
          {
            campo: 'categoriaId',
            etiqueta: 'Categoría: ',
            tipo: 'select',
            opciones: opcionesCategoriaId,
          },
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
          { campo: 'categoria', etiqueta: 'Categoría: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
