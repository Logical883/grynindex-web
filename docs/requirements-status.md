# Review of 7 December 2026: requirement status

Position on 7 December 2026. The changes are finished in the working copy and tested locally. They are not on grynindexedu.com until they are committed and pushed.

**Main gap:** management cannot yet edit the site through an administration screen. The content is ready for one, but the system itself is additional development (see below).

## Requirements

"Category" compares the review with the website as it was before this revision.

| Requirement | Category | Position now |
| --- | --- | --- |
| Brand identity | Already implemented | Kept |
| Navigation | Implemented but requiring refinement | Done. Case studies join the menu when the first one is published; until then they are linked from the institutional page only |
| Homepage balance | Implemented but requiring refinement | Done. Institutions have their own services section beside the student one |
| Institutional landing page and six service pages | Implemented but requiring refinement | Done with the supplied wording. Management to approve the scope of services |
| The Gryn Index approach, Why Gryn Index | Implemented but requiring refinement | Done: six stages and six strengths |
| Case studies | Additional development | Template and pages done. Needs approved content |
| Institutional resources centre | Additional development | Done. Needs approved documents |
| Insights | Outstanding within the existing scope | Done: search, categories, references, related articles, downloads and search metadata. Needs approved articles |
| Education budget planner | Additional development | Done. Management to approve the default figures |
| Student readiness questionnaire | Additional development | Done, with the three results |
| Destination comparison | Additional development | Done for seven destinations. China needs approved information, and some cells say a counsellor can confirm |
| Destination pages | Implemented but requiring refinement | Common structure done. Needs approved questions and answers, and confirmation of the active destinations |
| Student enquiry form | Implemented but requiring refinement | Done. The consultation method and an optional budget and message are kept as well |
| Institutional enquiry form | Already implemented | Wording and fields checked. An optional telephone number is kept |
| General and agent enquiries | Additional development | Done |
| Events and registration | Implemented but requiring refinement | Done, with email confirmation. Places are not counted automatically, so staff mark an event as full |
| Student experiences | Implemented but requiring refinement | Template done, with photo or video and a note that outcomes are not guarantees |
| Leadership and offices | Dependent on management-provided content | Pages are ready for biographies, responsibilities and office types. Only the Ikeja address is published |
| Careers | Additional development | Done. Says there are no vacancies until one is published |
| Content management | Additional development | Partly done: draft, published and archived states, and version history through git. No administration screen |
| Footer and legal pages | Dependent on management-provided content | Every link works. Seven policies say they are being finalised. The admission and visa disclaimer is published |
| CRM integration | Dependent on external CRM integration | Website side done and documented, switched off until the CRM is available |
| Portal links | Dependent on external systems (portal addresses) | Ready and hidden |
| Analytics | Outstanding within the existing scope | Ready, with consent. Needs a Google Analytics ID |
| Rendering and animations | Implemented but requiring refinement | Done. The missing PDF content was caused by scroll animations |
| Search engine optimisation | Implemented but requiring refinement | Done, including redirects from the old WordPress addresses |
| Security and privacy | Implemented but requiring refinement | Website side done. Retention period to be agreed |
| Ownership and administration | Implemented but requiring refinement | Documentation done. Account ownership to be confirmed |

## Additional development still to build

| Item | Effort | One-off cost | Recurring cost | Depends on | Delivery |
| --- | --- | --- | --- | --- | --- |
| Administration screen for content, with approval before publishing | To be quoted | To be quoted | To be quoted | Choice of system, editor accounts, and moving the content still in code into content files | To be agreed |

Suggested approach: a git-based system such as Decap CMS. It is free, open source, edits the files the site already uses and keeps the version history. Editors would need a sign-in service, which has to be set up.

## Acceptance tests

"Passed locally" means tested on a development computer, with stand-ins for the mailbox and CRM. Repeat these on the live site after release.

| # | Test | Result |
| --- | --- | --- |
| 1 | Homepage and principal pages render | Passed locally at phone and tablet width on every page, and on the principal pages at desktop width |
| 2 | Desktop and mobile navigation | Passed locally. All internal links lead to a page |
| 3 | Institutional service pages | Passed locally |
| 4 | Student enquiry form | Passed locally |
| 5 | Institutional enquiry form | Passed locally |
| 6 | Budget planner | Passed locally. Totals checked by hand |
| 7 | Readiness questionnaire | Passed locally, all three results |
| 8 | Destination comparison | Passed locally |
| 9 | Event registration | Passed locally with a temporary event |
| 10 | Insights publishing | Passed locally with a temporary article. A draft stayed hidden |
| 11 | Case study publishing | Page rendered locally with a temporary case study |
| 12 | Downloadable resources | Listing passed locally with a temporary entry. Repeat with a real file |
| 13 | Management access to content administration | **Not met.** Needs the administration screen |
| 14 | Confirmation and error handling | Passed locally, including missing fields and a CRM outage |
| 15 | CRM integration or documented readiness | Readiness documented and tested with a stand-in. **The live test depends on the CRM** |
| 16 | Footer and compliance links | Links work. Seven policies await approved text |
| 17 | Search engine configuration | Passed locally: titles, canonical addresses, 37-page sitemap, robots.txt, redirects and 404 pages |
| 18 | Website analytics | **Not yet demonstrated.** Needs an analytics ID |
| 19 | Secure administrative access | **Not met** for content, as for test 13. Hosting and repository access depend on the account owners |
| 20 | Deployment and recovery arrangements | Documented in the README. A recovery has not been rehearsed |

Only test 15 depends on the CRM for full completion.

## Technical limitations

- Page text is drawn by JavaScript. Titles, descriptions and sharing tags are in the HTML, but a crawler that does not run JavaScript will not see the full text.
- A scheduled article appears at the first build after its date. There is no automatic daily build.
- Speed on a slow connection and a full keyboard and screen-reader review have not been measured or carried out.

## Needed from management

1. **Approvals:** institutional services, planner and comparison figures, statistics row, "over 300 successful student travels", accreditation logos and both testimonials.
2. **Policies:** approved text for the seven pending policies. Privacy is the most urgent because every form refers to it.
3. **People and offices:** biographies, responsibilities, and verified details for Ghana and Australia.
4. **Content:** case studies, resources, articles, destination questions and answers, past event dates, and information for China.
5. **Decisions:** content management system, how long enquiry copies are kept, and who receives each type of enquiry (currently the no-reply mailbox).
6. **Access:** Google Analytics ID, portal addresses, and the CRM address and token. The token is entered on the server only.
7. **Ownership:** confirm that Gryn Index owns or has contractual access to the domain, hosting, GitHub repository and analytics account.
