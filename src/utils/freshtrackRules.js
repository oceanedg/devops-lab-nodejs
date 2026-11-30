/**
 * FreshTrack business rules, written as pure functions.
 * They use no database and no HTTP, so they can be unit tested alone.
 */

/** A batch becomes at-risk this many days before its expiry date. */
export const ALERT_DAYS = 3

/** Statuses a batch can have. withdrawn and sold-out are final. */
export const BATCH_STATUSES = ['in-stock', 'at-risk', 'withdrawn', 'sold-out']
const FINAL_STATUSES = ['withdrawn', 'sold-out']

const DAY_MS = 24 * 60 * 60 * 1000

function startOfDay (date) {
  const d = new Date(date)
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())
}

/** Number of whole days from today to the expiry date (negative if passed). */
export function daysUntil (expiryDate, today = new Date()) {
  return Math.round((startOfDay(expiryDate) - startOfDay(today)) / DAY_MS)
}

/** True when the expiry date is before today (SRS FR-1.3). */
export function isExpired (expiryDate, today = new Date()) {
  return daysUntil(expiryDate, today) < 0
}

/**
 * Status of a batch, computed from its expiry date (SRS FR-2.2 and FR-2.4).
 * A final status (withdrawn, sold-out) is never changed.
 */
export function computeBatchStatus (expiryDate, currentStatus = 'in-stock', today = new Date()) {
  if (FINAL_STATUSES.includes(currentStatus)) return currentStatus
  const days = daysUntil(expiryDate, today)
  if (days < 0) return 'withdrawn'
  if (days <= ALERT_DAYS) return 'at-risk'
  return 'in-stock'
}

/** A markdown rate is a whole percentage between 1 and 90. */
export function isValidDiscountRate (rate) {
  return Number.isInteger(rate) && rate >= 1 && rate <= 90
}

/** A product needs a name, a category and a barcode of 8 to 14 digits. */
export function isValidProduct (data) {
  if (!data) return false
  if (!data.name || typeof data.name !== 'string') return false
  if (!data.category || typeof data.category !== 'string') return false
  return typeof data.barcode === 'string' && /^\d{8,14}$/.test(data.barcode)
}
