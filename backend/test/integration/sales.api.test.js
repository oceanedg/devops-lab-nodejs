/**
 * Integration tests: /api/sales with a real MongoDB database.
 */
import request from 'supertest'
import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import app from '../../src/app.js'
import Product from '../../src/models/product.model.js'
import Batch from '../../src/models/batch.model.js'
import Sale from '../../src/models/sale.model.js'
import { connectTestDb, clearTestDb, closeTestDb, inDays, UNKNOWN_ID } from '../helpers/testDb.js'

describe('Sales API (integration)', () => {
  let batch

  beforeAll(() => connectTestDb('sales'))
  beforeEach(async () => {
    await clearTestDb()
    const product = await Product.create({ name: 'Yogurt', category: 'Dairy', barcode: '3017620422003' })
    batch = await Batch.create({ productId: product._id, quantity: 24, expiryDate: inDays(10) })
  })
  afterAll(() => closeTestDb())

  it('records a sale and then returns it in the list', async () => {
    const createRes = await request(app).post('/api/sales').send({ batchId: batch._id, quantity: 3, price: 2.49 })
    expect(createRes.status).toBe(201)
    expect(createRes.body).toHaveProperty('date')

    const listRes = await request(app).get('/api/sales')
    expect(listRes.status).toBe(200)
    expect(listRes.body.length).toBe(1)
  })

  it('returns 400 when the batch does not exist (SCRUM-47)', async () => {
    const res = await request(app).post('/api/sales').send({ batchId: UNKNOWN_ID, quantity: 3, price: 2.49 })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Batch not found')
  })

  it('returns 400 when a field is missing', async () => {
    const res = await request(app).post('/api/sales').send({ batchId: batch._id })
    expect(res.status).toBe(400)
    expect(res.body.fields).toEqual(['quantity', 'price'])
  })

  it('lists the sales of one batch with the query helper', async () => {
    await Sale.create({ batchId: batch._id, quantity: 1, price: 2 })
    const res = await request(app).get(`/api/sales?batchId=${batch._id}`)
    expect(res.body.length).toBe(1)
  })

  it('updates, reads and deletes a sale, or returns 404', async () => {
    const sale = await Sale.create({ batchId: batch._id, quantity: 1, price: 2 })
    expect((await request(app).put(`/api/sales/${sale._id}`).send({ quantity: 4 })).body.quantity).toBe(4)
    expect((await request(app).get(`/api/sales/${sale._id}`)).status).toBe(200)
    expect((await request(app).delete(`/api/sales/${sale._id}`)).status).toBe(204)
    expect((await request(app).get(`/api/sales/${UNKNOWN_ID}`)).status).toBe(404)
  })
})
