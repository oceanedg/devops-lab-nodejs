import request from 'supertest'
import { describe, it, expect } from 'vitest'
import app from '../src/app.js'

describe('GET /api', () => {
  it('returns the welcome message used by the React frontend', async () => {
    const res = await request(app).get('/api')
    expect(res.status).toBe(200)
    expect(res.body.message).toBe('Welcome to the FreshTrack API')
  })
})
