import { ArrowRight, CircleCheck, TriangleAlert } from 'lucide-react'
import { privacyNotice } from '../legal'

export function Field({ label, required, children, wide, hint }) {
  return (
    <label className={`field ${wide ? 'wide' : ''}`}>
      <span className="field-label">{label}{required && <em aria-hidden="true"> *</em>}</span>
      {children}
      {hint && <small className="field-hint">{hint}</small>}
    </label>
  )
}

export function Select({ name, options, required = true, placeholder = 'Select an option', defaultValue = '' }) {
  return (
    <select name={name} required={required} defaultValue={options.includes(defaultValue) ? defaultValue : ''}>
      <option value="" disabled={required}>{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

// Hidden from people; bots that fill every field reveal themselves.
const Honeypot = () => (
  <div className="hp" aria-hidden="true">
    <label>Leave this field empty<input name="website_url" tabIndex={-1} autoComplete="off" /></label>
  </div>
)

/* Everything below a form's own fields: spam check, privacy acknowledgement, errors, button. */
export function FormEnd({ enquiry, label, notice = privacyNotice }) {
  const { status, message } = enquiry
  return (
    <>
      <Honeypot />
      <label className="privacy-check">
        <input type="checkbox" name="privacyAccepted" value="yes" required />
        <span>{notice} See our <a href="/privacy-policy">Privacy Policy</a>.</span>
      </label>
      {(status === 'error' || status === 'offline') && (
        <div className="form-result bad" role="alert">
          <TriangleAlert size={20} />
          <p>
            {status === 'offline'
              ? 'Online enquiries are not connected yet, so this was not sent. Please contact our office or try again later.'
              : message || 'Sorry, this could not be sent. Your answers are still here. Please check your connection and try again.'}
          </p>
        </div>
      )}
      <button type="submit" className="btn btn-dark consult-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : label} <ArrowRight size={16} />
      </button>
    </>
  )
}

export function Thanks({ lines, reference }) {
  return (
    <div className="form-result ok" role="status">
      <CircleCheck size={28} />
      <div>
        {lines.map((t) => <p key={t}>{t}</p>)}
        {reference && <p>Your reference: <strong>{reference}</strong></p>}
      </div>
    </div>
  )
}

/* Name, email, phone and country: the contact details the student tools ask for. */
export function ContactFields() {
  return (
    <div className="form-grid">
      <Field label="Full name" required><input name="fullName" autoComplete="name" required /></Field>
      <Field label="Email address" required><input name="email" type="email" autoComplete="email" required /></Field>
      <Field label="Telephone number" required><input name="phone" type="tel" autoComplete="tel" required /></Field>
      <Field label="Country of residence" required><input name="country" autoComplete="country-name" required /></Field>
    </div>
  )
}
