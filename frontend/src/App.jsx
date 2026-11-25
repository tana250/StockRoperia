import { useState } from 'react'
// import EgresosPage from './pages/EgresosPage'
// import IngresosPage from './pages/IngresosPage'
// import PersonalPage from './pages/PersonalPage'
// import PersonalRopaActivaPage from './pages/PersonalRopaActivaPage'
// import PersonalRopaInactivaPage from './pages/PersonalRopaInactivaPage'
import ProveedoresPage from './pages/ProveedoresPage'
import RopaPage from './pages/RopaPage'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <PersonalPage /> */}

      {/* <ProveedoresPage /> */}
      <RopaPage />  

    </>
  )
}

export default App
