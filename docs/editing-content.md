# Editing content

Routine content lives in `content/`, one file per item. Until a content management system is added, edit the files in the repository, for example on github.com. Every change to `master` rebuilds and publishes the site, and git keeps the version history.

| To change | Edit |
| --- | --- |
| Articles | `content/articles/` |
| Case studies | `content/case-studies/` |
| Downloadable resources | `content/resources/`, with the file itself in `public/downloads/` |
| Events and registration | `content/events/` |
| Vacancies | `content/vacancies/` |
| Testimonials | `content/testimonials/` |
| Destination comparison | `content/settings/comparison.json` |
| Budget planner figures | `content/settings/budget.json` |
| Portal links (hidden while `url` is empty) | `content/settings/portals.json` |

## Adding an item

1. Copy `_template.json` in that folder and name the copy with lower-case letters, numbers and hyphens, for example `lagos-fair-2027.json`. An article, case study or event uses that name as its web address.
2. Fill it in. Where the template lists choices separated by `|`, keep one.
3. Set `status`: `draft` (not on the site), `published` or `archived` (taken off the site).

The build stops if a published item lacks a required field, and the live site stays as it was.

- **Scheduling:** an item with a future `date` appears at the first build on or after that date. Builds only run on a push or from *Actions > Deploy to cPanel > Run workflow*.
- **Closing an event:** set `registration.state` to `closed` or `full`. `capacity` is only displayed. The site does not count registrations.
- **Vacancies** disappear after their `closes` date.
- **Public files only:** anyone can open what is in `public/downloads/`.

## Content still in code

| To change | Edit |
| --- | --- |
| Home page, services, approach, why, offices, menus | `src/content.js` |
| Student service details | `src/servicesData.js` |
| Destination pages and their questions (`faqs`) | `src/destinationsData.js` |
| Leadership (`bio`, `responsibilities`) | `src/aboutData.js` |
| Policies (`legalTexts`) | `src/legal.js` |
| Page titles and descriptions | `src/seo.js` |
