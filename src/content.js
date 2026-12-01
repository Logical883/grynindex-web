// Copy from the client's "Website Revision and Content Update" brief (1 December 2026).
// Photos are optimised copies of the client's event photographs (public/images/photos).
import {
  Compass, School, ClipboardCheck, Award, Stamp, BedDouble, Users, Building2, ShieldCheck,
  Megaphone, LineChart, Handshake, Ear, Scale, Globe, BadgeCheck, Route, HeartHandshake,
  Eye, Target, Lightbulb, Sparkles, MessagesSquare, FileText, Search, Send, PlaneTakeoff, Repeat,
  Lock, MessageSquareWarning, Landmark, UserCheck,
} from 'lucide-react'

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
  title: 'International Education Management & Institutional Partnerships',
  heroTitle: 'Your Institutional Objectives. Our Regional Understanding.',
  text: [
    'Africa represents a diverse and evolving international education market. Successfully engaging this market requires a clear understanding of student mobility, local education systems, affordability, recruitment behaviour and institutional expectations.',
    'Gryn Index provides a regional partnership approach to international education recruitment, helping institutions engage prospective students, develop their market presence and manage recruitment activities with greater structure and accountability.',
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
    slug: 'student-recruitment', icon: Users, title: 'International Student Recruitment', short: 'Engaging students whose profiles match your entry requirements.',
    image: photo('fair-students'),
    seo: { title: 'International Student Recruitment for Institutions | Gryn Index', description: 'Targeted student engagement, profiling, counselling, application coordination and offer conversion support for education institutions recruiting in Africa.' },
    body: [
      'We support education institutions in identifying and engaging prospective students whose academic backgrounds, aspirations and circumstances align with institutional entry requirements and recruitment objectives.',
      'Our approach emphasises student suitability, application quality, responsible counselling and effective recruitment management.',
    ],
    scopeLabel: 'Service scope',
    scope: ['Targeted student engagement.', 'Student profiling and preliminary suitability assessment.', 'Education counselling.', 'Application coordination.', 'Offer conversion support.', 'Enrolment tracking and student transition support.'],
  },
  {
    slug: 'in-country-representation', icon: Landmark, title: 'In-Country Representation', short: 'A consistent local presence built around your market priorities.',
    image: photo('handshake'),
    seo: { title: 'In-Country Representation in Africa | Gryn Index', description: 'Dedicated or shared institutional representation, local recruitment coordination, stakeholder engagement and performance reporting across African markets.' },
    body: [
      'Establishing a meaningful presence in a new market requires consistent engagement and local operational understanding.',
      'Gryn Index offers institutional representation arrangements designed around the specific recruitment and market development objectives of education institutions.',
    ],
    scopeLabel: 'Proposed service scope',
    scope: ['Dedicated or shared institutional representation.', 'Local recruitment coordination.', 'School and stakeholder engagement.', 'Institutional brand promotion.', 'Recruitment event coordination.', 'Regional operational support.', 'Performance reporting and review.'],
    after: 'Representation arrangements can be developed according to the institution’s market priorities, operational requirements and agreed scope of engagement.',
  },
  {
    slug: 'recruitment-quality', icon: ShieldCheck, title: 'Recruitment Quality Assurance', short: 'Suitability, documentation quality and transparent counselling.',
    image: photo('meeting'),
    seo: { title: 'Recruitment Quality Assurance | Gryn Index', description: 'Structured student profiling, application quality reviews, document completeness checks and recruitment performance reviews for education institutions.' },
    body: [
      'Recruitment performance should not be measured by application volume alone.',
      'We believe sustainable recruitment requires attention to student suitability, documentation quality, transparent counselling and alignment with institutional requirements.',
      'Our recruitment quality approach is designed to support institutions in identifying application inconsistencies, improving submission quality and promoting responsible recruitment practices.',
    ],
    scopeLabel: 'Service scope',
    scope: ['Structured student profiling.', 'Preliminary application quality reviews.', 'Supporting document completeness checks.', 'Identification and escalation of inconsistencies.', 'Recruitment process monitoring.', 'Recruitment performance reviews.'],
  },
  {
    slug: 'education-marketing', icon: Megaphone, title: 'Education Marketing and Events', short: 'Locally relevant engagement with students, parents and schools.',
    image: photo('fair-booth'),
    seo: { title: 'Education Marketing and Events in Africa | Gryn Index', description: 'Education fairs, institutional open days, school outreach, information sessions, webinars and targeted education marketing campaigns.' },
    body: [
      'Meaningful student engagement begins with understanding the audience.',
      'We support institutions in communicating their education offerings through locally relevant engagement activities that connect prospective students, parents, schools and education stakeholders with institutional representatives.',
    ],
    scopeLabel: 'Service scope',
    scope: ['Education fairs and exhibitions.', 'Institutional open days.', 'School outreach.', 'Student information sessions.', 'Webinars and virtual engagement.', 'Targeted education marketing campaigns.'],
  },
  {
    slug: 'market-intelligence', icon: LineChart, title: 'Market Intelligence and Advisory', short: 'Regional insight to support institutional decision-making.',
    image: photo('lagos-room'),
    seo: { title: 'African Education Market Intelligence | Gryn Index', description: 'Regional insight on student mobility, affordability, programme demand, recruitment conditions and market-entry considerations across Africa.' },
    body: [
      'African education markets are not uniform. Student motivations, financial capacity, destination preferences and recruitment conditions vary across countries and communities.',
      'Gryn Index aims to support institutional decision-making through regional market understanding and the development of relevant education market insights.',
    ],
    scopeLabel: 'Areas of focus',
    scope: ['Student mobility and destination preferences.', 'Tuition affordability and financial considerations.', 'Emerging programme demand.', 'Recruitment challenges and opportunities.', 'Market-entry considerations.', 'Local education and stakeholder engagement.'],
  },
  {
    slug: 'partnership-development', icon: Handshake, title: 'Institutional Partnership Development', short: 'Collaboration beyond individual recruitment cycles.',
    image: photo('team-banner'),
    body: [
      'We welcome opportunities to work with education institutions seeking to develop meaningful and sustainable relationships across Africa.',
      'Our partnership approach encourages collaboration beyond individual recruitment cycles, with opportunities to explore institutional engagement, education pathways and long-term market development initiatives.',
    ],
  },
]
export const institutionBySlug = Object.fromEntries(institutionServices.map((s) => [s.slug, s]))

