# Development Roadmap (v0.4)

Plan horizon: a **12-week MVP**, then growth phases. Weeks are counted from approval of this plan. The critical path is **producing the flower library**.

## Phase 0: Foundations (week 1)
- Brand **MyDigiBouquet**, domain **mydigibouquet.com**: confirm ownership and point DNS to Vercel (D1). Create the git repository, Vercel, Neon, R2 and Resend accounts.
- Scaffold Next.js with TypeScript, Tailwind, ESLint/Prettier, Vitest, Playwright and CI.
- **Style test (AI-01):** produce 3 flowers, 1 greenery and 1 bouquet style in the target natural look, using 2 candidate sources (AI model and stock). The Designer picks the look and source. **This locks the visual style for the whole library.**
- Design direction: logo, type, colour, card art direction (original identity).
- Library manifest schema and slot-template format agreed between the Designer, the AI Engineer and Full-Stack.

## Phase 1: Library and core flow (weeks 2–7)
- **Asset production** in 3 batches:
  - weeks 2–3: 8 flowers, 3 greenery, 3 styles, 4 cards;
  - weeks 4–5: 8 more flowers, 3 greenery, 3 styles, 4 cards;
  - weeks 6–7: the last 8 flowers, 2 greenery, 2 styles, 4 cards (totals: 24 / 8 / 8 / 12).
- Composer: slot templates, Shuffle, browser canvas and server rendering.
- 5-step create flow (Flowers → Greenery → Bouquet → Card → Send) with live preview, colour and meaning filters, and draft autosave. It is built on placeholder assets first, then swapped for real ones.
- Bouquet persistence, share link, QR code, recipient envelope reveal.
- **Milestone M1 (end of week 5):** a full create-and-send flow on mobile with batches 1–2 (16 flowers).
- **Milestone M1b (end of week 7):** the full library is live.

## Phase 2: Gifting features (weeks 5–8)
- Auth (magic link and Google), account history.
- Photo and voice attachments, PIN, scheduled send, read receipt, recipient reaction.
- Abuse control: rate limits, Turnstile, message filter, upload scanning, report-a-link.
- **Milestone M2 (end of week 8):** all MVP gifting features in staging.

## Phase 3: Growth and funding (weeks 8–11)
- Marketing pages, "Free & how we keep it free", FAQ, legal pages.
- 24 flower pages, 10 occasion pages (one per card occasion), a gallery of example bouquets, a blog shell.
- Metadata and JSON-LD, sitemap and robots, Open Graph images from the composer.
- Ads: AdSense application, `<AdSlot>`, certified CMP, `ads.txt`. Tip jar via Stripe Payment Links.
- PWA: manifest, service worker, precached library, install prompt.
- **Milestone M3 (end of week 11):** marketing site, ads, donations and PWA done.

## Phase 4: Hardening and launch (weeks 11–12)
- Regression across 3 viewports and 4 browsers. Accessibility audit. Lighthouse budgets. Composer visual snapshots.
- Security review: CSP (including ad and CMP domains), rate limits, signed URLs.
- Closed beta with about 50 users, then **public launch**. Aim for at least 3 weeks before a seasonal peak.

## Post-MVP
| Phase | Theme | Items |
|---|---|---|
| 5 | Library growth | Seasonal flower drops, more colours, more card designs (each a one-time asset batch) |
| 6 | Control | Optional free-drag arrangement on top of the templates |
| 7 | Reach | Localisation, hreflang, regional flowers |
| 8 | Optional AI | Per-user photo render of the finished bouquet. Owner decision; adds running cost |

## Effort estimate (MVP)
| Role | Person-weeks | Notes |
|---|---|---|
| Senior Full-Stack Developer | 8 | Composer instead of Konva editor; no AI pipeline |
| AI Image Engineer (asset production) | 5 | 24 flowers × 3 angles, 8 greenery, style layers; 3 batches |
| UI/UX Designer | 8 | Art direction, retouching about 100 assets, 8 styles, 12 cards, flows |
| QA Automation Engineer | 4 | |
| Technical SEO Specialist | 3.5 | 24 flower pages and 10 occasion pages |
| Market Researcher | 1 | |
| PM / CTO coordination | ~3 (part-time) | |
| **Total** | **≈ 32.5 person-weeks** | Up from 28 for the larger library; 12 calendar weeks |

Contingency: add **20%** (about 2.5 weeks), mostly for asset consistency and retouching. **Owner decision (2026-12-08): launch at week 12 with the full library.** No early partial launch.

## Cost estimate (*assumptions; verify with vendors*)
| Item | Cost |
|---|---|
| Asset library (generation credits and/or stock licences) | One-time, an estimated **several hundred dollars** (about 1.5× the smaller set), plus design time |
| Vercel Pro, Neon, R2, Upstash, Resend, Sentry, PostHog (low tiers) | ≈ $50–150 a month |
| AdSense, CMP | Revenue share; CMP free tier at low traffic (verify) |
| Stripe Payment Links | Per-transaction fee on donations only |
| Domain, email | ≈ $5 a month |
| **Per-user AI** | **$0**: not in the MVP |
