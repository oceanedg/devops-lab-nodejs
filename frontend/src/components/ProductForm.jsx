// components/ProductForm.jsx
import { useState } from 'react'
import PropTypes from 'prop-types'
import ErrorMessage from './ErrorMessage'

/** Controlled form: each input is linked to a state variable. */
export default function ProductForm({ onCreate }) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [barcode, setBarcode] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      setError('')
      await onCreate({ name, category, barcode })
      setName('')
      setCategory('')
      setBarcode('')
    } catch (err) {
      setError(err.message) // for example "Barcode already exists"
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" required />
      <input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" required />
      <input value={barcode} onChange={(e) => setBarcode(e.target.value)} placeholder="Barcode" required />
      <button type="submit">Add product</button>
      <ErrorMessage message={error} />
    </form>
  )
}

ProductForm.propTypes = {
  onCreate: PropTypes.func.isRequired,
}
