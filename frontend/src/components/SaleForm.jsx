// components/SaleForm.jsx
import { useState } from 'react'
import PropTypes from 'prop-types'
import ErrorMessage from './ErrorMessage'

export default function SaleForm({ batches, onCreate }) {
  const [batchId, setBatchId] = useState('')
  const [quantity, setQuantity] = useState('')
  const [price, setPrice] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setError('')
      await onCreate({ batchId, quantity: Number(quantity), price: Number(price) })
      setQuantity('')
      setPrice('')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <select value={batchId} onChange={(e) => setBatchId(e.target.value)} required>
        <option value="">Choose a batch</option>
        {batches.map((b) => (
          <option key={b._id} value={b._id}>{b.label}</option>
        ))}
      </select>
      <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Quantity" required />
      <input type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Unit price (€)" required />
      <button type="submit">Record sale</button>
      <ErrorMessage message={error} />
    </form>
  )
}

SaleForm.propTypes = {
  batches: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired,
  })).isRequired,
  onCreate: PropTypes.func.isRequired,
}
