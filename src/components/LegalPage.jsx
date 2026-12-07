import { ArrowRight, FileClock } from 'lucide-react'
import { legalLinks, legalTexts, legalIntros } from '../legal'
import PageHero from './PageHero'

/* A policy page. Approved policies show their full text (legalTexts in legal.js). The others
   say plainly that the policy is awaiting approval; generic legal text is never published. */
export default function LegalPage({ path }) {
  const { title } = legalLinks.find((l) => l.href === path)
  const key = path.slice(1)
  const text = legalTexts[key]
  const intro = legalIntros[key] || []
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Our Standards', '/compliance'], [title, path]]} eyebrow="Compliance and legal" lines={[title]} />
      <section className="section container article-body">
        {(text || intro).map((t) => <p key={t}>{t}</p>)}
        {!text && (
          <div className="empty-card">
            <FileClock size={22} strokeWidth={1.75} />
            <div>
              <strong>This document is being finalised.</strong>
              <p>The full text will be published here once it has been approved. If you have a question about it now, please contact us.</p>
              <a href="/contact#general-enquiry" className="btn btn-dark btn-sm">Ask a question <ArrowRight size={15} /></a>
            </div>
          </div>
        )}
      </section>
    </>
  )
}
