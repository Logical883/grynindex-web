# Gryn Index website

The website at [grynindexedu.com](https://grynindexedu.com/), built with React and Vite.

- [docs/editing-content.md](docs/editing-content.md): how to add and change content
- [docs/crm-integration.md](docs/crm-integration.md): how submissions reach the CRM
- [docs/requirements-status.md](docs/requirements-status.md): the review of 7 December 2026, requirement by requirement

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
| `content/` | Articles, case studies, resources, events, vacancies, testimonials, comparison and planner figures, portal links |
| `scripts/content-plugin.js` | Checks `content/` and gives the site its published items only |
| `scripts/pages-plugin.js` | Writes one HTML file per page with its own title and tags, `404.html`, `sitemap.xml` and `robots.txt` |
| `src/content.js` | Hero, pathways, student and institutional services, approach, why, events, testimonials, insights, about, offices, compliance, navigation |
| `src/data.js` | Shared helpers (`path`, `sec`, `img`) and social links |
| `src/seo.js` | Per-page title, description, canonical and social tags; `noindex` unless `VITE_ALLOW_INDEXING=true` |
| `src/components/Nav.jsx`, `MobileMenu.jsx` | Six dropdown groups (For Students, For Institutions, About Us, Insights & Resources, Events, Contact Us) and Get Started |
| `src/components/Hero.jsx` | Hero: headline, subheadline, two calls to action, service-label photo card, presence indicator |
| `src/components/Sections.jsx` | Home sections, also reused by inner pages |
| `src/components/PageHero.jsx`, `Offices.jsx` | Shared inner-page header and regional office cards |
| `src/pages/StudentsPage.jsx` | `/students`: six student services with detail lists from `src/servicesData.js` |
| `src/pages/InstitutionsPage.jsx` | `/institutions` landing page and `/institutions/<slug>` service pages |
| `src/pages/InfoPages.jsx` | `/events`, `/events/<slug>`, `/compliance`, `/destinations` |
| `src/pages/LibraryPages.jsx` | `/insights`, `/case-studies`, `/resources`, `/student-resources`, `/careers` |
| `src/pages/BudgetPlannerPage.jsx`, `ReadinessPage.jsx`, `ComparePage.jsx` | `/budget-planner`, `/readiness-assessment`, `/compare-destinations` |
| `src/enquiry.js`, `src/components/form.jsx` | Shared by every form |
| `src/analytics.js`, `src/components/ConsentBanner.jsx` | Optional Google Analytics 4, loaded only after consent |
| `src/pages/ContactPage.jsx` | `/contact` and `/partner-with-us`: student, institutional and general (including agent) forms |
| `src/pages/DestinationPage.jsx`, `src/destinationsData.js`, `src/partnerSchools.js` | `/destinations/:slug` |
| `src/programmes.js`, `src/components/FeaturedProgrammes.jsx` | Featured master's programmes and the programme finder |
| `src/pages/AboutPage.jsx`, `AccommodationPage.jsx`, `src/aboutData.js` | `/about` (team list in `aboutData.js`) and `/accommodation` |
| `src/legal.js` | Legal links, disclaimer, privacy notices |
| `src/components/fx.jsx` | Reveal, split text, magnetic, tilt, cursor |
| `server/enquiry.php`, `lib.php`, `config.sample.php` | cPanel (PHP) endpoint for every form |
| `server/crm-retry.php` | Cron job: resends submissions the CRM missed and deletes old backup copies |
| `public/.htaccess` | Apache rules for cPanel hosting (HTTPS, no www, page routes, 404) |
| `scripts/package-cpanel.sh` | `npm run package:cpanel`: builds the upload zip for `public_html` |
| `public/images/photos/` | Web-sized copies of the client's event photos. The raw drop in `public/assets/` is git-ignored (about 400 MB) |

## Deploying to cPanel (grynindexedu.com)

The site and the enquiry endpoint are both hosted on cPanel, in `public_html` of grynindexedu.com.
Every form emails `no-reply@grynindexedu.com` (check it in cPanel > Email Accounts > Check Email).

1. **Build the package:** `npm run package:cpanel`. This creates `deploy/grynindex-public_html.zip` (about 8 MB): the built site, `.htaccess`, `404.html` and the `api/` files. `.env.production` sets the endpoint to `https://grynindexedu.com/api/enquiry.php` and allows search indexing.
2. **Back up the current site first:** `public_html` holds the current live site. In File Manager, select everything in `public_html` and *Compress* it (or download a backup from *Backup*).
3. **Clear and upload:** move the old files out of `public_html` (into a folder outside it, e.g. `old-site/`), upload the zip into `public_html` and *Extract* it. Turn on *Show Hidden Files* in File Manager settings to see `.htaccess`.
4. **Create the settings file:** in `public_html/api/`, copy `config.sample.php` to `config.php`, edit it and type the `no-reply@grynindexedu.com` mailbox password in `smtp > password`. Check the SMTP host and port against *Email Accounts > no-reply > Connect Devices* (Outgoing Server, SSL/TLS settings). The password lives only on the server, never in git.
5. **PHP version:** *MultiPHP Manager* > grynindexedu.com set to PHP 8.1 or newer.
6. **Test:** open https://grynindexedu.com/contact, send one student and one institutional enquiry, and check that both notifications and the acknowledgements arrive. A copy of every enquiry is also kept in `/home/<cpanel-user>/enquiries/enquiries.jsonl` (outside `public_html`).

The endpoint checks required fields, the honeypot field and a limit of 5 delivered enquiries per visitor per 10 minutes, emails the team (Reply-To is the enquirer) and sends the enquirer the brief's confirmation text. `.htaccess` forces HTTPS, removes `www.`, sends unknown addresses to `404.html` with a 404 status and blocks direct access to `config.php`.

## Automatic deployment (GitHub Actions)

Every push to `master` builds the site and uploads it to `public_html` over FTPS (`.github/workflows/deploy-cpanel.yml`). Only changed files are sent. `api/config.php` on the server is never uploaded, overwritten or deleted. A failed lint or build stops the deploy, so the live site is left as it was. You can also run it by hand from GitHub: *Actions > Deploy to cPanel > Run workflow*.

One-time setup:
1. **FTP account:** cPanel > *FTP Accounts* > create e.g. `deploy@grynindexedu.com` with a strong password, and set its *Directory* to `public_html` (remove the suggested `public_html/deploy` ending so it opens straight into `public_html`).
2. **Server name:** the same page, *Configure FTP Client*, shows the FTP server (usually `ftp.grynindexedu.com`, port 21, explicit FTPS).
3. **GitHub secrets:** in the repository, *Settings > Secrets and variables > Actions > New repository secret*, add `FTP_SERVER`, `FTP_USERNAME` (the full `deploy@grynindexedu.com`) and `FTP_PASSWORD`.
4. Push to `master` and watch the run under *Actions*.

The first run uploads every file; later runs only send changes. The manual zip (`npm run package:cpanel`) still works as a fallback.

## Analytics

Analytics is off until `VITE_GA_ID=G-XXXXXXXXXX` (a free Google Analytics 4 property owned by Gryn Index) is added to `.env.production`. The ID is public, not a secret. Visitors are then asked for consent, and nothing loads if they decline. Besides page views, the site records submissions by form type, resource downloads, and use of the planner, questionnaire and comparison. No personal details are sent.

## Backup and recovery

- **Site and content:** the repository is the master copy. To undo a release, revert the commit on `master` and push.
- **Only on the server:** `public_html/api/config.php` (settings and mailbox password) and the `enquiries/` folder next to `public_html`. Include both in a regular cPanel backup and store it securely, because it holds personal data and a password.
- **New server:** follow *Deploying to cPanel*, restore `config.php`, recreate the FTP account and GitHub secrets, then add the cron job from [docs/crm-integration.md](docs/crm-integration.md).

## Brand tokens

| Token | Hex |
| --- | --- |
| Green (primary) | `#4DBE6F` |
| Purple (secondary) | `#7C1D96` |
| Pink (accent) | `#CC3366` |
| Coral (accent) | `#FB7751` |
| Font | Plus Jakarta Sans |

## Decisions to keep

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
