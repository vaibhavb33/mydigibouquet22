# Task Tracker (v0.4)

**Statuses:** Backlog · Ready · In Progress · In Review · QA · Approved · Done · Blocked
**Rules:** one owner per task. The file scope lists every path the task may touch. No two In Progress or In Review tasks may have overlapping scopes (see TEAM_RESPONSIBILITIES §3).

**Current state: week 1 started 2026-12-08. Decided: full library (24 / 8 / 8 / 12), launch at week 12. Plan approved 2026-12-08. Domain confirmed. Waiting on owner: PM-04 (trademark check), accounts for FS-03 (Vercel, Neon, R2, Resend, GitHub) and AI-01 (image tool or stock licence).**

## Phase 0: Foundations (week 1)
| ID | Task | Owner | File scope | Depends on | Status |
|---|---|---|---|---|---|
| PM-01 | Approve the master plan v0.4 and the ADRs | Owner / CTO | `docs/*` | — | **Done** (approved 2026-12-08) |
| PM-02 | Confirm ownership of mydigibouquet.com | Owner | — | — | **Done**: owner confirmed 2026-12-08 (GoDaddy, registered 2026-10-31, renews by 2027-10-31) |
| PM-04 | Trademark check on "MyDigiBouquet" (the reference site uses "Digibouquet") before logo work | Owner (or lawyer) | — | — | **Waiting on owner** |
| FS-01 | Repository, branch protection, CODEOWNERS | Full-Stack | `.github/**`, `CODEOWNERS` | PM-01 | **In Progress**: pushed to github.com/vaibhavb33/mydigibouquet22 (public) on 2026-12-08. Left: branch protection on `main`, and real GitHub handles in CODEOWNERS |
| FS-02 | Scaffold Next.js, TypeScript, Tailwind, lint, CI | Full-Stack | root config, `src/app/layout.tsx`, `src/app/page.tsx` | FS-01 | **In Review**: Next.js 16.5, TypeScript, Tailwind 4, ESLint; lint, typecheck and build pass. CI waits for GitHub |
| FS-03 | Provision Vercel, Neon, R2, Resend; add `.env.example`; DNS for mydigibouquet.com | Full-Stack | `.env.example`, `db/**`, `docs/ops/**` | FS-01, PM-02 | **In Progress**: `.env.example` and the DNS guide are ready; accounts wait on owner |
| QA-01 | Test harness: Vitest, Playwright (3 viewports), axe, Lighthouse CI | QA | `tests/**`, `e2e/**`, test configs | FS-02 | Backlog |
| AI-01 | Style test: rose, sunflower, baby's breath, eucalyptus and round-kraft style from **3 tracks** (Adobe Firefly, FLUX via fal.ai, stock photos); weighted scoring per `docs/ai/STYLE_TEST_PLAN.md` | AI Engineer | `docs/ai/**`, `prompts/**` | Accounts: Adobe (Firefly + Stock), fal.ai or Replicate | **Blocked**: plan ready, waiting on owner accounts |
| UX-01 | Brand direction, logo, design tokens; pick the library look from AI-01 | UI/UX | `docs/design/**`, `src/styles/**`, `public/brand/**` | AI-01, PM-04 | Backlog |
| UX-00 | Library manifest schema and slot-template format (spec only) | UI/UX | `docs/design/library-spec.md` | — | **In Review**: draft v1 needs AI Engineer and Full-Stack agreement |
| R-01 | Ad RPM, donation-rate and keyword benchmark | Market Researcher | `docs/research/**` | — | Ready |
| SEO-01 | Information architecture, URL map, title and description templates | SEO | `docs/seo/**` | R-01 | Backlog |

