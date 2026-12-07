import { useRef, useState } from 'react'
import { ArrowRight, ExternalLink, Info, Printer } from 'lucide-react'
import { budget } from 'virtual:content'
import { photo } from '../content'
import { Eyebrow } from '../components/Sections'
import { Reveal, SplitText } from '../components/fx'
import PageHero from '../components/PageHero'
import { Field, FormEnd, Thanks, ContactFields } from '../components/form'
import { useEnquiry } from '../enquiry'
import { track } from '../analytics'
import { longDate } from '../dates'

const DURATIONS = [1, 1.5, 2, 3, 4, 5]
const years = (n) => `${n} ${n === 1 ? 'year' : 'years'}`
const YEARLY = [
  ['tuition', 'Tuition fees per year'],
  ['accommodation', 'Accommodation per year'],
  ['living', 'Living expenses per year'],
  ['travel', 'Travel per year'],
  ['insurance', 'Health insurance per year'],
]
const EMPTY = { tuition: '', accommodation: '', living: '', travel: '', insurance: '', oneOff: '', scholarship: '', funding: '' }
const num = (v) => Math.max(0, Number(v) || 0)
const money = (n, currency) => new Intl.NumberFormat('en-GB', { style: 'currency', currency, currencyDisplay: 'code', maximumFractionDigits: 0 }).format(n)

/* Application and visa costs are paid once; every other cost repeats for each year of study. */
function calculate(v, duration) {
  const yearly = YEARLY.reduce((sum, [k]) => sum + num(v[k]), 0)
  const firstYear = yearly + num(v.oneOff)
  const total = yearly * duration + num(v.oneOff)
  const available = num(v.scholarship) * duration + num(v.funding)
  return { firstYear, total, available, gap: Math.max(0, total - available) }
}

function MoneyInput({ value, onChange, currency }) {
  return (
    <span className="money-input">
      <span aria-hidden="true">{currency}</span>
      <input type="number" inputMode="decimal" min="0" step="any" value={value} onChange={(e) => onChange(e.target.value)} placeholder="0" />
    </span>
  )
}

function SendResults({ fields }) {
  const enquiry = useEnquiry('budget')
  if (enquiry.status === 'sent') {
    return <Thanks reference={enquiry.reference} lines={['Thank you. We have received your budget plan.', 'A member of our counselling team will contact you to discuss it.']} />
  }
  return (
    <form className="consult-form" onSubmit={(e) => enquiry.submit(e, fields)}>
      <ContactFields />
      <FormEnd enquiry={enquiry} label="Discuss Your Education Budget" />
    </form>
  )
}

