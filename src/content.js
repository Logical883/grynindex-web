// Copy from the client's briefs of 1 December 2026 and 7 December 2026 ("review web").
// Events, testimonials, articles, case studies, resources and vacancies are files in content/.
// Photos are optimised copies of the client's event photographs (public/images/photos).
import {
  Compass, School, ClipboardCheck, Award, Stamp, BedDouble, Users, Building2, ShieldCheck,
  Megaphone, LineChart, Handshake, Ear, Scale, Globe, BadgeCheck, Route, HeartHandshake,
  Eye, Target, Lightbulb, Sparkles, MessagesSquare, FileText, Search, Repeat, Lock,
  MessageSquareWarning, Landmark,
} from 'lucide-react'
import { events, testimonials, portals } from 'virtual:content'

export const photo = (name) => `/images/photos/${name}.webp`

export const TAGLINE = 'Connecting Ambition. Creating Opportunities. Building Partnerships.'
export const PRESENCE = ['Nigeria', 'Ghana', 'Australia']

export const hero = {
  title: 'International Student Recruitment & Education Management',
  sub: TAGLINE,
  text: 'At Gryn Index, we connect African talent with global education opportunities. Through personalised student guidance, structured recruitment processes and institutional partnerships, we help students make informed decisions and education institutions build a sustainable presence in Africa.',
  // Supporting service labels; each one is shown with a photo in the hero card.
  labels: [
    { title: 'Student Recruitment', image: photo('fair-students'), href: '/institutions/student-recruitment' },
    { title: 'Education Advisory', image: photo('advising'), href: '/students#education-counselling' },
    { title: 'Institutional Representation', image: photo('handshake'), href: '/institutions/in-country-representation' },
    { title: 'Recruitment Management', image: photo('meeting'), href: '/institutions/recruitment-quality' },
  ],
}

export const intro = {
  label: 'Who we are',
  title: 'Education Without Borders. Recruitment With Purpose.',
  body: [
    'Education has the power to transform individuals, institutions and communities. At Gryn Index, our role is to make international education more accessible, informed and purposeful.',
    'We work at the intersection of student aspirations and institutional objectives, helping prospective students identify suitable education opportunities while supporting international institutions in reaching and engaging African markets.',
    'Our approach combines local market understanding, personalised guidance, structured recruitment processes and responsible education practices.',
    'With a presence in Nigeria, Ghana and Australia, we bring regional understanding and an international perspective to the education journey.',
  ],
  image: photo('team-banner'),
}

export const pathways = [
  {
    key: 'students', label: 'For Students', icon: Compass, image: photo('abuja-student'),
    title: 'Your Ambition. Your Journey. Our Guidance.',
    body: [
      'Studying abroad is more than securing an admission offer. It is a decision that can shape your career, finances and future.',
      'We take the time to understand your academic background, career aspirations, financial circumstances and personal objectives before helping you identify suitable education opportunities.',
      'From your first consultation to your transition into international education, Gryn Index provides guidance that helps you move forward with clarity and confidence.',
    ],
    cta: 'Explore Student Services', href: '/students',
  },
  {
    key: 'institutions', label: 'For Institutions', icon: Building2, image: photo('discussion'),
    title: 'Your Institution. Our Market Understanding. Shared Growth.',
    body: [
      'Building a sustainable international student recruitment presence requires more than generating applications. It requires local knowledge, consistent engagement, responsible recruitment and effective operational support.',
      'Gryn Index works with education institutions to develop recruitment strategies, engage prospective students and strengthen their presence across African markets.',
      'Our approach is built around institutional objectives, recruitment quality and long-term partnership development.',
    ],
    cta: 'Explore Institutional Services', href: '/institutions',
  },
]

