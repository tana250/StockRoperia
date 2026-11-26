import { useState } from 'react'
import PersonalPage from './pages/PersonalPage'

import RopaPage from './pages/RopaPage'
import IngresosProveedoresPage from './pages/IngresosProveedoresPage'
import MainPage from './pages/MainPage'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const pages = [
    { id: 'ropa', titulo: 'Ropa', componente: <RopaPage /> },
    { id: 'ingresos', titulo: 'Ingresos', componente: <IngresosProveedoresPage /> },
    { id: 'personal', titulo: 'Personal', componente: <PersonalPage /> },
  ]

  return (
    <>
      <MainPage pages={pages} />
    </>
  )
}

export default App
