import { useCallback, useEffect, useState } from 'react'
import servicios from '../services/api'

export function usePersonalRopaDesasignada() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refetch = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const response = await servicios.personalRopaDesasignada.listar()
      setData(response)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refetch()
  }, [refetch])

  const obtener = async (id) => {
    const response = await servicios.personalRopaDesasignada.obtener(id)
    return response
  }

  const crear = async (datos) => {
    const response = await servicios.personalRopaDesasignada.crear(datos)
    await refetch()
    return response
  }

  const actualizar = async (id, datos) => {
    const response = await servicios.personalRopaDesasignada.actualizar(id, datos)
    await refetch()
    return response
  }

  const eliminar = async (id) => {
    await servicios.personalRopaDesasignada.eliminar(id)
    await refetch()
  }

  return { data, loading, error, refetch, obtener, crear, actualizar, eliminar }
}
