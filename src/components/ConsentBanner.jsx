import { useState } from 'react'
import { analyticsConfigured, getConsent, setConsent } from '../analytics'

/* Shown only when analytics is configured and the visitor has not chosen yet. */
export default function ConsentBanner() {
  const [open, setOpen] = useState(() => analyticsConfigured && !getConsent())
  if (!open) return null
  const choose = (yes) => { setConsent(yes); setOpen(false) }
  return (
    <section className="consent" aria-label="Analytics cookies">
      <p>We would like to use analytics cookies to understand how this website is used. See our <a href="/cookie-policy">Cookie Policy</a>.</p>
      <div>
        <button type="button" className="btn btn-outline btn-sm" onClick={() => choose(false)}>Decline</button>
        <button type="button" className="btn btn-dark btn-sm" onClick={() => choose(true)}>Accept</button>
      </div>
    </section>
  )
}
