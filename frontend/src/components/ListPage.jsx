import EntityCard from './EntityCard'
import ErrorMessage from './ErrorMessage'
import Loading from './Loading'

export default function ListPage({ titulo, items = [], fields, loading, error, onRefetch }) {
  if (loading) {
    return <Loading />
  }

  if (error) {
    return <ErrorMessage error={error} />
  }

  return (
    <section>
      <h1>{titulo}</h1>
      <button onClick={onRefetch}>Refrescar</button>

      {items.length === 0 ? (
        <p>No hay registros</p>
      ) : (
        items.map((item) => <EntityCard key={item.id} item={item} fields={fields} />)
      )}
    </section>
  )
}
