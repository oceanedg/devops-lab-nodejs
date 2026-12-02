// src/pages/MarkdownsPage.jsx
import useMarkdowns from '../hooks/useMarkdowns'
import useBatches from '../hooks/useBatches'
import useProducts from '../hooks/useProducts'
import MarkdownRow from '../components/MarkdownRow'
import MarkdownForm from '../components/MarkdownForm'
import ErrorMessage from '../components/ErrorMessage'
import { batchLabels } from '../labels'

export default function MarkdownsPage() {
  const { markdowns, loading, error, reload, create, setMarkdownStatus, remove } = useMarkdowns()
  const { batches } = useBatches()
  const { products } = useProducts()

  if (loading) return <p>Loading markdowns...</p>

  const labels = batchLabels(batches, products)
  // A markdown is proposed on an at-risk batch
  const atRiskBatches = batches
    .filter((b) => b.status === 'at-risk')
    .map((b) => ({ _id: b._id, label: labels[b._id] }))

  return (
    <section>
      <div className="title-row">
        <h2>Markdowns</h2>
        <button onClick={reload}>Refresh</button>
      </div>
      <ErrorMessage message={error} />
      <MarkdownForm batches={atRiskBatches} onCreate={create} />
      <table>
        <thead><tr><th>Batch</th><th>Discount</th><th>Status</th><th /></tr></thead>
        <tbody>
          {markdowns.map((m) => (
            <MarkdownRow
              key={m._id}
              markdown={m}
              batchLabel={labels[m.batchId] || 'Deleted batch'}
              onSetStatus={setMarkdownStatus}
              onDelete={remove}
            />
          ))}
        </tbody>
      </table>
    </section>
  )
}
