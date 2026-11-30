/**
 * Markdown routes (auto-mounted by src/app.js).
 * MVC: this file only maps each endpoint to a controller function.
 * The data is in models/markdown.model.js and the logic in controllers/markdown.controller.js.
 */
import { Router } from 'express'
import {
  listMarkdowns,
  getMarkdown,
  createMarkdown,
  updateMarkdown,
  deleteMarkdown
} from '../../controllers/markdown.controller.js'

const router = Router()

router.get('/api/markdowns', listMarkdowns)
router.get('/api/markdowns/:id', getMarkdown)
router.post('/api/markdowns', createMarkdown)
router.put('/api/markdowns/:id', updateMarkdown)
router.delete('/api/markdowns/:id', deleteMarkdown)

export default router
