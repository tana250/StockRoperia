import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import Ingresos from './pages/Ingresos'
import Stock from './pages/Stock'
import Asignaciones from './pages/Asignaciones'
import Catalogos from './pages/Catalogos'
import { ExplainProvider, ExplainPanel, useExplain } from './components/Explain'

const TABS = [
  { id: 'dashboard', label: 'Panel' },
  { id: 'catalogos', label: 'Catálogos' },
  { id: 'ingresos', label: 'Ingresos' },
  { id: 'stock', label: 'Stock' },
  { id: 'asignaciones', label: 'Asignaciones' },
]

function AppInner() {
  const [tab, setTab] = useState('dashboard')
  const { explain } = useExplain()

  const go = (id, label) => { explain(label); setTab(id) }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">C</div>
          <div>
            <h1>CuartelApp</h1>
            <p>Gestión de ropa, ingresos, stock y asignaciones</p>
          </div>
        </div>
        <div className="topbar-actions">
          <span className="demo-pill">Modo presentación · sin conexión a API</span>
        </div>
      </header>

      <ExplainPanel />

      <nav className="nav">
        {TABS.map((t) => (
          <button key={t.id} className={tab === t.id ? 'active' : ''} onClick={() => go(t.id, t.label)}>
            {t.label}
          </button>
        ))}
      </nav>

      <main>
        {tab === 'dashboard' && <Dashboard onNavigate={(id) => go(id, TABS.find(t=>t.id===id)?.label || id)} />}
        {tab === 'ingresos' && <Ingresos />}
        {tab === 'stock' && <Stock />}
        {tab === 'asignaciones' && <Asignaciones />}
        {tab === 'catalogos' && <Catalogos />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <ExplainProvider>
      <AppInner />
    </ExplainProvider>
  )
}
