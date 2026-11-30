/**
 * Product routes (auto-mounted by src/app.js).
 * MVC: this file only maps each endpoint to a controller function.
 * The data is in models/product.model.js and the logic in controllers/product.controller.js.
 */
import { Router } from 'express'
import {
  listProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct
} from '../../controllers/product.controller.js'

const router = Router()

router.get('/api/products', listProducts)
router.get('/api/products/:id', getProduct)
router.post('/api/products', createProduct)
router.put('/api/products/:id', updateProduct)
router.delete('/api/products/:id', deleteProduct)

export default router
