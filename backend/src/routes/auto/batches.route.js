/**
 * Batch routes (auto-mounted by src/app.js).
 * MVC: this file only maps each endpoint to a controller function.
 * The data is in models/batch.model.js and the logic in controllers/batch.controller.js.
 */
import { Router } from 'express'
import {
  listBatches,
  getBatch,
  createBatch,
  updateBatch,
  deleteBatch
} from '../../controllers/batch.controller.js'

const router = Router()

router.get('/api/batches', listBatches)
router.get('/api/batches/:id', getBatch)
router.post('/api/batches', createBatch)
router.put('/api/batches/:id', updateBatch)
router.delete('/api/batches/:id', deleteBatch)

export default router
