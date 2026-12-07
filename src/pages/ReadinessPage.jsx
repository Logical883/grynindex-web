import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react'
import { photo } from '../content'
import PageHero from '../components/PageHero'
import { FormEnd, Thanks, ContactFields } from '../components/form'
import { useEnquiry } from '../enquiry'
import { track } from '../analytics'
import { questions, results, assess } from '../readiness'

function Result({ answers, restart }) {
  const { key, open, todo } = assess(answers)
  const r = results[key]
  const enquiry = useEnquiry('readiness')
  const heading = useRef(null)
  useEffect(() => { heading.current?.focus() }, [])
  return (
    <div className="quiz-result">
      <p className="eyebrow">Your result</p>
      <h2 ref={heading} tabIndex={-1}>{r.title}</h2>
      <p className="lede">{r.text}</p>
      {todo.length > 0 && (
        <>
          <h3>What to work on</h3>
          <ul className="quiz-todo">
            {todo.map((q) => (
              <li key={q.id}><strong>{q.label}</strong><span>{q.advice} {q.link && <a href={q.link[1]}>{q.link[0]}</a>}</span></li>
            ))}
          </ul>
        </>
      )}
      {open.length > 0 && (
        <>
          <h3>What to decide or find out</h3>
          <ul className="quiz-open">{open.map((q) => <li key={q.id}>{q.label}</li>)}</ul>
        </>
      )}
      <p className="tool-disclaimer">This is general guidance based only on your answers. It does not predict admission or visa decisions, which are made by institutions and government authorities.</p>
      <div className="quiz-send no-print">
        {enquiry.status === 'sent' ? (
          <Thanks reference={enquiry.reference} lines={['Thank you. We have received your answers.', 'A member of our counselling team will contact you regarding the appropriate next steps.']} />
        ) : (
          <>
            <h3>Talk it through with a counsellor</h3>
            <p className="form-intro">Optional: send your answers so that a counsellor can prepare before contacting you.</p>
            <form className="consult-form" onSubmit={(e) => enquiry.submit(e, { ...answers, result: r.title })}>
              <ContactFields />
              <FormEnd enquiry={enquiry} label="Request a Consultation" />
            </form>
          </>
        )}
      </div>
      <button type="button" className="link-arrow no-print" onClick={restart}><RotateCcw size={15} /> Start again</button>
    </div>
  )
}

function Quiz() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState({})
  const title = useRef(null)
  const moved = useRef(false)
  useEffect(() => { if (moved.current) title.current?.focus() }, [step])
  if (step === questions.length) return <Result answers={answers} restart={() => { setAnswers({}); setStep(0) }} />
  const q = questions[step]
  const value = answers[q.id] || ''
  const go = (n) => {
    moved.current = true
    if (n === questions.length) track('readiness_completed')
    setStep(n)
  }
  return (
    <form className="quiz" onSubmit={(e) => { e.preventDefault(); go(step + 1) }}>
      <div className="quiz-progress">
        <span>Question {step + 1} of {questions.length}</span>
        <span className="quiz-bar" aria-hidden="true"><span style={{ width: `${((step + 1) / questions.length) * 100}%` }} /></span>
      </div>
      <fieldset key={q.id}>
        <legend ref={title} tabIndex={-1}>{q.title}</legend>
        {q.hint && <p className="form-intro">{q.hint}</p>}
        {q.text ? (
          <div className="field"><input aria-label={q.title} value={value} maxLength={160} placeholder={q.placeholder} onChange={(e) => setAnswers({ ...answers, [q.id]: e.target.value })} /></div>
        ) : (
          <div className="quiz-options">
            {q.options.map((o) => (
              <label key={o.label}>
                <input type="radio" name={q.id} value={o.label} required checked={value === o.label} onChange={() => setAnswers({ ...answers, [q.id]: o.label })} />
                <span>{o.label}</span>
                <Check size={16} strokeWidth={3} aria-hidden="true" />
              </label>
            ))}
          </div>
        )}
      </fieldset>
      <div className="quiz-nav">
        {step > 0 ? <button type="button" className="btn btn-outline" onClick={() => go(step - 1)}><ArrowLeft size={16} /> Back</button> : <span />}
        <button type="submit" className="btn btn-dark">{step === questions.length - 1 ? 'See Your Result' : 'Next'} <ArrowRight size={16} /></button>
      </div>
    </form>
  )
}

export default function ReadinessPage() {
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Students', '/students'], ['Student Readiness Assessment', '/readiness-assessment']]}
        eyebrow="Student readiness assessment"
        lines={['How Prepared Are You for', 'International Education?']}
        lede="Ten short questions, then guidance on what to do next. Your answers stay on this page unless you choose to send them to us."
        aside={<img src={photo('abuja-student')} alt="" />}
      />
      <section className="section container"><div className="contact-form-card quiz-card"><Quiz /></div></section>
    </>
  )
}
