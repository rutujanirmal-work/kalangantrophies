import { useEffect, useRef, useState } from 'react'

let uid = 0

// Turns the typed name into a list of letters with stable ids, so React keeps the letters that did
// not change. Only the typed/deleted part gets new ids: new letters drop in, removed ones are kept
// with `leaving: true` (the scene flies them away, then calls `gone(id)`).
export function useLetters(name) {
  const [letters, setLetters] = useState([])
  const first = useRef(true)

  useEffect(() => {
    setLetters((prev) => {
      const live = prev.filter((l) => !l.leaving)
      let a = 0
      while (a < live.length && a < name.length && live[a].ch === name[a]) a++
      let b = 0
      while (b < live.length - a && b < name.length - a && live[live.length - 1 - b].ch === name[name.length - 1 - b]) b++

      // The first name drops in one letter after another; typed letters drop right away
      const stagger = first.current ? 0.09 : 0
      first.current = false
      const added = [...name.slice(a, name.length - b)].map((ch, i) => ({ id: ++uid, ch, delay: i * stagger }))
      const removed = live.slice(a, live.length - b).map((l) => ({ ...l, leaving: true }))
      const next = [...live.slice(0, a), ...added, ...live.slice(live.length - b)]
      return [...next, ...prev.filter((l) => l.leaving), ...removed]
    })
  }, [name])

  const gone = (id) => setLetters((ls) => ls.filter((l) => l.id !== id))
  return { letters, gone }
}
