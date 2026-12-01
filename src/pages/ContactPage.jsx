import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Building2, CircleCheck, GraduationCap, MapPin, TriangleExclamationPoint, X } from 'lucide-react'
import { Reveal, SplitText } from '../components/fx'
import { Eyebrow } from '../components/Sections'
import PageHero from '../components/PageHero'
import Offices from '../components/Offices'
import { privacyNotice, institutionPrivacyNotice } from '../legal'
import { APPLYING_FROM } from '../programmes'
import { destinationsSection, photo } from '../content'
import { path } from '../data'

const ease = [0.22, 1, 0.36, 1]

// Both forms post to the enquiry endpoint on the cPanel server (server/enquiry.php),
// which emails the right team. Set VITE_ENQUIRY_ENDPOINT in the hosting environment,
// e.g. https://grynindexedu.com/api/enquiry.php. A separate address per form can be set
// with VITE_STUDENT_ENQUIRY_ENDPOINT / VITE_INSTITUTION_ENQUIRY_ENDPOINT. Until one is set,
// the form says online submission is not connected yet instead of pretending to succeed.
const ENDPOINTS = {
  student: import.meta.env.VITE_STUDENT_ENQUIRY_ENDPOINT || import.meta.env.VITE_ENQUIRY_ENDPOINT,
  institution: import.meta.env.VITE_INSTITUTION_ENQUIRY_ENDPOINT || import.meta.env.VITE_ENQUIRY_ENDPOINT,
}

const QUALIFICATIONS = ['Secondary school certificate (e.g. WASSCE, NECO)', 'Diploma / OND', 'HND', "Bachelor's degree", "Master's degree", 'Doctorate', 'Other']
const LEVELS = ['Foundation or pathway programme', 'Undergraduate (bachelor’s)', 'Postgraduate taught (master’s)', 'Postgraduate research (PhD)', 'Diploma or vocational', 'Not sure yet']
const METHODS = ['In person (Ikeja office, by appointment)', 'Phone call', 'WhatsApp', 'Video call', 'Email']
const INTAKES = ['January', 'February', 'April / May', 'September', 'Not sure yet']
const DESTINATIONS = [...destinationsSection.items.map((d) => d.name), 'Another destination', 'Not sure yet']
const INST_SERVICES = [
  'International student recruitment', 'In-country representation', 'Recruitment quality assurance', 'Education marketing and events',
  'Market intelligence and advisory', 'Institutional partnership development', 'Other',
]

const FORMS = {
  student: {
    id: 'student-enquiry', tab: 'Student enquiry', icon: GraduationCap,
    title: 'Let Us Understand Your Education Ambitions.',
    text: ['Tell us a little about yourself, your academic background and your education objectives. Our team will review your enquiry and guide you on the appropriate next steps.'],
    submit: 'Start My Education Journey',
    thanks: ['Thank you for taking the first step towards your international education journey with Gryn Index.', 'We have received your enquiry. A member of our counselling team will review the information provided and contact you regarding the appropriate next steps.'],
  },
  institution: {
    id: 'institution-enquiry', tab: 'Institutional enquiry', icon: Building2,
    title: 'Let Us Explore What We Can Build Together.',
    text: [
      'We welcome enquiries from education institutions seeking recruitment, representation, market development and institutional engagement opportunities across Africa.',
      'Tell us about your institution and its objectives so that we can explore an appropriate partnership approach.',
    ],
    submit: 'Initiate a Partnership Conversation',
    thanks: ['Thank you for your interest in working with Gryn Index.', 'We have received your institutional enquiry. Our team will review your requirements and contact you to discuss potential areas of collaboration.'],
  },
}

// Choices carried over from a programme card or the programme finder (?university=&course=&intake=&from=&destination=).
function readPrefill() {
  const q = new URLSearchParams(window.location.search)
  const get = (k) => (q.get(k) || '').slice(0, 160)
  const destination = get('destination')
  return {
    university: get('university'), course: get('course'), intake: get('intake'),
    from: APPLYING_FROM.includes(get('from')) ? get('from') : '',
    destination: DESTINATIONS.includes(destination) ? destination : destination ? 'Another destination' : '',
  }
}

