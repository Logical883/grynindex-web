// Per-page title, description, canonical URL and social sharing tags (brief, section 20).
// The site is a single-page app, so these are set in the browser when a page loads.
import { institutionBySlug, pastEvents } from './content'
import { destinationBySlug } from './destinationsData'
import { legalLinks } from './legal'

const HOME = {
  title: 'Gryn Index | International Student Recruitment & Education Management',
  description: 'Gryn Index connects African students with global education opportunities and supports international institutions through student recruitment, regional representation and education management services.',
}

const pages = {
  '/': HOME,
  '/students': { title: 'Study Abroad & International Education Counselling | Gryn Index', description: 'Education counselling, course and institution selection, admissions support, scholarships and financial planning, student visa support and accommodation guidance.' },
  '/institutions': { title: 'International Education Recruitment & Institutional Representation | Gryn Index', description: 'Explore Gryn Index’s institutional recruitment, in-country representation, recruitment quality assurance and education market development services across Africa.' },
  '/about': { title: 'About Gryn Index | Connecting African Talent With Global Education', description: 'Gryn Index is an international education recruitment and management organisation with a presence in Nigeria, Ghana and Australia.' },
  '/destinations': { title: 'Study Destinations: UK, Canada, Australia and Europe | Gryn Index', description: 'Compare study destinations and make an informed decision based on your academic background, finances and career goals.' },
  '/events': { title: 'Events: Education Fairs and Information Sessions | Gryn Index', description: 'Upcoming and past Gryn Index education fairs, institutional open days, webinars and information sessions.' },
  '/insights': { title: 'Gryn Index Insights | International Education Resources', description: 'Information, practical guidance and perspectives for students and education institutions on a changing international education landscape.' },
  '/compliance': { title: 'Our Commitment to Responsible International Education | Gryn Index', description: 'The principles behind Gryn Index’s recruitment standards: transparency, responsible guidance, application integrity, safeguarding and data protection.' },
  '/contact': { title: 'Contact Gryn Index | Student and Institutional Enquiries', description: 'Start your education journey or discuss an institutional partnership. Separate enquiry routes for students and institutions.' },
  '/partner-with-us': { title: 'Partner With Gryn Index | Institutional Enquiries', description: 'Tell us about your institution and its objectives so that we can explore recruitment, representation and market development across Africa.' },
  '/accommodation': { title: 'Student Accommodation Abroad | Gryn Index', description: 'Find verified student accommodation in your study destination.' },
}

export function seoFor(path) {
  if (pages[path]) return pages[path]
  const [, first, second] = path.split('/')
  if (first === 'institutions' && institutionBySlug[second]?.seo) return institutionBySlug[second].seo
  if (first === 'events') {
    const e = pastEvents.find((x) => x.slug === second)
    if (e) return { title: `${e.title}, ${e.city} | Gryn Index Events`, description: e.text }
  }
  if (first === 'destinations' && destinationBySlug[second]) {
    const d = destinationBySlug[second]
    return { title: `Study in ${d.name} | Gryn Index`, description: `Education system, admission requirements, costs and student visa considerations for studying in ${d.name}.` }
  }
  const policy = legalLinks.find((l) => l.href === path)
  if (policy) return { title: `${policy.title} | Gryn Index`, description: HOME.description }
  return { title: 'Page not found | Gryn Index', description: HOME.description, notFound: true }
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', content)
}

export function applySeo(path) {
  const { title, description, notFound } = seoFor(path)
  const url = `${window.location.origin}${path === '/' ? '/' : path}`
  document.title = title
  setMeta('name', 'description', description)
  setMeta('property', 'og:title', title)
  setMeta('property', 'og:description', description)
  setMeta('property', 'og:url', url)
  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:site_name', 'Gryn Index')
  setMeta('property', 'og:image', `${window.location.origin}/images/photos/team-banner.webp`)
  setMeta('name', 'twitter:card', 'summary_large_image')
  // Staging and preview builds stay out of search results unless indexing is switched on.
  setMeta('name', 'robots', import.meta.env.VITE_ALLOW_INDEXING === 'true' && !notFound ? 'index, follow' : 'noindex, nofollow')
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
  link.href = url
}
