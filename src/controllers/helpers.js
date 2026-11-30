/**
 * Small helpers shared by the controllers.
 */
import mongoose from 'mongoose'

/** True if the value is a valid MongoDB id. */
export function isValidId (id) {
  return mongoose.isValidObjectId(id)
}

/** Names of the required fields that are missing or empty in the body. */
export function missingFields (body, required) {
  return required.filter((field) => body[field] === undefined || body[field] === '')
}

/** Copy only the allowed fields of the body. */
export function pick (body, fields) {
  const result = {}
  for (const field of fields) {
    if (body[field] !== undefined) result[field] = body[field]
  }
  return result
}

/**
 * Turn Mongoose errors into a 400 answer (invalid data or duplicate value);
 * any other error goes to the global error middleware.
 */
export function handleError (err, res, next) {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: 'Invalid data', fields: Object.keys(err.errors) })
  }
  if (err.name === 'CastError') {
    return res.status(400).json({ error: 'Invalid data', fields: [err.path] })
  }
  if (err.code === 11000) {
    return res.status(400).json({ error: 'Duplicate value', fields: Object.keys(err.keyValue || {}) })
  }
  return next(err)
}
