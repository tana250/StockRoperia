import { useState } from 'react'
import Formulario from '../components/Formulario'
import ListPage from '../components/ListPage'
import { usePersonalRopaActiva } from '../hooks/usePersonalRopaActiva'
import { usePersonal } from '../hooks/usePersonal'
import { usePersonalRopaDesasignada } from '../hooks/usePersonalRopaDesasignada'
import { useRopaVista } from '../hooks/useRopaVista'
import { useIngresosDisponibles } from '../hooks/useIngresosDisponibles'

export default function AsignacionRopaPage() {
  const { crear } = usePersonalRopaActiva()
  const { crear: crearRopaDesasignada } = usePersonalRopaDesasignada()
  const { data: personal } = usePersonal()
  const { data: ingresos } = useIngresosDisponibles()
  
  const [enviando, setEnviando] = useState(false)
  
  const { data, loading, error, refetch } = useRopaVista()
  
  const asignada = data?.asignada ?? []
  const noAsignada = data?.noAsignada ?? []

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
    etiqueta: `${ingreso.ropa} - ${ingreso.categoria} - vencimiento: ${ingreso.vencimiento} - disponible: ${ingreso.cantidadDisponible}`,
  }))

  const opcionesPersonalId = (personal || []).map((persona) => ({
    valor: persona.id,
    etiqueta: persona.nombre,
  }))

  const opcionesRopaActivaId = (asignada || []).map((ropaActiva) => ({
    valor: ropaActiva.id,
    etiqueta: `${ropaActiva.personal} - ${ropaActiva.ropa} - ${ropaActiva.categoria}`,
  }))

  const opcionesRopaNoAsignadaId = (noAsignada || []).map((ropaNoAsignada) => ({
    valor: ropaNoAsignada.id,
    etiqueta: `${ropaNoAsignada.numeroRopa} - ${ropaNoAsignada.ropa} - ${ropaNoAsignada.categoria}`,
  }))

  return (
    <div>
      <ListPage
        titulo="Personal Ropa Activa"
        items={asignada}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'personal', etiqueta: 'Personal: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
          { campo: 'categoria', etiqueta: 'Categoria: ' },
          { campo: 'numeroRopaId', etiqueta: 'Numero de Ropa: '},
          { campo: 'fecha', etiqueta: 'Fecha: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />

      <ListPage
        titulo="Personal Ropa Desasignada"
        items={noAsignada}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
          { campo: 'categoria', etiqueta: 'Categoria: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />

      <Formulario
        titulo="Crear Personal Ropa Activa"
        campos={[
          { campo: 'fecha', etiqueta: 'Fecha: ', tipo: 'date' },
          { campo: 'personalId', etiqueta: 'Personal: ', tipo: 'select', opciones: opcionesPersonalId },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso: ', tipo: 'select', opciones: opcionesIngresoRopaId },
          { campo: 'numeroRopaId', etiqueta: "Ropa No Asignada: ", tipo: 'select', opciones: opcionesRopaNoAsignadaId}
        ]}
        onSubmit={handleCrear}
        submitLabel="Crear Personal Ropa Activa"
        enviando={enviando}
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

    </div>
  )
}
