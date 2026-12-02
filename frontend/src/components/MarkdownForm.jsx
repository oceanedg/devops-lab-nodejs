// components/MarkdownForm.jsx
import { useState } from 'react'
import PropTypes from 'prop-types'
import ErrorMessage from './ErrorMessage'

export default function MarkdownForm({ batches, onCreate }) {
  const [batchId, setBatchId] = useState('')
  const [discountRate, setDiscountRate] = useState('30')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setError('')
      await onCreate({ batchId, discountRate: Number(discountRate) })
      setBatchId('')
    } catch (err) {
      setError(err.message) // for example "This batch already has a markdown"
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <select value={batchId} onChange={(e) => setBatchId(e.target.value)} required>
        <option value="">Choose an at-risk batch</option>
        {batches.map((b) => (
          <option key={b._id} value={b._id}>{b.label}</option>
        ))}
      </select>
      <input type="number" min="1" max="90" value={discountRate} onChange={(e) => setDiscountRate(e.target.value)} required />
      <span className="unit">%</span>
      <button type="submit">Propose markdown</button>
      <ErrorMessage message={error} />
    </form>
  )
}

MarkdownForm.propTypes = {
  batches: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  })).isRequired,
  onCreate: PropTypes.func.isRequired,
}
