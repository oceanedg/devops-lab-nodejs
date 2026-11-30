/**
 * Integration tests: /api/batches with a real MongoDB database.
 * They also check the pre-save middleware and the query helper.
 */
import request from 'supertest'
import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import app from '../../src/app.js'
import Product from '../../src/models/product.model.js'
import Batch from '../../src/models/batch.model.js'
import { connectTestDb, clearTestDb, closeTestDb, inDays, UNKNOWN_ID } from '../helpers/testDb.js'

describe('Batches API (integration)', () => {
  let product

  beforeAll(() => connectTestDb('batches'))
  beforeEach(async () => {
    await clearTestDb()
    product = await Product.create({ name: 'Yogurt', category: 'Dairy', barcode: '3017620422003' })
  })
  afterAll(() => closeTestDb())

  it('creates a batch far from expiry as in-stock', async () => {
    const res = await request(app).post('/api/batches')
      .send({ productId: product._id, quantity: 24, expiryDate: inDays(10) })
    expect(res.status).toBe(201)
    expect(res.body.status).toBe('in-stock')
  })

  it('sets a batch close to expiry to at-risk by itself (middleware)', async () => {
    const res = await request(app).post('/api/batches')
      .send({ productId: product._id, quantity: 12, expiryDate: inDays(2) })
    expect(res.status).toBe(201)
    expect(res.body.status).toBe('at-risk')
  })

  it('recomputes the status when the expiry date is updated', async () => {
    const batch = await Batch.create({ productId: product._id, quantity: 5, expiryDate: inDays(10) })
    const res = await request(app).put(`/api/batches/${batch._id}`).send({ expiryDate: inDays(1) })
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('at-risk')
  })

  it('returns only at-risk batches with ?status=at-risk (query helper)', async () => {
    await Batch.create([
      { productId: product._id, quantity: 5, expiryDate: inDays(10) },
      { productId: product._id, quantity: 5, expiryDate: inDays(1) }
    ])
    const res = await request(app).get('/api/batches?status=at-risk')
    expect(res.status).toBe(200)
    expect(res.body.length).toBe(1)
    expect(res.body[0].status).toBe('at-risk')
  })

  it('returns 400 when the expiry date is in the past (SCRUM-48)', async () => {
    const res = await request(app).post('/api/batches')
      .send({ productId: product._id, quantity: 5, expiryDate: '2020-01-01' })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Expiry date is in the past')
  })

  it('returns 400 when the product does not exist', async () => {
    const res = await request(app).post('/api/batches')
      .send({ productId: UNKNOWN_ID, quantity: 5, expiryDate: inDays(10) })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Product not found')
  })

  it('returns 400 when a field is missing or invalid', async () => {
    expect((await request(app).post('/api/batches').send({})).status).toBe(400)
    const res = await request(app).post('/api/batches')
      .send({ productId: product._id, quantity: 0, expiryDate: inDays(10) })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Invalid data')
  })

  it('reads and deletes a batch, or returns 404', async () => {
    const batch = await Batch.create({ productId: product._id, quantity: 5, expiryDate: inDays(10) })
    expect((await request(app).get(`/api/batches/${batch._id}`)).status).toBe(200)
    expect((await request(app).delete(`/api/batches/${batch._id}`)).status).toBe(204)
    expect((await request(app).get(`/api/batches/${batch._id}`)).status).toBe(404)
  })
})
