import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { usePersonalRopaActiva } from '../hooks/usePersonalRopaActiva'
import { useIngresos } from '../hooks/useIngresos'
import { usePersonal } from '../hooks/usePersonal'

export default function PersonalRopaActivaPage() {
  const { data, loading, error, refetch, crear } = usePersonalRopaActiva()
  const { data: ingresos } = useIngresos()
  const { data: personal } = usePersonal()
  const [enviando, setEnviando] = useState(false)

  const handleCrear = async (datos) => {
    setEnviando(true)

    try {
      await crear(datos)
    } finally {
      setEnviando(false)
    }
  }

  const opcionesIngresoRopaId = (ingresos || []).map((ingreso) => ({
    valor: ingreso.id,
    etiqueta: `Ingreso ${ingreso.numero ?? ingreso.id}`,
  }))

  const opcionesPersonalId = (personal || []).map((persona) => ({
    valor: persona.id,
    etiqueta: persona.nombre,
  }))

  return (
    <div>
      <Formulario
        titulo="Crear Personal Ropa Activa"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha', tipo: 'date' },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso', tipo: 'select', opciones: opcionesIngresoRopaId },
          { campo: 'personalId', etiqueta: 'Personal', tipo: 'select', opciones: opcionesPersonalId },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Personal Ropa Activa"
        enviando={enviando}
      />

      <ListPage
        titulo="Personal Ropa Activa"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID' },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso ID' },
          { campo: 'personalId', etiqueta: 'Personal ID' },
          { campo: 'fecha', etiqueta: 'Fecha' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
