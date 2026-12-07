import { useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Check, Handshake, Info, Sparkles } from 'lucide-react'
import { studentServices, photo } from '../content'
import { serviceDetails, badges } from '../servicesData'
import { Reveal, SplitText, Magnetic } from '../components/fx'
import { CTA, Process, DestinationCards, Eyebrow, StudentTools } from '../components/Sections'
import PageHero from '../components/PageHero'
import { scrollToId } from '../scroll'

const items = studentServices.items
const ids = items.map((s) => s.id)

function goTo(e, id) {
  e.preventDefault()
  scrollToId(id)
  history.replaceState(null, '', `#${id}`)
}

/* Which section is currently in the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return active
}

/* Sticky "on this page" menu (side rail on desktop, chip bar on phones). */
function SideMenu({ active }) {
  const listRef = useRef(null)
  useEffect(() => {
    const list = listRef.current
    const el = list?.querySelector(`[data-id="${active}"]`)
    if (!list || !el || list.scrollWidth <= list.clientWidth) return
    list.scrollTo({ left: el.offsetLeft - list.clientWidth / 2 + el.offsetWidth / 2, behavior: 'smooth' })
  }, [active])
  return (
    <aside className="svc-aside" aria-label="Services on this page">
      <p className="svc-aside-label">On this page</p>
      <ul ref={listRef}>
        {items.map((s, i) => (
          <li key={s.id}>
            <a href={`#${s.id}`} data-id={s.id} onClick={(e) => goTo(e, s.id)} className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'true' : undefined}>
              {active === s.id && <motion.span layoutId="svc-active" className="svc-aside-pill" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className="svc-aside-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="svc-aside-title">{s.title}</span>
            </a>
          </li>
        ))}
      </ul>
      <div className="svc-aside-cta">
        <Sparkles size={18} />
        <strong>Not sure where to start?</strong>
        <p>Tell us about your plans and a counsellor will guide you on the next steps.</p>
        <a href="/contact#student-enquiry" className="link-arrow">{studentServices.cta} <ArrowRight size={15} /></a>
      </div>
    </aside>
  )
}

function Detail({ id }) {
  const d = serviceDetails[id]
  if (!d) return null
  if (d.kind === 'text') return <Reveal as="p" className="svc-note"><Info size={16} /> <span>{d.extra}</span></Reveal>
  if (d.kind === 'checklist') {
    return (
      <div className="svc-split">
        <Reveal className="svc-highlight">
          <span className="svc-icon"><Handshake size={20} strokeWidth={1.75} /></span>
          <div><strong className="svc-highlight-title">{d.highlightTitle}</strong><p>{d.highlight}</p></div>
        </Reveal>
        <Reveal className="checklist">
          <div className="checklist-head">
            <span className="checklist-tag">Document checklist</span>
            <span className="checklist-count">{d.list.length} items</span>
          </div>
          <p className="checklist-title">{d.title}</p>
          <motion.ol initial="hidden" whileInView="show" viewport={{ once: true, margin: '-15% 0px' }} transition={{ staggerChildren: 0.12, delayChildren: 0.2 }}>
            {d.list.map(({ icon: Icon, text }) => (
              <li key={text}>
                <motion.span className="check" variants={{ hidden: { scale: 0, opacity: 0 }, show: { scale: 1, opacity: 1, transition: { type: 'spring', stiffness: 420, damping: 20 } } }}>
                  <Check size={13} strokeWidth={3} />
                </motion.span>
                <Icon size={18} strokeWidth={1.75} className="checklist-icon" />
                <span>{text}</span>
              </li>
            ))}
          </motion.ol>
        </Reveal>
      </div>
    )
  }
  return (
    <>
      <Reveal as="p" className="svc-list-title">{d.title}</Reveal>
      <div className="svc-icon-grid">
        {d.list.map(({ icon: Icon, text }, i) => (
          <Reveal key={text} delay={(i % 2) * 0.07} className="svc-icon-card">
            <span className="svc-icon"><Icon size={20} strokeWidth={1.75} /></span>
            <span>{text}</span>
          </Reveal>
        ))}
      </div>
      {d.note && <Reveal as="p" className="svc-note"><Info size={16} /> <span><strong>Note:</strong> {d.note}</span></Reveal>}
    </>
  )
}

function ServiceSection({ s, i }) {
  const Icon = s.icon
  return (
    <section id={s.id} className="svc-section">
      <div className="svc-head">
        <div className="svc-head-text">
          <Reveal as="p" className="eyebrow"><span className="svc-num">{String(i + 1).padStart(2, '0')}</span>Student service</Reveal>
          <SplitText as="h2" className="svc-title" text={s.title} />
          <Reveal as="p" className="svc-lede" delay={0.1}>{s.text}</Reveal>
          {s.note && <Reveal as="p" className="svc-note" delay={0.12}><Info size={16} /> <span>{s.note}</span></Reveal>}
          {s.link && <Reveal delay={0.15}><a href={s.link.href} className="link-arrow svc-inline-link">{s.link.label} <ArrowRight size={15} /></a></Reveal>}
        </div>
        <Reveal className="svc-photo" delay={0.15}>
          <img src={s.image} alt="" loading="lazy" />
          <span className="svc-photo-icon"><Icon size={20} strokeWidth={1.75} /></span>
        </Reveal>
      </div>
      <Detail id={s.id} />
    </section>
  )
}

export default function StudentsPage() {
  const active = useActiveSection()
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Students', '/students']]}
        eyebrow={studentServices.label}
        lines={['More Than an Application.', 'A Journey With Direction.']}
        lede={[studentServices.intro, studentServices.closing]}
        aside={<img src={photo('fair-students')} alt="Students speaking with Gryn Index counsellors at an education fair" />}
      >
        <Magnetic>
          <a href="/contact#student-enquiry" className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>{studentServices.cta}</a>
        </Magnetic>
        <a href="/destinations" className="link-underline light">Study destinations</a>
      </PageHero>

      <div className="container svc-layout">
        <SideMenu active={active} />
        <div className="svc-content">
          {items.map((s, i) => <ServiceSection key={s.id} s={s} i={i} />)}
          <div className="badge-row">
            {badges.map((b, i) => (
              <Reveal key={b.name} delay={i * 0.08} className="badge-card">
                <img src={b.src} alt="" loading="lazy" />
                <span>{b.name}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <section className="section container">
        <div className="section-head">
          <div>
            <Eyebrow>Explore your options</Eyebrow>
            <SplitText className="display" text="Study destinations" />
          </div>
        </div>
        <DestinationCards />
      </section>
      <StudentTools />
      <Process />
      <CTA />
    </>
  )
}
