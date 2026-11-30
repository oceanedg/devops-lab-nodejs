/**
 * Markdown model: a price cut proposed on a batch (epic Markdown).
 */
import mongoose from 'mongoose'

const markdownSchema = new mongoose.Schema(
  {
    // unique: a batch can have only one markdown (SRS FR-3.5)
    batchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Batch', required: true, unique: true },
    discountRate: { type: Number, required: true, min: 1, max: 90 },
    status: { type: String, enum: ['proposed', 'validated', 'rejected'], default: 'proposed' }
  },
  { timestamps: true }
)

// Query helper: Markdown.find().byStatus('validated')
markdownSchema.query.byStatus = function (status) {
  return this.where({ status })
}

export default mongoose.models.Markdown || mongoose.model('Markdown', markdownSchema, 'markdowns')
