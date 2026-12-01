import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { institutionPage, institutionServices, photo } from '../content'
import { Reveal, SplitText, Magnetic } from '../components/fx'
import { CTA, Eyebrow, Engagement } from '../components/Sections'
import PageHero from '../components/PageHero'

const partnerActions = [
  { label: institutionPage.closing.cta, href: '/partner-with-us' },
  { label: 'Explore Student Services', href: '/students' },
]

function ScopeList({ s }) {
  if (!s.scope) return null
  return (
    <Reveal className="scope">
      <p className="scope-label">{s.scopeLabel}</p>
      <ul>
        {s.scope.map((t) => <li key={t}><span className="check"><Check size={13} strokeWidth={3} /></span>{t}</li>)}
      </ul>
    </Reveal>
  )
}

export function ServiceCards({ exclude }) {
  return (
    <div className="inst-grid">
      {institutionServices.filter((s) => s.slug !== exclude).map(({ slug, icon: Icon, title, short, seo }, i) => {
        const href = seo ? `/institutions/${slug}` : '/partner-with-us'
        return (
          <Reveal key={slug} delay={(i % 3) * 0.07}>
            <a href={href} className="ss-card">
              <span className="tile-icon"><Icon size={20} strokeWidth={1.75} /></span>
              <h3>{title}</h3>
              <p>{short}</p>
              <span className="service-link">Learn more <ArrowUpRight size={16} /></span>
            </a>
          </Reveal>
        )
      })}
    </div>
  )
}

/* /institutions: the full institutional services landing page. */
export default function InstitutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Institutions', '/institutions']]}
        eyebrow={institutionPage.title}
        lines={['Your Institutional Objectives.', 'Our Regional Understanding.']}
        lede={institutionPage.text}
        aside={<img src={photo('meeting')} alt="University representatives in discussion with education stakeholders" />}
      >
        <Magnetic>
          <a href="/partner-with-us" className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>{institutionPage.cta}</a>
        </Magnetic>
      </PageHero>

      <section className="section container">
        <div className="section-head">
          <div>
            <Eyebrow>Institutional services</Eyebrow>
            <SplitText className="display" text="Recruitment, representation and market development" />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>Each service can be developed around your institution’s objectives, market priorities and agreed scope of engagement.</Reveal>
        </div>
        <ServiceCards />
      </section>

      <div className="container inst-sections">
        {institutionServices.map((s, i) => (
          <section key={s.slug} id={s.slug} className="inst-section">
            <div className="inst-section-text">
              <Reveal as="p" className="eyebrow"><span className="svc-num">{String(i + 1).padStart(2, '0')}</span>For institutions</Reveal>
              <SplitText as="h2" className="svc-title" text={s.title} />
              {s.body.map((t) => <Reveal as="p" key={t} className="svc-body">{t}</Reveal>)}
              {s.after && <Reveal as="p" className="svc-body">{s.after}</Reveal>}
              {s.seo && <a href={`/institutions/${s.slug}`} className="link-arrow">More on {s.title} <ArrowRight size={15} /></a>}
            </div>
            <div className="inst-section-side">
              <Reveal className="inst-photo"><img src={s.image} alt="" loading="lazy" /></Reveal>
              <ScopeList s={s} />
            </div>
          </section>
        ))}
      </div>

      <Engagement />
      <CTA title={institutionPage.closing.title} text={institutionPage.closing.text} actions={partnerActions} />
    </>
  )
}

/* /institutions/<slug>: one institutional service. */
export function InstitutionServicePage({ service: s }) {
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Institutions', '/institutions'], [s.title, `/institutions/${s.slug}`]]}
        eyebrow="For institutions"
        lines={[s.title]}
        lede={s.body}
        aside={<img src={s.image} alt="" />}
      >
        <Magnetic>
          <a href="/partner-with-us" className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>{institutionPage.cta}</a>
        </Magnetic>
        <a href="/institutions" className="link-underline light">All institutional services</a>
      </PageHero>

      <section className="section container inst-detail">
        <div>
          <Eyebrow>{s.scopeLabel}</Eyebrow>
          <SplitText className="display" text={`What ${s.title.toLowerCase().startsWith('in-country') ? 'representation' : 'this service'} includes`} />
          {s.after && <Reveal as="p" className="lede">{s.after}</Reveal>}
        </div>
        <ScopeList s={s} />
      </section>

      <section className="section container other-inst">
        <div className="section-head">
          <div>
            <Eyebrow>More for institutions</Eyebrow>
            <SplitText className="display" text="Related services" />
          </div>
        </div>
        <ServiceCards exclude={s.slug} />
      </section>

      <CTA title={institutionPage.closing.title} text={institutionPage.closing.text} actions={partnerActions} />
    </>
  )
}
