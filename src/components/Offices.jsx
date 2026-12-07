import { ArrowRight, MapPin } from 'lucide-react'
import { offices } from '../content'
import { Reveal } from './fx'

/* Regional office cards. Only verified details are shown; an office without them
   offers the enquiry form instead of an address. */
export default function Offices() {
  return (
    <div className="office-grid">
      {offices.map((o, i) => (
        <Reveal key={o.country} delay={i * 0.08} className="office-card">
          <span className="fact-icon"><MapPin size={20} strokeWidth={1.75} /></span>
          <p className="contact-label">{[o.country, o.kind].filter(Boolean).join(' · ')}</p>
          <h3>{o.city}</h3>
          {o.address ? (
            <>
              <p className="contact-note">{o.address}</p>
              {o.note && <p className="contact-note">{o.note}</p>}
              <a className="link-arrow" href={o.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowRight size={15} /></a>
            </>
          ) : (
            <p className="contact-note">Office details will be published here shortly. In the meantime, our team can help through the enquiry form.</p>
          )}
          <a className="btn btn-dark btn-sm office-cta" href="/contact#student-enquiry">Contact us <ArrowRight size={15} /></a>
        </Reveal>
      ))}
    </div>
  )
}
