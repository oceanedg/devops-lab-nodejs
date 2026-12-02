// src/hooks/useProducts.js
import useCollection from './useCollection'

/** Products of the catalogue (epic Catalogue & Batch Registration). */
export default function useProducts() {
  const { items, ...rest } = useCollection('/api/products')
  return { products: items, ...rest }
}
