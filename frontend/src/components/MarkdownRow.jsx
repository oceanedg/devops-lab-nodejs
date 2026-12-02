// components/MarkdownRow.jsx
import PropTypes from 'prop-types'
import StatusBadge from './StatusBadge'

export default function MarkdownRow({ markdown, batchLabel, onSetStatus, onDelete }) {
  return (
    <tr>
      <td><strong>{batchLabel}</strong></td>
      <td>-{markdown.discountRate} %</td>
      <td><StatusBadge status={markdown.status} /></td>
      <td className="actions">
        {markdown.status === 'proposed' && (
          <>
            <button className="ok" onClick={() => onSetStatus(markdown._id, 'validated')}>Validate</button>
            <button onClick={() => onSetStatus(markdown._id, 'rejected')}>Reject</button>
          </>
        )}
        <button className="danger" onClick={() => onDelete(markdown._id)}>Delete</button>
      </td>
    </tr>
  )
}

MarkdownRow.propTypes = {
  markdown: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    discountRate: PropTypes.number.isRequired,
    status: PropTypes.oneOf(['proposed', 'validated', 'rejected']).isRequired,
  }).isRequired,
  batchLabel: PropTypes.string.isRequired,
  onSetStatus: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
}
