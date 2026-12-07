import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Briefcase, CalendarDays, Download, ExternalLink, FileText, FolderOpen, MapPin, Search } from 'lucide-react'
import { articles, caseStudies, resources, vacancies } from 'virtual:content'
import { insights, categoryTitle, photo } from '../content'
import { studentTools } from '../studentTools'
import { Reveal, SplitText } from '../components/fx'
import { CTA, Eyebrow, InsightCard, DestinationCards, StudentTools } from '../components/Sections'
import PageHero from '../components/PageHero'
import { track } from '../analytics'
import { longDate } from '../dates'

const institutionActions = [
  { label: 'Discuss an Institutional Partnership', href: '/partner-with-us' },
  { label: 'Institutional Services', href: '/institutions' },
]

/* Honest empty state: no placeholder entries are ever shown. */
function Empty({ icon: Icon, title, text, href, cta }) {
  return (
    <Reveal className="empty-card">
      <Icon size={22} strokeWidth={1.75} />
      <div>
        <strong>{title}</strong>
        <p>{text}</p>
        <a href={href} className="btn btn-dark btn-sm">{cta} <ArrowRight size={15} /></a>
      </div>
    </Reveal>
  )
}

// Text written in content/ by Gryn Index and converted from Markdown during the build.
const Prose = ({ html }) => <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

function DownloadList({ items }) {
  return (
    <ul className="download-list">
      {items.map((r) => (
        <li key={r.file}>
          <a href={r.file} download onClick={() => track('resource_downloaded', { resource: r.title })}>
            <span className="tile-icon"><FileText size={18} strokeWidth={1.75} /></span>
            <span><strong>{r.title}</strong>{r.type && <small>{[r.type, r.date && longDate(r.date)].filter(Boolean).join(' · ')}</small>}{r.summary && <span className="download-text">{r.summary}</span>}</span>
            <Download size={18} />
          </a>
        </li>
      ))}
    </ul>
  )
}

/* ---------- /insights ---------- */
const topicFromUrl = () => {
  const t = new URLSearchParams(window.location.search).get('topic')
  return categoryTitle[t] ? t : 'all'
}

export function InsightsPage() {
  const [topic, setTopic] = useState(topicFromUrl)
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const list = articles.filter((a) => (topic === 'all' || a.category === topic)
    && (!q || `${a.title} ${a.summary} ${a.author} ${a.body.replace(/<[^>]+>/g, ' ')}`.toLowerCase().includes(q)))
  const choose = (id) => {
    setTopic(id)
    window.history.replaceState(null, '', id === 'all' ? '/insights' : `/insights?topic=${id}`)
  }
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Insights & Resources', '/insights']]} eyebrow={insights.label} lines={insights.lines} lede={insights.body}>
        <a href="/resources" className="link-underline light">Downloadable resources</a>
      </PageHero>
      <section className="section container">
        {articles.length > 0 && (
          <label className="school-search insight-search">
            <Search size={18} /><span className="sr">Search articles</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles" />
          </label>
        )}
        <div className="topic-filters" role="group" aria-label="Filter by topic">
          {[{ id: 'all', title: 'All topics' }, ...insights.categories].map((c) => (
            <button key={c.id} type="button" className={topic === c.id ? 'on' : ''} aria-pressed={topic === c.id} onClick={() => choose(c.id)}>{c.title}</button>
          ))}
        </div>
        {list.length > 0 && <div className="insight-grid">{list.map((a) => <InsightCard key={a.slug} a={a} />)}</div>}
        {list.length === 0 && (q
          ? <p className="empty-note">No articles match “{query}”.</p>
          : <Empty icon={FileText} title={topic === 'all' ? 'Our first articles are being reviewed.' : `No articles on ${categoryTitle[topic]} yet.`}
              text="Each article is published with its author, date and sources once it has been approved." href="/contact#general-enquiry" cta="Suggest a topic" />)}
      </section>
      <CTA />
    </>
  )
}