export const studentServices = {
  label: 'For students',
  title: 'More Than an Application. A Journey With Direction.',
  intro: 'Every student has a different story, ambition and set of circumstances. Our services are designed to help you navigate international education with a clear understanding of your options, responsibilities and opportunities.',
  closing: 'Our objective is to help you make realistic and informed education decisions.',
  cta: 'Speak With an Education Counsellor',
  items: [
    { id: 'education-counselling', icon: Compass, title: 'Education Counselling', image: photo('advising'),
      text: 'Your education journey begins with understanding where you are and where you want to go. Our counsellors work with you to identify education opportunities that align with your academic background, career ambitions and personal circumstances.' },
    { id: 'course-selection', icon: School, title: 'Course and Institution Selection', image: photo('lagos-speaker'),
      text: 'We help you look beyond university rankings and popular destinations. Our guidance considers course content, entry requirements, tuition fees, location, career relevance and your long-term objectives.' },
    { id: 'admissions-support', icon: ClipboardCheck, title: 'Admissions and Application Support', image: photo('lagos-signup'),
      text: 'We guide you through the application process, helping you understand admission requirements, prepare supporting documents and manage your applications.' },
    { id: 'scholarships', icon: Award, title: 'Scholarships and Financial Planning', image: photo('lagos-students'),
      text: 'International education is a significant financial commitment. We help you explore available scholarship opportunities and understand the financial requirements associated with your preferred course and destination.' },
    { id: 'visa-support', icon: Stamp, title: 'Student Visa Application Support', image: photo('abuja-session'),
      text: 'We help students understand published student visa requirements, organise supporting documents and prepare for the application process.',
      note: 'Where regulated immigration advice is required, students will be directed to appropriately authorised professionals.' },
    { id: 'accommodation', icon: BedDouble, title: 'Accommodation and Student Transition', image: photo('fair-group'),
      text: 'Our support extends beyond receiving an admission offer. We help students explore accommodation options, understand pre-departure requirements and prepare for their transition into a new academic and cultural environment.',
      link: { label: 'Find student accommodation', href: '/accommodation' } },
  ],
}

export const institutionPage = {
  title: 'For institutions',
  lines: ['Your Regional Education', 'Management Partner.'],
  text: [
    'Building a sustainable presence in African education markets requires more than visibility and student recruitment campaigns.',
    'It requires an understanding of local education systems, student aspirations, financial realities, institutional expectations and regional market dynamics.',
  ],
  intro: [
    'Gryn Index brings these considerations together through structured recruitment, local engagement and institutional support.',
    'We work with education institutions to develop recruitment and engagement approaches that reflect their objectives and the realities of the markets they serve.',
  ],
  cta: 'Discuss an Institutional Partnership',
  closing: {
    title: 'Let Us Build Your African Recruitment Strategy Together.',
    text: 'Whether your institution is exploring a new market, strengthening an existing recruitment presence or seeking local operational support, we welcome a conversation about your objectives.',
    cta: 'Speak With Our Institutional Partnerships Team',
  },
}

