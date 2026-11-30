/**
 * Batch model: one delivery of a product with its expiry date
 * (epic Expiry Monitoring & Alerts).
 */
import mongoose from 'mongoose'
import { BATCH_STATUSES, computeBatchStatus } from '../utils/freshtrackRules.js'

const batchSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true, min: 1 },
    expiryDate: { type: Date, required: true },
    status: { type: String, enum: BATCH_STATUSES, default: 'in-stock' }
  },
  { timestamps: true }
)

// Middleware (pre-save hook): before every save, the status is computed
// from the expiry date, so a batch close to expiry becomes at-risk by itself.
batchSchema.pre('save', function () {
  this.status = computeBatchStatus(this.expiryDate, this.status)
})

// Query helpers: Batch.find().byStatus('at-risk') and Batch.find().atRisk()
batchSchema.query.byStatus = function (status) {
  return this.where({ status })
}
batchSchema.query.atRisk = function () {
  return this.where({ status: 'at-risk' })
}

export default mongoose.models.Batch || mongoose.model('Batch', batchSchema, 'batches')
