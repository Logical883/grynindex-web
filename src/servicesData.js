// Detail lists for the student services page, from the client's content corrections
// (27 November 2026). The section copy itself lives in content.js (1 December 2026 brief).
import {
  School, ShieldCheck, Compass, ClipboardCheck, Award, Wallet, MapPinned, CalendarDays,
  IdCard, ScrollText, FileUser, Languages, PenLine, Mail, Briefcase, FilePlus,
  FolderCheck, PiggyBank, Send, MessagesSquare, Stethoscope, PlaneTakeoff,
} from 'lucide-react'

// Extra detail shown under each student service, keyed by its id in content.js.
export const serviceDetails = {
  'education-counselling': {
    kind: 'icons', title: 'Our counselling covers',
    list: [
      { icon: Compass, text: 'Career and academic pathway guidance' },
      { icon: School, text: 'University and programme selection' },
      { icon: ClipboardCheck, text: 'Admission eligibility assessment' },
      { icon: Award, text: 'Scholarship information' },
      { icon: Wallet, text: 'Tuition fee and living expense guidance' },
      { icon: MapPinned, text: 'Study destination comparison' },
      { icon: CalendarDays, text: 'Information on available academic intakes' },
    ],
  },
  'admissions-support': {
    kind: 'checklist',
    title: 'Depending on your chosen institution and academic programme, commonly requested application documents may include:',
    highlightTitle: 'Personal statement support',
    highlight: 'We provide professional guidance and constructive feedback to help applicants develop authentic personal statements that accurately reflect their academic background, career objectives and motivation for their chosen programme.',
    list: [
      { icon: IdCard, text: 'Valid international passport' },
      { icon: ScrollText, text: 'Academic certificates and transcripts' },
      { icon: FileUser, text: 'Curriculum vitae' },
      { icon: Languages, text: 'Evidence of English language proficiency, where applicable' },
      { icon: PenLine, text: 'Personal statement or statement of purpose' },
      { icon: Mail, text: 'Academic or professional references' },
      { icon: Briefcase, text: 'Evidence of employment or professional experience, where required' },
      { icon: FilePlus, text: 'Additional programme-specific supporting documents' },
    ],
  },
  'visa-support': {
    kind: 'icons', title: 'Support includes',
    note: 'Visa decisions remain solely at the discretion of the relevant embassy or immigration authority.',
    list: [
      { icon: FolderCheck, text: 'Visa document assessment' },
      { icon: PiggyBank, text: 'Financial documentation guidance' },
      { icon: Send, text: 'Visa application preparation' },
      { icon: MessagesSquare, text: 'Credibility and visa interview preparation' },
      { icon: Stethoscope, text: 'Medical examination guidance, where applicable' },
      { icon: ShieldCheck, text: 'Published requirements explained' },
      { icon: PlaneTakeoff, text: 'Pre-departure preparation' },
    ],
  },
  accommodation: {
    kind: 'text',
    extra: 'Flight and travel assistance is also available on request. Flight availability and prices depend on the destination, travel dates, airline and prevailing market conditions.',
  },
}

export const badges = [
  { name: 'British Council-Trained Education Counsellors', src: '/images/british-council.png' },
  { name: 'ICEF Accredited Agency (#7019)', src: '/images/icef-accredited.png' },
  { name: 'Ontario Public Colleges Agent Training', src: '/images/ontario-colleges-agent-training.png' },
  { name: 'ABCC', src: '/images/abcc.png' },
]
