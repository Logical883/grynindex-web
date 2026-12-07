import { useEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import { motion } from 'motion/react'
import { ArrowRight, Building2, GraduationCap, MapPin, MessageSquare, X } from 'lucide-react'
import { Reveal, SplitText } from '../components/fx'
import { Eyebrow } from '../components/Sections'
import PageHero from '../components/PageHero'
import Offices from '../components/Offices'
import { Field, Select, FormEnd, Thanks } from '../components/form'
import { useEnquiry } from '../enquiry'
import { institutionPrivacyNotice, generalPrivacyNotice } from '../legal'
import { APPLYING_FROM } from '../programmes'
import { institutionServices, institutionBySlug, photo } from '../content'
import { DESTINATIONS, INTAKES, LEVELS, METHODS, QUALIFICATIONS } from '../formOptions'
import { path } from '../data'

const ease = [0.22, 1, 0.36, 1]
const INST_SERVICES = [...institutionServices.map((s) => s.title), 'Other']
const AGENT_TOPIC = 'Becoming a recruitment agent or partner'
const TOPICS = ['General question', AGENT_TOPIC, 'Media or events', 'Feedback or complaint', 'Other']

const FORMS = {
  student: {
    id: 'student-enquiry', tab: 'Student', icon: GraduationCap,
    title: 'Let Us Understand Your Education Ambitions.',
    text: ['Tell us a little about yourself, your academic background and your education objectives. Our team will review your enquiry and guide you on the appropriate next steps.'],
    submit: 'Start Your Study Journey',
    thanks: ['Thank you for taking the first step towards your international education journey with Gryn Index.', 'We have received your enquiry. A member of our counselling team will review the information provided and contact you regarding the appropriate next steps.'],
  },
  institution: {
    id: 'institution-enquiry', tab: 'Institution', icon: Building2,
    title: 'Let’s Explore Opportunities for Collaboration.',
    text: ['Whether your institution is exploring African education markets, seeking local representation or looking to strengthen its existing recruitment activities, we welcome the opportunity to understand your objectives.'],
    submit: 'Initiate a Partnership Discussion',
    thanks: ['Thank you for your interest in Gryn Index.', 'We look forward to understanding your institutional objectives and exploring appropriate collaboration opportunities.', 'A member of our team will contact you using the information provided.'],
  },
  general: {
    id: 'general-enquiry', tab: 'General', icon: MessageSquare,
    title: 'How can we help?',
    text: ['For anything that is not about studying abroad or an institutional partnership, including becoming a recruitment agent.'],
    submit: 'Send Your Enquiry',
    thanks: ['Thank you for contacting Gryn Index.', 'We have received your message. A member of our team will contact you using the information provided.'],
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

function StudentForm() {
  const enquiry = useEnquiry('student')
  const [prefill, setPrefill] = useState(readPrefill)
  const programme = prefill.course && prefill.university
  const clearProgramme = () => {
    setPrefill((p) => ({ ...p, university: '', course: '', intake: '' }))
    window.history.replaceState(null, '', '/contact#student-enquiry')
  }
  if (enquiry.status === 'sent') return <Thanks lines={FORMS.student.thanks} reference={enquiry.reference} />

  return (
    <form className="consult-form" onSubmit={enquiry.submit}>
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
        <Field label="Highest completed qualification" required><Select name="qualification" options={QUALIFICATIONS} /></Field>
        <Field label="Preferred destination" required><Select name="destination" options={DESTINATIONS} defaultValue={prefill.destination} /></Field>
        <Field label="Intended level of study" required><Select name="level" options={LEVELS} defaultValue={programme ? 'Postgraduate taught (master’s)' : ''} /></Field>
        <Field label="Preferred programme or subject" required>
          <input name="course" key={prefill.course} required defaultValue={programme ? `${prefill.course}, ${prefill.university}` : ''} />
        </Field>
        <Field label="Intended intake" required><Select name="intake" options={INTAKES} /></Field>
        <Field label="Indicative education budget (optional)"><input name="budget" placeholder="e.g. £15,000 per year for tuition" /></Field>
        <Field label="Preferred consultation method" required><Select name="method" options={METHODS} /></Field>
        <Field label="Additional information (optional)" wide><textarea name="message" rows={4} /></Field>
      </div>
      <FormEnd enquiry={enquiry} label={FORMS.student.submit} />
    </form>
  )
}

function InstitutionForm() {
  const enquiry = useEnquiry('institution')
  // ?service=<slug> comes from the button on an institutional service page.
  const [chosen] = useState(() => institutionBySlug[new URLSearchParams(window.location.search).get('service')]?.title)
  if (enquiry.status === 'sent') return <Thanks lines={FORMS.institution.thanks} reference={enquiry.reference} />
  const boxes = (form) => [...form.querySelectorAll('input[name="services"]')]
  const submit = (e) => {
    const list = boxes(e.currentTarget)
    if (!list.some((i) => i.checked)) {
      e.preventDefault()
      list[0].setCustomValidity('Choose at least one service.')
      e.currentTarget.reportValidity()
      return
    }
    enquiry.submit(e)
  }
  return (
    <form className="consult-form" onSubmit={submit}>
      <div className="form-grid">
        <Field label="Institution or organisation name" required><input name="institutionName" autoComplete="organization" required /></Field>
        <Field label="Institution website" required><input name="institutionWebsite" type="url" placeholder="https://" required /></Field>
        <Field label="Contact person’s name" required><input name="contactName" autoComplete="name" required /></Field>
        <Field label="Job title" required><input name="jobTitle" autoComplete="organization-title" required /></Field>
        <Field label="Professional email address" required><input name="email" type="email" autoComplete="email" required /></Field>
        <Field label="Telephone number (optional)"><input name="phone" type="tel" autoComplete="tel" /></Field>
        <Field label="Country" required><input name="country" autoComplete="country-name" required /></Field>
        <Field label="Markets of interest" required><input name="markets" required placeholder="e.g. Nigeria, Ghana" /></Field>
      </div>
      <fieldset className="check-group" onChange={(e) => boxes(e.currentTarget).forEach((i) => i.setCustomValidity(''))}>
        <legend className="field-label">Services of interest<em aria-hidden="true"> *</em></legend>
        {INST_SERVICES.map((s) => (
          <label key={s}><input type="checkbox" name="services" value={s} defaultChecked={s === chosen} /> <span>{s}</span></label>
        ))}
      </fieldset>
      <div className="form-grid">
        <Field label="Brief description of institutional objectives" required wide><textarea name="objectives" rows={4} required /></Field>
      </div>
      <FormEnd enquiry={enquiry} label={FORMS.institution.submit} notice={institutionPrivacyNotice} />
    </form>
  )
}

/* General enquiries; prospective agents are sent as their own enquiry type. */
function GeneralForm() {
  const [topic, setTopic] = useState('')
  const agent = topic === AGENT_TOPIC
  const enquiry = useEnquiry(agent ? 'agent' : 'general')
  if (enquiry.status === 'sent') return <Thanks lines={FORMS.general.thanks} reference={enquiry.reference} />
  return (
    <form className="consult-form" onSubmit={enquiry.submit}>
      <div className="form-grid">
        <Field label="What is your enquiry about?" required wide>
          <select name="topic" required value={topic} onChange={(e) => setTopic(e.target.value)}>
            <option value="" disabled>Select an option</option>
            {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Full name" required><input name="fullName" autoComplete="name" required /></Field>
        <Field label="Email address" required><input name="email" type="email" autoComplete="email" required /></Field>
        <Field label={agent ? 'Telephone number' : 'Telephone number (optional)'} required={agent}><input name="phone" type="tel" autoComplete="tel" required={agent} /></Field>
        <Field label="Country" required><input name="country" autoComplete="country-name" required /></Field>
        {agent && <Field label="Company or organisation" required wide><input name="organisation" autoComplete="organization" required /></Field>}
        <Field label={agent ? 'Tell us about your recruitment experience' : 'Your message'} required wide><textarea name="message" rows={5} required /></Field>
      </div>
      <FormEnd enquiry={enquiry} label={FORMS.general.submit} notice={generalPrivacyNotice} />
    </form>
  )
}

const FORM_BODY = { student: StudentForm, institution: InstitutionForm, general: GeneralForm }
const kindFromHash = () => Object.keys(FORMS).find((k) => window.location.hash === `#${FORMS[k].id}`)
const initialKind = () => (path === '/partner-with-us' ? 'institution' : kindFromHash() || 'student')

export default function ContactPage() {
  const partner = path === '/partner-with-us'
  const [kind, setKind] = useState(initialKind)
  const f = FORMS[kind]
  const Form = FORM_BODY[kind]
  // Menu links such as /contact#general-enquiry also work while this page is open.
  useEffect(() => {
    const onHash = () => { const k = kindFromHash(); if (k) setKind(k) }
    const onClick = (e) => {
      const hash = e.target.closest?.('a[href*="/contact#"]')?.hash
      const k = Object.keys(FORMS).find((x) => hash === `#${FORMS[x].id}`)
      if (!k || partner) return
      flushSync(() => setKind(k)) // so the right form exists before the page scrolls to it
    }
    window.addEventListener('hashchange', onHash)
    document.addEventListener('click', onClick, true)
    return () => { window.removeEventListener('hashchange', onHash); document.removeEventListener('click', onClick, true) }
  }, [partner])
  const choose = (k) => {
    setKind(k)
    if (!partner) window.history.replaceState(null, '', `/contact#${FORMS[k].id}`)
  }

  return (
    <>
      <PageHero
        className="contact-hero"
        crumbs={partner ? [['Home', '/'], ['For Institutions', '/institutions'], ['Partner with Gryn Index', '/partner-with-us']] : [['Home', '/'], ['Contact Us', '/contact']]}
        eyebrow={partner ? 'Partner with Gryn Index' : 'Contact us'}
        lines={partner ? ['Let’s Explore Opportunities', 'for Collaboration.'] : ['The Next Opportunity Begins', 'With a Conversation.']}
        lede={partner ? FORMS.institution.text[0] : 'Students, institutions and general enquiries each have their own route, so your message reaches the right team.'}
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
            <p className="contact-label">{kind === 'institution' ? 'Are you a student?' : 'Represent an institution?'}</p>
            <p className="contact-note">{kind === 'institution' ? 'Students and families can tell us about their plans through the student enquiry form.' : 'Universities, colleges and education organisations have a separate enquiry route.'}</p>
            <button type="button" className="link-arrow" onClick={() => choose(kind === 'institution' ? 'student' : 'institution')}>
              {kind === 'institution' ? 'Student enquiry' : 'Institutional enquiry'} <ArrowRight size={15} />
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
          <Form />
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
