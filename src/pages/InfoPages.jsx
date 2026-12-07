import { motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, CalendarDays, MapPin, Users } from 'lucide-react'
import {
  eventsSection, pastEvents, upcomingEvents, complianceContent, destinationsSection, photo,
} from '../content'
import { socials } from '../data'
import { legalLinks } from '../legal'
import { Reveal, SplitText, Magnetic } from '../components/fx'
import { CTA, Eyebrow, EventCard, DestinationCards, StudentTools } from '../components/Sections'
import { ProgrammeFinder } from '../components/FeaturedProgrammes'
import PageHero from '../components/PageHero'
import EventRegistration from '../components/EventRegistration'
import { eventWhen } from '../dates'

const ease = [0.22, 1, 0.36, 1]

/* ---------- /events ---------- */
export function EventsPage() {
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['Events', '/events']]}
        eyebrow={eventsSection.label}
        lines={['Bringing Education Opportunities', 'Closer to You.']}
        lede={eventsSection.body}
        aside={<img src={photo('lagos-room')} alt="Students at a Gryn Index information session in Lagos" />}
      >
        <a href="#upcoming" className="btn-journey"><span className="arrow-disc"><CalendarDays size={16} /></span>View Upcoming Events</a>
        <a href="#past" className="link-underline light">Explore Past Events</a>
      </PageHero>

      <section id="upcoming" className="section container">
        <div className="section-head">
          <div>
            <Eyebrow>Upcoming events</Eyebrow>
            <SplitText className="display" text="What’s next" />
          </div>
        </div>
        {upcomingEvents.length ? (
          <div className="event-grid">{upcomingEvents.map((e) => <EventCard key={e.slug} e={e} />)}</div>
        ) : (
          <Reveal className="empty-card">
            <CalendarDays size={22} strokeWidth={1.75} />
            <div>
              <strong>No upcoming events have been announced yet.</strong>
              <p>New education fairs, information sessions and webinars are announced on our social media channels. You can also ask a counsellor about events near you.</p>
              <div className="btn-row">
                <a href="/contact#student-enquiry" className="btn btn-dark btn-sm">Ask a counsellor <ArrowRight size={15} /></a>
                <a href={socials.find((s) => s.name === 'Instagram').href} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">Follow on Instagram <ArrowUpRight size={15} /></a>
              </div>
            </div>
          </Reveal>
        )}
        <p id="registration" className="event-howto">To register, open an upcoming event and complete its registration form. You will receive a confirmation by email.</p>
      </section>

      <section id="past" className="section events">
        <div className="container">
          <div className="section-head">
            <div>
              <Eyebrow>Past events</Eyebrow>
              <SplitText className="display" text="Our engagement in practice" />
            </div>
            <Reveal as="p" className="lede" delay={0.1}>Information sessions, networking evenings and education fairs where students, families and institutions met in person.</Reveal>
          </div>
          <div className="event-grid">
            {pastEvents.map((e, i) => <Reveal key={e.slug} delay={i * 0.07}><EventCard e={e} /></Reveal>)}
          </div>
        </div>
      </section>
      <CTA />
    </>
  )
}

/* ---------- /events/<slug> ---------- */
export function EventPage({ event: e }) {
  const upcoming = upcomingEvents.includes(e)
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['Events', '/events'], [`${e.title}, ${e.city.split(',')[0]}`, `/events/${e.slug}`]]}
        eyebrow={e.type}
        lines={[e.title]}
        lede={e.text}
        aside={<img src={e.cover} alt="" />}
      >
        <span className="hero-meta"><MapPin size={15} /> {e.online ? 'Online' : [e.venue, e.city].filter(Boolean).join(', ')}</span>
        {e.start && <span className="hero-meta"><CalendarDays size={15} /> {eventWhen(e)}</span>}
        {e.organisations?.length > 0 && <span className="hero-meta"><Users size={15} /> {e.organisations.join(', ')}</span>}
      </PageHero>

      {upcoming && <EventRegistration event={e} />}

      {e.gallery?.length > 0 && <section className="section container">
        <div className="section-head">
          <div>
            <Eyebrow>Photographs</Eyebrow>
            <SplitText className="display" text="From the event" />
          </div>
        </div>
        <div className="gallery">
          {e.gallery.map((src, i) => (
            <motion.figure key={src} className="gallery-item"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.8, ease, delay: (i % 4) * 0.06 }}>
              <img src={src} alt="" loading="lazy" />
            </motion.figure>
          ))}
        </div>
      </section>}

      <section className="section container other-inst">
        <div className="section-head">
          <div>
            <Eyebrow>More events</Eyebrow>
            <SplitText className="display" text={upcoming ? 'Past events' : 'Other past events'} />
          </div>
        </div>
        <div className="event-grid">
          {pastEvents.filter((x) => x.slug !== e.slug).map((x) => <EventCard key={x.slug} e={x} />)}
        </div>
      </section>
      <CTA />
    </>
  )
}

/* ---------- /compliance ---------- */
export function CompliancePage() {
  const c = complianceContent
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['Compliance and Standards', '/compliance']]}
        eyebrow="Recruitment standards"
        lines={['Our Commitment to Responsible', 'International Education']}
        lede={c.intro.slice(0, 2)}
      />
      <section className="section container">
        <div className="section-head">
          <div>
            <Eyebrow>Our principles</Eyebrow>
            <SplitText className="display" text="How we work with students and institutions" />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>{c.intro[2]}</Reveal>
        </div>
        <div className="about-grid">
          {c.principles.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 4) * 0.07} className="fact-card">
              <div className="fact-top"><span className="fact-icon"><Icon size={20} strokeWidth={1.75} /></span><span className="fact-num">{String(i + 1).padStart(2, '0')}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section container about-block">
        <div className="section-head"><div><Eyebrow>Policies</Eyebrow><SplitText className="display" text="Legal and policy documents" /></div></div>
        <ul className="policy-list">
          {legalLinks.map((l) => <li key={l.href}><a href={l.href}>{l.title} <ArrowRight size={16} /></a></li>)}
        </ul>
      </section>
      <CTA />
    </>
  )
}

/* ---------- /destinations ---------- */
export function DestinationsIndex() {
  const s = destinationsSection
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Students', '/students'], ['Study Destinations', '/destinations']]}
        eyebrow={s.label}
        lines={['Different Destinations.', 'One Informed Decision.']}
        lede={s.intro}
      >
        <Magnetic>
          <a href="/contact#student-enquiry" className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>Speak With an Education Counsellor</a>
        </Magnetic>
        <a href="/compare-destinations" className="link-underline light">Compare destinations</a>
      </PageHero>
      <section className="section container">
        <DestinationCards />
      </section>
      <StudentTools />
      <ProgrammeFinder
        eyebrow="UK and Canada"
        title="Explore Featured Programmes"
        intro="Explore selected master’s programmes in the UK and Canada. Compare entry requirements, tuition fees and intakes, then check which options are available to you through Gryn Index."
      />
      <CTA />
    </>
  )
}
