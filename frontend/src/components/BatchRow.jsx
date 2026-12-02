// components/BatchRow.jsx
import PropTypes from 'prop-types'
import StatusBadge from './StatusBadge'
import { formatDate } from '../api'

export default function BatchRow({ batch, productName, onWithdraw, onDelete }) {
  const canWithdraw = batch.status === 'in-stock' || batch.status === 'at-risk'
  return (
    <tr className={batch.status === 'at-risk' ? 'row-at-risk' : undefined}>
      <td><strong>{productName}</strong></td>
      <td>{batch.quantity}</td>
      <td>{formatDate(batch.expiryDate)}</td>
      <td><StatusBadge status={batch.status} /></td>
      <td className="actions">
        {canWithdraw && <button onClick={() => onWithdraw(batch._id)}>Withdraw</button>}
        <button className="danger" onClick={() => onDelete(batch._id)}>Delete</button>
      </td>
    </tr>
  )
}

BatchRow.propTypes = {
  batch: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    quantity: PropTypes.number.isRequired,
    expiryDate: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
  productName: PropTypes.string.isRequired,
  onWithdraw: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
}