export const institutionServices = [
  {
    slug: 'student-recruitment', icon: Users, title: 'International Student Recruitment', short: 'Student suitability, informed counselling and structured assessment.',
    image: photo('fair-students'), lines: ['Recruitment Built Around', 'Student Suitability.'],
    seo: { title: 'International Student Recruitment for Institutions | Gryn Index', description: 'Regional student engagement, profiling, programme matching, application preparation and recruitment reporting for education institutions recruiting in Africa.' },
    body: [
      'International student recruitment requires an understanding of academic suitability, financial preparedness, student aspirations and institutional expectations.',
      'At Gryn Index, our recruitment approach begins with understanding the student before recommending an education opportunity.',
      'Our objective is to support sustainable recruitment through informed counselling, structured student assessment, application preparation and responsible engagement.',
    ],
    scope: ['Regional student engagement.', 'Student profiling and qualification.', 'Programme and institution matching.', 'Application preparation.', 'Recruitment quality review.', 'Student conversion support.', 'Recruitment performance reporting.'],
    cta: 'Discuss Your Recruitment Objectives',
  },
  {
    slug: 'in-country-representation', icon: Landmark, title: 'In-Country Representation', short: 'Locally coordinated representation built around your priorities.',
    image: photo('handshake'), lines: ['Your Institutional Presence.', 'Locally Supported.'],
    seo: { title: 'In-Country Representation in Africa | Gryn Index', description: 'Local representative coordination, stakeholder and school engagement, event participation and institutional activity reporting across African markets.' },
    body: [
      'Establishing a meaningful presence in African education markets requires consistent engagement, local understanding and clearly defined operational responsibilities.',
      'Gryn Index supports institutions seeking locally coordinated representation and engagement across our markets.',
      'We can structure our representation arrangements around institutional objectives, regional priorities, and agreed operational requirements.',
    ],
    scope: ['Local representative coordination.', 'Regional stakeholder engagement.', 'School and counsellor engagement.', 'Student information activities.', 'Education event participation.', 'Local operational support.', 'Institutional activity reporting.', 'Market feedback and observations.'],
    cta: 'Explore Representation Opportunities',
  },
  {
    slug: 'recruitment-quality', icon: ShieldCheck, title: 'Recruitment Quality Assurance', short: 'Suitability, documentation readiness and structured review.',
    image: photo('meeting'), lines: ['Strengthening Recruitment Through', 'Responsible Processes.'],
    seo: { title: 'Recruitment Quality Assurance | Gryn Index', description: 'Structured student profiling, application readiness assessment, documentation completeness review and recruitment quality reporting for education institutions.' },
    body: [
      'Recruitment quality is fundamental to sustainable institutional relationships.',
      'Our approach emphasises understanding student circumstances, assessing suitability, improving documentation readiness, and identifying matters that require further review before applications progress.',
    ],
    scope: ['Structured student profiling.', 'Application readiness assessment.', 'Documentation completeness review.', 'Information consistency checks.', 'Recruitment process monitoring.', 'Identification of concerns requiring escalation.', 'Corrective action support.', 'Recruitment quality reporting.'],
    cta: 'Discuss Recruitment Quality Requirements',
  },
  {
    slug: 'education-marketing', icon: Megaphone, title: 'Education Marketing and Events', short: 'Locally relevant engagement that connects you with the right audiences.',
    image: photo('fair-booth'), lines: ['Meaningful Engagement', 'Beyond Visibility.'],
    seo: { title: 'Education Marketing and Events in Africa | Gryn Index', description: 'Education fairs, school outreach, student information sessions, webinars, counsellor engagement and targeted regional marketing.' },
    body: [
      'Effective education marketing should connect institutions with relevant audiences and support informed student engagement.',
      'Gryn Index seeks to deliver locally relevant marketing and engagement activities that reflect institutional objectives and regional market conditions.',
    ],
    scope: ['Education fairs.', 'School outreach.', 'Student information sessions.', 'Webinars.', 'Institutional engagement campaigns.', 'Counsellor engagement.', 'Targeted regional marketing.', 'Campaign and event reporting.'],
    cta: 'Plan Your Regional Engagement',
  },
  {
    slug: 'market-intelligence', icon: LineChart, title: 'Market Intelligence', short: 'Regional observations that support institutional decision-making.',
    image: photo('lagos-room'), lines: ['Understanding Markets. Informing', 'Institutional Decisions.'],
    seo: { title: 'African Education Market Intelligence | Gryn Index', description: 'Student demand, destination preferences, affordability, education policy and regional market reports to inform institutional decisions in Africa.' },
    body: [
      'African education markets are influenced by changing student aspirations, affordability considerations, institutional preferences, economic conditions and international education policies.',
      'Gryn Index seeks to bring regional observations and structured recruitment insights together to support informed institutional decision-making.',
    ],
    scope: ['Student demand analysis.', 'Destination preference insights.', 'Affordability considerations.', 'Recruitment market observations.', 'Education policy monitoring.', 'Institutional opportunity identification.', 'Regional market reports.'],
    cta: 'Explore Market Intelligence Services',
  },
  {
    slug: 'partnership-development', icon: Handshake, title: 'Institutional Partnership Development', short: 'Regional relationships with shared objectives and clear responsibilities.',
    image: photo('team-banner'), lines: ['Building Relationships', 'with Long-Term Purpose.'],
    seo: { title: 'Institutional Partnership Development in Africa | Gryn Index', description: 'Partnership opportunity identification, stakeholder engagement, market entry discussions and partnership coordination for international education institutions.' },
    body: [
      'Sustainable education partnerships require shared objectives, clearly defined responsibilities and an understanding of the opportunities available within each market.',
      'Gryn Index welcomes opportunities to support international education institutions in developing meaningful regional relationships and engagement models.',
    ],
    scope: ['Partnership opportunity identification.', 'Regional stakeholder engagement.', 'Institutional relationship development.', 'Market entry discussions.', 'Partnership coordination.', 'Education engagement advisory.'],
    cta: 'Initiate a Partnership Discussion',
  },
]
export const institutionBySlug = Object.fromEntries(institutionServices.map((s) => [s.slug, s]))

