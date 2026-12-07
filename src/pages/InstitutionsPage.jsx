import { ArrowRight, ArrowUpRight, Check, FileText, FolderOpen } from 'lucide-react'
import { institutionPage, photo } from '../content'
import { Reveal, SplitText, Magnetic } from '../components/fx'
import { CTA, Eyebrow, Engagement, ServiceCards, Why } from '../components/Sections'
import PageHero from '../components/PageHero'

const partnerActions = [
  { label: institutionPage.closing.cta, href: '/partner-with-us' },
  { label: 'Explore Student Services', href: '/students' },
]

const more = [
  { icon: FolderOpen, title: 'Institutional Case Studies', text: 'Approved accounts of our work with education institutions.', href: '/case-studies' },
  { icon: FileText, title: 'Institutional Resources Centre', text: 'Corporate profiles, brochures, frameworks and market reports.', href: '/resources' },
]

/* /institutions: the institutional services landing page. */
export default function InstitutionsPage() {
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Institutions', '/institutions']]}
        eyebrow={institutionPage.title}
        lines={institutionPage.lines}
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
          <div className="lede-stack">
            {institutionPage.intro.map((t, i) => <Reveal as="p" key={t} className="lede" delay={0.1 + i * 0.06}>{t}</Reveal>)}
          </div>
        </div>
        <ServiceCards />
      </section>

      <Engagement />
      <Why />
      <section className="container inst-more">
        {more.map(({ icon: Icon, title, text, href }) => (
          <a key={href} href={href} className="ss-card">
            <span className="tile-icon"><Icon size={20} strokeWidth={1.75} /></span>
            <h3>{title}</h3>
            <p>{text}</p>
            <span className="service-link">Open <ArrowUpRight size={16} /></span>
          </a>
        ))}
      </section>
      <CTA title={institutionPage.closing.title} text={institutionPage.closing.text} actions={partnerActions} />
    </>
  )
}

/* /institutions/<slug>: one institutional service. */
export function InstitutionServicePage({ service: s }) {
  const enquire = `/partner-with-us?service=${s.slug}`
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['For Institutions', '/institutions'], [s.title, `/institutions/${s.slug}`]]}
        eyebrow={s.title}
        lines={s.lines}
        lede={s.body[0]}
        aside={<img src={s.image} alt="" />}
      >
        <Magnetic>
          <a href={enquire} className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>{s.cta}</a>
        </Magnetic>
        <a href="/institutions" className="link-underline light">All institutional services</a>
      </PageHero>

      <section className="section container inst-detail">
        <div>
          <Eyebrow>Our approach</Eyebrow>
          {s.body.slice(1).map((t, i) => <Reveal as="p" key={t} className="inst-lead" delay={i * 0.06}>{t}</Reveal>)}
        </div>
        <Reveal className="scope">
          <h2 className="scope-label">Service areas</h2>
          <ul>
            {s.scope.map((t) => <li key={t}><span className="check"><Check size={13} strokeWidth={3} /></span>{t}</li>)}
          </ul>
        </Reveal>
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

      <CTA title={institutionPage.closing.title} text={institutionPage.closing.text} actions={[{ label: s.cta, href: enquire }, { label: 'All Institutional Services', href: '/institutions' }]} />
    </>
  )
}
