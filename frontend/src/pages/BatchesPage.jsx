// src/pages/BatchesPage.jsx
import { useState } from 'react'
import useBatches from '../hooks/useBatches'
import useProducts from '../hooks/useProducts'
import BatchRow from '../components/BatchRow'
import BatchForm from '../components/BatchForm'
import ErrorMessage from '../components/ErrorMessage'

const FILTERS = ['all', 'at-risk', 'in-stock', 'withdrawn']

export default function BatchesPage() {
  const { batches, loading, error, reload, create, withdrawBatch, remove } = useBatches()
  const { products } = useProducts()
  const [filter, setFilter] = useState('all')

  if (loading) return <p>Loading batches...</p>

  const productNames = Object.fromEntries(products.map((p) => [p._id, p.name]))
  const shown = filter === 'all' ? batches : batches.filter((b) => b.status === filter)

  return (
    <section>
      <div className="title-row">
        <h2>Batches</h2>
        <button onClick={reload}>Refresh</button>
      </div>
      <ErrorMessage message={error} />
      <BatchForm products={products} onCreate={create} />
      <div className="filters">
        {FILTERS.map((f) => (
          <button key={f} className={f === filter ? 'active' : undefined} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <table>
        <thead><tr><th>Product</th><th>Quantity</th><th>Expiry date</th><th>Status</th><th /></tr></thead>
        <tbody>
          {shown.map((b) => (
            <BatchRow
              key={b._id}
              batch={b}
              productName={productNames[b.productId] || 'Unknown product'}
              onWithdraw={withdrawBatch}
              onDelete={remove}
            />
          ))}
        </tbody>
      </table>
    </section>
  )
}
