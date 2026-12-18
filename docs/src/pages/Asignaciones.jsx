import { useMemo, useState } from 'react'
import { api } from '../services/api'
import { useResource } from '../hooks/useApi'
import { Panel, Field, Empty, Loading, ErrorBox, Badge, formatDate, daysUntil } from '../components/Ui'
import { useExplain } from '../components/Explain'

export default function Asignaciones() {
  const { explain } = useExplain()
  const vista = useResource(() => api.ropaVista.listar(), [])
  const personal = useResource(() => api.personal.listar(), [])
  const disponibles = useResource(() => api.ingresosDisponibles.listar(), [])
  const ropas = useResource(() => api.ropa.listar(), [])
  const ropasPropiasRes = useResource(() => api.personalRopaPropia.listar(), [])
  const bajasRopaPropiaRes = useResource(() => api.personalRopaPropiaDesasignada.listar(), [])

  const [modalMsg, setModalMsg] = useState(null)

  // listado / modal de personal
  const [buscarPersonal, setBuscarPersonal] = useState('')
  const [buscarLegajo, setBuscarLegajo] = useState('')
  const [filtroPersonal, setFiltroPersonal] = useState('todos')
  const [personaModal, setPersonaModal] = useState(null)
  const [modalModo, setModalModo] = useState('ingreso') // ingreso | numero | propia
  const [modalIngresoRopaId, setModalIngresoRopaId] = useState('')
  const [modalNumeroRopaId, setModalNumeroRopaId] = useState('')
  const [modalRopaPropiaId, setModalRopaPropiaId] = useState('')
  const [modalFecha, setModalFecha] = useState(() => new Date().toISOString().slice(0, 10))
  const [modalRopa, setModalRopa] = useState('')
  const [modalCategoria, setModalCategoria] = useState('')

  // filtros asignadas
  const [fPersona, setFPersona] = useState('')
  const [fLegajo, setFLegajo] = useState('')
  const [fRopa, setFRopa] = useState('')
  const [fCategoria, setFCategoria] = useState('')
  const [fVenc, setFVenc] = useState('todos')

  const asignadasEmpresa = useMemo(() => vista.data?.asignada || [], [vista.data])
  const noAsignadas = useMemo(() => vista.data?.noAsignada || [], [vista.data])

  const idsRopaPropiaDesasignada = useMemo(
    () => new Set((bajasRopaPropiaRes.data || []).map((b) => b.personalRopaPropiaId)),
    [bajasRopaPropiaRes.data],
  )
  const ropasPropiasActivas = useMemo(
    () => (ropasPropiasRes.data || []).filter((r) => !idsRopaPropiaDesasignada.has(r.id)),
    [ropasPropiasRes.data, idsRopaPropiaDesasignada],
  )

  const asignadas = useMemo(() => [
    ...asignadasEmpresa.map((a) => ({ ...a, origen: 'empresa', uid: `empresa-${a.id}` })),
    ...ropasPropiasActivas.map((r) => ({ ...r, origen: 'propia', uid: `propia-${r.id}` })),
  ], [asignadasEmpresa, ropasPropiasActivas])

  const asignacionesPorPersona = useMemo(() => {
    const mapa = new Map()
    asignadas.forEach((a) => {
      const lista = mapa.get(a.personalId) || []
      lista.push(a)
      mapa.set(a.personalId, lista)
    })
    return mapa
  }, [asignadas])

  const legajoPorPersonal = useMemo(() => {
    const mapa = new Map()
    ;(personal.data || []).forEach((p) => mapa.set(p.id, p.legajo))
    return mapa
  }, [personal.data])

  const personalListado = useMemo(() => {
    let lista = (personal.data || []).map((p) => ({
      ...p,
      asignaciones: asignacionesPorPersona.get(p.id) || [],
    }))
    const busqueda = buscarPersonal.trim().toLowerCase()
    if (busqueda) lista = lista.filter((p) => `${p.nombre || ''} ${p.apellido || ''}`.toLowerCase().includes(busqueda))
    const legajo = buscarLegajo.trim()
    if (legajo) lista = lista.filter((p) => String(p.legajo ?? '').includes(legajo))
    if (filtroPersonal === 'sin-asignaciones') lista = lista.filter((p) => p.asignaciones.length === 0)
    return lista
  }, [personal.data, asignacionesPorPersona, buscarPersonal, buscarLegajo, filtroPersonal])

  const categoriasDisponibles = useMemo(() => (
    [...new Set([...(disponibles.data || []), ...noAsignadas, ...(ropas.data || [])].map((i) => i.categoria).filter(Boolean))].sort()
  ), [disponibles.data, noAsignadas, ropas.data])

  const modalDisponibles = useMemo(() => {
    let lista = disponibles.data || []
    const busqueda = modalRopa.trim().toLowerCase()
    if (busqueda) lista = lista.filter((i) => (i.ropa || '').toLowerCase().includes(busqueda))
    if (modalCategoria) lista = lista.filter((i) => i.categoria === modalCategoria)
    return lista
  }, [disponibles.data, modalRopa, modalCategoria])

  const modalNumeros = useMemo(() => {
    let lista = noAsignadas
    const busqueda = modalRopa.trim().toLowerCase()
    if (busqueda) lista = lista.filter((n) => (n.ropa || '').toLowerCase().includes(busqueda))
    if (modalCategoria) lista = lista.filter((n) => n.categoria === modalCategoria)
    return lista
  }, [noAsignadas, modalRopa, modalCategoria])

  const modalRopasPropias = useMemo(() => {
    let lista = ropas.data || []
    const busqueda = modalRopa.trim().toLowerCase()
    if (busqueda) lista = lista.filter((r) => (r.nombre || '').toLowerCase().includes(busqueda))
    if (modalCategoria) lista = lista.filter((r) => r.categoria === modalCategoria)
    return lista
  }, [ropas.data, modalRopa, modalCategoria])

  const asignacionesPersona = useMemo(
    () => (personaModal ? asignacionesPorPersona.get(personaModal.id) || [] : []),
    [personaModal, asignacionesPorPersona],
  )

  const categorias = useMemo(() => [...new Set(asignadas.map((a) => a.categoria).filter(Boolean))].sort(), [asignadas])

  const asignadasFiltradas = useMemo(() => {
    const legajo = fLegajo.trim()
    return asignadas.filter((a) => {
      if (fPersona && String(a.personalId) !== fPersona && !(a.personal || '').toLowerCase().includes(fPersona.toLowerCase())) return false
      if (legajo && !String(legajoPorPersonal.get(a.personalId) ?? '').includes(legajo)) return false
      if (fRopa && !(a.ropa || '').toLowerCase().includes(fRopa.toLowerCase())) return false
      if (fCategoria && a.categoria !== fCategoria) return false
      if (fVenc !== 'todos') {
        const d = daysUntil(a.vencimiento)
        if (fVenc === 'vencidas' && !(d !== null && d < 0)) return false
        if (fVenc === 'por-vencer' && !(d !== null && d >= 0 && d <= 30)) return false
        if (fVenc === 'sin-vencimiento' && a.vencimiento) return false
      }
      return true
    })
  }, [asignadas, legajoPorPersonal, fPersona, fLegajo, fRopa, fCategoria, fVenc])

  const abrirPersona = (p) => {
    setPersonaModal(p)
    setModalModo('ingreso')
    setModalIngresoRopaId('')
    setModalNumeroRopaId('')
    setModalRopaPropiaId('')
    setModalFecha(new Date().toISOString().slice(0, 10))
    setModalRopa('')
    setModalCategoria('')
    setModalMsg(null)
  }

  const cerrarPersona = () => { setPersonaModal(null); setModalMsg(null) }

  const onAsignarModal = (e) => {
    e.preventDefault()
    explain('Asignar prenda')
    if (modalModo === 'propia') {
      setModalMsg('Modo presentación: registraría una prenda propia del personal (no consume stock del cuartel).')
      return
    }
    setModalMsg(modalModo === 'ingreso'
      ? 'Modo presentación: asignaría stock disponible a la persona y reduciría la cantidad disponible del ingreso.'
      : 'Modo presentación: re-asignaría un número de ropa existente (devuelto) a la persona, sin consumir stock nuevo.')
  }

  const onDesasignar = () => { explain('Desasignar'); setModalMsg('Modo presentación: registraría la devolución y dejaría el número disponible para re-asignar (si corresponde).') }
  const onDiscontinuar = () => { explain('Descontinuar'); }

  const loading = vista.loading || personal.loading || disponibles.loading || ropas.loading || ropasPropiasRes.loading
  const error = vista.error || personal.error || disponibles.error || ropas.error || ropasPropiasRes.error

  return (
    <div className="page-grid">
      <ErrorBox error={error} />
      <div className="stats-grid">
        <div className="stat-card ok"><div className="stat-label">Asignadas activas</div><div className="stat-value">{loading ? '…' : asignadas.length}</div><div className="stat-detail">Prendas de empresa y propias en uso</div></div>
        <div className="stat-card"><div className="stat-label">Números sin asignar</div><div className="stat-value">{loading ? '…' : noAsignadas.length}</div><div className="stat-detail">Disponibles para entrega</div></div>
        <div className="stat-card warn"><div className="stat-label">Personal sin asignaciones</div><div className="stat-value">{loading ? '…' : (personal.data || []).filter((p) => !(asignacionesPorPersona.get(p.id) || []).length).length}</div><div className="stat-detail">Sin prendas activas</div></div>
        <div className="stat-card"><div className="stat-label">Stock disponible (ítems)</div><div className="stat-value">{loading ? '…' : (disponibles.data || []).length}</div><div className="stat-detail">Ingresos con disponibilidad</div></div>
      </div>

      <Panel
        title="Personal y asignaciones"
        subtitle="Buscá personal, revisá sus asignaciones activas y asigná ropa nueva (desde ingreso), re-asigná un número existente o registrá ropa propia."
        actions={<>
          <input className="input" placeholder="Buscar por nombre o apellido..." value={buscarPersonal} onChange={(e) => setBuscarPersonal(e.target.value)} onFocus={() => explain('Filtrar personal por nombre o apellido')} />
          <input className="input" placeholder="Legajo..." value={buscarLegajo} onChange={(e) => setBuscarLegajo(e.target.value)} onFocus={() => explain('Filtrar por legajo')} />
          <select className="input" value={filtroPersonal} onChange={(e) => { explain('Filtrar personal'); setFiltroPersonal(e.target.value) }}>
            <option value="todos">Todo el personal</option>
            <option value="sin-asignaciones">Sin asignaciones</option>
          </select>
        </>}
        flush
      >
        {loading ? <Loading /> : personalListado.length ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Nombre y apellido</th><th>Legajo</th><th>Asignaciones</th><th></th></tr></thead>
              <tbody>
                {personalListado.map((p) => (
                  <tr key={p.id}>
                    <td><strong>{p.nombre}{p.apellido ? ` ${p.apellido}` : ''}</strong></td>
                    <td>{p.legajo ?? '—'}</td>
                    <td><Badge tone={p.asignaciones.length ? 'green' : 'warn'}>{p.asignaciones.length}</Badge></td>
                    <td>
                      <button className="btn btn-sm" onClick={() => { explain('Ver asignaciones del personal'); abrirPersona(p) }}>Ver asignaciones</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : <Empty text="No hay personal con esos filtros." />}
      </Panel>

      {personaModal && (
        <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) cerrarPersona() }}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-personal-title">
            <div className="modal-header">
              <div>
                <h2 id="modal-personal-title">{personaModal.nombre}{personaModal.apellido ? ` ${personaModal.apellido}` : ''}</h2>
                <p>{personaModal.legajo != null ? `Legajo: ${personaModal.legajo} · ` : ''}Asignaciones activas y opciones para asignar ropa.</p>
              </div>
              <button className="btn btn-sm" onClick={() => { explain('Cerrar'); cerrarPersona() }}>Cerrar</button>
            </div>

            <div className="modal-body">
              {modalMsg && <div className="inline-alert success" style={{ marginBottom: 14 }}>{modalMsg}</div>}

              <div className="section-title">Asignaciones activas</div>
              {asignacionesPersona.length ? (
                <div className="table-wrap">
                  <table>
                    <thead><tr><th>Ropa</th><th>Origen</th><th>Categoría</th><th>Talle</th><th>N° Ropa</th><th>Vencimiento</th><th>Fecha</th><th></th></tr></thead>
                    <tbody>
                      {asignacionesPersona.map((a) => {
                        const d = daysUntil(a.vencimiento)
                        const vTone = d === null ? 'gray' : d < 0 ? 'red' : d <= 30 ? 'warn' : 'green'
                        const vLabel = d === null ? 'Sin venc.' : d < 0 ? 'Vencida' : d <= 30 ? `Por vencer (${d}d)` : 'Vigente'
                        return (
                          <tr key={a.uid ?? a.id}>
                            <td><strong>{a.ropa || '—'}</strong></td>
                            <td><Badge tone={a.origen === 'propia' ? 'blue' : 'green'}>{a.origen === 'propia' ? 'Propia' : 'Empresa'}</Badge></td>
                            <td>{a.categoria ? <Badge tone="blue">{a.categoria}</Badge> : '—'}</td>
                            <td>{a.talle ? <Badge tone="gray">{a.talle}</Badge> : '—'}</td>
                            <td>{a.numeroRopaId ?? '—'}</td>
                            <td><div>{formatDate(a.vencimiento)}</div><Badge tone={vTone}>{vLabel}</Badge></td>
                            <td>{formatDate(a.fecha)}</td>
                            <td><button className="btn btn-sm btn-danger" onClick={onDesasignar}>Desasignar</button></td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              ) : <Empty text="Este personal no tiene asignaciones activas." />}

              <div className="section-title" style={{ marginTop: 18 }}>Asignar ropa</div>
              <form onSubmit={onAsignarModal}>
                <div className="form-grid">
                  <Field label="Modo de asignación">
                    <select value={modalModo} onChange={(e) => { explain('Modo de asignación'); setModalModo(e.target.value); setModalIngresoRopaId(''); setModalNumeroRopaId(''); setModalRopaPropiaId('') }}>
                      <option value="ingreso">Desde ingreso (stock disponible)</option>
                      <option value="numero">Re-asignar número existente</option>
                      <option value="propia">Ropa propia del personal</option>
                    </select>
                  </Field>
                  <Field label="Fecha de asignación">
                    <input type="date" value={modalFecha} onChange={(e) => setModalFecha(e.target.value)} required />
                  </Field>
                  <Field label="Filtrar por ropa">
                    <input className="input" placeholder="Nombre de ropa..." value={modalRopa} onChange={(e) => setModalRopa(e.target.value)} onFocus={() => explain('Filtrar por ropa')} />
                  </Field>
                  <Field label="Filtrar por categoría">
                    <select value={modalCategoria} onChange={(e) => setModalCategoria(e.target.value)} onFocus={() => explain('Filtrar por categoría')}>
                      <option value="">Todas las categorías</option>
                      {categoriasDisponibles.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </Field>
                  {modalModo === 'ingreso' && (
                    <Field label="Ingreso disponible">
                      <select value={modalIngresoRopaId} onChange={(e) => setModalIngresoRopaId(e.target.value)} required>
                        <option value="">Seleccionar ingreso</option>
                        {modalDisponibles.map((i) => (
                          <option key={i.id} value={i.id}>
                            {i.ropa}{i.categoria ? ` / ${i.categoria}` : ''}{i.talle ? ` / ${i.talle}` : ''} · disp: {i.cantidadDisponible}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}
                  {modalModo === 'numero' && (
                    <Field label="Número de ropa (sin asignar)">
                      <select value={modalNumeroRopaId} onChange={(e) => setModalNumeroRopaId(e.target.value)} required>
                        <option value="">Seleccionar número de ropa</option>
                        {modalNumeros.map((n) => (
                          <option key={n.id} value={n.id}>
                            N° {n.numeroRopa ?? n.id} · {n.ropa}{n.categoria ? ` / ${n.categoria}` : ''}{n.talle ? ` / ${n.talle}` : ''}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}
                  {modalModo === 'propia' && (
                    <Field label="Prenda propia (catálogo)">
                      <select value={modalRopaPropiaId} onChange={(e) => setModalRopaPropiaId(e.target.value)} required>
                        <option value="">Seleccionar prenda</option>
                        {modalRopasPropias.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.nombre}{r.categoria ? ` / ${r.categoria}` : ''}
                          </option>
                        ))}
                      </select>
                    </Field>
                  )}
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">Asignar prenda</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <Panel
        title="Ropa asignada"
        subtitle="Prendas activas de la empresa y propias del personal. Filtrá por persona, legajo, ropa, categoría o vencimiento."
        actions={<>
          <input className="input" placeholder="Persona..." value={fPersona} onChange={(e) => setFPersona(e.target.value)} onFocus={() => explain('Filtrar por persona')} />
          <input className="input" placeholder="Legajo..." value={fLegajo} onChange={(e) => setFLegajo(e.target.value)} onFocus={() => explain('Filtrar por legajo')} />
          <input className="input" placeholder="Ropa..." value={fRopa} onChange={(e) => setFRopa(e.target.value)} onFocus={() => explain('Filtrar por ropa')} />
          <select className="input" value={fCategoria} onChange={(e) => setFCategoria(e.target.value)} onFocus={() => explain('Filtrar por categoría')}>
            <option value="">Todas las categorías</option>
            {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select className="input" value={fVenc} onChange={(e) => setFVenc(e.target.value)} onFocus={() => explain('Filtrar por vencimiento')}>
            <option value="todos">Todos vencimientos</option>
            <option value="por-vencer">Por vencer (30d)</option>
            <option value="vencidas">Vencidas</option>
            <option value="sin-vencimiento">Sin vencimiento</option>
          </select>
        </>}
        flush
      >
        {loading ? <Loading /> : asignadasFiltradas.length ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>Personal</th><th>Ropa</th><th>Origen</th><th>Categoría</th><th>Talle</th><th>N° Ropa</th><th>Vencimiento</th><th>Fecha</th><th>Estado</th><th></th></tr></thead>
              <tbody>
                {asignadasFiltradas.map((a) => {
                  const d = daysUntil(a.vencimiento)
                  const vTone = d === null ? 'gray' : d < 0 ? 'red' : d <= 30 ? 'warn' : 'green'
                  const vLabel = d === null ? 'Sin venc.' : d < 0 ? 'Vencida' : d <= 30 ? `Por vencer (${d}d)` : 'Vigente'
                  return (
                    <tr key={a.uid ?? a.id}>
                      <td>
                        <strong>{a.personal || '—'}</strong>
                        {legajoPorPersonal.get(a.personalId) != null && <div className="kbd-hint">Legajo: {legajoPorPersonal.get(a.personalId)}</div>}
                      </td>
                      <td>{a.ropa || '—'}</td>
                      <td><Badge tone={a.origen === 'propia' ? 'blue' : 'green'}>{a.origen === 'propia' ? 'Propia' : 'Empresa'}</Badge></td>
                      <td>{a.categoria ? <Badge tone="blue">{a.categoria}</Badge> : '—'}</td>
                      <td>{a.talle ? <Badge tone="gray">{a.talle}</Badge> : '—'}</td>
                      <td>{a.numeroRopaId ?? '—'}</td>
                      <td><div>{formatDate(a.vencimiento)}</div><Badge tone={vTone}>{vLabel}</Badge></td>
                      <td>{formatDate(a.fecha)}</td>
                      <td><Badge tone="green">Asignada</Badge></td>
                      <td><button className="btn btn-sm btn-danger" onClick={onDesasignar}>Desasignar</button></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : <Empty text="No hay ropa asignada con esos filtros." />}
      </Panel>

      <Panel title="Ropa sin asignar / desasignada" subtitle="Números de ropa sin asignar. Se re-asignan desde el panel 'Personal y asignaciones' o se pueden descontinuar." flush>
        {vista.loading ? <Loading /> : noAsignadas.length ? (
          <div className="table-wrap">
            <table>
              <thead><tr><th>N° Ropa</th><th>Ropa</th><th>Categoría</th><th>Talle</th><th>Vencimiento</th><th>Estado</th><th></th></tr></thead>
              <tbody>
                {noAsignadas.map((n) => {
                  const d = daysUntil(n.vencimiento)
                  const vTone = d === null ? 'gray' : d < 0 ? 'red' : d <= 30 ? 'warn' : 'green'
                  const vLabel = d === null ? 'Sin venc.' : d < 0 ? 'Vencida' : d <= 30 ? `Por vencer (${d}d)` : 'Vigente'
                  return (
                    <tr key={n.id}>
                      <td>{n.numeroRopa ?? n.id}</td>
                      <td><strong>{n.ropa || '—'}</strong></td>
                      <td>{n.categoria ? <Badge tone="blue">{n.categoria}</Badge> : '—'}</td>
                      <td>{n.talle ? <Badge tone="gray">{n.talle}</Badge> : '—'}</td>
                      <td>{formatDate(n.vencimiento)}</td>
                      <td><Badge tone={vTone}>{vLabel}</Badge></td>
                      <td><button className="btn btn-sm btn-danger" onClick={onDiscontinuar}>Descontinuar</button></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : <Empty text="No hay números de ropa sin asignar." />}
      </Panel>
    </div>
  )
}
