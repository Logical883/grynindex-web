// Featured master's programmes (client brief, 30 Nov 2026).
// Figures are as supplied by Gryn Index from the universities' published 2026/27 information.
// Course links point to each university's official course page (tracking parameters removed).
// `fields` drives the Health / Business / Engineering filters; a programme can sit under several.
// `closedFor` lists applicant countries whose admissions route through Gryn Index is
// temporarily closed. The school stays on the site; its card shows the country-specific status.

export const FIELDS = ['Health', 'Business', 'Engineering']
export const APPLYING_FROM = ['Nigeria', 'Ghana']

export const RESTRICTED_NOTE = 'Applications through Gryn Index are open for Nigeria and temporarily closed for Ghana.'

export const programmes = [
  // ---------- United Kingdom ----------
  {
    id: 'cccu-global-public-health',
    country: 'uk',
    university: 'Canterbury Christ Church University',
    course: 'MSc Global Public Health',
    fields: ['Health'],
    intake: 'January 2027',
    duration: 'One year',
    entry: 'Relevant first degree required.',
    tuition: '£17,000',
    initial: 'CAS deposit confirmed in the offer letter',
    url: 'https://www.canterbury.ac.uk/study-here/courses/postgraduate/global-public-health',
  },
  {
    id: 'lboro-biomedical-engineering',
    country: 'uk',
    university: 'Loughborough University',
    course: 'MSc Biomedical Engineering',
    fields: ['Engineering', 'Health'],
    intake: 'September 2027',
    duration: 'One year',
    entry: 'UK 2:2 equivalent in engineering or physical science.',
    tuition: '£31,750',
    initial: '£2,500 CAS deposit',
    url: 'https://www.lboro.ac.uk/study/postgraduate/masters-degrees/biomedical-engineering/',
  },
  {
    id: 'tees-chemical-engineering',
    country: 'uk',
    university: 'Teesside University',
    course: 'MSc Chemical Engineering',
    fields: ['Engineering'],
    intake: 'January or September',
    duration: 'January entry: 16 months, including the summer break. September entry: one year.',
    entry: 'UK 2:2 equivalent in chemical, process or a related engineering discipline.',
    tuition: '£17,000 per year (published 2026/27)',
    tuitionNote: 'For the January route, we confirm the full 16-month cost with you before quoting a total.',
    initial: 'Confirmed in the conditional offer',
    url: 'https://www.tees.ac.uk/postgraduate_courses/engineering_%26_construction/msc_chemical_engineering.cfm',
    closedFor: ['Ghana'],
  },
  {
    id: 'herts-international-business',
    country: 'uk',
    university: 'University of Hertfordshire',
    course: 'MSc International Business',
    fields: ['Business'],
    intake: 'January 2027',
    duration: 'One year (standard route)',
    entry: 'UK 2:2 equivalent in any subject.',
    tuition: '£19,950',
    initial: 'Minimum CAS deposit £5,000',
    url: 'https://www.herts.ac.uk/courses/postgraduate-masters/msc-international-business',
    closedFor: ['Ghana'],
  },
  {
    id: 'ulaw-project-management',
    country: 'uk',
    university: 'The University of Law',
    course: 'MSc Project Management',
    fields: ['Business'],
    intake: 'February 2027',
    duration: 'One year',
    entry: 'UK 2:2 equivalent.',
    tuition: '£17,500 in Birmingham, Leeds or Manchester; £19,050 at London Moorgate (before bursaries)',
    initial: '£8,000 acceptance payment for applicants domiciled in Nigeria or Ghana who require a CAS',
    url: 'https://www.law.ac.uk/study/postgraduate/business/msc-project-management/',
  },

  // ---------- Canada ----------
  {
    id: 'unfc-health-care-management',
    country: 'canada',
    university: 'University of Niagara Falls Canada',
    course: 'Master of Health Care Management',
    fields: ['Health'],
    intake: 'January, April, July or September',
    duration: '18 months',
    entry: 'Four-year honours bachelor’s equivalent, minimum 3.00/4.33 CGPA and a previous course in statistics or quantitative methods.',
    tuition: 'CAD 42,750 total',
    initial: 'Deposit instructions come with the offer',
    url: 'https://www.unfc.ca/academics/graduate/master-of-health-care-management',
  },
  {
    id: 'uwindsor-meng-mechanical',
    country: 'canada',
    university: 'University of Windsor',
    course: 'Master of Engineering in Mechanical Engineering',
    fields: ['Engineering'],
    intake: 'May or September 2027',
    duration: 'Three to five semesters',
    entry: 'Related engineering degree with at least a 72% undergraduate average, subject to the faculty’s rules on repeated courses.',
    tuition: 'Estimated CAD 45,000 (2026/27 rates)',
    initial: 'CAD 4,000 deposit',
    extra: 'These intakes apply to general Mechanical Engineering. The Automotive option has September entry only.',
    url: 'https://www.uwindsor.ca/engineering/537/admission-program-requirements',
  },
  {
    id: 'laurier-mfin',
    country: 'canada',
    university: 'Wilfrid Laurier University',
    course: 'Master of Finance',
    fields: ['Business'],
    intake: 'September 2027',
    duration: '12 months (regular full-time route)',
    entry: 'Finance-focused academic background with at least a B+ average in the final two years.',
    tuition: 'Estimated CAD 56,679 (2026/27 rates)',
    initial: 'CAD 2,000 deposit',
    extra: 'International application deadline: 30 March.',
    url: 'https://www.wlu.ca/programs/business-and-economics/graduate/finance-mfin/',
  },
  {
    id: 'tru-mba',
    country: 'canada',
    university: 'Thompson Rivers University',
    course: 'Master of Business Administration',
    fields: ['Business'],
    intake: 'September 2027 (Kamloops campus)',
    duration: 'Two years (standard route)',
    entry: 'Recognised three- or four-year degree in any discipline, with a B average or 3.0 GPA in the final 60 credits.',
    tuition: 'Estimated CAD 57,234.96 (2026/27 rates)',
    initial: 'Varies by applicant country',
    extra: 'International application deadline: 1 May.',
    url: 'https://www.tru.ca/programs/catalogue/master-of-business-administration/',
  },
]

export const programmesFor = (slug) => programmes.filter((p) => p.country === slug)
export const hasProgrammes = (slug) => programmes.some((p) => p.country === slug)

export const isClosedFor = (p, from) => Boolean(from && p.closedFor?.includes(from))

// Link to the consultation form with the programme carried across.
export function eligibilityHref(p, from) {
  const destination = { uk: 'United Kingdom', canada: 'Canada' }[p.country]
  const q = new URLSearchParams({ university: p.university, course: p.course, intake: p.intake, destination })
  if (from) q.set('from', from)
  return `/contact?${q.toString()}#student-enquiry`
}
