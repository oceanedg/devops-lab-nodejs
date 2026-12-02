/**
 * Sale routes (auto-mounted by src/app.js).
 * MVC: this file only maps each endpoint to a controller function.
 * The data is in models/sale.model.js and the logic in controllers/sale.controller.js.
 */
import { Router } from 'express'
import {
  listSales,
  getSale,
  createSale,
  updateSale,
  deleteSale
} from '../../controllers/sale.controller.js'

const router = Router()

router.get('/api/sales', listSales)
router.get('/api/sales/:id', getSale)
router.post('/api/sales', createSale)
router.put('/api/sales/:id', updateSale)
router.delete('/api/sales/:id', deleteSale)

export default router
