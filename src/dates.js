// 2027-01-15 -> "15 January 2027"
export const longDate = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

// Event times are shown in the event's own time, exactly as written in content/events.
export function eventWhen(e) {
  if (!e.start) return ''
  const [date, time = ''] = e.start.split('T')
  const end = e.end?.split('T')
  const sameDay = end?.[0] === date
  const hours = time.slice(0, 5) + (sameDay && end[1] ? ` to ${end[1].slice(0, 5)}` : '')
  return `${longDate(date)}${end && !sameDay ? ` to ${longDate(end[0])}` : ''}${hours ? `, ${hours}` : ''}`
}
