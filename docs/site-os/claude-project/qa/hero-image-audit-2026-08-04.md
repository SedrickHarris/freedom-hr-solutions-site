# Hero Image Coverage Audit — 2026-08-04

Read-only audit. No data files, components, or images were modified.

## Method

- Enumerated every `src/app/**/page.tsx` and traced its hero rendering path
  (direct `<Hero>`, `<HomepageHero>`, `<HrMriHero>`, or a template component).
- Resolved every dynamic route through `generateStaticParams` against its data file.
- Checked each referenced image path against the filesystem under `public/`.
- Route count is filesystem-reachable routes (115), which is larger than the
  sitemap (105 URLs). See "Sitemap Cross-Check" for the delta.

## Summary

- Total routes checked: **115**
- HAS_IMAGE: **52**
- MISSING_IMAGE: **58**
- BROKEN_PATH: **0**
- No hero component rendered (not classifiable): **5**

Every image path referenced anywhere in the data files, hero components, and
page files resolves to a real file under `public/`. There are no broken paths.

### Root causes of the 58 misses

| Cause | Routes affected |
|---|---|
| `PartnerPageTemplate` never passes `backgroundImage`, and `partners.ts` has no image field on any entry | 10 |
| 28 hand-written `who-we-help/*/*` pages call `<Hero>` inline with no `backgroundImage` prop | 28 |
| `AudienceServicePageTemplate` never passes `backgroundImage`, and `audienceServicePages.ts` has no image field | 3 |
| `blog/category/[slug]` renders a bare `<Hero>` | 12 |
| Five index pages pass no `backgroundImage` (`/services/`, `/who-we-help/`, `/locations/`, `/partners/`, `/blog/`) | 5 |

## Missing Images

