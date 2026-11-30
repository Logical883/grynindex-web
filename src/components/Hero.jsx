import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin, GraduationCap, Search, Plane } from 'lucide-react'
import { services, destinations, sec } from '../data'
import { Magnetic } from './fx'
import { APPLYING_FROM, hasProgrammes } from '../programmes'
import { useApplyingFrom } from '../applyingFrom'

const ease = [0.22, 1, 0.36, 1]
const BIG = ['International', 'Student', 'Recruitment']

function SlideCard({ i, setI }) {
  const s = services[i]
  return (
    <motion.div className="hero-slide-card" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease }}>
      <div className="hero-slide-media">
        <AnimatePresence mode="popLayout">
          <motion.img key={s.image} src={s.image} alt=""
            initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }} />
        </AnimatePresence>
      </div>
      <div className="hero-slide-meta">
        <AnimatePresence mode="wait">
          <motion.span key={s.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {s.title}
          </motion.span>
        </AnimatePresence>
        <div className="hero-slide-thumbs">
          {services.map((x, k) => (
            <button key={x.title} className={k === i ? 'on' : ''} onClick={() => setI(k)} aria-label={`Show ${x.title}`}>
              <img src={x.image} alt="" />
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const bigY = useTransform(scrollYProgress, [0, 1], ['0%', '45%'])
  // The shrink-on-scroll effect only suits the full-height desktop hero.
  const [compact] = useState(() => window.matchMedia('(max-width: 860px)').matches)
  const panelScale = useTransform(scrollYProgress, [0, 1], compact ? [1, 1] : [1, 0.92])
  const panelRadius = useTransform(scrollYProgress, [0, 1], compact ? [24, 24] : [28, 56])
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const [dot, setDot] = useState(0)
  const n = services.length
  useEffect(() => {
    const t = setInterval(() => setDot((v) => (v + 1) % n), 4500)
    return () => clearInterval(t)
  }, [dot, n])

  return (
    <section id="top" className="hero" ref={ref}>
      <motion.div className="hero-panel violet-panel" data-dark style={{ scale: panelScale, borderRadius: panelRadius }}>
        <div className="mesh" aria-hidden="true">
          <span className="blob b1" /><span className="blob b2" />
        </div>
        <div className="grain" aria-hidden="true" />
        <div className="hero-grid-lines" aria-hidden="true" />

        <motion.div className="hero-big" style={{ y: bigY }} aria-hidden="true">
          {BIG.map((word, i) => (
            <span className="big-word" key={word}>
              <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1.2, ease, delay: 0.15 + i * 0.12 }}>
                {word}
              </motion.span>
            </span>
          ))}
        </motion.div>

        <motion.div className="hero-copy" style={{ opacity: fade }}>
          <motion.p className="hero-aside" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9, ease }}>
            Your journey to global education starts here. Discover international study opportunities with personalised counselling, professional application support and expert visa guidance.
            <span className="hero-tags">
              {['Counselling', 'Admission', 'Visa', 'Flights'].map((t) => <em key={t}>{t}</em>)}
            </span>
          </motion.p>

          <h1 className="hero-title" aria-label="Your Trusted Partner in Global Education">
            {['Your Trusted Partner', 'in Global Education'].map((line, i) => (
              <span className="line-mask" key={line}>
                <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1, ease, delay: 0.6 + i * 0.12 }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8, ease }}>
            <Magnetic>
              <a href="/services" className="btn-journey">
                <span className="arrow-disc"><ArrowRight size={16} /></span>
                Learn More
              </a>
            </Magnetic>
            <a href="/contact" className="link-underline light">Book a consultation</a>
          </motion.div>
        </motion.div>

        <div className="hero-bottom">
          <div className="hero-dots">
            <button aria-label="Previous" onClick={() => setDot((d) => (d + n - 1) % n)}><ChevronLeft size={16} /></button>
            {services.map((x, d) => <span key={x.title} className={d === dot ? 'on' : ''} />)}
            <button aria-label="Next" onClick={() => setDot((d) => (d + 1) % n)}><ChevronRight size={16} /></button>
          </div>
          <a href={sec('finder')} className="scroll-hint" aria-label="Scroll down">
            <span className="mouse"><span /></span>
            Scroll
          </a>
          <SlideCard i={dot} setI={setDot} />
        </div>
      </motion.div>

      <Finder />
    </section>
  )
}

// Sends the student to the destination's featured programmes (with their country applied),
// or to the consultation form with their choices filled in.
function Finder() {
  const [from, setFrom] = useApplyingFrom()
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget).entries())
    const d = destinations.find((x) => x.name === f.destination)
    const slug = d?.href.split('/').pop()
    if (f.from) setFrom(f.from)
    if (slug && hasProgrammes(slug)) {
      window.location.href = `${d.href}${f.from ? `?from=${encodeURIComponent(f.from)}` : ''}#programmes`
      return
    }
    const q = new URLSearchParams()
    if (d) q.set('destination', d.name)
    if (f.from) q.set('from', f.from)
    if (f.service) q.set('service', f.service)
    const qs = q.toString()
    window.location.href = `/contact${qs ? `?${qs}` : ''}#consultation`
  }
  return (
    <motion.form id="finder" className="finder" onSubmit={submit}
      initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease }}>
      <label>
        <MapPin size={16} />
        <span className="sr">Destination</span>
        <select name="destination" defaultValue="">
          <option value="" disabled>Where do you want to study?</option>
          {destinations.map((d) => <option key={d.code}>{d.name}</option>)}
        </select>
      </label>
      <label>
        <Plane size={16} />
        <span className="sr">Country you are applying from</span>
        <select name="from" key={from} defaultValue={from}>
          <option value="" disabled>Which country are you applying from?</option>
          {APPLYING_FROM.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <label>
        <GraduationCap size={16} />
        <span className="sr">Service</span>
        <select name="service" defaultValue="">
          <option value="" disabled>What do you need help with?</option>
          {services.map((s) => <option key={s.title}>{s.title}</option>)}
        </select>
      </label>
      <Magnetic>
        <button type="submit" className="finder-go" aria-label="Start your journey"><Search size={18} /></button>
      </Magnetic>
    </motion.form>
  )
}
