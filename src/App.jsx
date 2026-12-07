import { useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig, useScroll } from 'motion/react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { ProgrammeFinder } from './components/FeaturedProgrammes'
import {
  Intro, Stats, Pathways, StudentServices, InstitutionalServices, Process, Destinations, Why, Events, Testimonials, Engagement, Insights, CTA,
} from './components/Sections'
import Footer from './components/Footer'
import LegalPage from './components/LegalPage'
import ConsentBanner from './components/ConsentBanner'
import { legalPaths } from './legal'
import NotFound from './components/NotFound'
import StudentsPage from './pages/StudentsPage'
import InstitutionsPage, { InstitutionServicePage } from './pages/InstitutionsPage'
import ContactPage from './pages/ContactPage'
import AboutPage from './pages/AboutPage'
import AccommodationPage from './pages/AccommodationPage'
import DestinationPage from './pages/DestinationPage'
import BudgetPlannerPage from './pages/BudgetPlannerPage'
import ReadinessPage from './pages/ReadinessPage'
import ComparePage from './pages/ComparePage'
import { EventsPage, EventPage, CompliancePage, DestinationsIndex } from './pages/InfoPages'
import {
  InsightsPage, ArticlePage, CaseStudiesPage, CaseStudyPage, ResourcesPage, StudentResourcesPage, CareersPage,
} from './pages/LibraryPages'
import { destinationBySlug } from './destinationsData'
import { articles, caseStudies } from 'virtual:content'
import { institutionBySlug, eventBySlug } from './content'
import { Cursor, ScrollProgress } from './components/fx'
import { path } from './data'
import { setLenis, scrollToId } from './scroll'
import { applySeo } from './seo'
import { rememberSource } from './enquiry'
import { startAnalytics } from './analytics'

function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Pathways />
      <Stats />
      <StudentServices />
      <InstitutionalServices />
      <Process />
      <Destinations />
      <ProgrammeFinder
        eyebrow="UK and Canada"
        title="Explore Featured Programmes"
        intro="Explore selected master’s programmes in the UK and Canada. Compare entry requirements, tuition fees and intakes, then check which options are available to you through Gryn Index."
      />
      <Why />
      <Events />
      <Testimonials />
      <Engagement />
      <Insights />
      <CTA />
    </>
  )
}

// Every page here also needs an entry in seo.js, which the build uses to create its file.
const pages = {
  '/': Home,
  '/students': StudentsPage,
  '/institutions': InstitutionsPage,
  '/contact': ContactPage,
  '/partner-with-us': ContactPage,
  '/about': AboutPage,
  '/accommodation': AccommodationPage,
  '/destinations': DestinationsIndex,
  '/events': EventsPage,
  '/insights': InsightsPage,
  '/compliance': CompliancePage,
  '/budget-planner': BudgetPlannerPage,
  '/readiness-assessment': ReadinessPage,
  '/compare-destinations': ComparePage,
  '/student-resources': StudentResourcesPage,
  '/resources': ResourcesPage,
  '/case-studies': CaseStudiesPage,
  '/careers': CareersPage,
}

function route() {
  const [, first, second] = path.split('/')
  if (second && first === 'destinations' && destinationBySlug[second]) return <DestinationPage destination={destinationBySlug[second]} />
  if (second && first === 'institutions' && institutionBySlug[second]) return <InstitutionServicePage service={institutionBySlug[second]} />
  if (second && first === 'events' && eventBySlug[second]) return <EventPage event={eventBySlug[second]} />
  const article = first === 'insights' && articles.find((a) => a.slug === second)
  if (article) return <ArticlePage article={article} />
  const study = first === 'case-studies' && caseStudies.find((c) => c.slug === second)
  if (study) return <CaseStudyPage study={study} />
  const Page = pages[path]
  if (Page) return <Page />
  if (legalPaths.includes(path)) return <LegalPage path={path} />
  return <NotFound />
}

export default function App() {
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    applySeo(path)
    rememberSource()
    startAnalytics()
    let lenis = null
    let id
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -100 } })
      const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf) }
      id = requestAnimationFrame(raf)
    }
    setLenis(lenis)
    // Arriving with a "#section" in the URL: jump there once the layout has settled.
    const hash = decodeURIComponent(window.location.hash.slice(1))
    if (hash) setTimeout(() => scrollToId(hash, { immediate: true }), 120)

    // Links to a section of the page already open ("/students#visa-support" while on
    // /students) scroll smoothly instead of jumping.
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]')
      if (!a || a.target || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin || !url.hash) return
      const samePage = (url.pathname.replace(/\/+$/, '') || '/') === path && url.search === window.location.search
      const target = document.getElementById(decodeURIComponent(url.hash.slice(1)))
      if (!samePage || !target) return
      e.preventDefault()
      scrollToId(target.id)
      history.replaceState(null, '', url.hash)
    }
    document.addEventListener('click', onClick)
    return () => { cancelAnimationFrame(id); lenis?.destroy(); setLenis(null); document.removeEventListener('click', onClick) }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <ScrollProgress progress={scrollYProgress} />
      <Cursor />
      <Nav />
      <main id="main" tabIndex={-1}>{route()}</main>
      <Footer />
      <ConsentBanner />
    </MotionConfig>
  )
}
