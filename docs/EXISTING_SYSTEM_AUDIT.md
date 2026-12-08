# Existing System Audit

**Date:** 2026-12-08 · **Author:** CTO / PM · **Status:** Complete. Awaiting approval.

## 1. Summary

**There is no existing MyDigiBouquet system.** We searched for a repository on this machine and found none, and the owner confirmed this is a new build. So the internal audit below is short: nothing to delete, migrate or preserve.

Most of this audit therefore covers the **reference product**, digitalbouquet.org. We studied it to understand the market baseline and to find gaps we can beat. We must **not** copy its code, copy text, flower art or brand.

## 2. Internal system audit

| Area | Finding |
|---|---|
| Source code | None |
| Framework and dependencies | None installed |
| Website structure | None |
| Existing features | None |
| Flower images and assets | **None. This is a critical gap** (see §5) |
| Database | None |
| APIs and integrations | None. No accounts yet with an AI provider, payment provider, email or storage |
| SEO | None. No domain, Search Console or analytics |
| Mobile responsiveness | N/A |
| Performance and security | N/A. No secrets exist yet, so there is nothing to rotate |
| Deployment configuration | None. No hosting, CI or domain |
| Version control | No git repository yet. Initialise one before any code task starts |

**Rule from the brief: "Don't delete working functionality."** Nothing exists, so this rule is satisfied trivially. From the first commit on, it applies to everything we ship.

## 3. Reference product: digitalbouquet.org

The pages were read on 2026-12-08 by text extraction. The `<head>` tags and images could not be inspected, so the items marked *unverified* need a manual check.

### 3.1 Flow
1. **Flowers:** pick 6–11 stems from 15 flower types. A type can repeat.
2. **Greenery**
3. **Shape**
4. **Card:** recipient name, message and signature on a letter-style card.
5. **Share:** a private link. The recipient opens an envelope, reads the letter, and sees photos and hears a voice note if the sender added them.

The site also has a "Gold" monochrome variant of this flow and a separate **Virtual Cake** product (3D cake, candles, "make a wish", share by link or QR code). The gallery holds curated mood presets (romance, apology, birthday and so on). It shows no real sample shares.

### 3.2 Monetisation
- **Free:** text-only card and link sharing. No account needed.
- **Paid:** photos, voice notes and a PIN need sign-in and a "premium share credit". You get one 72-hour trial credit, then pay $2.99 for 1 credit or $19.90 for 10. Bouquets and cakes draw from one shared credit pool.
- Refund policy: unused single credits can be refunded within 7 days.
- No subscription, no ads.

### 3.3 Technology and SEO
- Next.js on Vercel, with Cloudflare in front.
- `robots.txt` allows all except `/admin/` and points to the sitemap.
- The sitemap has 23 URLs: home, about, the create steps, the gallery pages, a gift-ideas page and the cake page. The legal pages are missing from it.
- Titles follow "X | Digital Bouquet", but not consistently. Casing varies and some pages drop the brand.
- Meta descriptions, Open Graph tags and JSON-LD: *unverified*.

### 3.4 Gaps we can exploit
| Gap | Our answer |
|---|---|
| Flowers are illustrations only, with 15 types | A **natural photographic look** from our own original library (24 flowers, 3 angles each), with seasonal drops later |
| No real preview before paying | A live preview at every step, and everything is free |
| Leftover draft copy in production; the "Digital Bouquet" / "Digibouquet" naming is inconsistent | Editorial QA gate and one consistent brand voice |
| Keyword-stuffed gift page | Occasion and flower landing pages written to help readers |
| No scheduled send, read receipt, recipient reply, multi-recipient send or business plan | Scheduled delivery, "opened" notification and a reply-with-a-heart in the MVP. Teams plan in phase 3 |
| Photos, voice and PIN are paywalled ($2.99 per share) | **Everything free**, funded by ads (never on the gift) and donations |
| No visible FAQ, pricing page or data-retention policy | Dedicated pricing and FAQ pages, and a stated link-expiry and deletion policy |

## 4. Specialist findings (submitted to PM)

- **Market Researcher:** The category is proven: the reference site monetises small paid add-ons. A fully free competitor undercuts its paywall, but needs traffic for ad revenue. Demand is highly seasonal, peaking at Valentine's Day, Mother's Day and graduation, with a smaller peak at Christmas. *Action:* validate pricing with 2–3 more competitors and keyword volumes before launch pricing is locked (task R-01).
- **UI/UX Designer:** The reference's 5-step stepper works well on mobile, and we keep the same pattern (Flowers, Greenery, Bouquet, Card, Send) with our own visual design. The live preview must update on every choice.
- **Senior Full-Stack Developer:** Next.js plus Postgres is the lowest-risk stack. Shares must use unguessable URLs. A deterministic composer (slot templates plus seed) gives identical bouquets in the browser, emails and previews.
- **AI Image Engineer:** Per-user generation is dropped (owner decision v0.3). AI is used once, in-house, to help produce the library. Consistency of lighting and scale across assets is the main quality risk. The reference site's images must not be used as sources or references.
- **QA Engineer:** The composer is deterministic, so visual snapshot tests per bouquet style are reliable. Add a check that every library file has a provenance record.
- **Technical SEO Specialist:** Shared bouquets must be `noindex`. Ranking will come from 24 flower pages, occasion pages and a gallery of example bouquets built from our own library.

## 5. Missing dependencies (blockers to resolve)

| # | Missing item | Owner | Needed by |
|---|---|---|---|
| D1 | **Domain mydigibouquet.com: confirmed as the owner's** (2026-12-08; GoDaddy, renews by 2027-10-31). Still open: a trademark check, because the reference site calls its product a "Digibouquet" | Owner | Week 1 |
| D2 | **Flower asset library** (critical path): 24 flowers × 3 angles, 8 greenery, 8 bouquet styles, 12 cards. Original or licensed only, with a provenance record per file | AI Engineer + UI/UX | Weeks 2–7 |
| D3 | One-time asset source: an image-model account with commercial-use terms, and/or a stock licence | AI Engineer | Week 1 |
| D4 | Stripe account for donation Payment Links | Owner | Week 8 |
| D5 | Hosting (Vercel), database (Neon), object storage (Cloudflare R2), email (Resend) accounts | Full-Stack | Week 1 |
| D6 | Legal: terms, privacy policy, refund policy, AI-content and consent wording | Owner (lawyer) | Week 9 |
| D7 | Git repository (GitHub) with branch protection | Full-Stack | Week 1 |
| D8 | Analytics (PostHog) and a Google-certified CMP for ads consent | Full-Stack + SEO | Week 8 |
| D9 | Google AdSense account. Approval needs the live domain with real content; apply as soon as landing pages are up | Owner | Week 9 |
