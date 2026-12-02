/**
 * Integration tests: /api/products through Express, the controller,
 * the Mongoose model and a real MongoDB database.
 */
import request from 'supertest'
import { describe, it, expect, beforeAll, beforeEach, afterAll } from 'vitest'
import app from '../../src/app.js'
import Product from '../../src/models/product.model.js'
import { connectTestDb, clearTestDb, closeTestDb, UNKNOWN_ID } from '../helpers/testDb.js'

const yogurt = { name: 'Organic yogurt 4x125g', category: 'Dairy', barcode: '3017620422003' }
const ham = { name: 'Sliced ham 4 slices', category: 'Deli', barcode: '3266980013411' }

describe('Products API (integration)', () => {
  beforeAll(() => connectTestDb('products'))
  beforeEach(() => clearTestDb())
  afterAll(() => closeTestDb())

  it('creates a product and then returns it in the list', async () => {
    const createRes = await request(app).post('/api/products').send(yogurt)
    expect(createRes.status).toBe(201)
    expect(createRes.body).toHaveProperty('_id')

    const listRes = await request(app).get('/api/products')
    expect(listRes.status).toBe(200)
    expect(listRes.body.length).toBe(1)
    expect(listRes.body[0].name).toBe(yogurt.name)
  })

  it('really stores the product in MongoDB', async () => {
    await request(app).post('/api/products').send(yogurt)
    expect(await Product.countDocuments()).toBe(1)
  })

  it('filters by category with the query helper', async () => {
    await Product.create([yogurt, ham])
    const res = await request(app).get('/api/products?category=Dairy')
    expect(res.status).toBe(200)
    expect(res.body.map((p) => p.name)).toEqual([yogurt.name])
  })

  it('returns one product by id, or 404', async () => {
    const product = await Product.create(yogurt)
    expect((await request(app).get(`/api/products/${product._id}`)).body.barcode).toBe(yogurt.barcode)
    expect((await request(app).get(`/api/products/${UNKNOWN_ID}`)).status).toBe(404)
    expect((await request(app).get('/api/products/not-an-id')).status).toBe(404)
  })

  it('returns 400 when a field is missing', async () => {
    const res = await request(app).post('/api/products').send({ name: 'No barcode' })
    expect(res.status).toBe(400)
    expect(res.body.fields).toEqual(['category', 'barcode'])
  })

  it('returns 400 when the barcode already exists (SCRUM-49)', async () => {
    await Product.create(yogurt)
    const res = await request(app).post('/api/products').send({ ...yogurt, name: 'Other yogurt' })
    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Barcode already exists')
  })

  it('updates a product, or returns 404', async () => {
    const product = await Product.create(yogurt)
    const res = await request(app).put(`/api/products/${product._id}`).send({ category: 'Fresh dairy' })
    expect(res.status).toBe(200)
    expect(res.body.category).toBe('Fresh dairy')
    expect((await request(app).put(`/api/products/${UNKNOWN_ID}`).send({ category: 'X' })).status).toBe(404)
  })

  it('deletes a product, or returns 404', async () => {
    const product = await Product.create(yogurt)
    expect((await request(app).delete(`/api/products/${product._id}`)).status).toBe(204)
    expect(await Product.countDocuments()).toBe(0)
    expect((await request(app).delete(`/api/products/${product._id}`)).status).toBe(404)
  })
})
