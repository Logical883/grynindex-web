import { useState } from 'react'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { comparison } from 'virtual:content'
import { COMPARE_ROWS } from '../compareRows'
import { CTA } from '../components/Sections'
import PageHero from '../components/PageHero'
import { track } from '../analytics'

const MAX = 3

// The choice is kept in the address (?with=uk,canada) so a comparison can be shared.
function initial() {
  const asked = (new URLSearchParams(window.location.search).get('with') || '').split(',').filter((s) => comparison.some((c) => c.slug === s))
  return asked.length ? [...new Set(asked)].slice(0, MAX) : ['uk', 'canada']
}

export default function ComparePage() {
  const [chosen, setChosen] = useState(initial)
  const list = chosen.map((s) => comparison.find((c) => c.slug === s))
  const toggle = (slug) => {
    const next = chosen.includes(slug) ? chosen.filter((s) => s !== slug) : [...chosen, slug]
    setChosen(next)
    window.history.replaceState(null, '', next.length ? `?with=${next.join(',')}` : window.location.pathname)
    track('destinations_compared', { destinations: next.join(',') })
  }
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['Study Destinations', '/destinations'], ['Compare', '/compare-destinations']]}
        eyebrow="Destination comparison"
        lines={['Compare Your', 'Study Destinations.']}
        lede="Choose up to three destinations to see them side by side."
      />
      <section className="section container">
        <fieldset className="compare-pick">
          <legend className="field-label">Destinations ({chosen.length} of {MAX} chosen)</legend>
          {comparison.map((c) => (
            <label key={c.slug}>
              <input type="checkbox" checked={chosen.includes(c.slug)} disabled={!chosen.includes(c.slug) && chosen.length === MAX} onChange={() => toggle(c.slug)} />
              <span>{c.name}</span>
            </label>
          ))}
        </fieldset>
        {list.length === 0 ? <p className="empty-note">Choose at least one destination to begin.</p> : (
          <div className="compare-scroll" tabIndex={0} role="region" aria-label="Destination comparison table" data-lenis-prevent-touch>
            <table role="table" className="compare" style={{ '--cols': list.length }}>
              <thead><tr role="row"><td role="cell" />{list.map((c) => <th key={c.slug} scope="col" role="columnheader"><a href={`/destinations/${c.slug}`}>{c.name} <ArrowRight size={14} /></a></th>)}</tr></thead>
              <tbody>
                {COMPARE_ROWS.map(([key, label]) => (
                  <tr key={key} role="row">
                    <th scope="row" role="rowheader">{label}</th>
                    {list.map((c) => <td key={c.slug} role="cell">{c[key] || <span className="unset">Varies. A counsellor can confirm this for your programme.</span>}</td>)}
                  </tr>
                ))}
                <tr role="row">
                  <th scope="row" role="rowheader">Official source</th>
                  {list.map((c) => (
                    <td key={c.slug} role="cell">
                      {c.sources.map((u) => <a key={u} className="source-link" href={u} target="_blank" rel="noopener noreferrer">{new URL(u).hostname.replace(/^www\./, '')} <ExternalLink size={12} /></a>)}
                      <small>Reviewed {c.reviewed}</small>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
        <p className="tool-disclaimer">General information for planning. Fees, admission and immigration requirements change and depend on the institution, programme and your circumstances. Check the official source before you apply.</p>
      </section>
      <CTA title="Not sure which destination suits you?" text="A counsellor can go through these options with your academic background, budget and goals in mind."
        actions={[{ label: 'Discuss Your Options with a Counsellor', href: '/contact#student-enquiry' }, { label: 'Plan your budget', href: '/budget-planner' }]} />
    </>
  )
}
