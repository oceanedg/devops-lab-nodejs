/**
 * Batch controller: business logic of /api/batches.
 */
import Batch from '../models/batch.model.js'
import Product from '../models/product.model.js'
import { isExpired } from '../utils/freshtrackRules.js'
import { isValidId, missingFields, pick, handleError } from './helpers.js'

const REQUIRED = ['productId', 'quantity', 'expiryDate']
const FIELDS = [...REQUIRED, 'status']

async function productExists (id) {
  return isValidId(id) && Boolean(await Product.exists({ _id: id }))
}

export async function listBatches (req, res, next) {
  try {
    const query = Batch.find()
    // GET /api/batches?status=at-risk uses the query helper (SCRUM-48)
    if (req.query.status) query.byStatus(req.query.status)
    res.status(200).json(await query.sort({ expiryDate: 1 }).lean())
  } catch (err) {
    next(err)
  }
}

export async function getBatch (req, res, next) {
  try {
    const batch = isValidId(req.params.id) ? await Batch.findById(req.params.id).lean() : null
    if (!batch) return res.status(404).json({ error: 'Batch not found' })
    res.status(200).json(batch)
  } catch (err) {
    next(err)
  }
}

export async function createBatch (req, res, next) {
  try {
    const missing = missingFields(req.body, REQUIRED)
    if (missing.length > 0) return res.status(400).json({ error: 'Missing required fields', fields: missing })
    if (!await productExists(req.body.productId)) return res.status(400).json({ error: 'Product not found' })
    // Business rule (SCRUM-48, SRS FR-1.3): no expired batch
    if (isExpired(req.body.expiryDate)) return res.status(400).json({ error: 'Expiry date is in the past' })
    // The status is computed by the pre-save middleware of the model
    const batch = await Batch.create(pick(req.body, REQUIRED))
    res.status(201).json(batch)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function updateBatch (req, res, next) {
  try {
    const batch = isValidId(req.params.id) ? await Batch.findById(req.params.id) : null
    if (!batch) return res.status(404).json({ error: 'Batch not found' })
    const changes = pick(req.body, FIELDS)
    if (changes.productId && !await productExists(changes.productId)) {
      return res.status(400).json({ error: 'Product not found' })
    }
    batch.set(changes)
    await batch.save() // save() runs the middleware, so the status is updated
    res.status(200).json(batch)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function deleteBatch (req, res, next) {
  try {
    const deleted = isValidId(req.params.id) ? await Batch.findByIdAndDelete(req.params.id) : null
    if (!deleted) return res.status(404).json({ error: 'Batch not found' })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
}
