// src/hooks/useCollection.js
import { useCallback, useEffect, useState } from 'react'
import { api } from '../api'

/**
 * Generic custom hook for one entity of our API.
 * It keeps the list, the loading and error states, and gives the
 * create / update / remove actions, so the pages stay simple.
 */
export default function useCollection(endpoint) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Load the list from the API. The state is updated in the callbacks,
  // when the answer arrives.
  const fetchItems = useCallback(() => {
    return api(endpoint)
      .then((data) => {
        setItems(data)
        setError('')
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false))
  }, [endpoint])

  // Runs once when the page opens
  useEffect(() => {
    fetchItems()
  }, [fetchItems])

  function reload() {
    setLoading(true)
    return fetchItems()
  }

  async function create(data) {
    const created = await api(endpoint, { method: 'POST', body: JSON.stringify(data) })
    setItems((prev) => [...prev, created])
    return created
  }

  // Errors of update and remove are shown on the page
  async function update(id, changes) {
    try {
      const updated = await api(`${endpoint}/${id}`, { method: 'PUT', body: JSON.stringify(changes) })
      setItems((prev) => prev.map((item) => (item._id === id ? updated : item)))
    } catch (e) {
      setError(e.message)
    }
  }

  async function remove(id) {
    try {
      await api(`${endpoint}/${id}`, { method: 'DELETE' })
      setItems((prev) => prev.filter((item) => item._id !== id))
    } catch (e) {
      setError(e.message)
    }
  }

  return { items, loading, error, reload, create, update, remove }
}
