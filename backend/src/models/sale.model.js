/**
 * Sale model: units sold from a batch (epic Outcome Tracking).
 */
import mongoose from 'mongoose'

const saleSchema = new mongoose.Schema(
  {
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
)

// Query helper: Sale.find().forBatch(batchId)
saleSchema.query.forBatch = function (batchId) {
  return this.where({ batchId })
}

export default mongoose.models.Sale || mongoose.model('Sale', saleSchema, 'sales')
