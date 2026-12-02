// src/pages/HomePage.jsx
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import useProducts from '../hooks/useProducts'
import useBatches from '../hooks/useBatches'
import useMarkdowns from '../hooks/useMarkdowns'
import useSales from '../hooks/useSales'

export default function HomePage() {
  const [message, setMessage] = useState('')
  const { products } = useProducts()
  const { batches } = useBatches()
  const { markdowns } = useMarkdowns()
  const { sales } = useSales()

  useEffect(() => {
    api('/api').then((data) => setMessage(data.message)).catch(() => setMessage('API not reachable'))
  }, [])

  const atRisk = batches.filter((b) => b.status === 'at-risk').length
  const proposed = markdowns.filter((m) => m.status === 'proposed').length
  const revenue = sales.reduce((sum, s) => sum + s.quantity * s.price, 0)

  return (
    <section>
      <p className="api-message">{message}</p>
      <div className="cards">
        <Link to="/products" className="card"><span>{products.length}</span>products</Link>
        <Link to="/batches" className="card card-risk"><span>{atRisk}</span>batches at risk</Link>
        <Link to="/markdowns" className="card"><span>{proposed}</span>markdowns to validate</Link>
        <Link to="/sales" className="card"><span>{revenue.toFixed(2)} €</span>sales recorded</Link>
      </div>
    </section>
  )
}
