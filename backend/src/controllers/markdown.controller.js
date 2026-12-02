/**
 * Markdown controller: business logic of /api/markdowns.
 */
import Markdown from '../models/markdown.model.js'
import Batch from '../models/batch.model.js'
import { isValidDiscountRate } from '../utils/freshtrackRules.js'
import { isValidId, missingFields, pick, handleError } from './helpers.js'

const REQUIRED = ['batchId', 'discountRate']
const FIELDS = [...REQUIRED, 'status']

export async function listMarkdowns (req, res, next) {
  try {
    const query = Markdown.find()
    if (req.query.status) query.byStatus(req.query.status)
    res.status(200).json(await query.lean())
  } catch (err) {
    next(err)
  }
}

export async function getMarkdown (req, res, next) {
  try {
    const markdown = isValidId(req.params.id) ? await Markdown.findById(req.params.id).lean() : null
    if (!markdown) return res.status(404).json({ error: 'Markdown not found' })
    res.status(200).json(markdown)
  } catch (err) {
    next(err)
  }
}

export async function createMarkdown (req, res, next) {
  try {
    const missing = missingFields(req.body, REQUIRED)
    if (missing.length > 0) return res.status(400).json({ error: 'Missing required fields', fields: missing })
    const { batchId, discountRate } = req.body
    if (!isValidId(batchId) || !await Batch.exists({ _id: batchId })) {
      return res.status(400).json({ error: 'Batch not found' })
    }
    if (!isValidDiscountRate(discountRate)) {
      return res.status(400).json({ error: 'Discount rate must be a whole number between 1 and 90' })
    }
    // Business rule (SCRUM-46, SRS FR-3.5): only one markdown per batch
    if (await Markdown.exists({ batchId })) {
      return res.status(400).json({ error: 'This batch already has a markdown' })
    }
    const markdown = await Markdown.create(pick(req.body, FIELDS))
    res.status(201).json(markdown)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function updateMarkdown (req, res, next) {
  try {
    const markdown = isValidId(req.params.id) ? await Markdown.findById(req.params.id) : null
    if (!markdown) return res.status(404).json({ error: 'Markdown not found' })
    // The batch of a markdown never changes; only the rate and the status can
    const changes = pick(req.body, ['discountRate', 'status'])
    if (changes.discountRate !== undefined && !isValidDiscountRate(changes.discountRate)) {
      return res.status(400).json({ error: 'Discount rate must be a whole number between 1 and 90' })
    }
    markdown.set(changes)
    await markdown.save()
    res.status(200).json(markdown)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function deleteMarkdown (req, res, next) {
  try {
    const deleted = isValidId(req.params.id) ? await Markdown.findByIdAndDelete(req.params.id) : null
    if (!deleted) return res.status(404).json({ error: 'Markdown not found' })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
}