/* ---------- /insights/<slug> ---------- */
export function ArticlePage({ article: a }) {
  const picked = (a.related || []).map((s) => articles.find((x) => x.slug === s)).filter(Boolean)
  const related = (picked.length ? picked : articles.filter((x) => x.category === a.category && x.slug !== a.slug)).slice(0, 3)
  const downloads = (a.downloads || []).map((s) => resources.find((r) => r.slug === s)).filter(Boolean)
  const references = (a.references || []).filter((r) => r.title && r.url)
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Insights', '/insights'], [a.title, `/insights/${a.slug}`]]} eyebrow={categoryTitle[a.category]} lines={[a.title]} lede={a.summary}
        aside={a.image ? <img src={a.image} alt="" /> : undefined}>
        <span className="hero-meta">By {a.author}</span>
        <span className="hero-meta"><CalendarDays size={15} /> {longDate(a.date)}</span>
        {a.updated && <span className="hero-meta">Updated {longDate(a.updated)}</span>}
      </PageHero>
      <article className="section container article-body">
        <Prose html={a.body} />
        {downloads.length > 0 && <><h2>Downloads</h2><DownloadList items={downloads} /></>}
        {references.length > 0 && (
          <><h2>References</h2><ol className="references">{references.map((r) => <li key={r.url}><a href={r.url} target="_blank" rel="noopener noreferrer">{r.title} <ExternalLink size={13} /></a></li>)}</ol></>
        )}
      </article>
      {related.length > 0 && (
        <section className="section container other-inst">
          <div className="section-head"><div><Eyebrow>Keep reading</Eyebrow><SplitText className="display" text="Related articles" /></div></div>
          <div className="insight-grid">{related.map((x) => <InsightCard key={x.slug} a={x} />)}</div>
        </section>
      )}
      <CTA />
    </>
  )
}

/* ---------- /case-studies ---------- */
export function CaseStudiesPage() {
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['For Institutions', '/institutions'], ['Case Studies', '/case-studies']]} eyebrow="Institutional case studies" lines={['Our Engagement', 'in Practice.']}
        lede="How we have worked with education institutions: their objectives, what we did together and the outcomes that have been verified." aside={<img src={photo('discussion')} alt="" />} />
      <section className="section container">
        {caseStudies.length ? (
          <div className="insight-grid">
            {caseStudies.map((c) => (
              <a key={c.slug} href={`/case-studies/${c.slug}`} className="insight-card">
                {c.image && <img src={c.image} alt="" loading="lazy" />}
                <span className="pill-soft">{c.institution}</span><h3>{c.title}</h3><p>{c.summary}</p>
                <span className="service-link">Read the case study <ArrowUpRight size={16} /></span>
              </a>
            ))}
          </div>
        ) : (
          <Empty icon={FolderOpen} title="No case studies have been published yet." text="We publish a case study only once the institution has approved it and its outcomes have been verified. Our team can talk you through our experience in the meantime."
            href="/partner-with-us" cta="Speak with our team" />
        )}
      </section>
      <CTA actions={institutionActions} />
    </>
  )
}

export function CaseStudyPage({ study: c }) {
  const documents = (c.documents || []).filter((d) => d.title && d.url).map((d) => ({ title: d.title, file: d.url }))
  const lists = [['Institutional objectives', c.objectives], ['Activities undertaken', c.activities], ['Verified outcomes', c.outcomes]]
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Case Studies', '/case-studies'], [c.title, `/case-studies/${c.slug}`]]} eyebrow={c.institution} lines={[c.title]} lede={c.summary} aside={c.image ? <img src={c.image} alt="" /> : undefined}>
        {c.period && <span className="hero-meta"><CalendarDays size={15} /> {c.period}</span>}
        {c.coverage && <span className="hero-meta"><MapPin size={15} /> {c.coverage}</span>}
      </PageHero>
      <article className="section container article-body">
        {c.scope && <><h2>Our involvement</h2><Prose html={c.scope} /></>}
        {lists.map(([title, items]) => items?.length > 0 && <div key={title}><h2>{title}</h2><ul className="prose">{items.map((t) => <li key={t}>{t}</li>)}</ul></div>)}
        {documents.length > 0 && <><h2>Documents</h2><DownloadList items={documents} /></>}
      </article>
      {c.photos?.length > 0 && <section className="section container other-inst"><div className="gallery">{c.photos.map((src) => <figure key={src} className="gallery-item"><img src={src} alt="" loading="lazy" /></figure>)}</div></section>}
      <CTA actions={institutionActions} />
    </>
  )
}