export const approach = {
  label: 'The Gryn Index approach',
  title: 'Understanding the Student Before Recommending the Opportunity.',
  intro: [
    'At Gryn Index, we recognise that every student’s education journey is different.',
    'Academic history, career aspirations, financial circumstances and personal objectives all influence the suitability of an international education opportunity.',
  ],
  closing: 'Our approach therefore begins with understanding the student before recommending a destination, institution or programme.',
  steps: [
    { title: 'Understand', icon: Ear, text: 'Identify the student’s academic background, aspirations and personal circumstances.' },
    { title: 'Assess', icon: Search, text: 'Consider academic suitability, financial preparedness and relevant institutional requirements.' },
    { title: 'Guide', icon: Route, text: 'Help the student explore appropriate education opportunities and make informed decisions.' },
    { title: 'Prepare', icon: FileText, text: 'Support the preparation of application information and relevant supporting documentation.' },
    { title: 'Review', icon: ClipboardCheck, text: 'Identify outstanding requirements and improve application readiness through structured review.' },
    { title: 'Support', icon: HeartHandshake, text: 'Provide appropriate guidance throughout the admission process and subsequent stages of the education journey.' },
  ],
}

export const destinationsSection = {
  label: 'Explore your options',
  title: 'Different Destinations. Different Opportunities. One Informed Decision.',
  intro: [
    'Choosing where to study is a personal decision. Each destination offers different academic opportunities, financial considerations, education systems and student experiences.',
    'We help you understand these differences so that your decision is based on your individual circumstances rather than popularity alone.',
  ],
  items: [
    { code: 'UK', name: 'United Kingdom', href: '/destinations/uk', image: '/images/Young-Programmer.jpg', cta: 'Explore the United Kingdom',
      text: 'Explore internationally recognised qualifications, diverse academic programmes and education opportunities across established universities and specialist institutions.' },
    { code: 'CA', name: 'Canada', href: '/destinations/canada', image: '/images/Canada.jpg', cta: 'Explore Canada',
      text: 'Discover education opportunities across universities, colleges and specialist institutions, with programmes spanning academic, professional and applied disciplines.' },
    { code: 'AU', name: 'Australia', href: '/destinations/australia', image: '/images/Australian-Flags.jpg', cta: 'Explore Australia',
      text: 'Explore a diverse education system offering academic, vocational and research opportunities across a multicultural learning environment.' },
    { code: 'EU', name: 'Europe', href: '/destinations/europe', image: '/images/European-Union-Flag.jpg', cta: 'Explore Europe',
      text: 'Discover a broad range of education opportunities across European countries, including internationally focused programmes and different tuition and living cost structures.' },
    { code: 'US', name: 'United States', href: '/destinations/usa', image: '/images/US-Flag-Balloon.jpg', cta: 'Explore the United States',
      text: 'A leading global destination for international education, with a diverse range of universities, colleges, research institutions and professional programmes.' },
    { code: 'IE', name: 'Ireland', href: '/destinations/ireland', image: '/images/ireland-flag.jpeg', cta: 'Explore Ireland',
      text: 'An English-speaking European Union member state offering internationally recognised education, innovative research opportunities and a growing international student community.' },
    { code: 'NZ', name: 'New Zealand', href: '/destinations/new-zealand', image: '/images/new-zealand.webp', cta: 'Explore New Zealand',
      text: 'Internationally respected education, innovative learning environments and opportunities for academic and professional development.' },
    { code: 'AS', name: 'Asia', href: '/destinations/asia', image: '/images/asia.svg', cta: 'Explore Asia',
      text: 'Study in Asia through our admission pathway partners.' },
  ],
}

