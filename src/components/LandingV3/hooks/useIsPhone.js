import { useEffect, useState } from 'react'

const QUERY = '(max-width: 767px)'

// True on phone-width screens (below Tailwind's `md`), kept up to date on resize
export function useIsPhone() {
  const [phone, setPhone] = useState(() => window.matchMedia(QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(QUERY)
    const update = () => setPhone(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return phone
}
