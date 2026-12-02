// components/ProductRow.jsx
import PropTypes from 'prop-types'

export default function ProductRow({ product, onDelete }) {
  return (
    <tr>
      <td><strong>{product.name}</strong></td>
      <td>{product.category}</td>
      <td className="mono">{product.barcode}</td>
      <td className="actions">
        <button className="danger" onClick={() => onDelete(product._id)}>Delete</button>
      </td>
    </tr>
  )
}

ProductRow.propTypes = {
  product: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    barcode: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
}
