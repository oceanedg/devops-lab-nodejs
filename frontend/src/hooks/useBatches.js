// src/hooks/useBatches.js
import useCollection from './useCollection'

/** Batches and their expiry status (epic Expiry Monitoring & Alerts). */
export default function useBatches() {
  const { items, update, ...rest } = useCollection('/api/batches')

  // Withdraw a batch from the shelves (status becomes final)
  function withdrawBatch(id) {
    return update(id, { status: 'withdrawn' })
  }

  return { batches: items, update, withdrawBatch, ...rest }
}
