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
  egresos: {
    listar: () => apiFetch('/egresos/'),
    obtener: (id) => apiFetch(`/egresos/${id}`),
    crear: (datos) => apiFetch('/egresos/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/egresos/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/egresos/${id}`, { method: 'DELETE' }),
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
  personalRopaInactiva: {
    listar: () => apiFetch('/personal-ropa-inactivas/'),
    obtener: (id) =>
      apiFetch(`/personal-ropa-inactivas/${id}`),
    crear: (datos) =>
      apiFetch('/personal-ropa-inactivas/', { method: 'POST', body: JSON.stringify(datos) }),
    actualizar: (id, datos) =>
      apiFetch(`/personal-ropa-inactivas/${id}`, { method: 'PATCH', body: JSON.stringify(datos) }),
    eliminar: (id) => apiFetch(`/personal-ropa-inactivas/${id}`, { method: 'DELETE' }),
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
}

export default servicios
