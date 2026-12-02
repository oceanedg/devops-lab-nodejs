/**
 * Sale controller: business logic of /api/sales.
 */
import Sale from '../models/sale.model.js'
import Batch from '../models/batch.model.js'
import { isValidId, missingFields, pick, handleError } from './helpers.js'

const REQUIRED = ['batchId', 'quantity', 'price']
const FIELDS = [...REQUIRED, 'date']

async function batchExists (id) {
  return isValidId(id) && Boolean(await Batch.exists({ _id: id }))
}

export async function listSales (req, res, next) {
  try {
    const query = Sale.find()
    if (req.query.batchId) query.forBatch(req.query.batchId)
    res.status(200).json(await query.lean())
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function getSale (req, res, next) {
  try {
    const sale = isValidId(req.params.id) ? await Sale.findById(req.params.id).lean() : null
    if (!sale) return res.status(404).json({ error: 'Sale not found' })
    res.status(200).json(sale)
  } catch (err) {
    next(err)
  }
}

export async function createSale (req, res, next) {
  try {
    const missing = missingFields(req.body, REQUIRED)
    if (missing.length > 0) return res.status(400).json({ error: 'Missing required fields', fields: missing })
    // Business rule (SCRUM-47): every sale is linked to a real batch
    if (!await batchExists(req.body.batchId)) return res.status(400).json({ error: 'Batch not found' })
    const sale = await Sale.create(pick(req.body, FIELDS))
    res.status(201).json(sale)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function updateSale (req, res, next) {
  try {
    const sale = isValidId(req.params.id) ? await Sale.findById(req.params.id) : null
    if (!sale) return res.status(404).json({ error: 'Sale not found' })
    const changes = pick(req.body, FIELDS)
    if (changes.batchId && !await batchExists(changes.batchId)) {
      return res.status(400).json({ error: 'Batch not found' })
    }
    sale.set(changes)
    await sale.save()
    res.status(200).json(sale)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function deleteSale (req, res, next) {
  try {
    const deleted = isValidId(req.params.id) ? await Sale.findByIdAndDelete(req.params.id) : null
    if (!deleted) return res.status(404).json({ error: 'Sale not found' })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
}
