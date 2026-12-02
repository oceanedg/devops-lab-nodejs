// src/hooks/useSales.js
import useCollection from './useCollection'

/** Sales recorded on batches (epic Outcome Tracking). */
export default function useSales() {
  const { items, ...rest } = useCollection('/api/sales')
  return { sales: items, ...rest }
}
