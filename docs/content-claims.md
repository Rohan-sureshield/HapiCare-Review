# Content claims & source ledger

Every factual, numeric, regulated or competitive claim on the site, where it came from, and its status.
**Status key:** ✅ sourced/safe · ⚠️ needs management approval before strengthening · ⛔ deliberately omitted

Sources reviewed 22 Oct 2026: hapicare.com homepage (rendered in a browser, including FAQ answers and
computed styles), the IntegrityShield preview, and official competitor pages listed in `src/data/competitors.ts`.

## A. HapiCare product facts

| # | Claim on new site | Source | Status |
|---|---|---|---|
| P-1 | Original four modules: CAPSmart, P&P Manager, EduSmart, MDManager, with their taglines | hapicare.com module section | ✅ (now nine — see R-1) |
| P-2 | Automated applicant onboarding, checklists, task workflows; centralized document vault; operational dashboards | hapicare.com | ✅ |
| P-3 | Supported checks list: licenses, DEA, board certification, education/training, work history, sanctions & exclusions (OIG, SAM, Medicare/Medicaid), immunizations, occupational health, privileging attestations — "configurable" | hapicare.com FAQ | ⚠️ Used with "which are automated depends on configuration — confirm". Product owner should confirm which are automated PSV vs. recorded manually |
| P-4 | License tracking, expiration monitoring, reminders | hapicare.com FAQ | ✅ |
| P-5 | Real-time attestation tracking (MDManager) | hapicare.com module copy | ✅ |
| P-6 | Routing between MSO, departments, Committee & BOD | hapicare.com workflow graphic | ✅ |
| P-7 | Audiences: hospitals, MSOs, healthcare networks | hapicare.com | ⚠️ "MSO" interpreted as *medical staff office*; site states this explicitly. Confirm with management |
| P-8 | "Workforce scheduling" | hapicare.com meta description only; no module | ⚠️ Shown as "Confirm with HapiCare" in comparison matrices |
| P-9 | "OPSHub" | Appears as a logo in the live site's module strip | ⛔ Not used. Confirm whether it is a product before adding |
| P-10 | CAPManager vs CAPSmart naming | Brief | CAPSmart used everywhere |

## A2. Added from the HapiCare team's direction (26 Oct 2026)

These come from the Credentialing Operations Suite diagram and instructions supplied by the HapiCare team, not from
hapicare.com. They are now shown publicly; product owners should confirm each before launch.

| # | Claim on new site | Where | Status |
|---|---|---|---|
| T-1 | Suite components: Automated Continuous Credential Integrity Checks, Medical Directives Management, Integrated Learning Management, Individual Provider Portal, Contract Lifecycle Management, Secure Document Vault, Policies & Procedures Management, Event Management | Homepage hero, compare page | ⚠️ Confirm each is available today |
| T-2 | TimeSmart: credential and privilege status shared with scheduling; expiring credentials flagged before shifts | Integrations, compare | ⚠️ TimeSmart's scope was not described to us. Wording assumes it handles time/scheduling |
| T-3 | Contract Manager: agreements and key dates on the provider file, renewal reminders, signed agreements in the vault | Integrations, compare | ⚠️ Confirm |
| T-4 | HR connectivity: new hire starts an application; status shared back | Integrations, compare | ⚠️ Confirm which HR systems |
| T-5 | IntegrityShield: provider details shared for continuous screening, matches routed for review, outcome recorded | Integrations, compare | ⚠️ Now public at the team's request. Confirm data flows and which system owns alerts and evidence (I-4) |
| T-6 | "Provider management organizations" audience page | /solutions/provider-management-organizations | ⚠️ Confirm this audience and its wording |
| T-7 | Intro tagline "happier and safer." | Brand intro | ✅ Supplied by the team |

## A3. Review round from management (Sanjaya, 6 Nov 2026)

