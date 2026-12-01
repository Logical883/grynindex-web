# GrynIndex — website redesign

A modern redesign of the [grynindexedu.com](https://grynindexedu.com/) home page, built with React and Vite. The copy and images are the company's own; only the UI is new.

## Stack

- React 19 + Vite
- [motion](https://motion.dev) for animation (scroll-linked parallax, split-text reveals, magnetic buttons, 3D tilt cards)
- [lenis](https://lenis.darkroom.engineering) for smooth scrolling
- [lucide-react](https://lucide.dev) for icons (no emojis)

## Run

```bash
npm install
npm run dev
```

## Structure

| Path | What |
| --- | --- |
| `src/content.js` | Copy from the 1 Dec 2026 revision brief: hero, pathways, student and institutional services, approach, why, events, testimonials, insights, about, offices, compliance, navigation |
| `src/data.js` | Shared helpers (`path`, `sec`, `img`) and social links |
| `src/seo.js` | Per-page title, description, canonical and social tags; `noindex` unless `VITE_ALLOW_INDEXING=true` |
| `src/components/Nav.jsx`, `MobileMenu.jsx` | Six dropdown groups (For Students, For Institutions, About Us, Insights & Resources, Events, Contact Us) and Get Started |
| `src/components/Hero.jsx` | Hero: headline, subheadline, two calls to action, service-label photo card, presence indicator |
| `src/components/Sections.jsx` | Home sections, also reused by inner pages |
| `src/components/PageHero.jsx`, `Offices.jsx` | Shared inner-page header and regional office cards |
| `src/pages/StudentsPage.jsx` | `/students`: six student services with detail lists from `src/servicesData.js` |
| `src/pages/InstitutionsPage.jsx` | `/institutions` landing page and `/institutions/<slug>` service pages |
| `src/pages/InfoPages.jsx` | `/events`, `/events/<slug>`, `/insights`, `/compliance`, `/destinations` |
| `src/pages/ContactPage.jsx` | `/contact` and `/partner-with-us`: separate student and institutional enquiry forms |
| `src/pages/DestinationPage.jsx`, `src/destinationsData.js`, `src/partnerSchools.js` | `/destinations/:slug` |
| `src/programmes.js`, `src/components/FeaturedProgrammes.jsx` | Featured master's programmes and the programme finder |
| `src/pages/AboutPage.jsx`, `AccommodationPage.jsx`, `src/aboutData.js` | `/about` (team list in `aboutData.js`) and `/accommodation` |
| `src/legal.js` | Legal links, disclaimer, privacy notices |
| `src/components/fx.jsx` | Reveal, split text, magnetic, tilt, cursor |
| `server/enquiry.php`, `server/config.sample.php` | cPanel (PHP) endpoint for both enquiry forms |
| `public/.htaccess` | Apache rules if the built site itself is hosted on cPanel |
| `public/images/photos/` | Web-sized copies of the client's event photos. The raw drop in `public/assets/` is git-ignored (about 400 MB) |

## Enquiry forms on cPanel

Both forms (student and institutional) post JSON to `server/enquiry.php`. It checks required fields, the honeypot field and a per-visitor rate limit, emails the enquiry to the team for that form (Reply-To is the enquirer), sends the enquirer the brief's confirmation text, and appends a backup copy to a log file outside `public_html`.

Setup:
1. In cPanel, create a sending mailbox on the domain, e.g. `no-reply@grynindexedu.com` (*Email Accounts*).
2. In *File Manager*, create `public_html/api/` and upload `server/enquiry.php` into it.
3. Copy `server/config.sample.php` to `public_html/api/config.php` and fill in: allowed website addresses, recipients for student and institutional enquiries, the sending mailbox, and its SMTP settings (*Email Accounts > Connect Devices*). Use SMTP rather than PHP `mail()` for reliable delivery. `config.php` is not in git.
4. Check PHP is 7.4 or newer (*MultiPHP Manager*).
5. Set `VITE_ENQUIRY_ENDPOINT=https://<domain>/api/enquiry.php` where the site is built (Vercel environment variables, or a `.env.production` file before `npm run build` if hosting on cPanel), then rebuild.
6. Send one test enquiry of each type and check the inboxes and `enquiries/enquiries.jsonl`.

If the site itself is hosted on cPanel: run `npm run build` and upload the contents of `dist/` (including the hidden `.htaccess` and `404.html`) to `public_html/`, keeping the `api/` folder.

## Brand tokens

| Token | Hex |
| --- | --- |
| Green (primary) | `#4DBE6F` |
| Purple (secondary) | `#7C1D96` |
| Pink (accent) | `#CC3366` |
| Coral (accent) | `#FB7751` |
| Font | Plus Jakarta Sans |

## Status (revision of 1 December 2026)

Built from the brief: hero, navigation, who we are, the two pathways, student services, the Gryn Index approach (8 steps), study destinations (UK, Canada, Australia, Europe), why Gryn Index, events (upcoming and past, with a page per past event), student experiences, institutional engagement, insights (planned articles marked "In preparation"), closing section, footer, About (who we are, vision and mission, values, leadership, regional presence), Compliance and Standards, institutional services landing page plus five service pages, separate student and institutional forms, per-page SEO tags.

Waiting on Gryn Index (next phase):
- **Enquiry forms**: connected through cPanel (see *Enquiry forms on cPanel* below). Needs the recipient addresses and a sending mailbox.
- **Offices**: verified address, phone, email and opening hours for the Ghana and Australia offices (only Ikeja is published) — `offices` in `src/content.js`.
- **Leadership**: approved biographies and official positions; the page shows the existing team list.
- **Events**: dates, participating institutions and registration details for each past event (titles describe the photos: Lagos and Abuja information sessions, Abuja alumni evening, Covenant University fair; please confirm). Photos show Loughborough University branding; confirm this may be shown. No upcoming events are listed.
- **Testimonials**: Oluwabunmi Ogunnubi's destination, institution, programme and photo, with permission; confirm Kelechi Ndudi Okoro's is still approved.
- **Insights**: the six articles (author, date, sources) and a content management system for staff.
- **Destination pages**: restructure to the brief's list (education system, qualification levels, admission requirements, fees and living costs, scholarships, visa considerations, timelines, FAQs, last-reviewed date) with verified figures.
- **Legal**: the full approved policies (routes still show placeholders).
- **Technical**: analytics and consent, production domain, sitemap and robots.txt, CMS, and making content visible if scroll animations fail.

Kept at the client's request (the brief asks for management approval of figures): the home statistics row (900+, 2,000+, 100%, 10 offices, 11 destinations) and the About page's "over 300 successful student travels". All eight destinations stay in the menus and on the home page; the student form keeps the consultation method field.

Design rules: violet and black are the only gradient pair; green, coral and pink are never blended together; buttons have no shadows.

## Earlier content notes

- Several service and destination blurbs were cut off mid-sentence on the live site; here they end at the last complete clause.
- The "Building Values" event says "June 17th" with no year. Confirm the date, or replace it with the next upcoming event.
- No phone number or email appears on the home page. Add them to the footer once confirmed.
- Destination copy fixes vs the live site: Canada said "You need a valid UK study visa" (now "Canadian study visa"); UK said "intentional students" (now "international students").
- Ireland's live page has only one quick fact; ask the client for more.
- Partner schools come from `Partner_Schools_2026_Cleaned.xlsx` (names only). To update:
  `python3 -I scripts/parse_partners.py <workbook.xlsx> raw.json && python3 -I scripts/gen_partners.py raw.json src/partnerSchools.js`
- Names are tidied (typos, casing, provider suffixes like "- OIEG"), de-duplicated across agencies; "Unconfirmed partner" entries (NZ, USA) are included.
- University of Law is listed as a UK direct school; the sheet's "(signing in progress)" label is not shown.
- Destinations with no direct schools (New Zealand, China) show their partner schools as the main list.
- The accommodation page links to https://grynindex-accommodation.studentacco.com/ in a new tab.

## Before final publication (client instructions, 27 Nov 2026)

- Set `VITE_ENQUIRY_ENDPOINT` to the CRM / enquiry system's form endpoint. Until then the contact form says online booking is not connected (no false confirmation).
- Management to approve: company statistics (900+, 2,000+, 100%, 10 offices, 11 destinations), accreditation wording (British Council-trained counsellors, ICEF Agency Status, ABCC designation), contact details and the full legal policies (their routes show placeholders).
- Offices (brief of 30 Nov 2026): the homepage says *10 offices*, but only the Ikeja office has an address. The contact page uses the Ikeja-by-appointment wording. If other offices take appointments, send their addresses and booking details so a *Find an Office* section can list them.
- Featured programmes (`src/programmes.js`): fees, deposits, intakes and deadlines are the figures from the brief (2026/27). Re-check them against each official course page before each intake. Country availability lives in `closedFor` (Teesside and Hertfordshire: closed for Ghana).
- Add other confirmed office addresses, phone/WhatsApp numbers, email and opening hours to `src/legal.js` / the contact page.
- Confirm the testimonial is authorised for publication.
- About Us: approve "over 300 successful student travels in the past year" and "eleven destinations"; approve team contact details (team cards show company emails only; phone numbers, sjsasona@gmail.com and the Loughborough University address are held back).
