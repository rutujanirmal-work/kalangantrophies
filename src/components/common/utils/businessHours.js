import { SITE_INFO } from '../constants/siteInfo'

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

export const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return m ? `${hour}:${String(m).padStart(2, '0')} ${suffix}` : `${hour} ${suffix}`
}

// Today's day index in shop time (IST): 0 = Sunday … 6 = Saturday
export function getShopDayIndex(now = new Date()) {
  const weekday = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short' }).format(now)
  return ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(weekday)
}

// Returns e.g. { isOpen: true, text: 'Open now · closes 8 PM' }, using shop time (IST).
export function getOpenStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const get = (type) => parts.find((p) => p.type === type)?.value
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  const minutes = Number(get('hour')) * 60 + Number(get('minute'))

  const today = SITE_INFO.hoursByDay[day]
  if (minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { isOpen: true, text: `Open now · closes ${formatTime(today.close)}` }
  }
  if (minutes < toMinutes(today.open)) {
    return { isOpen: false, text: `Closed · opens ${formatTime(today.open)}` }
  }
  const tomorrow = SITE_INFO.hoursByDay[(day + 1) % 7]
  return { isOpen: false, text: `Closed · opens ${formatTime(tomorrow.open)} tomorrow` }
}

// Minutes since midnight right now in shop time (IST), e.g. 14:30 → 870
export function getShopMinutes(now = new Date()) {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .format(now)
    .split(':')
    .map(Number)
  return h * 60 + m
}

export { toMinutes }
