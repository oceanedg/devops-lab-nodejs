/**
 * Test database helper for the integration tests.
 * Each test file uses its own database (freshtrack-test-<name>), so the
 * tests never touch the real freshtrack data and files can run in parallel.
 * - In GitHub Actions, MONGO_TEST_URI points to a MongoDB service container.
 * - On our computers, MONGO_URI from .env (MongoDB Atlas) is used.
 */
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config({ quiet: true })

export async function connectTestDb (name) {
  const uri = process.env.MONGO_TEST_URI || process.env.MONGO_URI
  if (!uri) throw new Error('Integration tests need MONGO_TEST_URI or MONGO_URI (.env)')
  await mongoose.connect(uri, { dbName: `freshtrack-test-${name}` })
  // Build the unique indexes (barcode, one markdown per batch) before testing
  await Promise.all(Object.values(mongoose.models).map((model) => model.init()))
}

export async function clearTestDb () {
  const collections = Object.values(mongoose.connection.collections)
  await Promise.all(collections.map((collection) => collection.deleteMany({})))
}

export async function closeTestDb () {
  const collections = Object.values(mongoose.connection.collections)
  await Promise.all(collections.map((collection) => collection.drop().catch(() => {})))
  await mongoose.disconnect()
}

/** A date n days from today, written YYYY-MM-DD. */
export function inDays (n) {
  const date = new Date()
  date.setUTCDate(date.getUTCDate() + n)
  return date.toISOString().slice(0, 10)
}

/** A valid id that matches no document. */
export const UNKNOWN_ID = '64b000000000000000000000'
