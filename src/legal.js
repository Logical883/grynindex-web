// Legal and privacy copy from the client's final content corrections (27 November 2026).
// The full policies need management approval; until then their pages say so.

export const legalLinks = [
  { title: 'Privacy Policy', href: '/privacy-policy' },
  { title: 'Terms and Conditions', href: '/terms-and-conditions' },
  { title: 'Cookie Policy', href: '/cookie-policy' },
  { title: 'Refund and Cancellation Policy', href: '/refund-and-cancellation-policy' },
  { title: 'Complaints Procedure', href: '/complaints-procedure' },
  { title: 'Admission and Visa Disclaimer', href: '/admission-and-visa-disclaimer' },
  { title: 'Data Protection Notice', href: '/data-protection-notice' },
  { title: 'Student Safeguarding Policy', href: '/student-safeguarding-policy' },
]

export const legalPaths = legalLinks.map((l) => l.href)

export const generalDisclaimer = [
  'Gryn Index provides international education counselling, university application support, student recruitment and institutional engagement services.',
  'Admission decisions, scholarship awards, visa approvals and immigration permissions are determined by the relevant educational institutions and government authorities.',
  'Tuition fees, admission requirements, scholarship opportunities, financial requirements, immigration regulations and application deadlines are subject to change.',
  'Gryn Index does not guarantee admission, scholarships, visa approval, employment or permanent residency. Where regulated immigration advice is required, individuals should consult an appropriately authorised professional.',
]

export const privacyNotice =
  'The personal information you provide will be used to respond to your enquiry, assess your international education requirements and provide relevant counselling and application support. Your information will be processed in accordance with our Privacy Policy and applicable data protection legislation.'

export const institutionPrivacyNotice =
  'The information you provide will be used to respond to your institutional enquiry and to discuss potential areas of collaboration. It will be processed in accordance with our Privacy Policy and applicable data protection legislation.'

export const generalPrivacyNotice =
  'The information you provide will be used to respond to your enquiry. It will be processed in accordance with our Privacy Policy and applicable data protection legislation.'

export const complaintsIntro =
  'At Gryn Index, we value transparency, accountability and professional service delivery. Clients who have concerns about our services are encouraged to contact our designated complaints handling team so that their concerns can be reviewed and addressed appropriately.'

// Approved full texts, one entry per paragraph. Add a policy here once management approves it.
export const legalTexts = {
  'admission-and-visa-disclaimer': generalDisclaimer,
}

// Approved introductory copy shown on a legal page while its full policy is pending.
export const legalIntros = {
  'complaints-procedure': [complaintsIntro],
}

export const office = {
  name: 'Gryn Index',
  address: '13, Ogunlowo Street, off Ajao Road, Ikeja, Lagos, Nigeria.',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=13+Ogunlowo+Street+off+Ajao+Road+Ikeja+Lagos+Nigeria',
}
