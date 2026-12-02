// components/StatusBadge.jsx
import PropTypes from 'prop-types'

/** Coloured label for a status: at-risk in orange, validated in green... */
export default function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{status}</span>
}

StatusBadge.propTypes = {
  status: PropTypes.string.isRequired,
}
