import { ArrowRight, Mail } from 'lucide-react'
import { about } from '../aboutData'
import { aboutContent as c, photo } from '../content'
import { Reveal, SplitText, Magnetic } from '../components/fx'
import { CTA, Eyebrow } from '../components/Sections'
import PageHero from '../components/PageHero'
import Offices from '../components/Offices'

function Team() {
  return (
    <section id="leadership" className="section team">
      <div className="container">
        <div className="section-head">
          <div>
            <Eyebrow>Our leadership</Eyebrow>
            <SplitText className="display" text="Our Leadership and Team" />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>The people guiding students and institutions across our offices in Nigeria, Ghana and Australia.</Reveal>
        </div>
        <div className="team-grid">
          {about.team.map((m, i) => (
            <Reveal key={m.name} delay={(i % 4) * 0.05} className="team-card">
              <div className="team-photo"><img src={m.photo} alt={m.name} loading="lazy" /></div>
              <div className="team-body">
                <h3>{m.name}</h3>
                {m.role && <p className="team-role">{m.role}</p>}
                {m.bio && <p className="team-bio">{m.bio}</p>}
                {m.responsibilities && <p className="team-bio"><strong>Responsible for:</strong> {m.responsibilities}</p>}
                {m.emails.map((e) => (
                  <a key={e} className="team-email" href={`mailto:${e}`}><Mail size={14} /> {e}</a>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  const VisionIcon = c.visionIcon
  const MissionIcon = c.missionIcon
  return (
    <>
      <PageHero
        crumbs={[['Home', '/'], ['About Us', '/about']]}
        eyebrow="About Gryn Index"
        lines={['Building Connections.', 'Creating Possibilities.']}
        lede={c.who[0]}
        aside={<img src={photo('team-banner')} alt="The Gryn Index team with university representatives" />}
      >
        <Magnetic>
          <a href="/contact" className="btn-journey"><span className="arrow-disc"><ArrowRight size={16} /></span>Get Started</a>
        </Magnetic>
        <a href="#leadership" className="link-underline light">Meet the team</a>
      </PageHero>

      <section id="who-we-are" className="section container about-who">
        <div>
          <Eyebrow>Who we are</Eyebrow>
          <SplitText className="display" text="An international education recruitment and management organisation" />
          <div className="about-who-text">
            {c.who.slice(1).map((t, i) => <Reveal as="p" key={i} delay={i * 0.06} className="svc-body">{t}</Reveal>)}
          </div>
        </div>
        <Reveal className="about-office" delay={0.1}>
          <img src={photo('advising')} alt="A Gryn Index counsellor advising a student" loading="lazy" />
        </Reveal>
      </section>

      <section id="vision-mission" className="section container about-block">
        <div className="vm-grid">
          {[[VisionIcon, 'Our Vision', c.vision], [MissionIcon, 'Our Mission', c.mission]].map(([Icon, title, text], i) => (
            <Reveal key={title} delay={i * 0.1} className={`vm-card ${i === 0 ? 'dark' : ''}`}>
              <span className="tile-icon"><Icon size={20} strokeWidth={1.75} /></span>
              <p className="eyebrow">{title}</p>
              <p className="vm-text">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section container about-block">
        <div className="section-head"><div><Eyebrow>What guides us</Eyebrow><SplitText className="display" text="Our Core Values" /></div></div>
        <div className="about-grid three">
          {c.values.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.07} className="fact-card">
              <div className="fact-top"><span className="fact-icon"><Icon size={20} strokeWidth={1.75} /></span><span className="fact-num">{String(i + 1).padStart(2, '0')}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Team />

      <section id="regional-presence" className="section container">
        <div className="section-head">
          <div>
            <Eyebrow>Our regional presence</Eyebrow>
            <SplitText className="display" text="Nigeria, Ghana and Australia" />
          </div>
          <Reveal as="p" className="lede" delay={0.1}>Regional understanding with an international outlook.</Reveal>
        </div>
        <Offices />
      </section>
      <CTA />
    </>
  )
}
