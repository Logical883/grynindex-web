import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { img, sec, path } from '../data'
import { navGroups, photo } from '../content'
import { Magnetic } from './fx'
import MobileMenu from './MobileMenu'

// Short introduction and photo shown beside each menu's links.
const panelInfo = {
  'For Students': { text: 'Guidance from your first consultation to your transition into international education.', image: photo('abuja-student') },
  'For Institutions': { text: 'Recruitment, representation and market development services across Africa.', image: photo('discussion') },
  'About Us': { text: 'An international education recruitment and management organisation.', image: photo('team-banner') },
  'Insights & Resources': { text: 'Information, practical guidance and perspectives on international education.', image: photo('lagos-speaker') },
  Events: { text: 'Education fairs, open days, webinars and information sessions.', image: photo('lagos-room') },
  'Contact Us': { text: 'Separate enquiry routes for students and institutions.', image: photo('advising') },
}

function Panel({ group, close }) {
  const info = panelInfo[group.label]
  return (
    <div className="mega-grid">
      <div className="mega-left">
        <a href={group.href} className="mega-heading mega-heading-link" onClick={close}>{group.label} <ArrowRight size={14} /></a>
        <ul className="mega-list">
          {group.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}><span>{l.label}</span><ArrowRight size={15} /></a>
            </li>
          ))}
        </ul>
        {group.extra && (
          <>
            <p className="mega-sub mega-extra-title">{group.extra.title}</p>
            <div className="mega-chips">
              {group.extra.links.map((l) => (
                <a key={l.href} href={l.href} className="mega-dest" onClick={close}>{l.code && <span className="code-chip">{l.code}</span>}{l.label}</a>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="mega-right">
        <a href={group.href} className="mega-feature tall" onClick={close}>
          <img src={info.image} alt="" />
          <span>
            <strong>{group.label}</strong>
            <small>{info.text}</small>
          </span>
        </a>
      </div>
    </div>
  )
}

const isCurrent = (g) => path === g.href || path.startsWith(`${g.href}/`) || g.links.some((l) => l.href.split('#')[0].split('?')[0] === path)

export default function Nav() {
  const [open, setOpen] = useState(null)
  const [mobile, setMobile] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const timer = useRef()
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    setHidden(v > prev && v > 400 && !open && !mobile)
  })

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? 'hidden' : ''
  }, [mobile])

  useEffect(() => {
    if (!mobile) return undefined
    const mq = window.matchMedia('(min-width: 1181px)')
    const onChange = (e) => e.matches && setMobile(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [mobile])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const openedAt = useRef(0)
  const enter = (k) => {
    clearTimeout(timer.current)
    if (k !== open) openedAt.current = Date.now()
    setOpen(k)
  }
  // A click right after hover opened the menu should not close it again.
  const clickGroup = (k) => {
    if (open === k && Date.now() - openedAt.current > 400) setOpen(null)
    else { openedAt.current = Date.now(); setOpen(k) }
  }
  const leave = () => { timer.current = setTimeout(() => setOpen(null), 160) }
  const close = useCallback(() => { setOpen(null); setMobile(false) }, [])
  const toggleMobile = () => setMobile((v) => !v)
  const group = navGroups.find((g) => g.label === open)

  return (
    <motion.header
      className={`nav-wrap ${scrolled ? 'scrolled' : ''} ${mobile ? 'menu-open' : ''}`}
      animate={{ y: hidden ? -120 : 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onMouseLeave={leave}
    >
      <nav className="nav" aria-label="Main">
        <a href={sec('top')} className="brand" aria-label="Gryn Index home" onClick={close}>
          <img src={img('gryn-logo.svg')} alt="Gryn Index Initiative" />
        </a>

        <ul className="nav-links">
          {navGroups.map((g) => (
            <li key={g.label} onMouseEnter={() => enter(g.label)}>
              <button
                className={`${open === g.label ? 'active' : ''} ${isCurrent(g) ? 'current' : ''}`}
                aria-expanded={open === g.label}
                onClick={() => clickGroup(g.label)}
              >
                {g.label} <ChevronDown size={14} className="chev" />
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-cta">
          <Magnetic strength={0.25}>
            <a href="/contact" className="btn btn-dark btn-sm">Get Started <ArrowRight size={15} /></a>
          </Magnetic>
          <button className={`burger ${mobile ? 'is-open' : ''}`} aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} aria-controls="mobile-menu" onClick={toggleMobile}>
            <span className="burger-line" /><span className="burger-line" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {group && (
          <motion.div
            key="mega"
            className="mega"
            onMouseEnter={() => clearTimeout(timer.current)}
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              <motion.div key={open} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.2 }}>
                <Panel group={group} close={close} />
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {createPortal(<MobileMenu open={mobile} onClose={close} />, document.body)}
    </motion.header>
  )
}
