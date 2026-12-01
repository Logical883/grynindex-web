import { motion } from 'motion/react'
import { ChevronRight } from 'lucide-react'

const ease = [0.22, 1, 0.36, 1]

/* Violet page header shared by the inner pages.
   crumbs: [['Label', '/href'], ...]; the last entry is the current page. */
export default function PageHero({ crumbs, eyebrow, lines, lede = [], children, aside, className = '' }) {
  const paras = Array.isArray(lede) ? lede : [lede]
  return (
    <section className="page-hero-wrap">
      <div className={`page-hero violet-panel ${className}`} data-dark>
        <div className="mesh" aria-hidden="true"><span className="blob b1" /><span className="blob b2" /></div>
        <div className="grain" aria-hidden="true" />
        <div className={`container ${aside ? 'dest-hero-grid' : ''}`}>
          <div className="page-hero-copy">
            <motion.nav className="crumbs" aria-label="Breadcrumb" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
              {crumbs.map(([label, href], i) => (i < crumbs.length - 1
                ? <span key={label} className="crumb"><a href={href}>{label}</a><ChevronRight size={14} /></span>
                : <span key={label} aria-current="page">{label}</span>))}
            </motion.nav>
            {eyebrow && <motion.p className="eyebrow light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1, duration: 0.8 }}>{eyebrow}</motion.p>}
            <h1 className="page-title page-title-md" aria-label={lines.join(' ')}>
              {lines.map((line, i) => (
                <span className="line-mask" key={line}>
                  <motion.span initial={{ y: '105%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, ease, delay: 0.1 + i * 0.12 }}>{line}</motion.span>
                </span>
              ))}
            </h1>
            {paras.map((t, i) => (
              <motion.p key={t} className="lede light" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 + i * 0.08, duration: 0.9, ease }}>{t}</motion.p>
            ))}
            {children && (
              <motion.div className="dest-hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65, duration: 0.9, ease }}>
                {children}
              </motion.div>
            )}
          </div>
          {aside && (
            <motion.div className="about-hero-photo" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1, ease }}>
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