| # | Change | Where | Status |
|---|---|---|---|
| R-1 | Nine modules: CAPSmart, P&P Manager, EduSmart, MDManager, plus Document Vault, Provider Portal, Event & Grand Rounds Manager, Integrity Monitoring (powered by IntegrityShield), Contract Manager — each with its own page | `src/data/modules.ts`, /platform/* | ⚠️ Module names supplied by management; **page copy for the five new modules was written by us** from the suite diagram and must be checked by product owners |
| R-2 | "Bring your medical staff operations into the AI age." / "One AI-native platform, nine connected modules." | Homepage hero, platform page | ⚠️ Management wording. "AI-native" is a positioning claim; be ready to show what the AI does |
| R-3 | "Credentialing delays impact revenue. Privilege approvals impact patient safety and quality." | Homepage statement | ✅ Management wording, grammar lightly corrected ("impact revenues… Privileges approvals impacts") |
| R-4 | "All provider types, including locums." | Homepage lifecycle | ⚠️ Confirm locum workflows are supported as-is |
| R-5 | Lifecycle modules: Apply → CAPSmart; Verify → CAPSmart + IntegrityShield; Approve → CAPSmart; Prepare → P&P Manager, MD Manager, EduSmart; Maintain → MD Manager, EduSmart | Homepage lifecycle | ⚠️ Prepare/Verify/Maintain as directed; Apply/Approve kept as before |
| R-6 | Pricing: subscription based on the number of providers actively managed per month | FAQ, request-demo page | ✅ Management wording. No prices shown |
| R-7 | Compare page hidden until ready: removed from nav, footer, homepage, About, 404 and article links, and from the sitemap; `/compare` still builds but is `noindex` | `SHOW_COMPARE` in `src/config/site.ts` | Set to `true` to restore |
| R-8 | "Five places to check" section removed from homepage | — | ✅ |
| R-9 | Integrations hub now also shows Medical Directives Manager, Document Vault, Event & Grand Rounds Manager; Contract Manager labelled as a HapiCare module | `src/data/integrations.ts` | ⚠️ Data-flow wording for the new bubbles is ours — confirm |

## B. Claims from the live site NOT carried over

| Live-site claim | Reason | Status |
|---|---|---|
| "98% Efficiency" | No evidence source | ⛔ |
| Onboarding "Weeks to Months" → "Minutes" | No evidence source; absolute | ⛔ |
| "Near-zero errors" | Absolute claim | ⛔ |
| "Expert help 24/7" | Unverified support SLA | ⛔ |
| "HIPAA Complaint" (typo) | Not converted into a compliance claim; no proof provided | ⛔ |
| "AI-native", "AI-assisted workflows" | Brief: no vague AI claims without described workflow use | ⛔ Add back only with a concrete, approved AI workflow description |
| "Ensures continuous compliance", "eliminate manual risk", "unstoppable efficiency" | Absolute claims | ⛔ |
| Customer logos (logo-1…5 images) | They are HapiCare's own product logos, not customers | n/a |
| Demo form mailto `mike@pixljoy.design` | Appears to be a designer address, not an official sales contact | ⛔ Not used |

## C. Integrations & IntegrityShield

| # | Item | Status |
|---|---|---|
| I-1 | Any live HapiCare integration list | ⚠️ None published; integrations page describes *areas to discuss* and the integration/partnership/roadmap distinction |
| I-2 | HapiCare ↔ IntegrityShield relationship | ⚠️ Conceptual only. Controlled by `INTEGRITYSHIELD_MODE` in `src/config/site.ts` — `hidden` in production, `preview` (with "Pending approval · not public" label) in the review build |
| I-3 | Internal acronyms HSES / LCM | ⛔ Not used or expanded anywhere |
| I-4 | Which system owns the check, alert, review and audit trail | ⚠️ Needs product owner answer before `approved` mode |
| I-5 | CAQH integration | ✅ Per management review (6 Nov 2026): CAPSmart integrates with CAQH as an API data layer, facilitates payor enrollment and supports primary source verification. Used in FAQ, integrations footnote, article 3 |
| I-6 | Payer enrollment | ⚠️ Stated as *facilitated* through CAQH (I-5). Do not claim full payer-enrollment services without confirmation |

## D. Competitor comparisons

All in `src/data/competitors.ts` with source URLs and `lastReviewed: 2026-10-22`.
- Only capabilities stated on the vendor's reviewed official page are marked "Stated in public materials".
- Everything else is "Not confirmed in reviewed materials" — never "No".
- No competitor metrics, customer counts or superlatives are repeated (e.g. Medallion's file-accuracy figures, MD-Staff client count, symplr's "only end-to-end" claim).
- Modio Health ownership: not stated (the page does not explain any corporate relationship).
- Medallion's Andros acquisition is mentioned as stated on Medallion's site.
- **Not reviewed in this pass:** Moxo, Gartner market page, Assured and Medwave articles, RevenueBase list, Verisys ongoing-monitoring page. No comparison page relies on them.
- Before publishing: legal review of comparison pages is recommended.

## E. Articles

All six articles are marked `review: 'needs-sme-review'` in `src/data/articles.ts`. No authors or dates are shown
until approved. They avoid legal/accreditation guidance and say so.

## F. Sample data in visuals

All names in product illustrations (Dr. Alex Morgan, Dr. Priya Raman, J. Patel, etc.) and all numbers are fictional.
Every full-size visual carries an "Illustrative interface · sample data" tag; the homepage module grid carries a
footnote; the footer states that product visuals are illustrations.

## G. Open questions for management

1. Confirm "MSO" = medical staff office for the target audience.
2. Is OPSHub a product? Is workforce scheduling a current capability?
3. Which verification sources are automated (P-3)?
4. Approve IntegrityShield wording and scope (I-2, I-4) — then switch `INTEGRITYSHIELD_MODE` to `approved`.
5. Confirm payer-enrollment scope beyond CAQH facilitation (I-6).
9. Review copy for the five new module pages (R-1) and the integration flows (R-9).
10. Confirm locum support (R-4) and what "AI-native" refers to in the product (R-2).
6. Any approved proof: customer names, testimonials, outcome metrics, security documentation.
7. Sales contact email / CRM endpoint for the demo form.
8. Company facts for the About page (history, leadership, locations).
