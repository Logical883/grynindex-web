import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, ArrowUpRight, BookOpen, MapPin, Plane, Search, CalendarDays, Clock, GraduationCap, Info, Wallet, Receipt, CircleAlert } from 'lucide-react'
import { FIELDS, APPLYING_FROM, RESTRICTED_NOTE, programmes as ALL, isClosedFor, eligibilityHref } from '../programmes'
import { useApplyingFrom } from '../applyingFrom'
import { Reveal, SplitText, Magnetic } from './fx'
import { scrollToId } from '../scroll'

const ease = [0.22, 1, 0.36, 1]
const COUNTRY = { uk: { code: 'UK', name: 'United Kingdom' }, canada: { code: 'CA', name: 'Canada' } }

function Row({ icon: Icon, label, children }) {
  return (
    <div className="pg-row">
      <dt><Icon size={15} strokeWidth={1.75} />{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

function ProgrammeCard({ p, from, showCountry, onExplore }) {
  const closed = isClosedFor(p, from)
  const where = COUNTRY[p.country]
  return (
    <article className={`pg-card ${closed ? 'is-closed' : ''}`}>
      <header className="pg-top">
        <p className="pg-uni">
          {showCountry && <span className="code-chip">{where.code}</span>}
          {p.university}
        </p>
        <h3>{p.course}</h3>
        <ul className="pg-tags" aria-label="Subject areas">
          {p.fields.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </header>

      <dl className="pg-facts">
        <Row icon={CalendarDays} label="Intake">{p.intake}</Row>
        <Row icon={Clock} label="Duration">{p.duration}</Row>
        <Row icon={GraduationCap} label="Entry requirement">{p.entry}</Row>
        <Row icon={Wallet} label="International tuition">{p.tuition}</Row>
        <Row icon={Receipt} label="Initial payment">{p.initial}</Row>
      </dl>

      {(p.tuitionNote || p.extra) && (
        <p className="pg-note"><Info size={14} /> <span>{[p.tuitionNote, p.extra].filter(Boolean).join(' ')}</span></p>
      )}

      {p.closedFor && (
        <p className={`pg-availability ${closed ? 'closed' : ''}`} role={closed ? 'status' : undefined}>
          <CircleAlert size={15} />
          <span>{RESTRICTED_NOTE}</span>
        </p>
      )}

      <footer className="pg-actions">
        {closed ? (
          <button type="button" className="btn btn-dark pg-cta" onClick={onExplore}>
            Explore other {where.code} programmes <ArrowRight size={16} />
          </button>
        ) : (
          <a className="btn btn-dark pg-cta" href={eligibilityHref(p, from)}>
            Check my eligibility for this programme <ArrowRight size={16} />
          </a>
        )}
        <a className="pg-link" href={p.url} target="_blank" rel="noopener noreferrer">
          Official course page <ArrowUpRight size={14} />
        </a>
      </footer>
    </article>
  )
}

// "?field=Health" in the link (from the home programme finder) opens the list on that subject.
function initialField() {
  if (typeof window === 'undefined') return 'All'
  const f = new URLSearchParams(window.location.search).get('field')
  return FIELDS.includes(f) ? f : 'All'
}

/* Home page: a short finder that sends the student to the matching programme list
   on the UK or Canada page, with their subject and country applied. */
export function ProgrammeFinder({ id = 'featured-programmes', eyebrow, title, intro }) {
  const [from, setFrom] = useApplyingFrom()
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget).entries())
    if (f.from) setFrom(f.from)
    const q = new URLSearchParams()
    if (f.field) q.set('field', f.field)
    if (f.from) q.set('from', f.from)
    const qs = q.toString()
    window.location.href = `/destinations/${f.country}${qs ? `?${qs}` : ''}#programmes`
  }
  return (
    <section id={id} className="section programme-finder">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <SplitText className="display" text={title} />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>{intro}</Reveal>
        </div>
        <Reveal>
          <form className="finder pf-form" onSubmit={submit}>
            <label>
              <BookOpen size={16} />
              <span className="sr">Subject</span>
              <select name="field" defaultValue="">
                <option value="">Any subject</option>
                {FIELDS.map((f) => <option key={f}>{f}</option>)}
              </select>
            </label>
            <label>
              <MapPin size={16} />
              <span className="sr">Destination</span>
              <select name="country" defaultValue="" required>
                <option value="" disabled>Where do you want to study?</option>
                <option value="uk">United Kingdom</option>
                <option value="canada">Canada</option>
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
            <Magnetic>
              <button type="submit" className="finder-go" aria-label="Show matching programmes"><Search size={18} /></button>
            </Magnetic>
          </form>
        </Reveal>
      </div>
    </section>
  )
}

/* Featured master's programmes with Health / Business / Engineering filters and an
   "applying from" switch that shows which programmes are open to the student. */
export default function FeaturedProgrammes({ country, id = 'programmes', eyebrow, title, intro, className = '' }) {
  const [field, setField] = useState(initialField)
  const [from, setFrom] = useApplyingFrom()
  const base = country ? ALL.filter((p) => p.country === country) : ALL
  const list = base
    .filter((p) => field === 'All' || p.fields.includes(field))
    // Programmes closed to the selected country move to the end of the list.
    .sort((a, b) => Number(isClosedFor(a, from)) - Number(isClosedFor(b, from)))
  const explore = () => { setField('All'); scrollToId(`${id}-grid`) }

  return (
    <section id={id} className={`section featured-programmes ${className}`}>
      <div className="container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <SplitText className="display" text={title} />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>{intro}</Reveal>
        </div>

        <Reveal className="pg-toolbar">
          <div className="pg-filters" role="group" aria-label="Filter by subject">
            {['All', ...FIELDS].map((f) => (
              <button key={f} type="button" className={field === f ? 'on' : ''} aria-pressed={field === f} onClick={() => setField(f)}>
                {field === f && <motion.span layoutId={`${id}-pill`} className="pg-pill" transition={{ duration: 0.35, ease }} />}
                <span className="pg-label">{f}</span>
              </button>
            ))}
          </div>
          <div className="pg-from" role="group" aria-label="Which country are you applying from?">
            <span className="pg-from-label">Applying from</span>
            {APPLYING_FROM.map((c) => (
              <button key={c} type="button" className={from === c ? 'on' : ''} aria-pressed={from === c} onClick={() => setFrom(from === c ? '' : c)}>{c}</button>
            ))}
          </div>
        </Reveal>

        <motion.div id={`${id}-grid`} className="pg-grid" layout>
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => (
              <motion.div key={p.id} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease }}>
                <ProgrammeCard p={p} from={from} showCountry={!country} onExplore={explore} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="pg-disclaimer">
          Tuition, deposits and intakes are set by each university and can change. Always confirm the latest figures on the official course page; your counsellor will check them with you before you apply.
        </p>
      </div>
    </section>
  )
}