// Company figures shown on the home page.
export const stats = [
  { value: 900, suffix: '+', label: 'Happy students' },
  { value: 2000, suffix: '+', label: 'Offers to top universities' },
  { value: 100, suffix: '%', label: 'In-person & virtual support' },
  { value: 4, suffix: '', label: 'Offices' },
  { value: 11, suffix: '', label: 'Destinations' },
]

export const why = {
  label: 'Why Gryn Index',
  title: 'Built on Understanding. Driven by Responsibility.',
  closing: 'At Gryn Index, success is not defined by the number of applications we submit alone. It is also defined by the quality of decisions we help students make and the relationships we build with education institutions.',
  points: [
    { icon: Globe, title: 'Regional understanding', text: 'Our presence across Nigeria, Ghana and Australia provides a foundation for understanding the relationship between African student aspirations and international education opportunities.' },
    { icon: BadgeCheck, title: 'Quality-led recruitment', text: 'We believe that responsible recruitment requires structured processes, appropriate documentation, transparent communication and attention to institutional requirements.' },
    { icon: Scale, title: 'Informed student decision-making', text: 'The most popular destination or institution is not necessarily the most suitable. We help students consider opportunities in the context of their academic background, financial circumstances and career aspirations.' },
    { icon: Building2, title: 'Institutional accountability', text: 'We seek to maintain transparent and responsible working relationships with education institutions and other authorised recruitment stakeholders.' },
    { icon: Repeat, title: 'Continuous improvement', text: 'We are committed to strengthening our processes, developing our people and adopting appropriate technology to improve the quality and effectiveness of our services.' },
    { icon: HeartHandshake, title: 'Responsible engagement', text: 'Our engagement centres on collaboration, accountability and sustainable relationships rather than short-term recruitment transactions.' },
  ],
}

export const eventsSection = {
  label: 'Gryn Index events',
  title: 'Bringing Education Opportunities Closer to You.',
  body: [
    'Our events create opportunities for students, families, educational institutions, and industry stakeholders to engage directly, exchange information, and explore international education opportunities.',
    'Through education fairs, institutional open days, webinars, and information sessions, we help clarify the international education journey.',
  ],
}

// Events live in content/events. An event with a start date in the future is upcoming;
// everything else is listed as a past event.
const now = Date.now()
const isUpcoming = (e) => !!e.start && new Date(e.end || e.start).getTime() > now
export const upcomingEvents = events.filter(isUpcoming).sort((a, b) => a.start.localeCompare(b.start))
export const pastEvents = events.filter((e) => !isUpcoming(e))
export const eventBySlug = Object.fromEntries(events.map((e) => [e.slug, e]))

// Genuine, approved student testimonials (content/testimonials).
export { testimonials }

export const testimonialsSection = {
  label: 'Student experiences',
  title: 'Every Journey Has a Story.',
  body: [
    'Behind every international education journey is an individual with aspirations, questions, challenges and achievements.',
    'Discover the experiences of students who have engaged with Gryn Index and taken steps towards their international education objectives.',
  ],
}

export const engagement = {
  label: 'Institutional engagement',
  title: 'Building Relationships That Go Beyond Recruitment.',
  body: [
    'We recognise that sustainable international education recruitment depends on meaningful collaboration between education institutions and their regional partners.',
    'Gryn Index welcomes engagement with universities, colleges and education organisations seeking to strengthen their understanding of African markets, improve student engagement and develop responsible recruitment operations.',
    'Our objective is to build relationships that create value for institutions while supporting positive education outcomes for students.',
  ],
  cta: 'Explore Partnership Opportunities',
  photos: [photo('handshake'), photo('lagos-speaker'), photo('fair-booth')],
}

