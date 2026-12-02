// components/ErrorMessage.jsx
import PropTypes from 'prop-types'

export default function ErrorMessage({ message }) {
  if (!message) return null
  return <p className="error">Error: {message}</p>
}

ErrorMessage.propTypes = {
  message: PropTypes.string,
}
