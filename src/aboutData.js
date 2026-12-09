// About Us and Accommodation content, from the company's live pages (grynindexedu.com),
// in British English. Adjustments for the client's content corrections (27 Nov 2026):
// The About page copy itself now comes from content.js (1 December 2026 brief).
// - Team cards show name, role, photo and company (@grynindexedu.com) email only;
//   phone numbers and non-company addresses wait for management approval of contact details.
import { img } from './data'

// Optional per person, once management approves them: bio: '...', responsibilities: '...'.
export const about = {
  team: [
    { name: 'Onyilimba Chibuzor', role: 'Co-Founder and COO', photo: 'Mr.-Chibuzor1.jpg', emails: ['Chibuzor@grynindexedu.com'] },
    { name: 'Kwaku Ampratwum Djarbeng', role: 'Director (Gryn Index Ghana)', photo: 'kwaku-djarbeng.webp', emails: ['kwaku@grynindexedu.com'] },
    { name: 'Toluwalope Oladele', role: 'Loughborough University In-Country Manager', photo: 'toluwalope-oladele.webp', emails: [] },
    { name: 'Charles Osagie Oaikhena', role: 'Deputy Recruitment Manager', photo: 'charles-oaikhena.webp', emails: ['info@grynindexedu.com', 'admission@grynindexedu.com'] },
    { name: 'Bankole Glory', role: 'Human Resource Officer', photo: 'Bankole-1.jpg', emails: ['hr@grynindexedu.com'] },
    { name: 'Festus Susan Uyai', role: 'Relationship Executive', photo: 'Festus-Susan-Uyai.jpg', emails: ['education@grynindexedu.com', 'tees@grynindexedu.com'] },
    { name: 'Ogundeyi Omodolapo', role: 'Relationship Executive', photo: 'ogundeyi-omodolapo.webp', emails: ['counselor@grynindexedu.com'] },
    { name: 'Margaret Akpan Christopher', role: 'Marketing Officer', photo: 'Akpan.jpeg', emails: ['study@grynindexedu.com'] },
    { name: 'Ejike James', role: 'Admission Officer', photo: 'ejike-james.webp', emails: ['applications@grynindexedu.com'] },
    { name: 'Priscilla Nana Akua Ankomah', role: 'Student Advisor', photo: 'Priscilla-Nana-Akua-Ankomah.jpg', emails: ['ghana@grynindexedu.com'] },
    { name: 'Felix Happiness Chinonso', role: '', photo: 'happiness.jpeg', emails: ['porthacourt@grynindexedu.com'] },
    { name: 'Juliet James', role: 'Marketing Officer', photo: 'juliet-james.webp', emails: ['marketing@grynindexedu.com'] },
    { name: 'Kareem Abayomi', role: '', photo: 'Kareem.jpeg', emails: ['recruitment@grynindexedu.com'] },
    { name: 'Ubabuokem Kingson Chinecherem', role: '', photo: 'Uba.jpeg', emails: ['enquiry@grynindexedu.com'] },
    { name: 'Sunday Julius Sasona', role: 'Manager, Service Hub Osogbo', photo: 'Sunday-Julius-Sasona.jpg', emails: [] },
    { name: 'Balogun Itohan', role: 'Ticketing Officer', photo: 'Balogun.jpeg', emails: ['ticketing@grynindexedu.com'] },
    { name: 'Nwobum Ogechukwu', role: 'Admission Officer', photo: 'nwobum-ogechukwu.webp', emails: ['ipaja@grynindexedu.com'] },
  ].map((m) => ({ ...m, photo: img(`team/${m.photo}`) })),
}

export const accommodation = {
  heroImage: img('accommodation/Acc1.jpg'),
  title: 'Secure Your Verified Student Accommodation Abroad',
  lede: 'Find Your Ideal Student Residence, built for International Students.',
  note: 'Room availability, prices and booking terms are set by accommodation providers and may change.',
  destinations: [
    { name: 'The United Kingdom', photo: 'Acc2.jpg' },
    { name: 'Canada', photo: 'Acc3-1.jpg' },
    { name: 'United States', photo: 'Acc4.jpg' },
    { name: 'Ireland', photo: 'Acc5.jpg' },
    { name: 'Australia', photo: 'Acc6.jpg' },
    { name: 'Europe', photo: 'Acc8.jpg' },
    { name: 'New Zealand', photo: 'Acc9.jpg' },
  ].map((d) => ({ ...d, photo: img(`accommodation/${d.photo}`) })),
}
