/**
 * Product controller: business logic of /api/products.
 */
import Product from '../models/product.model.js'
import { isValidId, missingFields, pick, handleError } from './helpers.js'

const FIELDS = ['name', 'category', 'barcode']

export async function listProducts (req, res, next) {
  try {
    const query = Product.find()
    if (req.query.category) query.byCategory(req.query.category)
    res.status(200).json(await query.lean())
  } catch (err) {
    next(err)
  }
}

export async function getProduct (req, res, next) {
  try {
    const product = isValidId(req.params.id) ? await Product.findById(req.params.id).lean() : null
    if (!product) return res.status(404).json({ error: 'Product not found' })
    res.status(200).json(product)
  } catch (err) {
    next(err)
  }
}

export async function createProduct (req, res, next) {
  try {
    const missing = missingFields(req.body, FIELDS)
    if (missing.length > 0) return res.status(400).json({ error: 'Missing required fields', fields: missing })
    // Business rule (SCRUM-49): one barcode = one product
    if (await Product.exists({ barcode: req.body.barcode })) {
      return res.status(400).json({ error: 'Barcode already exists' })
    }
    const product = await Product.create(pick(req.body, FIELDS))
    res.status(201).json(product)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function updateProduct (req, res, next) {
  try {
    const product = isValidId(req.params.id) ? await Product.findById(req.params.id) : null
    if (!product) return res.status(404).json({ error: 'Product not found' })
    const changes = pick(req.body, FIELDS)
    if (changes.barcode && await Product.exists({ barcode: changes.barcode, _id: { $ne: product._id } })) {
      return res.status(400).json({ error: 'Barcode already exists' })
    }
    product.set(changes)
    await product.save()
    res.status(200).json(product)
  } catch (err) {
    handleError(err, res, next)
  }
}

export async function deleteProduct (req, res, next) {
  try {
    const deleted = isValidId(req.params.id) ? await Product.findByIdAndDelete(req.params.id) : null
    if (!deleted) return res.status(404).json({ error: 'Product not found' })
    res.status(204).end()
  } catch (err) {
    next(err)
  }
}
