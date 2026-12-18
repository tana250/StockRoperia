const delay = (v) => Promise.resolve(v)

const hoy = new Date()
const iso = (d) => d.toISOString().slice(0, 10)
const masDias = (n) => { const d = new Date(hoy); d.setDate(d.getDate() + n); return iso(d) }

const mock = {
  categorias: [
    { id: 1, nombre: 'Invierno' },
    { id: 2, nombre: 'Verano' },
    { id: 3, nombre: 'Operativo' },
  ],
  talles: [
    { id: 1, talle: 'S' },
    { id: 2, talle: 'M' },
    { id: 3, talle: 'L' },
    { id: 4, talle: 'XL' },
    { id: 5, talle: '42' },
    { id: 6, talle: '44' },
  ],
  ropa: [
    { id: 1, nombre: 'Campera táctica', categoriaId: 1, categoria: 'Invierno' },
    { id: 2, nombre: 'Pantalón cargo', categoriaId: 3, categoria: 'Operativo' },
    { id: 3, nombre: 'Remera', categoriaId: 2, categoria: 'Verano' },
    { id: 4, nombre: 'Borceguíes', categoriaId: 3, categoria: 'Operativo' },
  ],
  proveedores: [
    { id: 1, nombre: 'Proveedor Norte', email: 'contacto@proveedornorte.com', telefono: '11 5555-1000', descripcion: 'Uniformes de invierno y abrigo.' },
    { id: 2, nombre: 'Equipamientos Sur', email: 'ventas@equipamientossur.com', telefono: '11 5555-2000', descripcion: 'Calzado y equipamiento operativo.' },
  ],
  lotes: [
    { id: 1, fecha: '2026-10-01', proveedorId: 1 },
    { id: 2, fecha: '2026-11-15', proveedorId: 2 },
  ],
  ingresos: [
    { id: 1, fecha: '2026-10-01', loteId: 1, ropaId: 1, cantidad: 10, talleId: 2, talle: 'M', vencimiento: masDias(20), garantia: '2027-10-01', ropa: 'Campera táctica', proveedor: 'Proveedor Norte' },
    { id: 2, fecha: '2026-10-01', loteId: 1, ropaId: 1, cantidad: 8, talleId: 3, talle: 'L', vencimiento: masDias(20), garantia: '2027-10-01', ropa: 'Campera táctica', proveedor: 'Proveedor Norte' },
    { id: 3, fecha: '2026-11-15', loteId: 2, ropaId: 4, cantidad: 12, talleId: 4, talle: 'XL', vencimiento: masDias(-10), garantia: '2028-01-01', ropa: 'Borceguíes', proveedor: 'Equipamientos Sur' },
    { id: 4, fecha: '2026-11-15', loteId: 2, ropaId: 3, cantidad: 30, talleId: 2, talle: 'M', vencimiento: null, garantia: null, ropa: 'Remera', proveedor: 'Equipamientos Sur' },
  ],
  ingresosDisponibles: [
    { id: 1, fecha: '2026-10-01', loteId: 1, ropaId: 1, cantidad: 10, talleId: 2, talle: 'M', vencimiento: masDias(20), garantia: '2027-10-01', ropa: 'Campera táctica', proveedor: 'Proveedor Norte', categoria: 'Invierno', usados: 3, cantidadDisponible: 7 },
    { id: 2, fecha: '2026-10-01', loteId: 1, ropaId: 1, cantidad: 8, talleId: 3, talle: 'L', vencimiento: masDias(20), garantia: '2027-10-01', ropa: 'Campera táctica', proveedor: 'Proveedor Norte', categoria: 'Invierno', usados: 2, cantidadDisponible: 6 },
    { id: 4, fecha: '2026-11-15', loteId: 2, ropaId: 3, cantidad: 30, talleId: 2, talle: 'M', vencimiento: null, garantia: null, ropa: 'Remera', proveedor: 'Equipamientos Sur', categoria: 'Verano', usados: 5, cantidadDisponible: 25 },
  ],
  personal: [
    { id: 1, nombre: 'Juan', apellido: 'Pérez', legajo: 1001 },
    { id: 2, nombre: 'María', apellido: 'Gómez', legajo: 1002 },
    { id: 3, nombre: 'Carlos', apellido: 'López', legajo: 1003 },
    { id: 4, nombre: 'Ana', apellido: 'Martínez', legajo: 1004 },
  ],
  tallesPersonal: [
    { id: 1, personalId: 1, talleToraxId: 2, tallePiernasId: 3, talleCalzadoId: 5, talleTorax: 'M', tallePiernas: 'L', talleCalzado: '42' },
    { id: 2, personalId: 2, talleToraxId: 1, tallePiernasId: 2, talleCalzadoId: 5, talleTorax: 'S', tallePiernas: 'M', talleCalzado: '42' },
    { id: 3, personalId: 3, talleToraxId: 3, tallePiernasId: 3, talleCalzadoId: 6, talleTorax: 'L', tallePiernas: 'L', talleCalzado: '44' },
  ],
  personalRopaActiva: [
    { id: 1, numeroRopaId: 101, personalId: 1, fecha: '2026-10-05', personal: 'Juan', ropa: 'Campera táctica' },
    { id: 2, numeroRopaId: 102, personalId: 2, fecha: '2026-10-05', personal: 'María', ropa: 'Campera táctica' },
  ],
  personalRopaDesasignada: [
    { id: 1, personalRopaActivaId: 99, fecha: '2026-09-01', numeroRopaId: 50, ingresoRopaId: 3, ropa: 'Borceguíes' },
  ],
  personalRopaPropia: [
    { id: 1, personalId: 2, ropaId: 3, fecha: '2026-11-01', personal: 'María', ropa: 'Remera', categoria: 'Verano' },
  ],
  personalRopaPropiaDesasignada: [],
  ropaVista: {
    asignada: [
      { id: 1, numeroRopaId: 101, personalId: 1, fecha: '2026-10-05', personal: 'Juan', ropa: 'Campera táctica', categoria: 'Invierno', talle: 'M', vencimiento: masDias(20), garantia: '2027-10-01', ingresoRopaId: 1 },
      { id: 2, numeroRopaId: 102, personalId: 2, fecha: '2026-10-05', personal: 'María', ropa: 'Campera táctica', categoria: 'Invierno', talle: 'L', vencimiento: masDias(20), garantia: '2027-10-01', ingresoRopaId: 2 },
      { id: 3, numeroRopaId: 201, personalId: 2, fecha: '2026-11-20', personal: 'María', ropa: 'Borceguíes', categoria: 'Operativo', talle: 'XL', vencimiento: masDias(-10), garantia: '2028-01-01', ingresoRopaId: 3 },
    ],
    noAsignada: [
      { id: 103, ingresoRopaId: 1, ropa: 'Campera táctica', categoria: 'Invierno', talle: 'M', vencimiento: masDias(20), garantia: '2027-10-01', numeroRopa: 103 },
      { id: 301, ingresoRopaId: 4, ropa: 'Remera', categoria: 'Verano', talle: 'M', vencimiento: null, garantia: null, numeroRopa: 301 },
    ],
  },
  numerosRopa: [],
  ropaDescontinuada: [
    { id: 1, numeroRopaId: 55, ropa: 'Pantalón cargo', categoria: 'Operativo', talle: 'L', ingresoRopaId: 99 },
  ],
}

