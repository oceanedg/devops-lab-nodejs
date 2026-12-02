/**
 * Product model: a catalogue item (epic Catalogue & Batch Registration).
 */
import mongoose from 'mongoose'

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    barcode: { type: String, required: true, unique: true, trim: true }
  },
  { timestamps: true }
)

// Query helper: Product.find().byCategory('Dairy')
productSchema.query.byCategory = function (category) {
  return this.where({ category })
}

export default mongoose.models.Product || mongoose.model('Product', productSchema, 'products')