export const approach = {
  label: 'The Gryn Index approach',
  title: 'Every Application Begins With Understanding.',
  intro: 'We believe the quality of an international education journey begins long before an application is submitted. Our approach places understanding, suitability and informed decision-making at the centre of the recruitment process.',
  closing: 'Our responsibility is not simply to help students submit applications. It is to help them approach international education with preparation, clarity and realistic expectations.',
  steps: [
    { title: 'Understand', icon: Ear, text: 'We begin by understanding the student’s academic background, career aspirations, financial circumstances and education objectives.' },
    { title: 'Assess', icon: Search, text: 'We assess the student’s profile against relevant course requirements, destination considerations and available education opportunities.' },
    { title: 'Align', icon: Route, text: 'We help the student identify institutions and programmes that align with their academic abilities, ambitions and circumstances.' },
    { title: 'Prepare', icon: FileText, text: 'We guide the student in preparing application documents and understanding the requirements associated with their chosen institution.' },
    { title: 'Review', icon: ClipboardCheck, text: 'Applications undergo appropriate completeness and consistency reviews before submission. Identified concerns are addressed or escalated where necessary.' },
    { title: 'Apply', icon: Send, text: 'We coordinate the application process, monitor progress and communicate relevant updates to the student.' },
    { title: 'Transition', icon: PlaneTakeoff, text: 'Following an admission decision, we provide appropriate guidance on offer acceptance, visa application preparation, accommodation and pre-departure arrangements.' },
    { title: 'Follow Through', icon: Repeat, text: 'We maintain appropriate communication during the student’s transition and use recruitment outcomes to inform continuous improvements in our processes.' },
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
    { code: 'CN', name: 'China', href: '/destinations/china', image: '/images/china-flag.svg', cta: 'Explore China',
      text: 'Study in China through our admission pathway partners.' },
  ],
}

// Company figures shown on the home page.
export const stats = [
  { value: 900, suffix: '+', label: 'Happy students' },
  { value: 2000, suffix: '+', label: 'Offers to top universities' },
  { value: 100, suffix: '%', label: 'In-person & virtual support' },
  { value: 10, suffix: '', label: 'Offices' },
  { value: 11, suffix: '', label: 'Destinations' },
]

