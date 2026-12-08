# Library Manifest and Slot-Template Spec (UX-00)

**Owner:** UI/UX Designer · **Status:** Draft v1, 2026-12-08 · **Used by:** AI-02…04 (asset production), UX-03…06 (retouch), FS-05 (composer)

This spec fixes **how every library image is made, named and described**, so that assets from different batches combine into one believable bouquet. Change it only through a PM task; all three roles must agree.

## 1. Library contents (v0.4)
| Kind | Count | Variants per item |
|---|---|---|
| Flowers | 24 | 3 angles (front, three-quarter, side) × 1–2 colours |
| Greenery | 8 | 2 layers (back, front) |
| Bouquet styles | 8 | 2 layers (wrap back, wrap front plus ribbon) and 1 slot template |
| Cards | 12 | light and dark |

## 2. Shared photographic standard (every flower and greenery image)
- **Look:** natural photograph, not illustration. Fresh, slightly imperfect petals; no dew or props.
- **Light:** soft daylight from the **top-left at about 45°**, gentle shadow to the bottom-right, no hard rim light.
- **Grading:** neutral white balance (about 5200K), the same contrast curve for all assets. The Designer keeps one reference image per batch, and each batch is colour-matched to it.
- **Background:** fully transparent, with clean edges and no halo. Keep about 2px of natural soft edge.
- **Scale:** the canvas is **1024 × 1024 px** for flowers. The bloom head is **360 px ± 10%** wide for a medium flower (rose). Relative real-world size is kept: a sunflower head is about 1.4×, baby's breath about 0.6×.
- **Anchor point:** the stem base sits at the **bottom-centre** of the canvas, and the stem runs at least 40% of the canvas height. The composer rotates around this point.
- **Forbidden:** images downloaded, traced or derived from any other website, including digitalbouquet.org (ADR-004).

## 3. File naming and formats
```
public/brand/library/flowers/{flowerId}/{colour}-{angle}.{webp|avif}       1024 px
public/brand/library/flowers/{flowerId}/{colour}-{angle}@512.{webp|avif}   512 px
public/brand/library/flowers/{flowerId}/thumb.webp                         160 px, for the picker
public/brand/library/greenery/{greeneryId}/{back|front}.{webp|avif}
public/brand/styles/{styleId}/{back|front}.{webp|avif}                     1600 × 2000 px
public/brand/cards/{cardId}/{light|dark}.{webp|avif}                       1200 × 1600 px
```
- IDs are lowercase kebab-case: `rose`, `calla-lily`, `babys-breath`.
- Colours use plain names: `red`, `blush`, `white`, `yellow`.
- Angles are `front`, `three-quarter` and `side`.
- **Size budget:** WebP at 1024 px under 90 KB per flower image; thumbnails under 8 KB.

## 4. Manifest schema (implemented in `src/lib/library/manifest.ts` by FS-05)
```ts
type Angle = "front" | "three-quarter" | "side";

interface FlowerEntry {
  id: string;                 // "rose"
  name: string;               // "Rose"
  colours: string[];          // ["red", "blush"]
  angles: Angle[];            // all three in the MVP
  relativeSize: number;       // 1.0 = rose; sunflower 1.4
  meaning: string;            // one line, used in the picker and on the SEO page
  season: ("spring" | "summer" | "autumn" | "winter")[];
  provenanceId: string;       // row in docs/design/licences/ASSET_REGISTER.md
}

interface GreeneryEntry { id: string; name: string; provenanceId: string; }

interface StyleEntry {
  id: string;                 // "round-kraft"
  name: string;               // "Round, kraft paper"
  slots: Slot[];              // see §5
  maxStems: 12;
  provenanceId: string;
}

interface CardEntry {
  id: string;
  name: string;
  occasion: string;           // "birthday"
  textArea: { x: number; y: number; w: number; h: number }; // % of card, safe area for text
  provenanceId: string;
}
```

## 5. Slot templates (one per bouquet style)
The style image is 1600 × 2000 px. Coordinates are **percentages of that canvas**, so templates scale to any screen.
```ts
interface Slot {
  x: number; y: number;       // position of the flower's anchor point (stem base), in %
  scale: number;              // multiplied by the flower's relativeSize
  rotation: number;           // degrees; negative = leaning left
  layer: 1 | 2 | 3;           // 1 = back row, 3 = front row
  preferredAngle: Angle;      // back row "side", middle "three-quarter", front "front"
}
```
- Each style has **12 slots**, ordered by visual priority. With fewer stems than slots, the first N slots are used.
- **Shuffle:** a seeded random permutation of the chosen stems across the used slots, plus ±4° rotation jitter. The same seed always gives the same bouquet (ADR-003).
- **Layer order when drawing:** style back → greenery back → flowers layer 1 → 2 → 3 → greenery front → style front (wrap and ribbon).
- **Acceptance:** every style is reviewed with 6 and with 12 stems, using 3 different flower mixes, before sign-off.

## 6. Provenance register
Every file needs a row in `docs/design/licences/ASSET_REGISTER.md`, with these columns:

`provenanceId | file(s) | source (model + version, or stock ID / artist) | prompt or licence ref | commercial-use terms checked (link, date) | created by | approved by | date`

QA (QA-02) fails the build if any manifest entry lacks a provenance row or an image file.
