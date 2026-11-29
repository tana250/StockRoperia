import { useCallback, useEffect, useState } from 'react'
import servicios from '../services/api'

export function useRopaVista() {
  const [data, setData] = useState({ asignada: [], noAsignada: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refetch = useCallback(async (tipo) => {
    setLoading(true)
    setError(null)

    try {
      const response = await servicios.ropaVista.listar(tipo)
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

  return { data, loading, error, refetch }
}
