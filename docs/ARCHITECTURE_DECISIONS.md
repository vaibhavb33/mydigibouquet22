# Architecture Decisions (ADR log)

Format: context → decision → consequences. Status values: Proposed, Accepted, Superseded. All ADRs below were **accepted by the owner on 2026-12-08** (plan v0.4).

---

## ADR-001 Web framework: Next.js (App Router) + TypeScript — *Accepted 2026-12-08*
**Context:** The product is SEO-first and also needs a rich client-side editor and a PWA. We have a moderate budget and one full-stack developer.
**Decision:** Next.js 16 (16.5, current stable at scaffold time) App Router with React 19 Server Components and Turbopack.
- Marketing and SEO pages are static or ISR.
- The editor is a client component.
- Tailwind CSS sits on design tokens.
- Validation uses zod.

**Consequences:** We get server rendering for SEO and one codebase and language for front end and API. The cost is some lock-in to Vercel conventions.

## ADR-002 Hosting and infrastructure — *Accepted 2026-12-08*
- **App:** Vercel (Pro once we have traffic).
- **Database:** Postgres on Neon, accessed through Drizzle ORM.
- **Object storage:** Cloudflare R2, for the flower library, composed previews and uploads. It charges no egress fees, and assets are served through a CDN.
- **Jobs:** Upstash QStash, for scheduled sends and clean-up of expired bouquets.
- **Rate limiting and cache:** Upstash Redis.
- **Email:** Resend.
- **Errors:** Sentry. **Product analytics:** PostHog (EU region, consent-gated).

**Consequences:** All of these are managed services with free tiers, which suits the budget. We accept vendor dependency.

## ADR-003 Select-and-compose bouquet model — *Accepted 2026-12-08* (v0.3; replaces the hybrid editor)
**Context:** The owner wants a limited library and select-only building, with no generation per user.

**Decision:** A bouquet is stored as JSON. It holds:
- `flowers: [{id, variant, count}]`, plus `greenery`, `style` and `card: {design, to, message, from}`;
- a `seed` for Shuffle.

A deterministic **composer** turns that JSON into an image:
- Each bouquet style has a **slot template**: about 12 slots, each with x/y, scale, rotation, depth layer and a preferred angle.
- Flowers fill the slots in an order set by the seed. Greenery and the back wrap layer sit behind them; the front wrap and ribbon sit on top.
- In the browser it renders on a plain `<canvas>` (no editor library needed). On the server, `@napi-rs/canvas` produces the same image for Open Graph and email previews, cached in R2 by a hash of the JSON.
- The library is defined in a typed manifest (`src/lib/library/manifest.ts`) listing IDs, names, colours, meanings, image paths and slot hints.

**Consequences:**
- Zero running AI cost, instant previews, offline-capable, and identical output on every device.
- Users cannot hand-place stems; adding free drag later is additive, since the JSON gains x/y overrides.

## ADR-004 One-time production of the asset library — *Accepted 2026-12-08* (v0.3; replaces the per-user generation pipeline)
**Decision:** The library (24 flowers × 3 angles and some colour variants, 8 greenery, 8 bouquet styles with front and back layers, 12 card designs) is **produced once, in-house, as original work**.

**Source**, in priority order:
1. Generate with a commercial-use image model (FLUX via fal.ai or Replicate, or Adobe Firefly). Confirm each provider's commercial terms before use.
2. Licensed stock photo cut-outs, with the licence stored per asset.
3. A commissioned illustrator or photographer for gaps.

**Process:** generate on a plain background with one shared lighting and grading prompt → remove the background → hand-retouch edges and colour-match → Designer approval → export WebP and AVIF at 512px and 1024px → add to the manifest.

**Not allowed:** downloading, tracing or "re-generating from" another site's images, including digitalbouquet.org. Every asset has a provenance record in `docs/design/licences/ASSET_REGISTER.md`.

**Consequences:**
- A one-time cost, an estimated few hundred dollars of generation and stock plus design time, instead of an ongoing per-render cost.
- Visual consistency across assets is the main quality risk.

## ADR-005 Auth — *Accepted 2026-12-08*
**Decision:** Auth.js (NextAuth v5) with email magic link and Google, with sessions stored in Postgres. Creating and sending a free bouquet needs **no account**: drafts live in local storage and a device token. Signing in is needed only to keep history, or to use scheduled send and read receipts.

## ADR-006 Monetisation: free platform, ads and donations — *Accepted 2026-12-08* (replaces the freemium draft, 2026-12-08)
**Context:** The owner decided the platform is free, funded by ads and donations.
**Decision:**
- **No payments in our app, no credit ledger, no paywall states.**
- **Ads:** Google AdSense through one `<AdSlot>` component with a reserved height, allowed only on the surfaces listed in PRD §4.2. The ad script loads after consent and after `load`, using `next/script` with `strategy="lazyOnload"`.
- **Consent:** a Google-certified CMP that implements IAB TCF v2.2 and Google Consent Mode v2, which also gates PostHog.
- **Donations:** Stripe Payment Links (hosted), with an optional Stripe webhook later to mark "Supporter" accounts.
- **Abuse control:** rate limits per device token plus IP on send and upload, and Cloudflare Turnstile on send.
- `ads.txt` is served from `public/ads.txt`.

**Consequences:** Removes about 2 weeks of billing work and the legal complexity of refunds. Revenue is uncertain and seasonal, but with no per-user AI cost the running cost is low. Ads add third-party script weight; we protect Core Web Vitals by ad placement rules and lazy loading.

## ADR-007 Sharing and privacy — *Accepted 2026-12-08*
- **Share URL:** `/b/{id}`, where `id` is a 22+ character random ID. Optional PIN, stored hashed.
- Shared pages carry `noindex` and an Open Graph image showing the envelope, not private content.
- Guest bouquets and uploads are kept 90 days; signed-in ones 12 months (renewable), then deleted.
- Senders can delete a bouquet at any time.

## ADR-008 PWA — *Accepted 2026-12-08*
**Decision:** Serwist (the successor to next-pwa) for the service worker, plus a web app manifest. Offline support covers the create flow and the whole flower library (about 5–7 MB, precached in the background after first visit); sending needs a network connection. Install prompts appear on the create flow only.

## ADR-009 SEO architecture — *Accepted 2026-12-08*
- **Canonical host:** `https://mydigibouquet.com` (apex). `www` redirects to apex with a 308.
- **Indexable routes:** `/`, `/create`, `/flowers/{flower}`, `/occasions/{occasion}`, `/gallery` and `/gallery/{slug}` (example bouquets built from our library), `/free` (how we keep it free), `/faq`, `/blog/{slug}`.
- Metadata comes from `src/seo` builders.
- **JSON-LD:** Organization, WebSite, FAQPage, BreadcrumbList, and no Product/Offer markup (nothing is sold).
- `sitemap.ts` and `robots.ts` are generated.
- Open Graph images are produced with `next/og`.
- **Targets:** LCP under 2.5s and INP under 200ms on mobile for marketing pages.

## ADR-010 Testing — *Accepted 2026-12-08*
- Vitest for unit tests and Playwright for end-to-end tests across 3 viewports.
- axe-core for accessibility and Lighthouse CI on pull requests.
- Visual regression snapshots of the composer for every bouquet style, plus a manifest check that every asset file exists and has a provenance record.
