import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react'
import { Magnetic } from './fx'

const ease = [0.22, 1, 0.36, 1]
const links = [
  ['For Students', '/students'],
  ['For Institutions', '/institutions'],
  ['Study Destinations', '/destinations'],
  ['Contact Us', '/contact'],
]

/* 404: shown for any address the site does not have. */
export default function NotFound() {
  return (
    <section className="not-ready-wrap">
      <div className="not-ready violet-panel" data-dark>
        <div className="mesh" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /></div>
        <div className="grain" aria-hidden="true" />
        <motion.span className="not-ready-icon" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease }}>
          <Compass size={22} strokeWidth={1.75} />
        </motion.span>
        <motion.p className="eyebrow light" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease }}>
          Error 404
        </motion.p>
        <h1 className="not-ready-title" aria-label="Page not found">
          {['Page not', 'found'].map((line, i) => (
            <span className="line-mask" key={line}>
              <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1, ease, delay: 0.2 + i * 0.12 }}>{line}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p className="lede light" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8, ease }}>
          The page you are looking for does not exist or may have moved. Check the address, or continue from one of these pages.
        </motion.p>
        <motion.ul className="not-found-links" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.8, ease }}>
          {links.map(([label, href]) => <li key={href}><a href={href}>{label} <ArrowRight size={14} /></a></li>)}
        </motion.ul>
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8, ease }}>
          <Magnetic>
            <a href="/" className="btn-journey">
              <span className="arrow-disc"><ArrowLeft size={16} /></span>
              Back to home
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  )
}