| Route | Data Source | Field | Notes |
|---|---|---|---|
| `/services/` | `src/app/services/page.tsx:79` | literal prop | `<Hero>` has no `backgroundImage` |
| `/who-we-help/` | `src/app/who-we-help/page.tsx:153` | literal prop | `<Hero>` has no `backgroundImage` |
| `/locations/` | `src/app/locations/page.tsx:88` | literal prop | `<Hero>` has no `backgroundImage` |
| `/partners/` | `src/app/partners/page.tsx:84` | literal prop | `<Hero>` has no `backgroundImage` |
| `/blog/` | `src/app/blog/page.tsx:45` | literal prop | `<Hero>` has no `backgroundImage` |
| `/partners/adp-consulting-support/` | `src/data/partners.ts` | none | `PartnerPageTemplate.tsx:38` passes no `backgroundImage`; `Partner` has no image field |
| `/partners/isolved-consulting-support/` | `src/data/partners.ts` | none | same as above |
| `/partners/bamboohr-consulting-support/` | `src/data/partners.ts` | none | same as above |
| `/partners/hibob-consulting-support/` | `src/data/partners.ts` | none | same as above |
| `/partners/customhcm-consulting-support/` | `src/data/partners.ts` | none | same as above |
| `/partners/legalshield-benefits-support/` | `src/data/partners.ts` | none | same as above |
| `/partners/haniel-consulting/` | `src/data/partners.ts` | none | same as above |
| `/partners/pursuit-pathways/` | `src/data/partners.ts` | none | same as above |
| `/partners/champion-group-insurance/` | `src/data/partners.ts` | none | same as above |
| `/partners/champion-insurance/` | `src/data/partners.ts` | none | same as above |
| `/who-we-help/small-businesses/hr-compliance/` | `src/data/audienceServicePages.ts` | none | `AudienceServicePageTemplate.tsx:54` passes no `backgroundImage`; `AudienceServicePage` has no image field |
| `/who-we-help/small-businesses/payroll-benefits-support/` | `src/data/audienceServicePages.ts` | none | same as above |
| `/who-we-help/small-businesses/employee-handbooks/` | `src/data/audienceServicePages.ts` | none | same as above |
| `/who-we-help/small-businesses/hr-outsourcing/` | `src/app/.../hr-outsourcing/page.tsx:164` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/small-businesses/hr-technology-automation/` | `src/app/.../hr-technology-automation/page.tsx:163` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/small-businesses/hr-mri-risk-assessment/` | `src/app/.../hr-mri-risk-assessment/page.tsx:226` | literal prop | inline `<Hero>` (not `HrMriHero`), no `backgroundImage` |
| `/who-we-help/growing-businesses/hr-system-implementation/` | `src/app/.../hr-system-implementation/page.tsx:171` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/growing-businesses/aca-reporting-compliance/` | `src/app/.../aca-reporting-compliance/page.tsx:139` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/growing-businesses/payroll-benefits-hr-management/` | `src/app/.../payroll-benefits-hr-management/page.tsx:139` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/growing-businesses/process-automation/` | `src/app/.../process-automation/page.tsx:139` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/growing-businesses/system-audits/` | `src/app/.../system-audits/page.tsx:116` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/multi-state-employers/aca-reporting-compliance/` | `src/app/.../aca-reporting-compliance/page.tsx:122` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/multi-state-employers/payroll-compliance/` | `src/app/.../payroll-compliance/page.tsx:120` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/multi-state-employers/employee-handbooks/` | `src/app/.../employee-handbooks/page.tsx:127` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/multi-state-employers/hr-system-setup/` | `src/app/.../hr-system-setup/page.tsx:122` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/multi-state-employers/workforce-compliance/` | `src/app/.../workforce-compliance/page.tsx:122` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/benefits-administrators/open-enrollment-setup/` | `src/app/.../open-enrollment-setup/page.tsx:120` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/benefits-administrators/benefits-administration-support/` | `src/app/.../benefits-administration-support/page.tsx:122` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/benefits-administrators/aca-reporting/` | `src/app/.../aca-reporting/page.tsx:152` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/benefits-administrators/legalshield-benefits-support/` | `src/app/.../legalshield-benefits-support/page.tsx:153` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/benefits-administrators/champion-insurance/` | `src/app/.../champion-insurance/page.tsx:158` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/payroll-teams/system-audits/` | `src/app/.../system-audits/page.tsx:117` | literal prop | inline `<Hero>`, no `backgroundImage` |
| `/who-we-help/payroll-teams/multi-state-payroll-support/` | `src/app/.../multi-state-payroll-support/page.tsx:121` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/payroll-teams/payroll-system-support/` | `src/app/.../payroll-system-support/page.tsx:152` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/payroll-teams/reporting-data-insights/` | `src/app/.../reporting-data-insights/page.tsx:121` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/payroll-teams/technical-issue-resolution/` | `src/app/.../technical-issue-resolution/page.tsx:121` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/hr-teams/open-enrollment-support/` | `src/app/.../open-enrollment-support/page.tsx:163` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/hr-teams/reporting-data-insights/` | `src/app/.../reporting-data-insights/page.tsx:163` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/hr-teams/system-implementation/` | `src/app/.../system-implementation/page.tsx:164` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/hr-teams/technical-support/` | `src/app/.../technical-support/page.tsx:142` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/who-we-help/hr-teams/training-development/` | `src/app/.../training-development/page.tsx:142` | literal prop | inline `<Hero>`, no `backgroundImage`; not in sitemap |
| `/blog/category/aca-reporting/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | bare `<Hero>`, no `backgroundImage` |
| `/blog/category/hr-compliance/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/payroll-systems/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/benefits-administration/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/hr-technology/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/open-enrollment/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/employee-handbooks/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/workforce-compliance/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/reporting-data-insights/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/recruiting-onboarding/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/training-development/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |
| `/blog/category/organizational-change-management/` | `src/app/blog/category/[slug]/page.tsx:46` | literal prop | same as above |

## Broken Paths

None. Every `src` referenced by a hero (data-driven or literal) resolves to an
existing file under `public/images/`.

| Route | Referenced Path | Data Source | Notes |
|---|---|---|---|
| — | — | — | No broken paths found |

## Unable to Trace

These routes render no `Hero`/`HomepageHero`/`HrMriHero` at all, so the
HAS/MISSING/BROKEN classification does not apply. They are not defects — the
templates intentionally open with a plain `<Section>` + `<h1>`.

| Route | Reason |
|---|---|
| `/blog/what-is-aca-reporting/` | `BlogPostTemplate` renders no hero section |
| `/blog/hr-compliance-checklist-for-small-businesses/` | `BlogPostTemplate` renders no hero section |
| `/blog/open-enrollment-planning-checklist/` | `BlogPostTemplate` renders no hero section |
| `/privacy-policy/` | Page opens with `<Section>` + `<h1>`, no hero component |
| `/thank-you/` | Page opens with `<Section>` + `<h1>`, no hero component; intentionally excluded from sitemap (noindex) |

## Sitemap Cross-Check

`src/app/sitemap.ts` emits **105** URLs, not 50 — the brief's "50-route sitemap"
figure is stale.

| Group | Count | Source |
|---|---|---|
| `corePaths` | 31 | literal array in `sitemap.ts` |
| `hubPaths` | 6 | `serviceHubs` |
| `servicePaths` | 21 | `services` (22) minus the one hub-slug collision |
| `partnerPaths` | 10 | `partners` |
| `audiencePaths` | 14 | `audiences` |
| `locationPaths` | 5 | `locations` |
| `audienceServicePaths` | 3 | `audienceServicePages` |
| `blogCategoryPaths` | 12 | `blogCategories` |
| `blogPaths` | 3 | `publishedPosts` |
| **Total** | **105** | |

Every sitemap URL was traced to a Hero-rendering component or explicitly
accounted for in "Unable to Trace". Two reconciliation notes:

- **10 routes exist on disk but are absent from the sitemap.** Nine hand-written
  `who-we-help` subpages (`hr-teams/*` ×5, `payroll-teams/*` ×4, excluding
  `payroll-teams/system-audits` which is listed) plus `/thank-you/`. All nine
  `who-we-help` orphans are in the MISSING_IMAGE bucket. They render and are
  linkable, so they are counted here; `/thank-you/` is deliberately excluded
  from the sitemap.
- **`hr-technology-automation` exists as both a hub slug and a service slug.**
  `src/app/services/[slug]/page.tsx` gives the hub precedence, so the service
  entry never renders. The service entry in `services.ts:949` has no `heroImage`
  (removed in commit `610e2b4`), but that is dead data, not a missing image —
  `/services/hr-technology-automation/` renders the hub, which has a valid
  `heroImage`.

## Full Coverage Table

| Route | Status | Data Source | Image Path |
|---|---|---|---|
| `/` | HAS_IMAGE | `HomepageHero.tsx` `HERO_IMAGES` | 31 rotating images, all under `/images/heroes/`, all resolve |
| `/about/` | HAS_IMAGE | `src/app/about/page.tsx:78` | `/images/core/freedom-hr-solutions-founder-led-hr-advisory-session-about-hero.webp` |
| `/contact/` | HAS_IMAGE | `src/app/contact/page.tsx:75` | `/images/core/freedom-hr-solutions-initial-hr-consultation-meeting-contact-hero.webp` |
| `/faqs/` | HAS_IMAGE | `src/app/faqs/page.tsx:66` | `/images/core/freedom-hr-solutions-employer-faq-guidance-desk-hero.webp` |
| `/resources/` | HAS_IMAGE | `src/app/resources/page.tsx:78` | `/images/core/freedom-hr-solutions-employer-resource-library-table-hero.webp` |
| `/request-assessment/` | HAS_IMAGE | `HrMriHero.tsx` `HR_MRI_HERO_IMAGES` | 4 rotating images, all resolve |
| `/services/` | MISSING_IMAGE | `src/app/services/page.tsx` | — |
| `/who-we-help/` | MISSING_IMAGE | `src/app/who-we-help/page.tsx` | — |
| `/locations/` | MISSING_IMAGE | `src/app/locations/page.tsx` | — |
| `/partners/` | MISSING_IMAGE | `src/app/partners/page.tsx` | — |
| `/blog/` | MISSING_IMAGE | `src/app/blog/page.tsx` | — |
| `/privacy-policy/` | n/a | — | no hero component |
| `/thank-you/` | n/a | — | no hero component |
| `/services/hr-compliance/` | HAS_IMAGE | `serviceHubs.ts` `heroImage` | `/images/services/freedom-hr-solutions-hr-compliance-hub-hero.webp` |
| `/services/aca-reporting-compliance/` | HAS_IMAGE | `serviceHubs.ts` `heroImage` | `/images/services/freedom-hr-solutions-aca-reporting-compliance-hub-hero.webp` |
| `/services/payroll-benefits-hr-systems/` | HAS_IMAGE | `serviceHubs.ts` `heroImage` | `/images/services/freedom-hr-solutions-payroll-benefits-hr-systems-hub-hero.webp` |
| `/services/hr-technology-automation/` | HAS_IMAGE | `serviceHubs.ts` `heroImage` | `/images/services/freedom-hr-solutions-hr-technology-automation-hub-hero.webp` |
| `/services/support-service-continuity/` | HAS_IMAGE | `serviceHubs.ts` `heroImage` | `/images/services/freedom-hr-solutions-support-service-continuity-hub-hero.webp` |
| `/services/talent-workforce-development/` | HAS_IMAGE | `serviceHubs.ts` `heroImage` | `/images/services/freedom-hr-solutions-talent-workforce-development-hub-hero.webp` |
| `/services/hr-mri-risk-assessment/` | HAS_IMAGE | `ServicePageTemplate` → `HrMriHero` | 4 rotating images (special-cased, no `heroImage` field needed) |
| `/services/compliance-support/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-compliance-support-service-hero.webp` |
| `/services/employee-handbook-creation-management/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-employee-handbook-creation-management-service-hero.webp` |
| `/services/workforce-compliance-monitoring/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-workforce-compliance-monitoring-service-hero.webp` |
| `/services/aca-reporting-consultant/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-aca-reporting-consultant-service-hero.webp` |
| `/services/aca-compliance-review/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-aca-compliance-review-service-hero.webp` |
| `/services/applicable-large-employer-review/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-applicable-large-employer-review-service-hero.webp` |
| `/services/payroll-benefits-hr-management/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-payroll-benefits-hr-management-service-hero.webp` |
| `/services/benefits-administration-support/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-benefits-administration-support-service-hero.webp` |
| `/services/multi-state-payroll-support/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-multi-state-payroll-support-service-hero.webp` |
| `/services/system-setup-implementation/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-system-setup-implementation-service-hero.webp` |
| `/services/hris-implementation/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-hris-implementation-service-hero.webp` |
| `/services/streamlining-processes/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-streamlining-processes-service-hero.webp` |
| `/services/reporting-data-insights/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-reporting-data-insights-service-hero.webp` |
| `/services/system-audits-improvements/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-system-audits-improvements-service-hero.webp` |
| `/services/ongoing-technical-support/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-ongoing-technical-support-service-hero.webp` |
| `/services/technical-issue-resolution/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-technical-issue-resolution-service-hero.webp` |
| `/services/open-enrollment-setup/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-open-enrollment-setup-service-hero.webp` |
| `/services/recruiting-onboarding-solutions/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-recruiting-onboarding-solutions-service-hero.webp` |
| `/services/training-development-programs/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-training-development-programs-service-hero.webp` |
| `/services/employee-engagement-performance-management/` | HAS_IMAGE | `services.ts` `heroImage` | `/images/services/freedom-hr-solutions-employee-engagement-performance-management-service-hero.webp` |
| `/who-we-help/business-owners/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-business-owners-hr-payroll-compliance-support-editorial-image.webp` |
| `/who-we-help/hr-teams/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-hr-teams-project-support-system-implementation-editorial-image.webp` |
| `/who-we-help/payroll-teams/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-payroll-teams-workflow-troubleshooting-editorial-image.webp` |
| `/who-we-help/benefits-administrators/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-benefits-administrators-open-enrollment-aca-support-editorial-image.webp` |
| `/who-we-help/small-businesses/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-small-business-hr-payroll-benefits-compliance-support-editorial-image.webp` |
| `/who-we-help/growing-businesses/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-growing-business-hr-payroll-benefits-compliance-support-editorial-image.webp` |
| `/who-we-help/multi-state-employers/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-multi-state-employers-payroll-aca-compliance-support-editorial-image.webp` |
| `/who-we-help/companies-without-hr-departments/` | HAS_IMAGE | `audiences.ts` `image` | `/images/audiences/freedom-hr-solutions-companies-without-hr-complete-hr-support-editorial-image.webp` |
| `/who-we-help/healthcare-companies/` | HAS_IMAGE | `audiences.ts` `image` | `/images/industries/freedom-hr-solutions-healthcare-hr-payroll-benefits-compliance-support-editorial-image.webp` |
| `/who-we-help/construction-companies/` | HAS_IMAGE | `audiences.ts` `image` | `/images/industries/freedom-hr-solutions-construction-payroll-compliance-onboarding-hr-support-editorial-image.webp` |
| `/who-we-help/retail-businesses/` | HAS_IMAGE | `audiences.ts` `image` | `/images/industries/freedom-hr-solutions-retail-onboarding-payroll-benefits-hr-support-editorial-image.webp` |
| `/who-we-help/manufacturing-companies/` | HAS_IMAGE | `audiences.ts` `image` | `/images/industries/freedom-hr-solutions-manufacturing-compliance-payroll-training-workforce-support-editorial-image.webp` |
| `/who-we-help/education-organizations/` | HAS_IMAGE | `audiences.ts` `image` | `/images/industries/freedom-hr-solutions-education-hr-systems-payroll-benefits-compliance-support-editorial-image.webp` |
| `/who-we-help/professional-services/` | HAS_IMAGE | `audiences.ts` `image` | `/images/industries/freedom-hr-solutions-professional-services-hr-payroll-benefits-compliance-support-editorial-image.webp` |
| `/locations/las-vegas-nv/` | HAS_IMAGE | `locations.ts` `image` | `/images/locations/freedom-hr-solutions-las-vegas-nv-business-district-hero.webp` |
| `/locations/henderson-nv/` | HAS_IMAGE | `locations.ts` `image` | `/images/locations/freedom-hr-solutions-henderson-nv-business-location-hero.webp` |
| `/locations/north-las-vegas-nv/` | HAS_IMAGE | `locations.ts` `image` | `/images/locations/freedom-hr-solutions-north-las-vegas-nv-business-location-hero.webp` |
| `/locations/nevada/` | HAS_IMAGE | `locations.ts` `image` | `/images/locations/freedom-hr-solutions-nevada-business-location-hero.webp` |
| `/locations/nationwide-hr-consulting/` | HAS_IMAGE | `locations.ts` `image` | `/images/locations/freedom-hr-solutions-nationwide-hr-consulting-business-support-hero.webp` |
| `/partners/adp-consulting-support/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/isolved-consulting-support/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/bamboohr-consulting-support/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/hibob-consulting-support/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/customhcm-consulting-support/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/legalshield-benefits-support/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/haniel-consulting/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/pursuit-pathways/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/champion-group-insurance/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/partners/champion-insurance/` | MISSING_IMAGE | `partners.ts` (no field) | — |
| `/who-we-help/small-businesses/hr-compliance/` | MISSING_IMAGE | `audienceServicePages.ts` (no field) | — |
| `/who-we-help/small-businesses/payroll-benefits-support/` | MISSING_IMAGE | `audienceServicePages.ts` (no field) | — |
| `/who-we-help/small-businesses/employee-handbooks/` | MISSING_IMAGE | `audienceServicePages.ts` (no field) | — |
| `/who-we-help/small-businesses/hr-outsourcing/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/small-businesses/hr-technology-automation/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/small-businesses/hr-mri-risk-assessment/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/growing-businesses/hr-system-implementation/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/growing-businesses/aca-reporting-compliance/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/growing-businesses/payroll-benefits-hr-management/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/growing-businesses/process-automation/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/growing-businesses/system-audits/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/multi-state-employers/aca-reporting-compliance/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/multi-state-employers/payroll-compliance/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/multi-state-employers/employee-handbooks/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/multi-state-employers/hr-system-setup/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/multi-state-employers/workforce-compliance/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/benefits-administrators/open-enrollment-setup/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/benefits-administrators/benefits-administration-support/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/benefits-administrators/aca-reporting/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/benefits-administrators/legalshield-benefits-support/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/benefits-administrators/champion-insurance/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/payroll-teams/system-audits/` | MISSING_IMAGE | inline `<Hero>` in page file | — |
| `/who-we-help/payroll-teams/multi-state-payroll-support/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/payroll-teams/payroll-system-support/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/payroll-teams/reporting-data-insights/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/payroll-teams/technical-issue-resolution/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/hr-teams/open-enrollment-support/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/hr-teams/reporting-data-insights/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/hr-teams/system-implementation/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/hr-teams/technical-support/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/who-we-help/hr-teams/training-development/` | MISSING_IMAGE | inline `<Hero>` in page file | not in sitemap |
| `/blog/category/aca-reporting/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/hr-compliance/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/payroll-systems/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/benefits-administration/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/hr-technology/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/open-enrollment/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/employee-handbooks/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/workforce-compliance/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/reporting-data-insights/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/recruiting-onboarding/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/training-development/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/category/organizational-change-management/` | MISSING_IMAGE | `blog/category/[slug]/page.tsx` | — |
| `/blog/what-is-aca-reporting/` | n/a | `BlogPostTemplate` | no hero component |
| `/blog/hr-compliance-checklist-for-small-businesses/` | n/a | `BlogPostTemplate` | no hero component |
| `/blog/open-enrollment-planning-checklist/` | n/a | `BlogPostTemplate` | no hero component |

## Unused Hero Assets

`public/images/heroes/` holds 34 images and all 34 are referenced —
`HomepageHero` uses 31, `HrMriHero` uses 3 more, with no overlap and no orphans.

Across all of `public/images/` (145 files), 24 are referenced nowhere in `src/`.
Eleven are brand logos and favicons (wired up through config or unused
variants), which is outside this audit's scope. The other **13 are photographic
hero-style images sitting unused**, and they are the obvious supply for the 58
missing routes without generating new assets:

| Unreferenced image | Directory |
|---|---|
| `freedom-hr-solutions-benefits-workflow-readiness-table-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-business-owner-hr-relief-consultation-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-hr-team-capacity-strategy-session-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-multi-state-workforce-coordination-table-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-payroll-workflow-troubleshooting-table-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-scaling-hr-operations-strategy-table-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-small-business-hr-foundation-review-hero.webp` | `/images/audiences/` |
| `freedom-hr-solutions-aca-reporting-readiness-review-hero.webp` | `/images/services/` |
| `freedom-hr-solutions-connected-hr-workflow-strategy-session-hero.webp` | `/images/services/` |
| `freedom-hr-solutions-employee-lifecycle-development-workshop-hero.webp` | `/images/services/` |
| `freedom-hr-solutions-hr-compliance-risk-review-table-hero.webp` | `/images/services/` |
| `freedom-hr-solutions-hr-systems-support-operations-table-hero.webp` | `/images/services/` |
| `freedom-hr-solutions-payroll-benefits-system-review-table-hero.webp` | `/images/services/` |

(`/images/services/freedom-hr-solutions-system-audits-improvements-service.webp`
is also unreferenced but is a section image, not a hero variant.)

Note that several of these filenames also exist as separate copies under
`/images/heroes/` where they *are* referenced by `HomepageHero`. The duplicates
in `/images/audiences/` and `/images/services/` are the unused ones.
