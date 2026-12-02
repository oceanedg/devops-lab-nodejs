// components/SaleRow.jsx
import PropTypes from 'prop-types'
import { formatDate } from '../api'

export default function SaleRow({ sale, batchLabel, onDelete }) {
  return (
    <tr>
      <td><strong>{batchLabel}</strong></td>
      <td>{sale.quantity}</td>
      <td>{sale.price.toFixed(2)} €</td>
      <td>{(sale.quantity * sale.price).toFixed(2)} €</td>
      <td>{formatDate(sale.date)}</td>
      <td className="actions">
        <button className="danger" onClick={() => onDelete(sale._id)}>Delete</button>
      </td>
    </tr>
  )
}

SaleRow.propTypes = {
  sale: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
    price: PropTypes.number.isRequired,
    date: PropTypes.string,
  }).isRequired,
  batchLabel: PropTypes.string.isRequired,
  onDelete: PropTypes.func.isRequired,
}
