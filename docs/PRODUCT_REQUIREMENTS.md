# Product Requirements (PRD)

**Product:** MyDigiBouquet · **Domain:** mydigibouquet.com · **Company:** DigitalBouquet · **Owner:** Product Manager · **Version:** 0.4 draft · 2026-12-08

**Model:** a free platform, funded by ads and donations.

**v0.3 change:** users **select** from a fixed, limited library of flowers, greenery, bouquet styles and cards. Nothing is generated per user. The library images are **original to MyDigiBouquet**, made once in-house. No images, text or designs are taken from digitalbouquet.org or any other site.

## 1. Vision
Anyone can build a beautiful, natural-looking bouquet in four quick choices (flowers, greenery, bouquet style, card) and send it as a personal digital gift in under two minutes, on any phone, for free.

## 2. Target users
| Persona | Need | Moment |
|---|---|---|
| Long-distance partner (18–35) | Something more personal than a text | Anniversary, "miss you" |
| Last-minute gifter | Fast, free, still meaningful | Birthday, Mother's Day |
| Student | A free option that doesn't look cheap | Graduation, apology |

## 3. Scope: MVP (must have)
### 3.1 Create flow: 5 steps, no account required
| Step | User does | Library size (MVP) |
|---|---|---|
| 1. **Flowers** | Pick 6–12 stems. A flower can be repeated. A counter shows how many are picked. Filter by colour and meaning | **24 flowers** (e.g. rose, tulip, peony, lily, sunflower, daisy, orchid, carnation, ranunculus, hydrangea, lavender, gerbera, anemone, freesia, chrysanthemum, baby's breath, dahlia, lisianthus, iris, calla lily, protea, cosmos, sweet pea, marigold). Some come in 2 colours |
| 2. **Greenery** | Pick one greenery mix (or none) | **8 greenery** (eucalyptus, fern, ruscus, olive branch, pittosporum, monstera leaf, pampas grass, mixed) |
| 3. **Bouquet** | Pick a bouquet style: shape plus wrap and ribbon | **8 styles** (e.g. round with kraft paper, cascade with linen, posy with silk ribbon, tall with tissue, heart, basket, box, single-stem wrap) |
| 4. **Card** | Pick a card design, then write recipient name, message (up to 500 characters) and signature | **12 card designs** (2 occasion-neutral plus birthday, love, anniversary, thank-you, sorry, congrats, get well, miss you, Mother's Day, sympathy) |
| 5. **Send** | Preview, then share by link, native share sheet, QR code or email. Scheduled send for signed-in users | — |

- **Auto-arrangement:** the system places the chosen stems into the chosen bouquet shape using fixed slot templates. A **Shuffle** button rearranges them. The user does not drag individual stems in the MVP.
- **Live preview** appears from step 1 onwards and updates on every choice.
- Back and Next on every step. Choices are kept as a local draft.

### 3.2 Recipient experience
- An animated envelope opens to the bouquet, then the card.
- Works without an account and shows a "create your own" call to action.
- The recipient can send a reaction (♥ plus a short reply). A signed-in sender gets an "opened" notification.
- **No ads anywhere in the recipient experience.**

### 3.3 Optional extras (free)
- Photo attachments (up to 5) and a voice note (60 seconds).
- A PIN lock; the PIN is shared separately by the sender.
- Scheduled send and read receipt for signed-in users.

### 3.4 Accounts, ads and donations
- Optional magic link or Google sign-in, giving a history of bouquets sent and drafts.
- Display ads only on the surfaces in §4.
- A "Support MyDigiBouquet" tip jar on the post-send screen and in the footer.

### 3.5 Marketing and SEO surface
Home, how it works, "Free & how we keep it free", FAQ, one page per flower (24), occasion pages (at least 8), a gallery of example bouquets made from our own library, legal pages, and a blog shell.

## 4. Business model: free, funded by ads and donations
### 4.1 Limits (abuse control only)
| Feature | Guest | Signed in |
|---|---|---|
| Create and send bouquets | Unlimited (rate-limited) | Unlimited (rate-limited) |
| Photo and voice attachments | ✓ | ✓ |
| PIN lock | ✓ | ✓ |
| Scheduled send, read receipt | — | ✓ |
| Retention of sent bouquets | 90 days | 12 months, renewable |

There is **no per-user AI cost**: every bouquet is composed from pre-made images in the browser and on the server.

### 4.2 Ads
| Surface | Ads? |
|---|---|
| Marketing, flower and occasion pages, blog, gallery | ✓ At most 2 units. No pop-ups or interstitials |
| Post-send "Your bouquet is ready" screen | ✓ One unit, below the share buttons |
| Create steps 1–5 | ✗ |
| Recipient view, recipient emails | ✗ **Never** |

AdSense at launch, with a Google-certified consent management platform (CMP). Ad slots reserve their space so there is no layout shift.

### 4.3 Donations
A tip jar ($3 / $5 / $10 / custom, one-off or monthly) via Stripe Payment Links. The only reward is a cosmetic "Supporter" badge.

### 4.4 Viability target
Ads plus donations should cover hosting within 3 months. With no AI cost, the running cost is roughly the hosting and service bill only.

## 5. Asset requirements (the flower library)
- **Ownership:** every image must be original to MyDigiBouquet, or licensed for commercial use with the licence file stored in `docs/design/licences/`. **No assets taken from other websites.**
- **Style:** natural, photographic look; soft daylight from the top-left; consistent scale and colour grading across the whole set.
- **Per flower:** 3 angles (front, three-quarter, side), transparent background, WebP and AVIF at 2 sizes (512px, 1024px), plus a thumbnail.
- **Per greenery and wrap:** back layer and front layer, so stems sit *inside* the wrap.
- **Card designs:** illustrated backgrounds with safe text areas, in light and dark variants.
- **Production:** made once by the AI Image Engineer and the Designer (see ADR-004), retouched by hand and approved by the Designer.

## 6. Non-functional requirements
- **Responsive:** 360px and up; one-handed on mobile.
- **PWA:** installable. The create flow works offline once the library is cached (about 5–7 MB; thumbnails first, full images for selected items only).
- **Performance:** marketing pages LCP under 2.5s (p75 mobile). The create flow is interactive in under 3s on mid-range Android. Composing a preview takes under 300ms.
- **Accessibility:** WCAG 2.2 AA. Every choice is a labelled button; the bouquet preview has alt text built from the selection.
- **Security:** OWASP ASVS L1, rate limits on send and uploads, signed upload URLs, CSP.
- **Privacy:** GDPR/CCPA, consent-gated analytics and ads, data export and deletion.
- **Content safety:** message text filter, upload image scanning, report-a-link.

## 7. Success metrics (90 days post-launch)
- Create-flow completion of at least 55% (start → link generated).
- At least 20% of recipients click "create your own".
- Ads plus donations cover at least 100% of hosting cost by month 3.
- At least 1,000 organic sessions per week from landing pages by month 3.
- Marketing-page CLS under 0.1 with ads loaded.

## 8. Out of scope for MVP
- **Per-user AI generation.** A possible later phase, and an owner decision.
- Free-drag manual editor (Shuffle only in the MVP).
- Paid tiers, physical delivery, native apps, teams, multi-language support, virtual cake and other gift types.
- User-uploaded flowers.
