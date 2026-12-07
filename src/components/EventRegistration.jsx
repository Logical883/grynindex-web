import { CalendarX2 } from 'lucide-react'
import { Eyebrow } from './Sections'
import { Field, Select, FormEnd, Thanks, ContactFields } from './form'
import { useEnquiry } from '../enquiry'
import { eventWhen } from '../dates'

const ATTENDING_AS = ['Student', 'Parent or guardian', 'School or counsellor', 'Education institution', 'Other']
const CLOSED = {
  full: 'This event is now full.',
  closed: 'Registration for this event has closed.',
  none: 'You do not need to register for this event.',
}

/* Registration for an upcoming event. registration.state in content/events decides whether it is open. */
export default function EventRegistration({ event: e }) {
  const enquiry = useEnquiry('event')
  const { state = 'none', capacity, note } = e.registration || {}
  return (
    <section id="register" className="section container tool-send">
      <div>
        <Eyebrow>Registration</Eyebrow>
        <h2 className="display">{state === 'open' ? 'Register for this event' : 'Attending this event'}</h2>
        <p className="lede">{eventWhen(e)}</p>
        {capacity && <p className="lede">Places are limited to {capacity}.</p>}
        {note && <p className="lede">{note}</p>}
      </div>
      <div className="contact-form-card">
        {state !== 'open' && <p className="empty-note"><CalendarX2 size={18} /> {CLOSED[state] || CLOSED.closed}</p>}
        {state === 'open' && (enquiry.status === 'sent' ? (
          <Thanks reference={enquiry.reference} lines={[`Thank you for registering for ${e.title}.`, 'We have sent a confirmation to your email address.']} />
        ) : (
          <form className="consult-form" onSubmit={(ev) => enquiry.submit(ev, { eventTitle: e.title, eventSlug: e.slug, eventDate: eventWhen(e), eventLocation: e.online ? 'Online' : [e.venue, e.city].filter(Boolean).join(', ') })}>
            <ContactFields />
            <div className="form-grid form-grid-more">
              <Field label="I am attending as" required><Select name="attendingAs" options={ATTENDING_AS} /></Field>
              <Field label="Anything we should know? (optional)"><input name="message" /></Field>
            </div>
            <FormEnd enquiry={enquiry} label="Register" />
          </form>
        ))}
      </div>
    </section>
  )
}
