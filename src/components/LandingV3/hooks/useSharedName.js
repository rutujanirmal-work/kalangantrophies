import { useSyncExternalStore } from 'react'
import { START_NAME } from '../constants/engraveContent'

// The name typed in the engraving studio (section 2), shared with the process plate (section 5)
let current = START_NAME
const listeners = new Set()

const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
const setSharedName = (name) => {
  current = name
  listeners.forEach((fn) => fn())
}

export function useSharedName() {
  const name = useSyncExternalStore(subscribe, () => current)
  return [name, setSharedName]
}