## Phase 1: Library and core flow (weeks 2–7)
| ID | Task | Owner | File scope | Depends on | Status |
|---|---|---|---|---|---|
| AI-02 | Asset batch 1 (weeks 2–3): 8 flowers × 3 angles, 3 greenery (generation, background removal, provenance records) | AI Engineer | `assets-src/batch1/**`, `docs/design/licences/**` | UX-01 | Backlog |
| UX-03 | Retouch, colour-match and approve batch 1; export to the library | UI/UX | `public/brand/library/**` | AI-02 | Backlog |
| UX-04 | Bouquet style layers (8) and card designs (12) | UI/UX | `public/brand/styles/**`, `public/brand/cards/**` | UX-01 | Backlog |
| AI-03 | Asset batch 2 (weeks 4–5): 8 more flowers, 3 greenery, colour variants | AI Engineer | `assets-src/batch2/**`, `docs/design/licences/**` | AI-02 (licence register is shared, so it runs after AI-02) | Backlog |
| AI-04 | Asset batch 3 (weeks 6–7): last 8 flowers, 2 greenery, colour variants | AI Engineer | `assets-src/batch3/**`, `docs/design/licences/**` | AI-03 (shared licence register) | Backlog |
| UX-05 | Retouch and approve batch 2 | UI/UX | `public/brand/library/**` | AI-03, UX-03 | Backlog |
| UX-06 | Retouch and approve batch 3 | UI/UX | `public/brand/library/**` | AI-04, UX-05 | Backlog |
| UX-02 | Create flow and recipient reveal spec (all states, 360 / 768 / 1280) | UI/UX | `docs/design/flows/**` | UX-01 | Backlog |
| FS-04 | Bouquet data model and API | Full-Stack | `src/server/bouquet/**`, `db/**` | FS-03 | Backlog |
| FS-05 | Library manifest and composer (slot templates, Shuffle, browser and server render) | Full-Stack | `src/lib/library/**`, `src/lib/composer/**` | UX-00, FS-02 | Backlog |
| FS-06 | 5-step create flow with live preview and draft autosave | Full-Stack | `src/app/create/**`, `src/components/create/**` | FS-05, UX-02 | Backlog |
| FS-07 | Share link, QR code, recipient envelope reveal | Full-Stack | `src/app/b/**`, `src/server/share/**` | FS-04 | Backlog |
| QA-02 | End-to-end create-and-send flow; composer visual snapshots for every style | QA | `e2e/create/**`, `tests/composer/**` | FS-06, FS-07 | Backlog |

## Phase 2: Gifting features (weeks 5–8)
| ID | Task | Owner | File scope | Depends on | Status |
|---|---|---|---|---|---|
| FS-09 | Auth.js (magic link and Google), account history | Full-Stack | `src/server/auth/**`, `src/app/account/**` | FS-04 | Backlog |
| FS-11 | Attachments, PIN, scheduled send, read receipt, reactions | Full-Stack | `src/server/share/**`, `src/app/b/**` | FS-07, FS-09 | Backlog |
| FS-15 | Abuse control: rate limits, Turnstile, message filter, upload scan, report-a-link | Full-Stack | `src/server/guards/**`, `src/app/api/report/**` | FS-07 | Backlog |
| QA-03 | End-to-end gifting features and abuse limits | QA | `e2e/gifting/**` | FS-11, FS-15 | Backlog |

## Phases 3–4: Growth, funding, launch (weeks 8–12)
| ID | Task | Owner | File scope | Depends on | Status |
|---|---|---|---|---|---|
| SEO-02 | Metadata and JSON-LD builders, sitemap, robots | SEO | `src/seo/**`, `src/app/sitemap.ts`, `src/app/robots.ts` | FS-02 | Backlog |
| SEO-03 | Flower (24) and occasion (10) page content | SEO | `content/**` | SEO-01, R-01 | Backlog |
| FS-12 | Marketing, landing and gallery routes, wiring SEO helpers | Full-Stack | `src/app/(marketing)/**` | SEO-02, UX-01 | Backlog |
| FS-10 | Tip jar (Stripe Payment Links) and the "Free & how we keep it free" page | Full-Stack | `src/app/(marketing)/free/**`, `src/components/support/**` | FS-12 (shares a folder, so it runs after) | Backlog |
| FS-14 | `<AdSlot>`, AdSense, certified CMP, `ads.txt` | Full-Stack | `src/components/ads/**`, `src/lib/consent/**`, `public/ads.txt` | FS-12, D9 | Backlog |
| FS-13 | PWA: manifest, Serwist, precached library | Full-Stack | `src/app/manifest.ts`, `src/sw.ts`, `next.config.*` | FS-06 | Backlog |
| QA-05 | Ads checks: none on create or recipient pages, CLS under 0.1, consent refusal path | QA | `e2e/ads/**` | FS-14 | Backlog |
| QA-04 | Regression, accessibility audit, performance budgets, security checks | QA | `tests/**`, `e2e/**`, `docs/qa/**` | all | Backlog |
| PM-03 | Beta (50 users) and launch checklist | PM | `docs/**` | QA-04 | Backlog |

`assets-src/**` holds raw sources, is owned by the AI Engineer, and is not deployed. `docs/design/licences/**` is written by the AI Engineer during AI-02, AI-03 and AI-04 only; the Designer owns it otherwise.