export default function BudgetPlannerPage() {
  const [destination, setDestination] = useState(budget.destinations[0].name)
  const [duration, setDuration] = useState(1)
  const [v, setV] = useState(EMPTY)
  const [used, setUsed] = useState(null) // official living-cost figure the visitor chose
  const [fx, setFx] = useState({ currency: 'NGN', rate: '', date: '' })
  const d = budget.destinations.find((x) => x.name === destination)
  const cur = d.currency
  const r = calculate(v, duration)
  const tracked = useRef(false)
  const engaged = () => { // counted once per visit to the page
    if (!tracked.current) track('budget_planner_used', { destination })
    tracked.current = true
  }
  const set = (k) => (value) => { engaged(); setV((x) => ({ ...x, [k]: value })) }
  const entered = Object.values(v).some((x) => num(x) > 0)
  const converts = num(fx.rate) > 0 && fx.date
  const show = (n) => (
    <>
      {money(n, cur)}
      {converts && <small>about {money(n * num(fx.rate), fx.currency)}</small>}
    </>
  )
  const chooseDestination = (name) => {
    // Amounts are in the destination's currency, so they cannot carry over to another one.
    const next = budget.destinations.find((x) => x.name === name)
    if (next.currency !== cur) { setV(EMPTY); setFx((x) => ({ ...x, rate: '', date: '' })) }
    else if (used) setV((x) => ({ ...x, living: '' }))
    setUsed(null)
    setDestination(name)
  }
  const applyFigure = (f) => {
    setUsed(f)
    setV((x) => ({ ...x, living: String(f.amount) }))
    engaged()
  }
  const fields = {
    destination, currency: cur, duration: years(duration),
    ...Object.fromEntries(Object.entries(v).map(([k, x]) => [k, num(x)])),
    firstYearTotal: Math.round(r.firstYear), programmeTotal: Math.round(r.total), availableFunding: Math.round(r.available), fundingGap: Math.round(r.gap),
    exchangeRate: converts ? `1 ${cur} = ${fx.rate} ${fx.currency} (${longDate(fx.date)}, entered by the student)` : '',
  }

  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Students', '/students'], ['Education Budget Planner', '/budget-planner']]}
        eyebrow="Education budget planner"
        lines={['Understand the Cost of', 'Your Education Journey.']}
        lede="Enter what you know, change any figure and see the result straight away. No registration is needed, and nothing is sent unless you choose to share it."
        aside={<img src={photo('lagos-students')} alt="" />}
      />

      <section className="section container planner">
        <div className="planner-inputs">
          <fieldset className="planner-group">
            <legend>Your programme</legend>
            <div className="form-grid">
              <Field label="Study destination">
                <select value={destination} onChange={(e) => chooseDestination(e.target.value)}>
                  {budget.destinations.map((x) => <option key={x.name}>{x.name}</option>)}
                </select>
              </Field>
              <Field label="Programme duration">
                <select value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
                  {DURATIONS.map((n) => <option key={n} value={n}>{years(n)}</option>)}
                </select>
              </Field>
            </div>
          </fieldset>

          <fieldset className="planner-group">
            <legend>Estimated costs in {cur}</legend>
            {d.living.length > 0 ? (
              <div className="official">
                <p><Info size={16} /> <span>Official living-cost figures for student visa purposes. They cover accommodation and living expenses together and are a minimum, so your actual costs may be higher.</span></p>
                <ul>
                  {d.living.map((f) => (
                    <li key={f.label}>
                      <div>
                        <strong>{money(f.amount, cur)}</strong> {f.label}
                        <small>Source: <a href={f.url} target="_blank" rel="noopener noreferrer">{f.source} <ExternalLink size={11} /></a>. Reviewed {f.reviewed}.</small>
                      </div>
                      <button type="button" className="btn btn-outline btn-sm" aria-pressed={used === f} onClick={() => applyFigure(f)}>{used === f ? 'Added' : 'Use this figure'}</button>
                    </li>
                  ))}
                </ul>
                {used && <p>Added to living expenses. It already covers accommodation, so leave that field empty unless you expect to pay more.</p>}
              </div>
            ) : (
              <div className="official"><p><Info size={16} /> <span>Costs vary widely here, so there is no default figure. Use the amounts published by your chosen institution.</span></p></div>
            )}
            <div className="form-grid">
              {YEARLY.map(([k, label]) => (
                <Field key={k} label={label}>
                  <MoneyInput currency={cur} value={v[k]} onChange={(x) => { if (k === 'living') setUsed(null); set(k)(x) }} />
                </Field>
              ))}
              <Field label="Application and visa costs (paid once)"><MoneyInput currency={cur} value={v.oneOff} onChange={set('oneOff')} /></Field>
            </div>
          </fieldset>

          <fieldset className="planner-group">
            <legend>Your funding in {cur}</legend>
            <div className="form-grid">
              <Field label="Scholarships per year"><MoneyInput currency={cur} value={v.scholarship} onChange={set('scholarship')} /></Field>
              <Field label="Personal or sponsor funding (whole programme)"><MoneyInput currency={cur} value={v.funding} onChange={set('funding')} /></Field>
            </div>
          </fieldset>

          <details className="planner-group planner-fx">
            <summary>Show totals in another currency</summary>
            <div className="form-grid three">
              <Field label="Currency">
                <select value={fx.currency} onChange={(e) => setFx({ ...fx, currency: e.target.value, rate: '' })}>
                  {['NGN', 'GHS', 'USD', 'GBP', 'EUR'].filter((c) => c !== cur).map((c) => <option key={c}>{c}</option>)}
                </select>
              </Field>
              <Field label={`1 ${cur} equals`}><MoneyInput currency={fx.currency} value={fx.rate} onChange={(rate) => setFx({ ...fx, rate })} /></Field>
              <Field label="Date of this rate"><input type="date" value={fx.date} onChange={(e) => setFx({ ...fx, date: e.target.value })} /></Field>
            </div>
            <p className="field-hint">Enter the rate from your bank and its date.</p>
          </details>
        </div>

        <aside className="planner-result" data-dark aria-live="polite">
          <p className="eyebrow light">Your estimate</p>
          <p className="planner-context">{destination}, {years(duration)}</p>
          <dl>
            <div><dt>First-year education costs</dt><dd>{show(r.firstYear)}</dd></div>
            <div><dt>Total programme costs</dt><dd>{show(r.total)}</dd></div>
            <div><dt>Available funding</dt><dd>{show(r.available)}</dd></div>
            <div className="gap"><dt>Indicative funding gap</dt><dd>{show(r.gap)}</dd></div>
          </dl>
          {converts && <p className="planner-rate">At 1 {cur} = {fx.rate} {fx.currency} on {longDate(fx.date)}, the rate you entered.</p>}
          <div className="planner-actions">
            <a href="#discuss" className="btn btn-light btn-sm">Discuss Your Education Budget <ArrowRight size={15} /></a>
            <button type="button" className="btn-outline-light" onClick={() => window.print()}><Printer size={15} /> Print or save</button>
          </div>
        </aside>
        <p className="tool-disclaimer">This planner provides indicative estimates for education planning purposes. Actual costs and applicable financial requirements may vary by institution, destination, programme and individual circumstances.</p>
      </section>

      <section id="discuss" className="section container tool-send no-print">
        <div>
          <Eyebrow>Next step</Eyebrow>
          <SplitText className="display" text="Discuss your education budget" />
          <Reveal as="p" className="lede">Share your plan and a counsellor will go through it with you, including scholarships you could explore. This is optional.</Reveal>
        </div>
        <div className="contact-form-card">
          {entered ? <SendResults fields={fields} /> : <p className="empty-note">Enter your estimated costs above first, then send them to a counsellor from here.</p>}
        </div>
      </section>
    </>
  )
}