function Field({ label, required, children, wide }) {
  return (
    <label className={`field ${wide ? 'wide' : ''}`}>
      <span className="field-label">{label}{required && <em aria-hidden="true"> *</em>}</span>
      {children}
    </label>
  )
}

function Select({ name, options, required = true, placeholder = 'Select an option', defaultValue = '' }) {
  return (
    <select name={name} required={required} defaultValue={options.includes(defaultValue) ? defaultValue : ''}>
      <option value="" disabled>{placeholder}</option>
      {options.map((o) => <option key={o} value={o}>{o}</option>)}
    </select>
  )
}

/* Shared submit logic: honeypot spam check, endpoint check, JSON post. */
function useSubmit(kind) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error | offline
  const [message, setMessage] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const fd = new FormData(form)
    if (fd.get('website_url')) { setStatus('sent'); return } // filled only by bots
    if (kind === 'institution' && !fd.getAll('services').length) {
      form.querySelector('input[name="services"]')?.setCustomValidity('Choose at least one service.')
      form.reportValidity()
      return
    }
    const data = {}
    for (const [k, v] of fd.entries()) {
      if (k === 'website_url') continue
      data[k] = k in data ? [].concat(data[k], v) : v
    }
    const endpoint = ENDPOINTS[kind]
    if (!endpoint) { setStatus('offline'); return }
    setStatus('sending')
    setMessage('')
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, enquiryType: kind, source: 'website', submittedAt: new Date().toISOString() }),
      })
      if (!res.ok) {
        // The server explains rejected enquiries (missing field, too many attempts).
        const body = await res.json().catch(() => ({}))
        setMessage(res.status === 422 || res.status === 429 ? body.error || '' : '')
        throw new Error(`HTTP ${res.status}`)
      }
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }
  return [status, submit, message]
}

function Status({ status, message }) {
  if (status !== 'error' && status !== 'offline') return null
  return (
    <div className="form-result bad" role="alert">
      <TriangleExclamationPoint size={20} />
      <p>
        {status === 'offline'
          ? 'Online enquiries are not connected yet, so your enquiry was not sent. Please contact our office or try again later.'
          : message || 'Sorry, your enquiry could not be sent. Please check your connection and try again.'}
      </p>
    </div>
  )
}

function Thanks({ lines }) {
  return (
    <div className="form-result ok" role="status">
      <CircleCheck size={28} />
      <div>{lines.map((t) => <p key={t}>{t}</p>)}</div>
    </div>
  )
}

// Hidden from people; bots that fill every field reveal themselves.
const Honeypot = () => (
  <div className="hp" aria-hidden="true">
    <label>Leave this field empty<input name="website_url" tabIndex={-1} autoComplete="off" /></label>
  </div>
)

