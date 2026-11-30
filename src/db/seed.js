/**
 * Seed script: fills the freshtrack database with example data.
 * Run with: npm run seed  (it replaces the 4 FreshTrack collections).
 */
import { connectToDb, disconnectFromDb } from './mongo.js'
import Product from '../models/product.model.js'
import Batch from '../models/batch.model.js'
import Markdown from '../models/markdown.model.js'
import Sale from '../models/sale.model.js'

function inDays (n) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + n)
  return date.toISOString().slice(0, 10)
}

async function seed () {
  await connectToDb()
  await Promise.all([Product, Batch, Markdown, Sale].map((model) => model.deleteMany({})))

  const [yogurt, ham, salmon] = await Product.create([
    { name: 'Organic yogurt 4x125g', category: 'Dairy', barcode: '3017620422003' },
    { name: 'Sliced ham 4 slices', category: 'Deli', barcode: '3266980013411' },
    { name: 'Smoked salmon 100g', category: 'Fish', barcode: '3560070912345' }
  ])
  const [yogurtBatch, hamBatch] = await Batch.create([
    { productId: yogurt._id, quantity: 24, expiryDate: inDays(10) },
    { productId: ham._id, quantity: 12, expiryDate: inDays(2) },
    { productId: salmon._id, quantity: 8, expiryDate: inDays(1) }
  ])
  await Markdown.create({ batchId: hamBatch._id, discountRate: 30 })
  await Sale.create({ batchId: yogurtBatch._id, quantity: 3, price: 2.49 })

  for (const model of [Product, Batch, Markdown, Sale]) {
    console.log(`${model.collection.name}: ${await model.countDocuments()} documents`)
  }
  await disconnectFromDb()
}

seed().catch(async (err) => {
  console.error('Seed failed:', err.message)
  await disconnectFromDb()
  process.exit(1)
})