// Modo presentación: no hay backend. Las operaciones de escritura devuelven un mensaje explicativo.
const soloLectura = (accion) => async () => {
  throw new Error(`Modo presentación: ${accion}. Esta demo no se conecta a la API.`)
}

const crud = (key, nombre) => ({
  listar: () => delay(mock[key]),
  obtener: (id) => delay((mock[key] || []).find((x) => x.id === id) || null),
  crear: soloLectura(`no se puede crear ${nombre}`),
  actualizar: soloLectura(`no se puede editar ${nombre}`),
  eliminar: soloLectura(`no se puede eliminar ${nombre}`),
})

export const api = {
  categorias: crud('categorias', 'categorías'),
  talles: crud('talles', 'talles'),
  ropa: crud('ropa', 'ropa'),
  proveedores: crud('proveedores', 'proveedores'),
  lotes: crud('lotes', 'lotes'),
  ingresos: crud('ingresos', 'ingresos'),
  ingresosDisponibles: { listar: () => delay(mock.ingresosDisponibles) },
  ingresosDescontinuados: crud('ingresosDescontinuados', 'ingresos descontinuados'),
  personal: crud('personal', 'personal'),
  personalRopaActiva: crud('personalRopaActiva', 'asignaciones'),
  personalRopaDesasignada: crud('personalRopaDesasignada', 'desasignaciones'),
  ropaVista: { listar: () => delay(mock.ropaVista) },
  numerosRopa: crud('numerosRopa', 'números de ropa'),
  ropaDescontinuada: crud('ropaDescontinuada', 'ropa descontinuada'),
  tallesPersonal: crud('tallesPersonal', 'talles de personal'),
  personalRopaPropia: crud('personalRopaPropia', 'ropa propia'),
  personalRopaPropiaDesasignada: crud('personalRopaPropiaDesasignada', 'baja de ropa propia'),
}