function StudentForm() {
  const [status, submit, message] = useSubmit('student')
  const [prefill, setPrefill] = useState(readPrefill)
  const programme = prefill.course && prefill.university
  const clearProgramme = () => {
    setPrefill((p) => ({ ...p, university: '', course: '', intake: '' }))
    window.history.replaceState(null, '', '/contact#student-enquiry')
  }
  if (status === 'sent') return <Thanks lines={FORMS.student.thanks} />

  return (
    <form className="consult-form" onSubmit={submit}>
      {programme && (
        <div className="selected-programme">
          <span className="fact-icon"><GraduationCap size={18} strokeWidth={1.75} /></span>
          <div>
            <p className="contact-label">Checking eligibility for</p>
            <p className="selected-course">{prefill.course}</p>
            <p className="selected-meta">{prefill.university}{prefill.intake && ` · ${prefill.intake}`}</p>
          </div>
          <button type="button" className="selected-clear" onClick={clearProgramme} aria-label="Remove this programme from the enquiry"><X size={16} /></button>
          <input type="hidden" name="programmeUniversity" value={prefill.university} />
          <input type="hidden" name="programmeCourse" value={prefill.course} />
          <input type="hidden" name="programmeIntake" value={prefill.intake} />
        </div>
      )}
      <div className="form-grid">
        <Field label="Full name" required><input name="fullName" autoComplete="name" required /></Field>
        <Field label="Email address" required><input name="email" type="email" autoComplete="email" required /></Field>
        <Field label="Telephone number" required><input name="phone" type="tel" autoComplete="tel" required /></Field>
        <Field label="Country of residence" required><input name="country" autoComplete="country-name" required defaultValue={prefill.from} /></Field>
        <Field label="Which country are you applying from?" required>
          <Select name="applyingFrom" options={[...APPLYING_FROM, 'Other']} defaultValue={prefill.from} />
        </Field>
        <Field label="Highest completed qualification" required><Select name="qualification" options={QUALIFICATIONS} /></Field>
        <Field label="Preferred study destination" required><Select name="destination" options={DESTINATIONS} defaultValue={prefill.destination} /></Field>
        <Field label="Intended level of study" required><Select name="level" options={LEVELS} defaultValue={programme ? 'Postgraduate taught (master’s)' : ''} /></Field>
        <Field label="Preferred course or subject area" required>
          <input name="course" key={prefill.course} required defaultValue={programme ? `${prefill.course}, ${prefill.university}` : ''} />
        </Field>
        <Field label="Intended intake" required><Select name="intake" options={INTAKES} /></Field>
        <Field label="Indicative education budget" required><input name="budget" required placeholder="e.g. £15,000 per year for tuition" /></Field>
        <Field label="Preferred consultation method" required><Select name="method" options={METHODS} /></Field>
        <Field label="Additional information" wide><textarea name="message" rows={4} /></Field>
      </div>
      <Honeypot />
      <label className="privacy-check">
        <input type="checkbox" name="privacyAccepted" value="yes" required />
        <span>{privacyNotice} See our <a href="/privacy-policy">Privacy Policy</a>.</span>
      </label>
      <Status status={status} message={message} />
      <button type="submit" className="btn btn-dark consult-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : FORMS.student.submit} <ArrowRight size={16} />
      </button>
    </form>
  )
}

function InstitutionForm() {
  const [status, submit, message] = useSubmit('institution')
  if (status === 'sent') return <Thanks lines={FORMS.institution.thanks} />
  const clearValidity = (e) => e.currentTarget.querySelectorAll('input[name="services"]').forEach((i) => i.setCustomValidity(''))
  return (
    <form className="consult-form" onSubmit={submit}>
      <div className="form-grid">
        <Field label="Institution name" required><input name="institutionName" autoComplete="organization" required /></Field>
        <Field label="Institution website" required><input name="institutionWebsite" type="url" placeholder="https://" required /></Field>
        <Field label="Country" required><input name="country" autoComplete="country-name" required /></Field>
        <Field label="Contact person’s full name" required><input name="contactName" autoComplete="name" required /></Field>
        <Field label="Job title" required><input name="jobTitle" autoComplete="organization-title" required /></Field>
        <Field label="Official email address" required><input name="email" type="email" autoComplete="email" required /></Field>
        <Field label="Telephone number" required><input name="phone" type="tel" autoComplete="tel" required /></Field>
        <Field label="Markets of interest" required><input name="markets" required placeholder="e.g. Nigeria, Ghana" /></Field>
      </div>
      <fieldset className="check-group" onChange={clearValidity}>
        <legend className="field-label">Services of interest<em aria-hidden="true"> *</em></legend>
        {INST_SERVICES.map((s) => (
          <label key={s}><input type="checkbox" name="services" value={s} /> <span>{s}</span></label>
        ))}
      </fieldset>
      <div className="form-grid">
        <Field label="Institutional objectives" required wide><textarea name="objectives" rows={4} required /></Field>
        <Field label="Additional information" wide><textarea name="message" rows={3} /></Field>
      </div>
      <Honeypot />
      <label className="privacy-check">
        <input type="checkbox" name="privacyAccepted" value="yes" required />
        <span>{institutionPrivacyNotice} See our <a href="/privacy-policy">Privacy Policy</a>.</span>
      </label>
      <Status status={status} message={message} />
      <button type="submit" className="btn btn-dark consult-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : FORMS.institution.submit} <ArrowRight size={16} />
      </button>
    </form>
  )
}

