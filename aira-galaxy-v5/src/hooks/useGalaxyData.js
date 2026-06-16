import { useEffect, useState, useCallback } from 'react'

/**
 * Galaxy CRUD state — persisted to localStorage; broadcasts updates
 * across components via a 'galaxy:update' event.
 *
 * `add()` automatically stamps `createdAt` so the NEW badge can expire
 * after 24h (see src/lib/isNew.js).
 */
export default function useGalaxyData(key, defaults = []) {
  const storageKey = `galaxy:${key}`

  const read = useCallback(() => {
    if (typeof window === 'undefined') return defaults
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) return JSON.parse(raw)
    } catch (_) {}
    return defaults
  }, [storageKey, defaults])

  const [items, setItems] = useState(read)

  useEffect(() => {
    const sync = (e) => {
      if (e?.detail?.key && e.detail.key !== storageKey) return
      setItems(read())
    }
    window.addEventListener('storage', sync)
    window.addEventListener('galaxy:update', sync)
    return () => {
      window.removeEventListener('storage', sync)
      window.removeEventListener('galaxy:update', sync)
    }
  }, [read, storageKey])

  const persist = (next) => {
    setItems(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
      window.dispatchEvent(new CustomEvent('galaxy:update', { detail: { key: storageKey } }))
    } catch (_) {}
  }

  const add = (item) =>
    persist([
      ...items,
      {
        ...item,
        id: item.id ?? Date.now(),
        createdAt: item.createdAt ?? new Date().toISOString(),
      },
    ])
  const update = (id, patch) => persist(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  const remove = (id) => persist(items.filter((i) => i.id !== id))
  const reset = () => persist(defaults)

  return { items, add, update, remove, reset, setAll: persist }
}
