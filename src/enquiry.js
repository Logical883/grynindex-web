// Shared submit logic for every website form. Forms post JSON to server/enquiry.php, which
// checks it, emails the right team, keeps a backup copy and passes it to the CRM once connected.
// Set VITE_ENQUIRY_ENDPOINT in the hosting environment. Until it is set, forms say that online
// submission is not connected instead of pretending to succeed.
import { useState } from 'react'
import { track } from './analytics'

const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT
const SOURCE_KEY = 'gi-source'

/* How the visitor arrived (campaign tags, referring site, first page), kept for this browser tab only. */
export function rememberSource() {
  try {
    if (sessionStorage.getItem(SOURCE_KEY)) return
    const q = new URLSearchParams(window.location.search)
    const cut = (v) => (v || '').slice(0, 120)
    let referrer = ''
    try { referrer = new URL(document.referrer).hostname } catch { /* typed address or bookmark */ }
    sessionStorage.setItem(SOURCE_KEY, JSON.stringify({
      sourceName: cut(q.get('utm_source')), sourceMedium: cut(q.get('utm_medium')), sourceCampaign: cut(q.get('utm_campaign')),
      sourceReferrer: referrer === window.location.hostname ? '' : cut(referrer), sourceLanding: cut(window.location.pathname),
    }))
  } catch { /* storage blocked: the enquiry is sent without source details */ }
}

function readSource() {
  try { return JSON.parse(sessionStorage.getItem(SOURCE_KEY)) || {} } catch { return {} }
}

/* status: idle | sending | sent | error | offline */
export function useEnquiry(type) {
  const [state, setState] = useState({ status: 'idle', message: '', reference: '' })
  const submit = async (e, extra = {}) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (fd.get('website_url')) { setState({ status: 'sent', message: '', reference: '' }); return } // filled only by bots
    const data = {}
    for (const [k, v] of fd.entries()) {
      if (k !== 'website_url') data[k] = k in data ? [].concat(data[k], v) : v
    }
    if (!ENDPOINT) { setState({ status: 'offline', message: '', reference: '' }); return }
    setState({ status: 'sending', message: '', reference: '' })
    let message = ''
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, ...extra, ...readSource(), enquiryType: type, sourcePage: window.location.pathname }),
      })
      const body = await res.json().catch(() => ({}))
      if (!res.ok || !body.ok) {
        // The server explains rejected enquiries (missing field, too many attempts).
        if (res.status === 422 || res.status === 429) message = body.error || ''
        throw new Error(`HTTP ${res.status}`)
      }
      track('form_submitted', { form_type: type })
      setState({ status: 'sent', message: '', reference: body.reference || '' })
    } catch {
      setState({ status: 'error', message, reference: '' })
    }
  }
  return { ...state, submit }
}