export const why = {
  label: 'Why Gryn Index',
  title: 'Recruitment With Responsibility. Education With Purpose.',
  closing: 'At Gryn Index, success is not defined by the number of applications we submit alone. It is also defined by the quality of decisions we help students make and the relationships we build with education institutions.',
  points: [
    { icon: UserCheck, title: 'We Understand the Individual', text: 'We recognise that no two students have identical circumstances. Our approach begins with understanding the individual, not immediately recommending an institution or destination.' },
    { icon: Scale, title: 'We Value Suitability Over Popularity', text: 'The most popular destination or institution is not necessarily the most suitable. We help students consider opportunities in the context of their academic background, financial circumstances and career aspirations.' },
    { icon: Globe, title: 'We Bring Regional Understanding', text: 'Our presence across Nigeria, Ghana and Australia provides a foundation for understanding the relationship between African student aspirations and international education opportunities.' },
    { icon: BadgeCheck, title: 'We Prioritise Recruitment Quality', text: 'We believe that responsible recruitment requires structured processes, appropriate documentation, transparent communication and attention to institutional requirements.' },
    { icon: PlaneTakeoff, title: 'We Think Beyond Admission', text: 'An admission offer is one milestone in a much longer journey. We encourage students to consider their preparation, financial commitments, transition and long-term education objectives.' },
    { icon: HeartHandshake, title: 'We Build Relationships', text: 'Our approach to institutional engagement centres on collaboration, accountability, and sustainable relationships rather than short-term recruitment transactions.' },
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

// Past events, from the client's event photographs. Titles describe the photos;
// dates and participating institutions are to be confirmed by Gryn Index (see README).
const gallery = (folder) => Array.from({ length: 8 }, (_, i) => `/images/photos/${folder}/${String(i + 1).padStart(2, '0')}.webp`)
export const pastEvents = [
  { slug: 'lagos-information-session', title: 'Student Information Session', city: 'Lagos, Nigeria', type: 'Information session', cover: photo('lagos-room'), gallery: gallery('lagos'),
    text: 'Prospective students and families met university representatives and Gryn Index counsellors to learn about study options, entry requirements and the application process.' },
  { slug: 'abuja-information-session', title: 'Student Information Session', city: 'Abuja, Nigeria', type: 'Information session', cover: photo('abuja-speaker'), gallery: gallery('abuja'),
    text: 'A presentation and question-and-answer session where students explored programmes, campus life and the steps involved in applying.' },
  { slug: 'abuja-networking-evening', title: 'Alumni and Stakeholder Evening', city: 'Abuja, Nigeria', type: 'Networking evening', cover: photo('abuja-audience'), gallery: gallery('abuja-evening'),
    text: 'An evening bringing together alumni, parents, education stakeholders and institutional representatives for conversations about international education.' },
  { slug: 'covenant-university-fair', title: 'Education Fair at Covenant University', city: 'Ota, Nigeria', type: 'Education fair', cover: photo('fair-booth'), gallery: gallery('covenant'),
    text: 'Gryn Index counsellors met students at an on-campus education fair, answering questions about postgraduate study abroad and course options.' },
]
export const upcomingEvents = []

// Genuine student testimonials supplied by Gryn Index.
export const testimonials = [
  {
    name: 'Oluwabunmi Ogunnubi',
    quote: [
      'From my personal experience, I can confidently say that Gryn Index is a team of experts who are dedicated to helping prospective international students achieve their goals.',
      'I felt connected to the team from the very beginning, and they celebrated my achievements, which helped me feel confident in my abilities.',
      'Even though I connected to the team more than halfway through my application process, they supported me in ways that exceeded my expectations.',
      'They leveraged their connections to provide expert guidance and support, which made all the difference in my application journey.',
      'I am confident in their values and can fully recommend them to anyone looking for expert guidance and support in their international university applications.',
    ],
  },
  {
    name: 'Kelechi Ndudi Okoro',
    place: 'Northampton, United Kingdom',
    quote: [
      'My cousin sang praises of Gryn Index as the best study abroad agency; I decided to try it. Before this, I had fallen into the wrong hands of Twitter travel experts and had horrible experiences with amateurs.',
      'But Gryn Index took my hand through the entire process, from application to travel plans. Special shout out to Ms. Cynthia; she’s excellent!',
    ],
  },
]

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
  title: 'Understanding an Evolving Education Landscape.',
  body: [
    'International education continues to evolve in response to changing student aspirations, economic conditions, institutional priorities and government policies.',
    'Gryn Index Insights provides relevant information, practical guidance and perspectives to help students and education institutions better understand this changing landscape.',
  ],
  categories: [
    { id: 'student-mobility', title: 'Student Mobility', group: 'education' },
    { id: 'career-planning', title: 'Education and Career Planning', group: 'students' },
    { id: 'scholarships', title: 'Scholarships and Affordability', group: 'students' },
    { id: 'policy-updates', title: 'Destination and Policy Updates', group: 'destinations' },
    { id: 'african-markets', title: 'African Education Markets', group: 'institutions' },
    { id: 'recruitment-quality', title: 'Recruitment Quality and Institutional Engagement', group: 'institutions' },
  ],
  // Planned articles. They are listed as "In preparation" until written and approved.
  articles: [
    { title: 'Beyond Admission: What Students Should Consider Before Studying Abroad', category: 'career-planning' },
    { title: 'Choosing a Study Destination That Matches Your Financial Reality', category: 'scholarships' },
    { title: 'Why Student Profiling Matters in International Education Recruitment', category: 'recruitment-quality' },
    { title: 'Understanding the Changing Aspirations of African International Students', category: 'student-mobility' },
    { title: 'Building Sustainable University Recruitment Strategies in West Africa', category: 'african-markets' },
    { title: 'From Application Volume to Recruitment Quality: Rethinking International Student Recruitment', category: 'recruitment-quality' },
  ],
}
// Navigation groups for the Insights menu.
export const insightGroups = [
  { id: 'education', title: 'Education Insights' },
  { id: 'destinations', title: 'Destination Updates' },
  { id: 'students', title: 'Student Resources' },
  { id: 'institutions', title: 'Institutional Insights' },
]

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
  { country: 'Nigeria', city: 'Ikeja, Lagos', address: '13 Ogunlowo Street, off Ajao Road, Ikeja, Lagos', note: 'Visits by appointment.',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=13+Ogunlowo+Street+off+Ajao+Road+Ikeja+Lagos+Nigeria' },
  { country: 'Ghana', city: 'Ghana office' },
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

// Main navigation (desktop dropdowns, mobile drawer and footer columns share it).
export const navGroups = [
  { label: 'For Students', href: '/students',
    extra: { title: 'Destinations', links: destinationsSection.items.map((d) => ({ label: d.name, href: d.href, code: d.code })) },
    links: [
    { label: 'Study Destinations', href: '/destinations' },
    { label: 'Education Counselling', href: '/students#education-counselling' },
    { label: 'Admissions Support', href: '/students#admissions-support' },
    { label: 'Scholarships and Financial Planning', href: '/students#scholarships' },
    { label: 'Student Visa Support', href: '/students#visa-support' },
    { label: 'Accommodation and Pre-Departure', href: '/students#accommodation' },
  ] },
  { label: 'For Institutions', href: '/institutions', links: [
    { label: 'International Student Recruitment', href: '/institutions/student-recruitment' },
    { label: 'In-Country Representation', href: '/institutions/in-country-representation' },
    { label: 'Recruitment Quality Assurance', href: '/institutions/recruitment-quality' },
    { label: 'Education Marketing and Events', href: '/institutions/education-marketing' },
    { label: 'Market Intelligence and Advisory', href: '/institutions/market-intelligence' },
    { label: 'Partner With Us', href: '/partner-with-us' },
  ] },
  { label: 'About Us', href: '/about', links: [
    { label: 'Who We Are', href: '/about#who-we-are' },
    { label: 'Our Vision and Mission', href: '/about#vision-mission' },
    { label: 'Our Leadership', href: '/about#leadership' },
    { label: 'Our Regional Presence', href: '/about#regional-presence' },
  ] },
  { label: 'Insights & Resources', href: '/insights', links: insightGroups.map((g) => ({ label: g.title, href: `/insights?topic=${g.id}` })) },
  { label: 'Events', href: '/events', links: [
    { label: 'Upcoming Events', href: '/events#upcoming' },
    { label: 'Past Events', href: '/events#past' },
  ] },
  { label: 'Contact Us', href: '/contact', links: [
    { label: 'Student Enquiries', href: '/contact#student-enquiry' },
    { label: 'Institutional Enquiries', href: '/partner-with-us' },
    { label: 'Our Offices', href: '/contact#offices' },
  ] },
]
