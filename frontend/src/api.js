/**
 * Small helper around fetch for our API.
 * It throws an Error with the message sent by the backend (for example
 * "Barcode already exists"), so the forms can show it to the user.
 */
export async function api(path, options = {}) {
  const res = await fetch(path, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  })
  if (res.status === 204) return null
  const data = await res.json().catch(() => null)
  if (!res.ok) throw new Error(data?.error || data?.message || `HTTP ${res.status}`)
  return data
}

/** Format a date as dd/mm/yyyy. */
export function formatDate(value) {
  return value ? new Date(value).toLocaleDateString('en-GB') : ''
}
