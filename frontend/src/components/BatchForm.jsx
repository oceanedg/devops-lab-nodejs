// components/BatchForm.jsx
import { useState } from 'react'
import PropTypes from 'prop-types'
import ErrorMessage from './ErrorMessage'

export default function BatchForm({ products, onCreate }) {
  const [productId, setProductId] = useState('')
  const [quantity, setQuantity] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setError('')
      await onCreate({ productId, quantity: Number(quantity), expiryDate })
      setQuantity('')
      setExpiryDate('')
    } catch (err) {
      setError(err.message) // for example "Expiry date is in the past"
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <select value={productId} onChange={(e) => setProductId(e.target.value)} required>
        <option value="">Choose a product</option>
        {products.map((p) => (
          <option key={p._id} value={p._id}>{p.name}</option>
        ))}
      </select>
      <input type="number" min="1" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="Quantity" required />
      <input type="date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} required />
      <button type="submit">Register batch</button>
      <ErrorMessage message={error} />
    </form>
  )
}

BatchForm.propTypes = {
  products: PropTypes.arrayOf(PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
  })).isRequired,
  onCreate: PropTypes.func.isRequired,
}
