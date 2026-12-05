import { useState } from 'react'

// The visitor's shortlist: product id → quantity (null when they did not pick one).
// Kept in order of adding, so the tray shows the newest last.
export function useShortlist() {
  const [items, setItems] = useState([]) // [{ id, qty }]

  const has = (id) => items.some((i) => i.id === id)
  const add = (id, qty = null) =>
    setItems((list) => (list.some((i) => i.id === id) ? list.map((i) => (i.id === id ? { id, qty } : i)) : [...list, { id, qty }]))
  // Add several at once (e.g. a whole occasion kit); existing ones get the new quantity
  const addMany = (entries) =>
    setItems((list) =>
      entries.reduce(
        (acc, e) => (acc.some((i) => i.id === e.id) ? acc.map((i) => (i.id === e.id ? e : i)) : [...acc, e]),
        list,
      ),
    )
  const remove = (id) => setItems((list) => list.filter((i) => i.id !== id))
  const toggle = (id) => (has(id) ? remove(id) : add(id))
  const clear = () => setItems([])

  return { items, has, add, addMany, remove, toggle, clear }
}
