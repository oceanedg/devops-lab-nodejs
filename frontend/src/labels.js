import { formatDate } from './api'

/** Map each batch id to a readable label: "Sliced ham (exp. 04/12/2026)". */
export function batchLabels(batches, products) {
  const productNames = Object.fromEntries(products.map((p) => [p._id, p.name]))
  return Object.fromEntries(batches.map((b) => [
    b._id,
    `${productNames[b.productId] || 'Unknown product'} (exp. ${formatDate(b.expiryDate)})`,
  ]))
}