const initialKind = () => (path === '/partner-with-us' || window.location.hash === '#institution-enquiry' ? 'institution' : 'student')

export default function ContactPage() {
  const [kind, setKind] = useState(initialKind)
  const f = FORMS[kind]
  const partner = path === '/partner-with-us'
  const choose = (k) => {
    setKind(k)
    if (!partner) window.history.replaceState(null, '', `/contact#${FORMS[k].id}`)
  }

  return (
    <>
      <PageHero
        className="contact-hero"
        crumbs={partner ? [['Home', '/'], ['For Institutions', '/institutions'], ['Partner With Us', '/partner-with-us']] : [['Home', '/'], ['Contact Us', '/contact']]}
        eyebrow={partner ? 'Partner with us' : 'Contact us'}
        lines={partner ? ['Let Us Explore What', 'We Can Build Together.'] : ['The Next Opportunity Begins', 'With a Conversation.']}
        lede={partner ? FORMS.institution.text[0] : 'Students and institutions each have their own enquiry route, so your message reaches the right team.'}
        aside={<img src={partner ? photo('handshake') : photo('advising')} alt="" />}
      />

      <section className="section container contact-body">
        <Reveal className="contact-side">
          <div className="contact-card">
            <span className="fact-icon"><MapPin size={20} strokeWidth={1.75} /></span>
            <p className="contact-label">Visit us by appointment</p>
            <p className="contact-note">Visit our Ikeja office by appointment at 13 Ogunlowo Street, off Ajao Road, Ikeja, Lagos. You can also speak with us by phone, WhatsApp or video call.</p>
            <a className="link-arrow" href="#offices">Our offices <ArrowRight size={15} /></a>
          </div>
          <div className="contact-card">
            <span className="fact-icon"><Building2 size={20} strokeWidth={1.75} /></span>
            <p className="contact-label">{kind === 'student' ? 'Represent an institution?' : 'Are you a student?'}</p>
            <p className="contact-note">{kind === 'student' ? 'Universities, colleges and education organisations have a separate enquiry route.' : 'Students and families can tell us about their plans through the student enquiry form.'}</p>
            <button type="button" className="link-arrow" onClick={() => choose(kind === 'student' ? 'institution' : 'student')}>
              {kind === 'student' ? 'Institutional enquiry' : 'Student enquiry'} <ArrowRight size={15} />
            </button>
          </div>
        </Reveal>

        <Reveal className="contact-form-card" delay={0.1} id={f.id}>
          <div className="form-tabs" role="tablist" aria-label="Enquiry type">
            {Object.entries(FORMS).map(([k, x]) => (
              <button key={k} type="button" role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''} onClick={() => choose(k)}>
                {kind === k && <motion.span layoutId="form-tab" className="pg-pill" transition={{ duration: 0.35, ease }} />}
                <span className="pg-label"><x.icon size={15} /> {x.tab}</span>
              </button>
            ))}
          </div>
          <h2 className="contact-form-title">{f.title}</h2>
          {f.text.map((t) => <p key={t} className="form-intro">{t}</p>)}
          {kind === 'student' ? <StudentForm /> : <InstitutionForm />}
        </Reveal>
      </section>

      <section id="offices" className="section container about-block">
        <div className="section-head">
          <div>
            <Eyebrow>Our offices</Eyebrow>
            <SplitText className="display" text="Nigeria, Ghana and Australia" />
          </div>
        </div>
        <Offices />
      </section>
    </>
  )
}
