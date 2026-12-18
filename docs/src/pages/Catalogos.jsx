import { useState } from 'react'
import { api } from '../services/api'
import { useResource, useMutation } from '../hooks/useApi'
import { Panel, Field, Empty, Loading, ErrorBox, Badge } from '../components/Ui'
import { useExplain } from '../components/Explain'

function CrudSection({ title, subtitle, resource, columns, formFields, toPayload, initial, explain, rowActions }) {
  const [form, setForm] = useState(initial)
  const [ok, setOk] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    explain('Agregar')
    setOk(`Modo presentación: se crearía el registro en "${title}". En producción se guarda vía API y queda disponible para el resto del sistema.`)
  }

  const onEliminar = () => {
    explain('Eliminar')
    setOk(`Modo presentación: se eliminaría el registro (si no tiene datos asociados). El backend protege la integridad de datos.`)
  }

  return (
    <Panel title={title} subtitle={subtitle}>
      <form onSubmit={submit} style={{ marginBottom: 16 }}>
        <div className="form-grid">
          {formFields.map((f) => (
            <Field key={f.key} label={f.label}>
              {f.type === 'select' ? (
                <select value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                  <option value="">Seleccionar</option>
                  {(f.options || []).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              ) : (
                <input type={f.type || 'text'} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} placeholder={f.placeholder} required={f.required} />
              )}
            </Field>
          ))}
        </div>
        {ok && <div className="inline-alert success" style={{ marginTop: 12 }}>{ok}</div>}
        <div className="form-actions">
          <button className="btn btn-primary" type="submit">Agregar</button>
        </div>
      </form>

      <ErrorBox error={resource.error} />
      {resource.loading ? <Loading /> : (resource.data || []).length ? (
        <div className="table-wrap">
          <table>
            <thead><tr>{columns.map((c) => <th key={c.key}>{c.label}</th>)}<th></th></tr></thead>
            <tbody>
              {(resource.data || []).map((row) => (
                <tr key={row.id}>
                  {columns.map((c) => <td key={c.key}>{c.render ? c.render(row) : (row[c.key] ?? '—')}</td>)}
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {rowActions?.(row)}
                      <button className="btn btn-sm btn-danger" onClick={onEliminar}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <Empty />}
    </Panel>
  )
}

export default function Catalogos() {
  const { explain } = useExplain()
  const categorias = useResource(() => api.categorias.listar(), [])
  const talles = useResource(() => api.talles.listar(), [])
  const ropa = useResource(() => api.ropa.listar(), [])
  const proveedores = useResource(() => api.proveedores.listar(), [])
  const personal = useResource(() => api.personal.listar(), [])
  const tallesPersonal = useResource(() => api.tallesPersonal.listar(), [])

  const [personaTalles, setPersonaTalles] = useState(null)
  const [torax, setTorax] = useState('')
  const [piernas, setPiernas] = useState('')
  const [calzado, setCalzado] = useState('')
  const [tallesMsg, setTallesMsg] = useState(null)

  const catOpts = (categorias.data || []).map((c) => ({ value: c.id, label: c.nombre }))
  const talleOpts = (talles.data || []).map((t) => ({ value: t.id, label: t.talle }))

  const tallePersonalPorPersona = new Map((tallesPersonal.data || []).map((t) => [t.personalId, t]))
  const registroTalles = personaTalles ? tallePersonalPorPersona.get(personaTalles.id) : null

  const abrirTalles = (persona) => {
    const actual = tallePersonalPorPersona.get(persona.id)
    setPersonaTalles(persona)
    setTorax(actual?.talleToraxId ? String(actual.talleToraxId) : '')
    setPiernas(actual?.tallePiernasId ? String(actual.tallePiernasId) : '')
    setCalzado(actual?.talleCalzadoId ? String(actual.talleCalzadoId) : '')
    setTallesMsg(null)
  }

  const cerrarTalles = () => { setPersonaTalles(null); setTallesMsg(null) }

  const guardarTalles = (e) => {
    e.preventDefault()
    explain('Asignar talles al personal')
    setTallesMsg('Modo presentación: guardaría los talles asignados a la persona (tórax, piernas, calzado) para agilizar futuras entregas y calcular el resumen del panel.')
  }

  return (
    <div className="page-grid">
      <div className="split">
        <CrudSection
          title="Categorías"
          subtitle="Clasificación de prendas. No se pueden eliminar si tienen ropa asociada."
          resource={categorias}
          columns={[{ key: 'id', label: 'ID' }, { key: 'nombre', label: 'Nombre' }]}
          formFields={[{ key: 'nombre', label: 'Nombre', placeholder: 'Ej: Invierno' }]}
          toPayload={(f) => ({ nombre: f.nombre })}
          initial={{ nombre: '' }}
          explain={explain}
        />
        <CrudSection
          title="Talles"
          subtitle="Talles disponibles para ingresos. No se pueden eliminar si tienen ingresos asociados."
          resource={talles}
          columns={[{ key: 'id', label: 'ID' }, { key: 'talle', label: 'Talle' }]}
          formFields={[{ key: 'talle', label: 'Talle', placeholder: 'Ej: M, L, XL' }]}
          toPayload={(f) => ({ talle: f.talle })}
          initial={{ talle: '' }}
          explain={explain}
        />
      </div>

      <CrudSection
        title="Ropa"
        subtitle="Prendas del catálogo con su categoría."
        resource={ropa}
        columns={[
          { key: 'id', label: 'ID' },
          { key: 'nombre', label: 'Nombre' },
          { key: 'categoria', label: 'Categoría', render: (r) => r.categoria ? <Badge tone="blue">{r.categoria}</Badge> : '—' },
        ]}
        formFields={[
          { key: 'nombre', label: 'Nombre', placeholder: 'Ej: Campera táctica' },
          { key: 'categoriaId', label: 'Categoría', type: 'select', options: catOpts },
        ]}
        toPayload={(f) => ({ nombre: f.nombre, categoriaId: f.categoriaId ? Number(f.categoriaId) : null })}
        initial={{ nombre: '', categoriaId: '' }}
        explain={explain}
      />

      <div className="split">
        <CrudSection
          title="Proveedores"
          subtitle="Proveedores de ingresos."
          resource={proveedores}
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'nombre', label: 'Nombre' },
            { key: 'email', label: 'Email' },
            { key: 'telefono', label: 'Teléfono' },
            { key: 'descripcion', label: 'Descripción' },
          ]}
          formFields={[
            { key: 'nombre', label: 'Nombre', required: true, placeholder: 'Nombre del proveedor' },
            { key: 'email', label: 'Email', type: 'email', placeholder: 'proveedor@correo.com' },
            { key: 'telefono', label: 'Teléfono', type: 'tel', placeholder: 'Ej: 11 5555-5555' },
            { key: 'descripcion', label: 'Descripción', placeholder: 'Descripción del proveedor' },
          ]}
          toPayload={(f) => ({ nombre: f.nombre, email: f.email || null, telefono: f.telefono || null, descripcion: f.descripcion || null })}
          initial={{ nombre: '', email: '', telefono: '', descripcion: '' }}
          explain={explain}
        />
        <CrudSection
          title="Personal"
          subtitle="Personas a las que se asigna ropa."
          resource={personal}
          columns={[
            { key: 'id', label: 'ID' },
            { key: 'legajo', label: 'Legajo' },
            { key: 'nombre', label: 'Nombre' },
            { key: 'apellido', label: 'Apellido' },
            { key: 'talles', label: 'Talles', render: (r) => {
              const t = tallePersonalPorPersona.get(r.id)
              if (!t) return <Badge tone="gray">Sin talles</Badge>
              return [t.talleTorax && `Tórax ${t.talleTorax}`, t.tallePiernas && `Piernas ${t.tallePiernas}`, t.talleCalzado && `Calzado ${t.talleCalzado}`].filter(Boolean).join(' · ') || <Badge tone="gray">Sin talles</Badge>
            } },
          ]}
          formFields={[
            { key: 'nombre', label: 'Nombre', required: true, placeholder: 'Nombre' },
            { key: 'apellido', label: 'Apellido', placeholder: 'Apellido' },
            { key: 'legajo', label: 'Legajo', type: 'number', placeholder: 'Ej: 1024' },
          ]}
          toPayload={(f) => ({ nombre: f.nombre, apellido: f.apellido || null, legajo: f.legajo ? Number(f.legajo) : null })}
          initial={{ nombre: '', apellido: '', legajo: '' }}
          rowActions={(row) => (
            <button className="btn btn-sm" onClick={() => { explain('Asignar talles al personal'); abrirTalles(row) }}>Talles</button>
          )}
          explain={explain}
        />
      </div>

      {personaTalles && (
        <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) cerrarTalles() }}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-talles-title">
            <div className="modal-header">
              <div>
                <h2 id="modal-talles-title">Talles de {personaTalles.nombre}{personaTalles.apellido ? ` ${personaTalles.apellido}` : ''}</h2>
                <p>{personaTalles.legajo != null ? `Legajo: ${personaTalles.legajo} · ` : ''}Asigná los talles de tórax, piernas y calzado.</p>
              </div>
              <button className="btn btn-sm" onClick={() => { explain('Cerrar'); cerrarTalles() }}>Cerrar</button>
            </div>
            <div className="modal-body">
              {tallesMsg && <div className="inline-alert success" style={{ marginBottom: 14 }}>{tallesMsg}</div>}
              <form onSubmit={guardarTalles}>
                <div className="form-grid">
                  <Field label="Talle de tórax">
                    <select value={torax} onChange={(e) => setTorax(e.target.value)}>
                      <option value="">Sin asignar</option>
                      {talleOpts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </Field>
                  <Field label="Talle de piernas">
                    <select value={piernas} onChange={(e) => setPiernas(e.target.value)}>
                      <option value="">Sin asignar</option>
                      {talleOpts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </Field>
                  <Field label="Talle de calzado">
                    <select value={calzado} onChange={(e) => setCalzado(e.target.value)}>
                      <option value="">Sin asignar</option>
                      {talleOpts.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                  </Field>
                </div>
                <div className="form-actions">
                  <button className="btn btn-primary" type="submit">Guardar talles</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
