// Questions for the student readiness questionnaire (/readiness-assessment).
// `score` is only used for the preparation questions: 2 = in place, 1 = in progress,
// 0 = not started. `unsure` marks an answer that leaves something open.
// The result never predicts admission or a visa, and nobody is turned away.
import { DESTINATIONS, INTAKES, LEVELS, QUALIFICATIONS } from './formOptions'

const plain = (list) => list.map((label) => ({ label, unsure: label === 'Not sure yet' }))

export const questions = [
  { id: 'qualification', label: 'Educational background', title: 'What is your highest completed qualification?', options: plain(QUALIFICATIONS) },
  { id: 'level', label: 'Intended qualification level', title: 'Which level do you want to study?', options: plain(LEVELS) },
  { id: 'course', label: 'Preferred programme', title: 'Which programme or subject would you like to study?', text: true, placeholder: 'e.g. Public health', hint: 'Leave this empty if you have not decided.' },
  { id: 'destination', label: 'Preferred destination', title: 'Where would you like to study?', options: plain(DESTINATIONS) },
  { id: 'career', label: 'Career objectives', title: 'How clear are your career goals?', options: [
    { label: 'I have a clear goal and this programme supports it' }, { label: 'I have a general direction' }, { label: 'I am still exploring', unsure: true }] },
  { id: 'intake', label: 'Intended intake', title: 'When would you like to start?', options: plain(INTAKES) },
  { id: 'budget', label: 'Indicative education budget', title: 'Have you worked out your education budget?', options: [
    { label: 'Yes, including tuition and living costs', score: 2 }, { label: 'Partly', score: 1 }, { label: 'Not yet', score: 0 }],
    advice: 'Estimate your full costs, including living expenses and visa costs, with the budget planner.', link: ['Open the budget planner', '/budget-planner'] },
  { id: 'funding', label: 'Funding arrangements', title: 'How will your studies be funded?', options: [
    { label: 'Funds or a confirmed sponsor are in place', score: 2 }, { label: 'Part of the funding is in place', score: 1 }, { label: 'I am still looking for funding', score: 0 }],
    advice: 'Look at scholarships and confirm who will sponsor your studies and how you will show the funds.', link: ['Scholarships and financial planning', '/students#scholarships'] },
  { id: 'english', label: 'English language readiness', title: 'Do you have evidence of your English language level?', options: [
    { label: 'Yes, a valid test result or accepted alternative', score: 2 }, { label: 'I am preparing for a test', score: 1 }, { label: 'Not yet', score: 0 }, { label: 'I do not know what is required', unsure: true, score: 0 }],
    advice: 'Check what evidence your preferred institutions accept, and plan any test early.' },
  { id: 'documents', label: 'Documentation readiness', title: 'Are your academic documents ready?', hint: 'For example your passport, transcripts and certificates. Please do not send us any documents here.', options: [
    { label: 'Yes, I have all of them', score: 2 }, { label: 'I have some of them', score: 1 }, { label: 'Not yet', score: 0 }],
    advice: 'Start requesting transcripts and certificates now, as they can take time to arrive.', link: ['See the document checklist', '/students#admissions-support'] },
]

export const results = {
  ready: { title: 'Ready for a Detailed Consultation', text: 'You have a clear plan and most of your preparation is in place. A counsellor can now look at suitable programmes and institutions with you.' },
  prepare: { title: 'Further Preparation Recommended', text: 'You have made a start. Working on the points below will put you in a stronger position, and a counsellor can help you with each one.' },
  info: { title: 'Additional Information Required', text: 'A few important choices are still open, which is normal at this stage. A conversation with a counsellor can help you decide.' },
}

const answerOf = (q, answers) => q.options?.find((o) => o.label === answers[q.id])

export function assess(answers) {
  const open = questions.filter((q) => (q.text ? !answers[q.id]?.trim() : answerOf(q, answers)?.unsure))
  const todo = questions.filter((q) => q.advice && answerOf(q, answers)?.score < 2)
  const key = open.length >= 3 ? 'info' : todo.some((q) => answerOf(q, answers).score === 0) || todo.length >= 2 ? 'prepare' : 'ready'
  return { key, open, todo }
}
