import { createContext, useContext, useState } from 'react'

const Ctx = createContext(null)

const HELP = {
  'Talles': 'Abre el modal para asignar talles de tórax, piernas y calzado a la persona. Esto permite saber qué talle usa cada uno y alimenta el resumen de talles del Panel.',
  'Asignar talles al personal': 'Guarda los talles (tórax, piernas, calzado) de la persona. Sirve para agilizar entregas y para ver en el Panel cuántas personas hay por talle.',
  'Guardar talles': 'Confirma los talles seleccionados para la persona. En el sistema real se guarda en la API.',
  'Ver asignaciones del personal': 'Abre el detalle del personal: muestra sus prendas activas y permite asignarle ropa nueva, re-asignar un número existente o registrar ropa propia.',
  'Filtrar personal': 'Filtra el listado de personal (por ejemplo, mostrar solo quienes no tienen asignaciones).',
  'Filtrar por legajo': 'Filtra por número de legajo para encontrar rápido a una persona.',
  'Filtrar por nombre o apellido': 'Busca personal por nombre o apellido.',
  'Modo de asignación': 'Define cómo se asigna: desde ingreso (consume stock disponible), re-asignar número existente (prenda física devuelta) o ropa propia del personal (no consume stock del cuartel).',
  'Asignar ropa propia': 'Registra una prenda propia del personal (no pertenece al stock del cuartel). Queda asociada a la persona para control.',
  'Cerrar': 'Cierra la ventana/modal actual.',
  'Panel': 'Muestra el resumen general: métricas, alertas de vencimiento, personal sin asignar y ropa asignada actualmente. Sirve como pantalla de control rápido.',
  'Catálogos': 'Sección de datos base del sistema. Desde acá se cargan categorías, talles, prendas, proveedores y personal. Estos datos alimentan los formularios de ingresos y asignaciones.',
  'Ingresos': 'Registra la entrada de ropa al cuartel. Un ingreso crea un lote (fecha + proveedor) y las prendas/talles/cantidades recibidas. Es la base del stock.',
  'Stock': 'Muestra el stock real disponible (ingresado menos asignado). Permite detectar qué hay para entregar y qué está por vencer o vencido.',
  'Asignaciones': 'Permite entregar ropa al personal, ver asignaciones activas, desasignar devoluciones, re-asignar números existentes y descontinuar prendas. También muestra personal sin asignar.',
  'Actualizar': 'Vuelve a pedir los datos a la API para refrescar la pantalla. Útil después de cargar información desde otro lugar o para confirmar cambios.',
  'Ver stock': 'Atajo al módulo de Stock para revisar disponibilidad y vencimientos con más detalle.',
  'Ver asignaciones': 'Atajo al módulo de Asignaciones para gestionar entregas o revisar quién tiene ropa.',
  'Asignar': 'Atajo al módulo de Asignaciones para registrar una entrega de ropa al personal seleccionado.',
  'Asignar prenda': 'Crea una asignación activa (personal + prenda + fecha). Si se asigna desde ingreso, consume stock disponible; si se re-asigna un número existente, reutiliza una prenda física ya devuelta.',
  'Desasignar': 'Registra la devolución de una prenda. La asignación deja de estar activa y el número de ropa queda disponible para re-asignar (si no está descontinuado).',
  'Re-asignar': 'Preselecciona este número de ropa para volver a entregarlo a otra persona. Usa un número físico existente en vez de consumir nuevo stock.',
  'Descontinuar': 'Marca un número de ropa como descontinuado (dañado/baja). Queda fuera del stock disponible y no puede volver a asignarse.',
  'Agregar': 'Crea un nuevo registro en el catálogo. Los catálogos son la base: sin categorías/talles/ropa/proveedores/personal no se pueden cargar ingresos ni asignaciones correctamente.',
  'Eliminar': 'Elimina un registro. El sistema bloquea eliminaciones cuando hay datos asociados (por ejemplo, una categoría con ropa o un talle con ingresos) para no romper la trazabilidad.',
  'Registrar ingreso': 'Guarda el lote de ingreso. Crea el lote (fecha/proveedor) y genera registros de ingreso por cada prenda/talle. Esto aumenta el stock disponible.',
  '+ Agregar ingreso': 'Agrega otro bloque de prenda dentro del mismo lote. Permite cargar varias prendas distintas (con su vencimiento/garantía) en un solo ingreso.',
  'Quitar ingreso': 'Quita ese bloque de prenda del formulario de ingreso antes de guardar.',
  '+ Agregar talle': 'Agrega una fila de talle/cantidad a la prenda actual. Así un mismo modelo puede ingresar en varios talles con cantidades distintas.',
  'Quitar talle': 'Quita esta fila de talle/cantidad del ingreso antes de guardar.',
  'Reintentar': 'Vuelve a intentar la carga cuando hubo un error de comunicación con la API.',
}

const DEFAULT = (label) => `Botón "${label}". En el sistema real ejecuta una acción; en esta presentación se muestra su propósito.`

export function ExplainProvider({ children }) {
  const [info, setInfo] = useState({
    title: 'Modo presentación',
    text: 'Esta versión no se conecta a la base de datos; no guarda cambios. Hacé clic en cualquier botón para ver para qué sirve. Los datos que ves son ejemplos.',
  })

  const explain = (label) => {
    setInfo({ title: label, text: HELP[label] || DEFAULT(label) })
  }

  return <Ctx.Provider value={{ info, explain, HELP }}>{children}</Ctx.Provider>
}

export function useExplain() {
  return useContext(Ctx)
}

export function ExplainPanel() {
  const { info } = useExplain()
  if (!info) return null
  return (
    <div className="explain-panel" role="status" aria-live="polite">
      <div className="explain-badge">Para qué sirve</div>
      <div className="explain-title">{info.title}</div>
      <div className="explain-text">{info.text}</div>
    </div>
  )
}
