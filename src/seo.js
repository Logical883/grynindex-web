// Per-page title, description, canonical URL and social sharing tags. The build uses this file
// to write one HTML file per page plus sitemap.xml (scripts/pages-plugin.js), so search engines
// and link previews get the right tags without running JavaScript.
import { articles, caseStudies } from 'virtual:content'
import { institutionBySlug, eventBySlug } from './content'
import { destinationBySlug } from './destinationsData'
import { legalLinks, legalTexts } from './legal'

export const SITE_URL = 'https://grynindexedu.com'
const SHARE_IMAGE = '/images/photos/team-banner.webp'

const HOME = {
  title: 'Gryn Index | International Student Recruitment & Education Management',
  description: 'Gryn Index connects African students with global education opportunities and supports international institutions through student recruitment, regional representation and education management services.',
}

const pages = {
  '/': HOME,
  '/students': { title: 'Study Abroad & International Education Counselling | Gryn Index', description: 'Education counselling, course and institution selection, admissions support, scholarships and financial planning, student visa support and accommodation guidance.' },
  '/institutions': { title: 'International Education Recruitment & Institutional Representation | Gryn Index', description: 'Explore Gryn Index’s institutional recruitment, in-country representation, recruitment quality assurance and education market development services across Africa.' },
  '/about': { title: 'About Gryn Index | Connecting African Talent With Global Education', description: 'Gryn Index is an international education recruitment and management organisation with a presence in Nigeria, Ghana and Australia.' },
  '/destinations': { title: 'Study Destinations | Gryn Index', description: 'Compare study destinations and make an informed decision based on your academic background, finances and career goals.' },
  '/events': { title: 'Events: Education Fairs and Information Sessions | Gryn Index', description: 'Upcoming and past Gryn Index education fairs, institutional open days, webinars and information sessions.' },
  '/insights': { title: 'Gryn Index Insights | International Education Resources', description: 'Information, practical guidance and perspectives for students and education institutions on a changing international education landscape.' },
  '/compliance': { title: 'Our Commitment to Responsible International Education | Gryn Index', description: 'The principles behind Gryn Index’s recruitment standards: transparency, responsible guidance, application integrity, safeguarding and data protection.' },
  '/contact': { title: 'Contact Gryn Index | Student and Institutional Enquiries', description: 'Start your education journey or discuss an institutional partnership. Separate enquiry routes for students and institutions.' },
  '/partner-with-us': { title: 'Partner With Gryn Index | Institutional Enquiries', description: 'Tell us about your institution and its objectives so that we can explore recruitment, representation and market development across Africa.' },
  '/accommodation': { title: 'Student Accommodation Abroad | Gryn Index', description: 'Find verified student accommodation in your study destination.' },
  '/budget-planner': { title: 'Education Budget Planner | Gryn Index', description: 'Estimate first-year and total study abroad costs, compare them with your funding and see any gap. Free, with no registration.' },
  '/readiness-assessment': { title: 'Student Readiness Assessment | Gryn Index', description: 'How prepared are you for international education? Answer ten short questions and get guidance on your next steps.' },
  '/compare-destinations': { title: 'Compare Study Destinations | Gryn Index', description: 'Compare study destinations side by side: qualifications, tuition, living expenses, duration, intakes, admission and English.' },
  '/student-resources': { title: 'Student Resources | Gryn Index', description: 'Free planning tools and information for students preparing to study abroad.' },
  '/resources': { title: 'Institutional Resources Centre | Gryn Index', description: 'Corporate profiles, service brochures, regional market reports and briefings for education institutions.' },
  '/case-studies': { title: 'Institutional Case Studies | Gryn Index', description: 'Approved accounts of Gryn Index’s work with education institutions: objectives, activities and verified outcomes.' },
  '/careers': { title: 'Careers | Gryn Index', description: 'Vacancies, internships and professional opportunities at Gryn Index.' },
}

/* Every address the site has. */
export const allPaths = () => [
  ...Object.keys(pages),
  ...Object.keys(institutionBySlug).map((x) => `/institutions/${x}`),
  ...Object.keys(destinationBySlug).map((x) => `/destinations/${x}`),
  ...Object.keys(eventBySlug).map((x) => `/events/${x}`),
  ...articles.map((x) => `/insights/${x.slug}`),
  ...caseStudies.map((x) => `/case-studies/${x.slug}`),
  ...legalLinks.map((l) => l.href),
]

export function seoFor(path) {
  if (pages[path]) return pages[path]
  const [, first, second] = path.split('/')
  if (first === 'institutions' && institutionBySlug[second]) return { ...institutionBySlug[second].seo, image: institutionBySlug[second].image }
  if (first === 'events' && eventBySlug[second]) {
    const e = eventBySlug[second]
    return { title: `${e.title}, ${e.online ? 'Online' : e.city} | Gryn Index Events`, description: e.text, image: e.cover }
  }
  const article = first === 'insights' && articles.find((a) => a.slug === second)
  if (article) return { title: article.seoTitle || `${article.title} | Gryn Index Insights`, description: article.seoDescription || article.summary, image: article.image, type: 'article' }
  const study = first === 'case-studies' && caseStudies.find((c) => c.slug === second)
  if (study) return { title: `${study.title} | Gryn Index`, description: study.summary, image: study.image }
  if (first === 'destinations' && destinationBySlug[second]) {
    const d = destinationBySlug[second]
    return { title: `Study in ${d.name} | Gryn Index`, description: `Education system, admission requirements, costs and student visa considerations for studying in ${d.name}.` }
  }
  const policy = legalLinks.find((l) => l.href === path)
  if (policy) return { title: `${policy.title} | Gryn Index`, description: `${policy.title} for Gryn Index, an international education recruitment and management organisation.`, pending: !legalTexts[path.slice(1)] }
  return { title: 'Page not found | Gryn Index', description: HOME.description, notFound: true }
}

/* All tags for a page, as [attribute, key, content]. */
export function tagsFor(path, indexable) {
  const { title, description, notFound, pending, image, type } = seoFor(path)
  const url = `${SITE_URL}${path}`
  return { title, url, metas: [
    ['name', 'description', description],
    // Only the official domain is indexed; previews, unapproved policies and the 404 page stay out of search results.
    ['name', 'robots', indexable && !notFound && !pending ? 'index, follow' : 'noindex, nofollow'],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:url', url],
    ['property', 'og:type', type || 'website'],
    ['property', 'og:site_name', 'Gryn Index'],
    ['property', 'og:image', `${SITE_URL}${image || SHARE_IMAGE}`],
    ['name', 'twitter:card', 'summary_large_image'],
  ] }
}

export function applySeo(path) {
  const official = window.location.origin === SITE_URL && import.meta.env.VITE_ALLOW_INDEXING === 'true'
  const { title, url, metas } = tagsFor(path, official)
  document.title = title
  for (const [attr, key, content] of metas) {
    let el = document.head.querySelector(`meta[${attr}="${key}"]`)
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
    el.setAttribute('content', content)
  }
  let link = document.head.querySelector('link[rel="canonical"]')
  if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
  link.href = url
}
