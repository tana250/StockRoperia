import ListPage from '../components/ListPage'
import { useRopaVista } from '../hooks/useRopaVista'

export default function RopaVistaPage() {
  const { data, loading, error, refetch } = useRopaVista()

  const asignada = data?.asignada ?? []
  const noAsignada = data?.noAsignada ?? []

  return (
    <div>
      <ListPage
        titulo="Ropa asignada"
        items={asignada}
        fields={[
          { campo: 'id', etiqueta: 'ID: ' },
          { campo: 'numeroRopaId', etiqueta: 'Numero de Ropa: ' },
          { campo: 'personalId', etiqueta: 'Personal: ' },
          { campo: 'fecha', etiqueta: 'Fecha: ' },
          { campo: 'personal', etiqueta: 'Personal: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />

      <ListPage
        titulo="Ropa disponible (no asignada)"
        items={noAsignada}
        fields={[
          { campo: 'id', etiqueta: 'Numero de Ropa: ' },
          { campo: 'ingresoRopaId', etiqueta: 'Ingreso: ' },
          { campo: 'ropa', etiqueta: 'Ropa: ' },
        ]}
        loading={loading}
        error={error}
        onRefetch={refetch}
      />
    </div>
  )
}
