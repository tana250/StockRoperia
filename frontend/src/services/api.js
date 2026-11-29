const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

async function apiFetch(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.error || `Error ${response.status}`)
  }

  return data
}

const servicios = {
  tiposRopa: {
    listar: () => apiFetch('/tipos-ropa/'),
    obtener: (id) => apiFetch(`/tipos-ropa/${id}`),
    crear: (datos) => apiFetch('/tipos-ropa/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/tipos-ropa/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/tipos-ropa/${id}`, { method: 'DELETE' }),
  },
  ropa: {
    listar: () => apiFetch('/ropa/'),
    obtener: (id) => apiFetch(`/ropa/${id}`),
    crear: (datos) => apiFetch('/ropa/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/ropa/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/ropa/${id}`, { method: 'DELETE' }),
  },
  tiposRopaAsignados: {
    listar: () => apiFetch('/tipos-ropa-asignados/'),
    obtener: (id) => apiFetch(`/tiposRopaAsignados/${id}`),
    crear: (datos) =>
      apiFetch('/tipos-ropa-asignados/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/tipos-ropa-asignados/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/tipos-ropa-asignados/${id}`, { method: 'DELETE' }),
  },
  ingresos: {
    listar: () => apiFetch('/ingresos/'),
    obtener: (id) => apiFetch(`/ingresos/${id}`),
    crear: (datos) => apiFetch('/ingresos/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/ingresos/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/ingresos/${id}`, { method: 'DELETE' }),
  },
  personalRopaActiva: {
    listar: () => apiFetch('/personal-ropa-activas/'),
    obtener: (id) => apiFetch(`/personal-ropa-activas/${id}`),
    crear: (datos) =>
      apiFetch('/personal-ropa-activas/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/personal-ropa-activas/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/personal-ropa-activas/${id}`, { method: 'DELETE' }),
  },
  personal: {
    listar: () => apiFetch('/personal/'),
    obtener: (id) => apiFetch(`/personal/${id}`),
    crear: (datos) => apiFetch('/personal/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/personal/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/personal/${id}`, { method: 'DELETE' }),
  },
  proveedores: {
    listar: () => apiFetch('/proveedores/'),
    obtener: (id) => apiFetch(`/proveedores/${id}`),
    crear: (datos) => apiFetch('/proveedores/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/proveedores/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/proveedores/${id}`, { method: 'DELETE' }),
  },
  personalRopaDesasignada: {
    listar: () => apiFetch('/personal-ropa-desasignadas/'),
    obtener: (id) => apiFetch(`/personal-ropa-desasignadas/${id}`),
    crear: (datos) =>
      apiFetch('/personal-ropa-desasignadas/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/personal-ropa-desasignadas/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/personal-ropa-desasignadas/${id}`, { method: 'DELETE' }),
  },
  ropaDescontinuada: {
    listar: () => apiFetch('/ropa-descontinuadas/'),
    obtener: (id) => apiFetch(`/ropa-descontinuadas/${id}`),
    crear: (datos) => apiFetch('/ropa-descontinuadas/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/ropa-descontinuadas/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/ropa-descontinuadas/${id}`, { method: 'DELETE' }),
  },
  ropaVista: {
    listar: (tipo) => apiFetch(tipo ? `/ropa-vistas/?tipo=${tipo}` : '/ropa-vistas/'),
  },
}

export default servicios
