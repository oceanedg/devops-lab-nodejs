/**
 * Unit tests: the FreshTrack rules alone, with no Express and no MongoDB.
 */
import { describe, it, expect } from 'vitest'
import {
  ALERT_DAYS,
  daysUntil,
  isExpired,
  computeBatchStatus,
  isValidDiscountRate,
  isValidProduct
} from '../../src/utils/freshtrackRules.js'

const TODAY = new Date('2026-11-30T10:00:00Z')

describe('daysUntil', () => {
  it('counts the days between today and the expiry date', () => {
    expect(daysUntil('2026-12-05', TODAY)).toBe(5)
    expect(daysUntil('2026-11-30', TODAY)).toBe(0)
    expect(daysUntil('2026-11-28', TODAY)).toBe(-2)
  })
})

describe('isExpired', () => {
  it('returns true when the date is before today', () => {
    expect(isExpired('2026-11-29', TODAY)).toBe(true)
  })

  it('returns false for today and later', () => {
    expect(isExpired('2026-11-30', TODAY)).toBe(false)
    expect(isExpired('2027-01-01', TODAY)).toBe(false)
  })
})

describe('computeBatchStatus', () => {
  it('keeps a batch in-stock when expiry is far', () => {
    expect(computeBatchStatus('2026-12-20', 'in-stock', TODAY)).toBe('in-stock')
  })

  it(`moves a batch to at-risk ${ALERT_DAYS} days before expiry`, () => {
    expect(computeBatchStatus('2026-12-03', 'in-stock', TODAY)).toBe('at-risk')
    expect(computeBatchStatus('2026-12-04', 'in-stock', TODAY)).toBe('in-stock')
  })

  it('withdraws a batch whose expiry date has passed', () => {
    expect(computeBatchStatus('2026-11-25', 'at-risk', TODAY)).toBe('withdrawn')
  })

  it('never changes a final status', () => {
    expect(computeBatchStatus('2026-12-01', 'sold-out', TODAY)).toBe('sold-out')
    expect(computeBatchStatus('2027-01-01', 'withdrawn', TODAY)).toBe('withdrawn')
  })
})

describe('isValidDiscountRate', () => {
  it('accepts a whole rate between 1 and 90', () => {
    expect(isValidDiscountRate(1)).toBe(true)
    expect(isValidDiscountRate(30)).toBe(true)
    expect(isValidDiscountRate(90)).toBe(true)
  })

  it('refuses 0, more than 90, decimals and text', () => {
    expect(isValidDiscountRate(0)).toBe(false)
    expect(isValidDiscountRate(95)).toBe(false)
    expect(isValidDiscountRate(12.5)).toBe(false)
    expect(isValidDiscountRate('30')).toBe(false)
  })
})

describe('isValidProduct', () => {
  it('returns true for a valid product', () => {
    expect(isValidProduct({ name: 'Yogurt', category: 'Dairy', barcode: '3017620422003' })).toBe(true)
  })

  it('returns false if a field is missing or wrong', () => {
    expect(isValidProduct(null)).toBe(false)
    expect(isValidProduct({ category: 'Dairy', barcode: '3017620422003' })).toBe(false)
    expect(isValidProduct({ name: 'Yogurt', category: 42, barcode: '3017620422003' })).toBe(false)
    expect(isValidProduct({ name: 'Yogurt', category: 'Dairy', barcode: 'ABC' })).toBe(false)
  })
})
