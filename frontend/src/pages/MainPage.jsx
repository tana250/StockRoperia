import { useState } from 'react'

export default function MainPage({ pages }) {
  const [pagina, setPagina] = useState(pages[0]?.id ?? '')

  const actual = pages.find((p) => p.id === pagina) ?? pages[0]

  if (!actual) {
    return <p>No hay páginas disponibles</p>
  }

  return (
    <div>
      <nav>
        {pages.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setPagina(p.id)}
          >
            {p.titulo}
          </button>
        ))}
      </nav>

      <div key={actual.id}>
        {actual.componente}
      </div>
    </div>
  )
}
