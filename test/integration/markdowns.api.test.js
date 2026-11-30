/**
 * Integration tests: /api/markdowns with a real MongoDB database.
 */
import request from 'supertest'
import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import app from '../../src/app.js'
import Product from '../../src/models/product.model.js'
import Batch from '../../src/models/batch.model.js'
import Markdown from '../../src/models/markdown.model.js'
import { connectTestDb, clearTestDb, closeTestDb, inDays, UNKNOWN_ID } from '../helpers/testDb.js'

describe('Markdowns API (integration)', () => {
  let batch

  beforeAll(() => connectTestDb('markdowns'))
  beforeEach(async () => {
    await clearTestDb()
    const product = await Product.create({ name: 'Ham', category: 'Deli', barcode: '3266980013411' })
    batch = await Batch.create({ productId: product._id, quantity: 12, expiryDate: inDays(2) })
  })
  afterAll(() => closeTestDb())

  it('creates a markdown on a batch, proposed by default', async () => {
    const res = await request(app).post('/api/markdowns').send({ batchId: batch._id, discountRate: 30 })
    expect(res.status).toBe(201)
    expect(res.body.status).toBe('proposed')
    expect(await Markdown.countDocuments()).toBe(1)
  })

  it('returns 400 for a second markdown on the same batch (SCRUM-46)', async () => {
    await Markdown.create({ batchId: batch._id, discountRate: 30 })
    const res = await request(app).post('/api/markdowns').send({ batchId: batch._id, discountRate: 40 })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('This batch already has a markdown')
  })

  it('returns 400 when the batch does not exist', async () => {
    const res = await request(app).post('/api/markdowns').send({ batchId: UNKNOWN_ID, discountRate: 30 })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Batch not found')
  })

  it('returns 400 when the rate is not between 1 and 90', async () => {
    const res = await request(app).post('/api/markdowns').send({ batchId: batch._id, discountRate: 95 })
    expect(res.status).toBe(400)
  })

  it('lets the manager validate a markdown, and filters by status', async () => {
    const markdown = await Markdown.create({ batchId: batch._id, discountRate: 30 })
    const res = await request(app).put(`/api/markdowns/${markdown._id}`).send({ status: 'validated' })
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('validated')
    const list = await request(app).get('/api/markdowns?status=validated')
    expect(list.body.length).toBe(1)
  })

  it('reads and deletes a markdown, or returns 404', async () => {
    const markdown = await Markdown.create({ batchId: batch._id, discountRate: 30 })
    expect((await request(app).get(`/api/markdowns/${markdown._id}`)).status).toBe(200)
    expect((await request(app).delete(`/api/markdowns/${markdown._id}`)).status).toBe(204)
    expect((await request(app).get(`/api/markdowns/${markdown._id}`)).status).toBe(404)
  })
})
