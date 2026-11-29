import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { usePersonalRopaActiva } from '../hooks/usePersonalRopaActiva'
import { useIngresos } from '../hooks/useIngresos'
import { usePersonal } from '../hooks/usePersonal'
import { usePersonalRopaDesasignada } from '../hooks/usePersonalRopaDesasignada'

export default function AsignacionRopaPage() {
  const { data, loading, error, refetch, crear } = usePersonalRopaActiva()
  const { data: ropaDesasignada, crear: crearRopaDesasignada } = usePersonalRopaDesasignada()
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

  const handleCrearRopaDesasignada = async (datos) => {
    setEnviando(true)

    try {
      await crearRopaDesasignada(datos)
    } finally {
      setEnviando(false)
    }
  }

  const opcionesIngresoRopaId = (ingresos || []).map((ingreso) => ({
    valor: ingreso.id,
    etiqueta: `${ingreso.ropa ?? ingreso.id}`,
  }))

  const opcionesPersonalId = (personal || []).map((persona) => ({
    valor: persona.id,
    etiqueta: persona.nombre,
  }))

  const opcionesRopaActivaId = (data || []).map((ropaActiva) => ({
    valor: ropaActiva.id,
    etiqueta: `${ropaActiva.ropa} - ${ropaActiva.personal}`,
  }))

  return (
    <div>
      <Formulario
        titulo="Crear Personal Ropa Activa"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha: ', tipo: 'date' },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso: ', tipo: 'select', opciones: opcionesIngresoRopaId },
          { campo: 'personalId', etiqueta: 'Personal: ', tipo: 'select', opciones: opcionesPersonalId },
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Personal Ropa Activa"
        enviando={enviando}
      />

      <ListPage
        titulo="Personal Ropa Activa"
        items={data}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
          { campo: 'personal', etiqueta: 'Personal: ' },
          { campo: 'numeroRopaId', etiqueta: 'Numero de Ropa: '},
          { campo: 'fecha', etiqueta: 'Fecha: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />

      <Formulario
        titulo="Crear Personal Ropa Desasignada"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha: ', tipo: 'date' },
          { campo: 'personalRopaActivaId', etiqueta: 'Ropa Activa:', tipo: 'select', opciones: opcionesRopaActivaId},
        ]}
        onSubmit={handleCrearRopaDesasignada}
        submitLabel="Crear Personal Ropa Desasignada"
        enviando={enviando}
      />

      <ListPage
        titulo="Personal Ropa Desasignada"
        items={ropaDesasignada}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
          { campo: 'numeroRopaId', etiqueta: 'Numero de Ropa: '},
          { campo: 'fecha', etiqueta: 'Fecha: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
