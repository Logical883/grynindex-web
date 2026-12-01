// Shared helpers and links. Page copy lives in content.js.

// Home sections are linked with a hash on the home page and "/#id" from inner pages.
export const path = typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/+$/, '') || '/'
export const isHome = path === '/'
export const sec = (id) => (isHome ? `#${id}` : `/#${id}`)

// External student-accommodation booking portal (opens in a new tab).
export const ACCOMMODATION_URL = 'https://grynindex-accommodation.studentacco.com/'
export const img = (name) => `/images/${name}`

export const socials = [
  { name: 'TikTok', href: 'https://www.tiktok.com/@grynindex' },
  { name: 'Instagram', href: 'https://www.instagram.com/grynindexinitiative' },
  { name: 'Facebook', href: 'https://www.facebook.com/grynindexinitiative' },
  { name: 'X', href: 'https://x.com/grynindex' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/gryn-index-initiative' },
]
