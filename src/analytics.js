// Optional Google Analytics 4 (free). Nothing loads until VITE_GA_ID is set at build time AND
// the visitor accepts analytics cookies. Without an ID, track() does nothing.
const GA_ID = import.meta.env.VITE_GA_ID || ''
const KEY = 'gi-analytics-consent'

export const analyticsConfigured = GA_ID !== ''

export function getConsent() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

let started = false
export function startAnalytics() {
  if (started || !analyticsConfigured || getConsent() !== 'yes') return
  started = true
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() { window.dataLayer.push(arguments) } // gtag.js needs the arguments object itself
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(s)
}

export function setConsent(yes) {
  try { localStorage.setItem(KEY, yes ? 'yes' : 'no') } catch { /* private window: ask again next time */ }
  if (yes) startAnalytics()
}

// Event names only, never personal details.
export function track(name, params = {}) {
  if (started) window.gtag('event', name, params)
}