export const insights = {
  label: 'Gryn Index Insights',
  title: 'Understanding Education. Informing Decisions.',
  lines: ['Understanding Education.', 'Informing Decisions.'],
  body: [
    'International education continues to evolve. Through Gryn Index Insights, we share perspectives on student mobility, education markets, recruitment practices, institutional engagement and developments influencing international education decisions.',
    'Our objective is to contribute meaningful information that supports students, education professionals and institutional decision-makers.',
  ],
  categories: [
    { id: 'market-intelligence', title: 'Education Market Intelligence' },
    { id: 'mobility', title: 'Student Recruitment and Mobility' },
    { id: 'institutional-engagement', title: 'Institutional Engagement' },
    { id: 'recruitment-quality', title: 'Recruitment Quality' },
    { id: 'destination-updates', title: 'Destination Updates' },
    { id: 'news', title: 'Gryn Index News' },
  ],
}
export const categoryTitle = Object.fromEntries(insights.categories.map((c) => [c.id, c.title]))

export const closing = {
  title: 'The Next Opportunity Begins With a Conversation.',
  text: 'Whether you are a student exploring international education opportunities or an institution seeking to strengthen its presence across Africa, Gryn Index is ready to understand your objectives and explore the possibilities with you.',
}

export const aboutContent = {
  heading: 'Building Connections. Creating Possibilities.',
  who: [
    'Gryn Index is an international education recruitment and management organisation committed to connecting African students with global education opportunities and helping education institutions build meaningful engagement across Africa.',
    'We recognise that international education involves more than mobility. It requires informed decisions, financial preparation, academic suitability, responsible recruitment and effective collaboration between students and institutions.',
    'Our work brings these elements together through education counselling, recruitment management, institutional engagement and student support.',
    'With operations across Nigeria, Ghana and Australia, Gryn Index combines regional understanding with an international outlook.',
    'As the international education landscape evolves, we are committed to strengthening our processes, developing our people and adopting appropriate technology to improve the quality and effectiveness of our services.',
    'Our commitment to our processes has yielded credible results, with over 300 successful student travels in the past year.',
  ],
  vision: 'To become a trusted international education management partner, connecting African talent with global opportunities and enabling sustainable institutional engagement across Africa.',
  mission: 'To deliver responsible, accessible, quality-led international education services through informed student guidance, institutional collaboration, regional expertise, and continuous innovation.',
  values: [
    { icon: ShieldCheck, title: 'Integrity', text: 'We conduct our activities with honesty, transparency and respect for the responsibilities entrusted to us.' },
    { icon: Scale, title: 'Responsibility', text: 'We recognise the significance of international education decisions and the impact they have on students, families and institutions.' },
    { icon: Sparkles, title: 'Excellence', text: 'We continually seek to improve the quality of our people, processes and service delivery.' },
    { icon: Handshake, title: 'Collaboration', text: 'We believe meaningful education opportunities are created through effective relationships between students, institutions and stakeholders.' },
    { icon: Lightbulb, title: 'Innovation', text: 'We embrace learning, technology and improved ways of working to respond to the evolving needs of international education.' },
    { icon: Target, title: 'Accountability', text: 'We take ownership of our responsibilities and remain committed to transparent communication and continuous improvement.' },
  ],
  visionIcon: Eye,
  missionIcon: Target,
}

// Regional offices. Only verified details are shown; the rest arrive with the client's confirmation.
export const offices = [
  { country: 'Nigeria', kind: 'Physical office', city: 'Ikeja, Lagos', address: '13 Ogunlowo Street, off Ajao Road, Ikeja, Lagos', note: 'Visits by appointment.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=13+Ogunlowo+Street+off+Ajao+Road+Ikeja+Lagos+Nigeria' },
  { country: 'Nigeria', city: 'Ipaja, Lagos' },
  { country: 'Ghana', city: 'Accra' },
  { country: 'Australia', city: 'Australia office' },
]

