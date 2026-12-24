# Editorial publication workflow

## Owner takedown (December 22, 2026)

The owner directed on December 22, 2026 that five peptide-guide articles be unpublished for LegitScript Healthcare Certification and after a Google Ads "Unapproved substances" disapproval whose destination named retatrutide: the combined BPC-157 and TB-500 ("stack") guide, ipamorelin and CJC-1295, NAD+, GHK-Cu and retatrutide. They are `status: "draft"` in `src/peptide-guide-articles.mjs`, their addresses redirect, and the combined-use peptide page was removed so BPC-157 and TB-500 appear only as separate single-ingredient prescriptions. The scheduled blog run must not republish these five, write about combinations or blends, or add an article about a medication Apex does not prescribe, an unapproved drug, or a peptide that is not eligible for compounding, unless the owner directs it. `tests/static-site.test.mjs` fails the build if any of these names returns to a public page. The same release added the HIPAA Notice of Privacy Practices at `/notice-of-privacy-practices/`, the legal name Apex Wellness PC in the footer, Privacy Policy and schema, and the footer line that care is in person in Indiana only.

## Medication claim guard (December 24, 2026)

Owner direction, December 24, 2026: keep GLP-1 and other medication copy inside what the FDA and LegitScript allow. `tests/medication-claims.test.mjs` now reads every deployable page after the build and fails the suite when a page:

- presents a compounded product as a generic of, the same as, or an alternative to a brand GLP-1 drug, or compares active ingredients with an approved drug;
- describes a compounded drug as FDA-approved;
- names retatrutide or a semaglutide salt form (semaglutide sodium or acetate);
- promises pounds lost, guaranteed results, typical results or a clinically proven outcome.

The rules rest on the FDA page "FDA's Concerns with Unapproved GLP-1 Drugs Used for Weight Loss" (content current as of December 18, 2026) and LegitScript's June 19, 2026 article on weight loss and longevity clinic certification. Both were read December 24, 2026. The December 24 audit of the 78 built pages found no violation, no GLP-1 brand name and no dose on any live page.

What the guard cannot check: images (before-and-after photos), ad copy, social posts, and whether a true-sounding sourcing statement matches what the pharmacy actually supplies. Site copy makes no pharmacy or sourcing claim for GLP-1 medication, and it should stay that way until the clinical lead confirms the formulary in writing.

If a truthful sentence trips a rule, reword the sentence. Do not loosen a pattern without the owner.

## Current direction (December 6, 2026)

The owner directed on December 6, 2026 that the blog resume at three articles a week and that posts be auto-approved. This standing approval covers every routine article, including articles with clinical content, so no per-version owner sign-off is needed before release. It does not relax the content rules: no doses, no named or invented reviewer, no prices beyond the published $49 first-visit offer and "Call for pricing", sources cited and rechecked, and every public-identity exclusion in `AGENTS.md`. A scheduled task publishes on Monday, Wednesday and Friday, one article per run, and replaces the daily 9 a.m. check described below, which was not running.

Internal links are built automatically. Each service page lists up to three newer articles whose `relatedService` points at it, and every article ends with up to three related articles chosen by service page, topic and category. Launch-era articles set `featureInRelated: false` so they stay in the archive without being featured. Articles should also link in the body to the service page and one or two earlier articles where it reads naturally.

The owner also directed on December 6 that Instagram and TikTok posts be scheduled for automatic publishing rather than left as Buffer drafts, which never publish. Facebook goes through Wajeeh by email while the Facebook Page is disconnected from Buffer. The rest of this document is the earlier workflow, kept for its history; where it conflicts with this section, this section applies.

Effective September 15, 2026. Target: exactly three verified live website articles in each America/Chicago Monday-Sunday week, on three distinct varied dates rather than a fixed weekday pattern. The workflow checks daily at 9:00 a.m. and records the selected dates before release. The owner granted standing website-blog approval for this cadence. This supersedes the earlier weekly Wednesday and every-two-days plans; older calendars remain topic backlogs, not publication receipts. Medical authorization remains version-specific.

## Explicit draft gate

The GLP-1 expectations/side-effects and weight-loss plateau articles remain `status: "draft"` only as scheduling holds. Their existing date fields are planning metadata, not a scheduler. The build excludes drafts regardless of date. No currently live article has been removed.

Before release, record the standing owner authorization and version-specific medical authorization. Do not request separate owner approval for each routine website article. Store the approval basis and exact version in the private publishing ledger outside the public checkout. Recheck sources, clinical claims, launch facts, links, and image rights. Never manufacture a reviewer identity, credential, quote, review date, or approval.

Owner direction on September 15 marks only these two exact current objects as **OWNER_CONFIRMED_CLINICALLY_AUTHORIZED**: GLP-1 SHA-256 `03dc1cbd0dcc7605e6446c03ffbff7f3a987d9ed5f92f8172550c60733f4a2e2` and plateau SHA-256 `6a6e84bce48dbcfb877071078902b9b943085912010d19ca6057929077c1bac9`, from source commit `c93dfd8075cfc778c8b3af6ec9a50d417d936241`. No named reviewer was supplied, so do not publish a named “medically reviewed by” attribution. Any substantive copy or source change reopens authorization. Planned releases are GLP-1 no earlier than September 17 and plateau no earlier than September 19, one per selected date.

Then set the article to a non-draft publication status and replace planning dates with the actual publication and meaningful modification dates. Build and test, publish through the existing GitHub-to-Cloudflare flow, and verify the production article, blog listing, feed, canonical, and sitemap. Only then distribute a link on social platforms. An elapsed target time must never authorize release.

## Recurring work and review files

The local review queue is `D:\ApexWellness\branding\social\review`. The dated draft packs, editorial calendar, and publication ledger there are operational records, not public website assets. Facebook and Instagram require explicit owner review and approval of the final caption and final media before native scheduling or posting. LinkedIn review/scheduling follows the current owner's instructions and applicable action-time confirmations.

The existing scheduled workflow checks daily at 9 a.m., retains M/W/F social work and Friday social packs, and maintains a rolling seven-complete-article website buffer. A brief is not a complete article. On the first run of each week, it counts any owner-directed immediate publication, chooses the remaining distinct dates from dates still available, varies the pattern from the prior week when alternatives exist, avoids consecutive dates when practical, and records the plan in the private publishing ledger. On a selected date, release at most one eligible article. If medical review is pending, select a genuinely nonmedical, useful article that passes checks or report the specific blocker. Do not relabel clinical claims to bypass review, catch up in a burst, or backdate. Replan only into future dates in the same week. A post is recorded as SCHEDULED only after platform confirmation; PUBLISHED requires a verified live permalink and successful release checks. A configured local run is not a publication receipt.

Keep site architecture, existing content, analytics/privacy settings, hosting, credentials, and public contact information unchanged unless an authorized editorial release requires a scoped change.
