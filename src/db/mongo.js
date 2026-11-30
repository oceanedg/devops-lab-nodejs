/**
 * MongoDB Atlas connection (Lab 7).
 * Mongoose uses the official MongoDB driver underneath, so this single
 * connection serves both our Mongoose models and getDb().
 */
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

export async function connectToDb (uri = process.env.MONGO_URI) {
  if (!uri) throw new Error('MONGO_URI is missing: create a .env file')
  await mongoose.connect(uri)
  console.log('Connected to MongoDB :', mongoose.connection.db.databaseName)
}

export function getDb () {
  return mongoose.connection.db
}

export async function disconnectFromDb () {
  await mongoose.disconnect()
}