export const complianceContent = {
  heading: 'Our Commitment to Responsible International Education',
  intro: [
    'International education involves significant personal, academic and financial decisions. We recognise the responsibility that comes with guiding students and representing education opportunities.',
    'At Gryn Index, we are committed to providing information transparently, communicating realistic expectations and supporting recruitment practices that respect students, education institutions and applicable regulatory requirements.',
    'Our commitment is reflected in the following principles.',
  ],
  principles: [
    { icon: MessagesSquare, title: 'Transparent Communication', text: 'We aim to communicate education opportunities, admission requirements, associated costs and service responsibilities clearly.' },
    { icon: Compass, title: 'Responsible Student Guidance', text: 'We encourage students to make informed decisions based on their individual academic, financial and personal circumstances.' },
    { icon: BadgeCheck, title: 'Application Integrity', text: 'We expect students and recruitment stakeholders to provide accurate and authentic information throughout the application process.' },
    { icon: HeartHandshake, title: 'Student Safeguarding', text: 'We recognise the importance of student welfare, privacy and appropriate professional conduct throughout our engagement with students.' },
    { icon: Lock, title: 'Data Protection', text: 'We are committed to handling personal information responsibly and in accordance with applicable data protection requirements.' },
    { icon: MessageSquareWarning, title: 'Complaints and Feedback', text: 'We welcome feedback and provide appropriate channels through which concerns regarding our services can be raised and addressed.' },
    { icon: Building2, title: 'Institutional Accountability', text: 'We seek to maintain transparent and responsible working relationships with education institutions and other authorised recruitment stakeholders.' },
  ],
}

export const footerText = 'Gryn Index is an international education recruitment and management organisation that connects African students with global education opportunities and supports institutional engagement across Africa.'

// The footer disclaimer and the Admission and Visa Disclaimer page share one text.
export { generalDisclaimer as disclaimer } from './legal'

// Portal links stay hidden until management adds their address to content/settings/portals.json.
export const portalLinks = portals.filter((p) => /^https:\/\//.test(p.url)).map((p) => ({ label: p.label, href: p.url }))

// Main navigation (desktop dropdowns, mobile drawer and footer columns share it).
export const navGroups = [
  { label: 'For Students', href: '/students',
    extra: { title: 'Destinations', links: destinationsSection.items.map((d) => ({ label: d.name, href: d.href, code: d.code })) },
    links: [
    { label: 'Study Destinations', href: '/destinations' },
    { label: 'Education Counselling', href: '/students#education-counselling' },
    { label: 'The Gryn Index Approach', href: '/students#process' },
    { label: 'Application Support', href: '/students#admissions-support' },
    { label: 'Scholarships and Financial Planning', href: '/students#scholarships' },
    { label: 'Student Readiness Assessment', href: '/readiness-assessment' },
    { label: 'Education Budget Planner', href: '/budget-planner' },
    { label: 'Pre-Departure Support', href: '/students#accommodation' },
    { label: 'Accommodation', href: '/accommodation' },
    { label: 'Student Resources', href: '/student-resources' },
  ] },
  { label: 'For Institutions', href: '/institutions', links: [
    ...institutionServices.map((x) => ({ label: x.title, href: `/institutions/${x.slug}` })),
    { label: 'Institutional Case Studies', href: '/case-studies' },
    { label: 'Partner with Gryn Index', href: '/partner-with-us' },
  ] },
  { label: 'About Us', href: '/about', links: [
    { label: 'Who We Are', href: '/about#who-we-are' },
    { label: 'Our Vision and Mission', href: '/about#vision-mission' },
    { label: 'Our Leadership', href: '/about#leadership' },
    { label: 'Our Offices', href: '/about#regional-presence' },
    { label: 'Our Standards', href: '/compliance' },
    { label: 'Careers', href: '/careers' },
  ] },
  { label: 'Insights & Resources', href: '/insights', links: [
    ...insights.categories.slice(0, 5).map((c) => ({ label: c.title, href: `/insights?topic=${c.id}` })),
    { label: 'Downloadable Resources', href: '/resources' },
    { label: 'Gryn Index News', href: '/insights?topic=news' },
  ] },
  { label: 'Events', href: '/events', links: [
    { label: 'Upcoming Events', href: '/events#upcoming' },
    { label: 'Past Events', href: '/events#past' },
    { label: 'Event Registration', href: '/events#registration' },
  ] },
  { label: 'Contact Us', href: '/contact',
    ...(portalLinks.length ? { extra: { title: 'Portal access', links: portalLinks } } : {}),
    links: [
    { label: 'Student Enquiries', href: '/contact#student-enquiry' },
    { label: 'Institutional Enquiries', href: '/partner-with-us' },
    { label: 'General Enquiries', href: '/contact#general-enquiry' },
    { label: 'Our Offices', href: '/contact#offices' },
  ] },
]
