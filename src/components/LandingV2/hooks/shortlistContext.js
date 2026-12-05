import { createContext, useContext } from 'react'

// One shortlist for the whole Version 2 page, so Products and Occasions add to the same tray.
export const ShortlistContext = createContext(null)

export function useShortlistContext() {
  const value = useContext(ShortlistContext)
  if (!value) throw new Error('useShortlistContext must be used inside <ShortlistProvider>')
  return value
}
