import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { sec } from '../data'
import { hero, PRESENCE } from '../content'
import { Magnetic } from './fx'

const ease = [0.22, 1, 0.36, 1]
const LINES = ['International Student Recruitment', '& Education Management']
const labels = hero.labels

/* Photo card that cycles through the four supporting service labels. */
function SlideCard({ i, setI }) {
  const s = labels[i]
  return (
    <motion.div className="hero-slide-card" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 1, ease }}>
      <a href={s.href} className="hero-slide-media" aria-label={s.title}>
        <AnimatePresence mode="popLayout">
          <motion.img key={s.image} src={s.image} alt=""
            initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.9, ease }} />
        </AnimatePresence>
      </a>
      <div className="hero-slide-meta">
        <AnimatePresence mode="wait">
          <motion.span key={s.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            {s.title}
          </motion.span>
        </AnimatePresence>
        <div className="hero-slide-thumbs">
          {labels.map((x, k) => (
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
  const n = labels.length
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

        <motion.div className="hero-big" style={{ y: bigY }}>
          <h1 aria-label={hero.title}>
            {LINES.map((line, i) => (
              <span className="big-word" key={line}>
                <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1.2, ease, delay: 0.15 + i * 0.12 }}>
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p className="hero-presence" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }}>
            <MapPin size={13} aria-hidden="true" />
            {PRESENCE.map((c, i) => <span key={c}>{i > 0 && <i aria-hidden="true">|</i>}{c}</span>)}
          </motion.p>
        </motion.div>

        <motion.div className="hero-copy" style={{ opacity: fade }}>
          <p className="hero-title">
            {hero.sub.split('. ').map((part, i, all) => (
              <span className="line-mask" key={part}>
                <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1, ease, delay: 0.6 + i * 0.1 }}>
                  {i < all.length - 1 ? `${part}.` : part}
                </motion.span>
              </span>
            ))}
          </p>

          <motion.p className="hero-aside" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9, ease }}>
            {hero.text}
          </motion.p>

          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: 0.8, ease }}>
            <Magnetic>
              <a href="/contact#student-enquiry" className="btn-journey">
                <span className="arrow-disc"><ArrowRight size={16} /></span>
                Start Your Study Journey
              </a>
            </Magnetic>
            <a href="/partner-with-us" className="btn-outline-light">Partner With Gryn Index</a>
          </motion.div>
        </motion.div>

        <div className="hero-bottom">
          <div className="hero-dots">
            <button aria-label="Previous" onClick={() => setDot((d) => (d + n - 1) % n)}><ChevronLeft size={16} /></button>
            {labels.map((x, d) => <span key={x.title} className={d === dot ? 'on' : ''} />)}
            <button aria-label="Next" onClick={() => setDot((d) => (d + 1) % n)}><ChevronRight size={16} /></button>
          </div>
          <a href={sec('who-we-are')} className="scroll-hint" aria-label="Scroll down">
            <span className="mouse"><span /></span>
            Scroll
          </a>
          <SlideCard i={dot} setI={setDot} />
        </div>
      </motion.div>
    </section>
  )
}