/* ---------- /resources ---------- */
export function ResourcesPage() {
  const list = resources.filter((r) => r.audience === 'institutions')
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['Insights & Resources', '/insights'], ['Downloadable Resources', '/resources']]} eyebrow="Institutional resources centre" lines={['Resources for Informed', 'Institutional Engagement.']}
        lede="Corporate profiles, service brochures, regional market reports and briefings for education institutions." aside={<img src={photo('meeting')} alt="" />} />
      <section className="section container">
        {list.length ? <DownloadList items={list} /> : (
          <Empty icon={FolderOpen} title="No documents are available to download yet." text="Approved profiles, brochures and market reports will appear here. If you need information about our services now, our team can send it to you." href="/partner-with-us" cta="Request information" />
        )}
        <p className="resource-cross">Are you a student? <a href="/student-resources" className="link-arrow">Go to student resources <ArrowRight size={15} /></a></p>
      </section>
      <CTA actions={institutionActions} />
    </>
  )
}

/* ---------- /student-resources ---------- */
export function StudentResourcesPage() {
  const guides = resources.filter((r) => r.audience === 'students')
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['For Students', '/students'], ['Student Resources', '/student-resources']]} eyebrow="Student resources" lines={['Plan Your Studies', 'With Clarity.']}
        lede="Free tools and information to help you prepare, budget and choose. No registration is needed." aside={<img src={photo('lagos-signup')} alt="" />}>
        <a href={studentTools[0].href} className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>{studentTools[0].cta}</a>
      </PageHero>
      <StudentTools />
      {guides.length > 0 && <section className="section container other-inst"><div className="section-head"><div><Eyebrow>Guides</Eyebrow><SplitText className="display" text="Guides to download" /></div></div><DownloadList items={guides} /></section>}
      <section className="section container other-inst">
        <div className="section-head"><div><Eyebrow>Explore your options</Eyebrow><SplitText className="display" text="Study destinations" /></div></div>
        <DestinationCards />
      </section>
      <CTA />
    </>
  )
}

/* ---------- /careers ---------- */
const TODAY = new Date().toISOString().slice(0, 10)

export function CareersPage() {
  const open = vacancies.filter((v) => !v.closes || v.closes >= TODAY)
  return (
    <>
      <PageHero crumbs={[['Home', '/'], ['About Us', '/about'], ['Careers', '/careers']]} eyebrow="Careers" lines={['Work With', 'Gryn Index.']}
        lede="Vacancies, internships and professional opportunities across our teams." aside={<img src={photo('team-banner')} alt="The Gryn Index team with university representatives" />} />
      <section className="section container">
        {open.length ? (
          <div className="vacancies">
            {open.map((v) => (
              <details key={v.slug} id={v.slug}>
                <summary>
                  <span><strong>{v.title}</strong><small><MapPin size={13} /> {v.location} <Briefcase size={13} /> {v.employment}{v.closes && <><CalendarDays size={13} /> Closes {longDate(v.closes)}</>}</small></span>
                </summary>
                <Prose html={v.description} />
                {v.requirements?.length > 0 && <><h3>Requirements</h3><ul className="prose">{v.requirements.map((t) => <li key={t}>{t}</li>)}</ul></>}
                <h3>How to apply</h3><p>{v.apply}</p>
              </details>
            ))}
          </div>
        ) : (
          <Empty icon={Briefcase} title="There are no open vacancies at the moment." text="New opportunities are published on this page. Please check again later." href="/about" cta="Learn about Gryn Index" />
        )}
      </section>
    </>
  )
}
