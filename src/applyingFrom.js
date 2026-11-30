import { useEffect, useState } from 'react'
import { APPLYING_FROM } from './programmes'

// The country a student is applying from (Nigeria / Ghana). Chosen in the home programme finder or on a
// programme list, remembered in this browser, and shared by every list on the page.
const KEY = 'gi-applying-from'
const EVENT = 'gi-applying-from'

function initial() {
  if (typeof window === 'undefined') return ''
  const fromUrl = new URLSearchParams(window.location.search).get('from')
  if (APPLYING_FROM.includes(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(KEY)
    return APPLYING_FROM.includes(saved) ? saved : ''
  } catch {
    return ''
  }
}

export function setApplyingFrom(value) {
  try { window.localStorage.setItem(KEY, value) } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }))
}

export function useApplyingFrom() {
  const [from, setFrom] = useState(initial)
  useEffect(() => {
    const on = (e) => setFrom(e.detail)
    window.addEventListener(EVENT, on)
    return () => window.removeEventListener(EVENT, on)
  }, [])
  return [from, setApplyingFrom]
}
