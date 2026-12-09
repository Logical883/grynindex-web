import { useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react'
import { ArrowRight, ArrowUpRight, CalendarDays, Info, MapPin, Quote } from 'lucide-react'
import {
  intro, pathways, studentServices, approach, destinationsSection, why, eventsSection, pastEvents,
  testimonials, testimonialsSection, engagement, insights, closing, PRESENCE, stats, institutionServices, institutionPage,
  upcomingEvents, categoryTitle,
} from '../content'
import { articles } from 'virtual:content'
import { studentTools } from '../studentTools'
import { badges } from '../servicesData'
import { longDate, eventWhen } from '../dates'
import { Reveal, SplitText, Magnetic, Tilt, Counter } from './fx'

const ease = [0.22, 1, 0.36, 1]

export function Eyebrow({ children, light }) {
  return <p className={`eyebrow ${light ? 'light' : ''}`}>{children}</p>
}

/* ---------- Who we are ---------- */
export function Intro() {
  return (
    <section id="who-we-are" className="section container intro">
      <div className="intro-copy">
        <Eyebrow>{intro.label}</Eyebrow>
        <SplitText className="display" text={intro.title} />
        <div className="intro-text">
          {intro.body.map((t, i) => <Reveal as="p" key={i} delay={i * 0.06} className={i === 0 ? 'intro-lead' : 'svc-body'}>{t}</Reveal>)}
        </div>
      </div>
      <Reveal className="intro-photo" delay={0.1}>
        <img src={intro.image} alt="The Gryn Index team with university representatives at an information session" loading="lazy" />
        <span className="glass-chip intro-chip">
          <span className="chip-ico"><MapPin size={16} /></span>
          <span><strong>{PRESENCE.join(' | ')}</strong><small>Regional presence</small></span>
        </span>
      </Reveal>
    </section>
  )
}

/* ---------- Company figures ---------- */
export function Stats() {
  return (
    <section className="stats container">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08} className="stat">
            <strong><Counter value={s.value} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Two service pathways ---------- */
export function Pathways() {
  return (
    <section id="pathways" className="container pathways">
      {pathways.map(({ key, label, icon: Icon, image, title, body, cta, href }, i) => (
        <Reveal key={key} delay={i * 0.1} className={`pathway-card ${key === 'institutions' ? 'dark' : ''}`} data-dark={key === 'institutions' ? '' : undefined}>
          <div className="pathway-media"><img src={image} alt="" loading="lazy" /></div>
          <div className="pathway-body">
            <span className="pathway-label"><span className="tile-icon"><Icon size={18} strokeWidth={1.75} /></span>{label}</span>
            <h2 className="pathway-title">{title}</h2>
            {body.map((t) => <p key={t}>{t}</p>)}
            <a href={href} className={`btn ${key === 'institutions' ? 'btn-light' : 'btn-dark'} pathway-cta`}>{cta} <ArrowRight size={16} /></a>
          </div>
        </Reveal>
      ))}
    </section>
  )
}

/* ---------- Student services (home summary; the full page reuses the cards) ---------- */
export function StudentServiceCards({ items = studentServices.items, linked = true }) {
  return (
    <div className="ss-grid">
      {items.map(({ id, icon: Icon, title, text, note }, i) => {
        const Tag = linked ? 'a' : 'div'
        return (
          <Reveal key={id} delay={(i % 3) * 0.07}>
            <Tag className="ss-card" {...(linked ? { href: `/students#${id}` } : {})}>
              <span className="tile-icon"><Icon size={20} strokeWidth={1.75} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              {note && <p className="ss-note"><Info size={14} /> <span>{note}</span></p>}
              {linked && <span className="service-link">Learn more <ArrowUpRight size={16} /></span>}
            </Tag>
          </Reveal>
        )
      })}
    </div>
  )
}

export function StudentServices() {
  const s = studentServices
  return (
    <section id="student-services" className="section container">
      <div className="section-head">
        <div>
          <Eyebrow>{s.label}</Eyebrow>
          <SplitText className="display" text={s.title} />
        </div>
        <Reveal as="p" className="lede" delay={0.1}>{s.intro}</Reveal>
      </div>
      <StudentServiceCards />
      <Reveal className="section-foot">
        <p>{s.closing}</p>
        <Magnetic><a href="/contact#student-enquiry" className="btn btn-dark">{s.cta} <ArrowRight size={16} /></a></Magnetic>
      </Reveal>
    </section>
  )
}

/* ---------- Institutional services (home, landing page and "related services") ---------- */
export function ServiceCards({ exclude }) {
  return (
    <div className="inst-grid">
      {institutionServices.filter((s) => s.slug !== exclude).map(({ slug, icon: Icon, title, short }, i) => (
        <Reveal key={slug} delay={(i % 3) * 0.07}>
          <a href={`/institutions/${slug}`} className="ss-card">
            <span className="tile-icon"><Icon size={20} strokeWidth={1.75} /></span>
            <h3>{title}</h3>
            <p>{short}</p>
            <span className="service-link">Learn more <ArrowUpRight size={16} /></span>
          </a>
        </Reveal>
      ))}
    </div>
  )
}

export function InstitutionalServices() {
  return (
    <section id="institutional-services" className="section home-inst">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>{institutionPage.title}</Eyebrow>
            <SplitText className="display" text={institutionPage.lines.join(' ')} />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>{institutionPage.intro[1]}</Reveal>
        </div>
        <ServiceCards />
        <Reveal className="section-foot">
          <a href="/institutions" className="link-arrow">All institutional services <ArrowRight size={15} /></a>
          <Magnetic><a href="/partner-with-us" className="btn btn-dark">{institutionPage.cta} <ArrowRight size={16} /></a></Magnetic>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Free planning tools for students ---------- */
export function StudentTools() {
  return (
    <section id="tools" className="section container">
      <div className="section-head">
        <div>
          <Eyebrow>Planning tools</Eyebrow>
          <SplitText className="display" text="Prepare, budget and compare" />
        </div>
        <Reveal as="p" className="lede" delay={0.1}>Free to use, with no registration. Share your results with a counsellor only if you want to.</Reveal>
      </div>
      <div className="inst-grid">
        {studentTools.map(({ icon: Icon, title, text, href, cta }, i) => (
          <Reveal key={href} delay={i * 0.07}>
            <a href={href} className="ss-card">
              <span className="tile-icon"><Icon size={20} strokeWidth={1.75} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
              <span className="service-link">{cta} <ArrowUpRight size={16} /></span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- The Gryn Index approach: sticky heading + scroll-filled timeline ---------- */
export function Process() {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  const { steps } = approach
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 70%'] })
  const line = useTransform(scrollYProgress, [0, 1], [0, 1])
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.floor(v * steps.length))))
  })

  return (
    <section id="process" className="process violet-panel" data-dark ref={ref}>
      <div className="grain" aria-hidden="true" />
      <div className="container process-inner">
        <div className="process-sticky">
          <Eyebrow light>{approach.label}</Eyebrow>
          <SplitText className="display light" text={approach.title} />
          {approach.intro.map((t) => <p key={t} className="lede light">{t}</p>)}
          <p className="process-closing">{approach.closing}</p>
        </div>

        <ol className="process-steps">
          <div className="process-track" aria-hidden="true"><motion.span style={{ scaleY: line }} /></div>
          {steps.map(({ title, text, icon: Icon }, i) => (
            <motion.li key={title} className={`step ${i <= active ? 'done' : ''}`}
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.8, ease }}>
              <span className="step-marker"><Icon size={18} strokeWidth={1.75} /></span>
              <div>
                <span className="step-num">Step {String(i + 1).padStart(2, '0')}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Study destinations ---------- */
export function DestinationCards() {
  return (
    <div className="dest-grid">
      {destinationsSection.items.map((d, i) => (
        <motion.a key={d.code} href={d.href} className="dest-card"
          initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.9, ease, delay: i * 0.08 }}>
          <div className="dest-media">
            <img src={d.image} alt="" loading="lazy" />
            <span className="flag-chip">{d.code}</span>
          </div>
          <div className="dest-body">
            <h3>{d.name}</h3>
            <p>{d.text}</p>
            <span className="dest-foot">{d.cta} <span className="circle-arrow"><ArrowRight size={14} /></span></span>
          </div>
        </motion.a>
      ))}
    </div>
  )
}

export function Destinations() {
  const s = destinationsSection
  return (
    <section id="destinations" className="section container">
      <div className="section-head">
        <div>
          <Eyebrow>{s.label}</Eyebrow>
          <SplitText className="display" text={s.title} />
        </div>
        <div className="lede-stack">
          {s.intro.map((t, i) => <Reveal as="p" key={i} className="lede" delay={0.1 + i * 0.06}>{t}</Reveal>)}
        </div>
      </div>
      <DestinationCards />
    </section>
  )
}

/* ---------- Why Gryn Index ---------- */
export function Why() {
  return (
    <section id="why" className="section container why-v2">
      <div className="why-head">
        <Eyebrow>{why.label}</Eyebrow>
        <SplitText className="display" text={why.title} />
        <Reveal as="p" className="why-closing" delay={0.1}>{why.closing}</Reveal>
        <Reveal className="accredit" delay={0.15}>
          <p>Accreditations &amp; training</p>
          <ul className="accredit-logos">
            {badges.map((b) => <li key={b.name}><img src={b.src} alt={b.name} title={b.name} loading="lazy" /></li>)}
          </ul>
        </Reveal>
      </div>
      <div className="why-points">
        {why.points.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={(i % 2) * 0.08} className="why-point">
            <span className="why-icon"><Icon size={18} strokeWidth={1.75} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Events ---------- */
export function EventCard({ e }) {
  return (
    <Tilt className="event-card" max={4}>
      <a href={`/events/${e.slug}`}>
        <div className="event-card-media"><img src={e.cover} alt="" loading="lazy" /><span className="pill-soft on-photo">{e.type}</span></div>
        <div className="event-card-body">
          <h3>{e.title}</h3>
          <p><MapPin size={14} /> {e.online ? 'Online' : e.city}</p>
          {e.start && <p><CalendarDays size={14} /> {eventWhen(e)}</p>}
        </div>
      </a>
    </Tilt>
  )
}

export function Events() {
  const photos = pastEvents.flatMap((e) => e.gallery.slice(0, 3))
  return (
    <section id="events" className="section events">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>{eventsSection.label}</Eyebrow>
            <SplitText className="display" text={eventsSection.title} />
          </div>
          <div className="lede-stack">
            {eventsSection.body.map((t, i) => <Reveal as="p" key={i} className="lede" delay={0.1 + i * 0.06}>{t}</Reveal>)}
            <Reveal className="btn-row" delay={0.2}>
              <a href="/events#upcoming" className="btn btn-dark"><CalendarDays size={16} /> View Upcoming Events</a>
              <a href="/events#past" className="btn btn-outline">Explore Past Events</a>
            </Reveal>
          </div>
        </div>
        <div className="event-grid">
          {[...upcomingEvents, ...pastEvents].slice(0, 4).map((e, i) => <Reveal key={e.slug} delay={i * 0.07}><EventCard e={e} /></Reveal>)}
        </div>
      </div>

      <div className="marquee" aria-label="Photos from Gryn Index events">
        <div className="marquee-track">
          {[...photos, ...photos].map((src, i) => (
            <div className="marquee-item" key={i}><img src={src} alt="" loading="lazy" /></div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Student experiences ---------- */
export function Testimonials() {
  const s = testimonialsSection
  return (
    <section id="student-experiences" className="section container">
      <div className="section-head">
        <div>
          <Eyebrow>{s.label}</Eyebrow>
          <SplitText className="display" text={s.title} />
        </div>
        <div className="lede-stack">
          {s.body.map((t, i) => <Reveal as="p" key={i} className="lede" delay={0.1 + i * 0.06}>{t}</Reveal>)}
        </div>
      </div>
      <div className="t-grid">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1} className="t-card-v2">
            <Quote className="t-quote-mark" size={40} strokeWidth={1} />
            {t.video && <video className="t-video" src={t.video} controls preload="none" />}
            <blockquote>{t.quote.map((p) => <p key={p}>{p}</p>)}</blockquote>
            <div className="t-person">
              {t.photo ? <img className="t-avatar" src={t.photo} alt="" loading="lazy" /> : <span className="t-avatar">{t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span>}
              <span><strong>{t.name}</strong>{(t.programme || t.destination) && <small>{[t.programme, t.destination].filter(Boolean).join(', ')}</small>}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="pg-disclaimer">These are individual experiences. They do not guarantee the same outcome for other students.</p>
    </section>
  )
}

/* ---------- Institutional engagement ---------- */
export function Engagement() {
  return (
    <section id="institutional-engagement" className="engage violet-panel" data-dark>
      <div className="mesh" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /></div>
      <div className="grain" aria-hidden="true" />
      <div className="container engage-inner">
        <div>
          <Eyebrow light>{engagement.label}</Eyebrow>
          <SplitText className="display light" text={engagement.title} />
          {engagement.body.map((t, i) => <Reveal as="p" key={i} className="engage-text" delay={0.05 * i}>{t}</Reveal>)}
          <Reveal delay={0.2}>
            <Magnetic>
              <a href="/partner-with-us" className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>{engagement.cta}</a>
            </Magnetic>
          </Reveal>
        </div>
        <Reveal className="engage-photos" delay={0.1}>
          {engagement.photos.map((src, i) => <img key={src} src={src} alt="" loading="lazy" className={`p${i + 1}`} />)}
          <p className="engage-caption">From Gryn Index information sessions and education fairs</p>
        </Reveal>
      </div>
    </section>
  )
}

/* ---------- Insights ---------- */
export function InsightCard({ a }) {
  return (
    <a href={`/insights/${a.slug}`} className="insight-card">
      {a.image && <img src={a.image} alt="" loading="lazy" />}
      <span className="pill-soft">{categoryTitle[a.category]}</span>
      <h3>{a.title}</h3>
      <p>{a.summary}</p>
      <small className="insight-by">{a.author}, {longDate(a.date)}</small>
    </a>
  )
}

/* Latest articles on the home page; until one is published, the topics we cover. */
export function Insights() {
  return (
    <section id="insights" className="section container">
      <div className="section-head">
        <div>
          <Eyebrow>{insights.label}</Eyebrow>
          <SplitText className="display" text={insights.title} />
        </div>
        <div className="lede-stack">
          {insights.body.map((t, i) => <Reveal as="p" key={i} className="lede" delay={0.1 + i * 0.06}>{t}</Reveal>)}
        </div>
      </div>
      {articles.length > 0 ? (
        <div className="insight-grid">
          {articles.slice(0, 3).map((a, i) => <Reveal key={a.slug} delay={i * 0.08}><InsightCard a={a} /></Reveal>)}
        </div>
      ) : (
        <ul className="insight-cats">{insights.categories.map((c) => <li key={c.id}>{c.title}</li>)}</ul>
      )}
      <Reveal className="section-foot">
        <p>{articles.length ? 'Every article is reviewed before publication.' : 'Our first articles are being reviewed before publication.'}</p>
        <a href="/insights" className="link-arrow">Visit Gryn Index Insights <ArrowRight size={15} /></a>
      </Reveal>
    </section>
  )
}

/* ---------- Closing CTA (home and inner pages) ---------- */
export function CTA({ title = closing.title, text = closing.text, actions }) {
  const buttons = actions || [
    { label: 'Speak With a Counsellor', href: '/contact#student-enquiry' },
    { label: 'Discuss an Institutional Partnership', href: '/partner-with-us' },
  ]
  return (
    <section className="container cta-wrap">
      <motion.div className="cta violet-panel" data-dark
        initial={{ clipPath: 'inset(12% 8% 12% 8% round 48px)' }}
        whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 32px)' }}
        viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 1.2, ease }}>
        <div className="mesh" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /></div>
        <div className="grain" aria-hidden="true" />
        <SplitText className="cta-title" text={title} />
        <Reveal as="p" className="lede light" delay={0.2}>{text}</Reveal>
        <Reveal delay={0.3} className="cta-actions">
          {buttons.map((b, i) => (
            <a key={b.href} href={b.href} className={i === 0 ? 'btn-journey' : 'btn-outline-light'}>
              {i === 0 && <span className="arrow-disc"><ArrowRight size={16} /></span>}{b.label}
            </a>
          ))}
        </Reveal>
      </motion.div>
    </section>
  )
}
