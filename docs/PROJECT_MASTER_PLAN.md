# MyDigiBouquet: Project Master Plan

**Company:** DigitalBouquet · **Product:** MyDigiBouquet · **Domain:** mydigibouquet.com
**Prepared by:** CTO / Project Manager · **Date:** 2026-12-08 · **Version:** 0.4 · **Status:** **Approved by owner 2026-12-08.** Week 1 in progress.

## 1. Objective
Build a **free**, SEO-first, mobile-first PWA where people build a bouquet in five choices (flowers, greenery, bouquet style, card, send) from a fixed, limited library of **natural-looking, original images**, then send it as a digital gift. It is funded by ads on non-gift pages and by voluntary donations.

## 2. Where we stand
- **Existing system:** none. This is a greenfield build ([audit](EXISTING_SYSTEM_AUDIT.md)).
- **Reference:** digitalbouquet.org uses the same kind of step-by-step flow, with 15 illustrated flowers, and paywalls extras at $2.99 per share.
- We match the **flow pattern**: select flowers, greenery, shape, card, then share. That pattern is a common product idea, not anyone's property. **We do not use its images, text or visual design.**

## 3. Differentiators
1. **Natural photographic look** instead of illustrations, from a library we own.
2. **Free extras:** photos, voice notes and PIN lock, where the reference charges.
3. **Richer gifting:** scheduled send, read receipt, recipient reaction and a "create your own" loop.
4. **No ads on the gift**, ever.
5. **Useful SEO pages:** one per flower (meaning, colours, occasions), occasion guides, and a gallery of example bouquets.

## 4. Recommended architecture (detail in [ADRs](ARCHITECTURE_DECISIONS.md))
```
Browser / PWA (Next.js client: 5-step flow, <canvas> composer, precached library)
        │
mydigibouquet.com on Vercel ── SSG/ISR marketing + SEO pages (src/seo, content/) + <AdSlot> after consent
        │                     Route handlers / server actions (zod-validated)
        ├── Library manifest + slot templates (static, versioned in repo; images on R2/CDN)
        ├── Server composer (@napi-rs/canvas) → OG / email preview images, cached in R2
        ├── Postgres (Neon, Drizzle): users, bouquets (JSON), shares, reactions
        ├── R2: uploads (photos, voice), composed previews
        ├── QStash: scheduled sends, expiry clean-up · Upstash Redis: rate limits
        ├── Auth.js (magic link, Google) · Resend email
        ├── Stripe Payment Links (donations) · AdSense + certified CMP
        └── Sentry · PostHog (consented)
```
**There is no AI at runtime.** AI is used only once, in-house, to help produce the image library.

## 5. Main technical risks
| # | Risk | Impact | Likelihood | Mitigation |
|---|---|---|---|---|
| R1 | Brand: "Digibouquet" is the reference site's product term (domain ownership confirmed 2026-12-08) | Medium | Medium | Trademark search (PM-04); distinct visual identity |
| R2 | **Copyright:** using images or design taken from another site | High | Low (policy forbids it) | Original or licensed assets only, a provenance register per asset, and a QA check that every file has a record |
| R3 | **The library looks inconsistent** (lighting, scale, edges), so composed bouquets look fake | High | Medium | Style test first (AI-01), one lighting and grading spec, hand retouching, Designer sign-off per batch |
| R4 | Template arrangements look repetitive | Medium | Medium | 8 styles × seeded Shuffle × 3 angles per flower; add slot templates post-MVP |
| R5 | Ad revenue is low until search traffic grows | Medium | High | SEO-first content, tip jar from day one; running cost is low with no AI |
| R6 | Ads hurt Core Web Vitals | Medium | Medium | Reserved slots, lazy load after consent, at most 2 per page, QA-05 |
| R7 | Library weight slows first load on mobile | Medium | Medium | Thumbnails first, WebP and AVIF, load full-size only for selected stems, service-worker precache |
| R8 | Abuse on free public links | Medium | Medium | Message filter, upload scanning, rate limits, report-a-link |
| R9 | Seasonal timing | Medium | Medium | Beta 3 or more weeks before a peak |

## 6. Development estimates
- **MVP: 12 calendar weeks**, about **32.5 person-weeks** (library: 24 flowers, 8 greenery, 8 bouquet styles, 12 cards), plus 20% contingency. **Owner decision: full set at launch, week 12.** See the [roadmap](DEVELOPMENT_ROADMAP.md).
- Milestones:
  - **M1** week 5: full flow with 16 flowers; **M1b** week 7: full library.
  - **M2** week 8: gifting features.
  - **M3** week 11: SEO, ads, donations, PWA.
  - **Launch** week 12.
- **Costs:** the asset library is one-time (an estimated several hundred dollars plus design time). Running costs are about $50–150 a month. **No per-user AI cost.**

## 7. Missing dependencies
DNS for mydigibouquet.com (domain confirmed), trademark check, **the asset library (critical path)**, an image-generation or stock account for one-time asset production, AdSense account, certified CMP, Stripe account (donations), hosting accounts, legal docs, git repository.

## 8. MVP implementation plan
1. **Week 1:** foundations, style test, brand, library spec.
2. **Weeks 2–7:** asset production in 3 batches, composer, 5-step flow, share and reveal.
3. **Weeks 5–8:** accounts, attachments, PIN, scheduled send, reactions, abuse control.
4. **Weeks 8–11:** landing pages, gallery, ads plus CMP, tip jar, PWA.
5. **Weeks 11–12:** QA, security, beta, launch.

## 9. Governance
See [TEAM_RESPONSIBILITIES](TEAM_RESPONSIBILITIES.md), [TASK_TRACKER](TASK_TRACKER.md) and [CHANGELOG](CHANGELOG.md).

## 10. Decisions needed from the owner
1. ~~Confirm you own mydigibouquet.com~~ **Done 2026-12-08.**
2. Library size set to **24 flowers, 8 greenery, 8 bouquet styles, 12 cards** (owner decision v0.4). **Decided: launch at week 12 with the full set.**
3. Approve the asset source after the week-1 style test: AI-generated once, stock, or commissioned.
4. Target launch date.
5. Approve the architecture (ADRs v0.4).
