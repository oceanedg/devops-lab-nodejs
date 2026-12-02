// src/pages/SalesPage.jsx
import useSales from '../hooks/useSales'
import useBatches from '../hooks/useBatches'
import useProducts from '../hooks/useProducts'
import SaleRow from '../components/SaleRow'
import SaleForm from '../components/SaleForm'
import ErrorMessage from '../components/ErrorMessage'
import { batchLabels } from '../labels'

export default function SalesPage() {
  const { sales, loading, error, reload, create, remove } = useSales()
  const { batches } = useBatches()
  const { products } = useProducts()

  if (loading) return <p>Loading sales...</p>

  const labels = batchLabels(batches, products)
  const sellable = batches
    .filter((b) => b.status === 'in-stock' || b.status === 'at-risk')
    .map((b) => ({ _id: b._id, label: labels[b._id] }))

  return (
    <section>
      <div className="title-row">
        <h2>Sales</h2>
        <button onClick={reload}>Refresh</button>
      </div>
      <ErrorMessage message={error} />
      <SaleForm batches={sellable} onCreate={create} />
      <table>
        <thead><tr><th>Batch</th><th>Quantity</th><th>Unit price</th><th>Total</th><th>Date</th><th /></tr></thead>
        <tbody>
          {sales.map((s) => (
            <SaleRow key={s._id} sale={s} batchLabel={labels[s.batchId] || 'Deleted batch'} onDelete={remove} />
          ))}
        </tbody>
      </table>
    </section>
  )
}
