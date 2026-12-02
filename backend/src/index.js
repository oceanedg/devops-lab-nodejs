/**
 * App entrypoint: connect to MongoDB Atlas first, then start the server.
 * The Express app stays in app.js so tests can import it without a port.
 */
import app from './app.js'
import { connectToDb } from './db/mongo.js'

const PORT = process.env.PORT || 3000

async function start () {
  await connectToDb()
  app.listen(PORT, () => {
    console.log(`API running at http://localhost:${PORT}`)
  })
}

start().catch((err) => {
  console.error('Could not start the API:', err.message)
  process.exit(1)
})
