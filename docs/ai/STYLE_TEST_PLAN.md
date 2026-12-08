# AI-01 Style Test: AI-generated vs stock photos

**Owner:** AI Image Engineer · **Reviewer:** UI/UX Designer · **Decision by:** Owner
**Status:** Planned, 2026-12-08. Waiting on accounts (§6).
**Goal:** pick the source for the full library (24 flowers × 3 angles, 8 greenery, 8 bouquet styles), or a mix of both, before batch 1 starts in week 2.

## 1. What we compare
| Track | Source | Why it's a candidate |
|---|---|---|
| **A1** | Adobe Firefly (Image model) | Adobe states it is trained on licensed content and offers commercial use. Lowest legal risk among AI options |
| **A2** | FLUX via fal.ai (or Replicate) | Strong photorealism and prompt control; low cost per image |
| **S** | Stock photo cut-outs (e.g. Adobe Stock, Shutterstock, iStock) | Real photographs with a standard commercial licence |

Confirm each service's **current** commercial-use terms and prices on its own site before use, and record the link and date in the asset register. Terms change.

## 2. Test set (same for every track)
| Item | Why it's in the test |
|---|---|
| **Rose** (red), 3 angles | Baseline scale (relativeSize 1.0); the most common choice |
| **Sunflower**, 3 angles | Large bloom; tests scale and colour consistency |
| **Baby's breath**, 3 angles | Fine, airy detail; the hardest cut-out |
| **Eucalyptus** greenery, back and front layers | Tests layering behind and in front of stems |
| **Round, kraft paper** bouquet style, back and front | Tests stems sitting *inside* the wrap |

That is 9 flower images, 2 greenery and 2 style layers per track, about 13 assets each.

## 3. Method
**AI tracks (A1, A2)**
- One shared base prompt, changing only the flower, colour and angle. For example: *"single fresh {flower} stem, {angle} view, natural studio photograph, soft daylight from top-left at 45 degrees, neutral white balance, plain light-grey seamless background, entire stem visible, centred, high detail, no vase, no props, no text"*.
- Generate 4 candidates per image and keep the best. Record the model, version, seed and prompt.
- Background removal with one tool for all tracks (the same tool used for stock), then the edge clean-up rules in library-spec §2.

**Stock track (S)**
- Search for *isolated / cut-out / transparent* single stems. Filter by **commercial licence**; exclude "editorial use only".
- Must find all 3 angles **from the same photographer or series** where possible, for matching light.
- Record the stock ID, photographer and licence type.

**All tracks:** colour-grade to the Designer's reference, export per library-spec §3, then compose 3 test bouquets (6, 9 and 12 stems) with a quick mock composer.

## 4. Scoring sheet (Designer and AI Engineer score independently, 1–5)
| Criterion | Weight | A1 Firefly | A2 FLUX | S Stock |
|---|---|---|---|---|
| Realism (does it look like a real photo?) | 25% | | | |
| Consistency across the set (light, scale, grade) | 25% | | | |
| Cut-out quality (edges, halo, fine detail) | 15% | | | |
| **Coverage:** can this source deliver all 24 flowers × 3 angles × colours in one look? | 15% | | | |
| Licence clarity and legal risk | 10% | | | |
| Cost per finished asset (generation or licence + retouch time) | 5% | | | |
| Time per finished asset | 5% | | | |
| **Weighted total** | 100% | | | |

**Must-pass gates** (fail any = rejected, whatever the score):
- the commercial-use licence is clear and recorded;
- no visible AI artefacts (extra petals, melted stems) in the final picks;
- the test bouquets pass the Designer's "would you send this?" check.

## 5. Possible outcomes
- **One source wins:** use it for the whole library.
- **Mix:** for example, stock for common flowers where matching series exist, and AI for the rest, graded to match. The mix is accepted only if the test bouquets that combine both sources still pass the consistency gate.

## 6. Accounts the owner needs to create
| Account | For | Notes |
|---|---|---|
| Adobe (Firefly + Stock) | A1 and S | One Adobe account can cover both |
| fal.ai or Replicate | A2 | Pay-as-you-go; set a low spending limit for the test |

Background removal and colour grading need no new account at first. The Designer's existing image editor is enough for 13 assets per track.

## 7. Output
`docs/ai/STYLE_TEST_RESULTS.md`, containing:
- side-by-side images and the 3 test bouquets per track;
- the filled scoring sheet;
- cost and time per asset;
- a recommendation.

It goes to the owner for the decision, which is recorded in ADR-004.
