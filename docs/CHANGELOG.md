# Changelog

Format based on Keep a Changelog. Versions follow SemVer once code exists.

## [Unreleased]

### Changed — 2026-12-08 (GitHub)
- Repository pushed to https://github.com/vaibhavb33/mydigibouquet22 (`main`, public).

### Added — 2026-12-08 (style test approach decided)
- Owner decision: the style test compares **both** AI-generated and stock images. `docs/ai/STYLE_TEST_PLAN.md` covers 3 tracks (Adobe Firefly, FLUX via fal.ai, stock), the same 5-item test set, a weighted scoring sheet, must-pass gates, and the accounts needed. AI-01 is blocked on those accounts.

### Changed — 2026-12-08 (domain confirmed)
- **PM-02 done:** the owner confirmed mydigibouquet.com is theirs. The trademark check split out as **PM-04**, and logo work (UX-01) now waits on it.
- **FS-03 started:** `.env.example` lists every service variable by task, and `docs/ops/DOMAIN_SETUP.md` covers the accounts to create, DNS records and the pre-launch checks. `docs/ops/**` was added to the Full-Stack ownership map and CODEOWNERS.

### Added — 2026-12-08 (week 1 started; plan v0.4 approved by owner)
- All ADRs marked **Accepted**. ADR-001 updated to Next.js 16.
- **FS-01 (partial):** local git repository (`main`), `CODEOWNERS` mirroring the ownership map, PR template with a file-scope check.
- **FS-02:** Next.js 16.5 + React 19 + TypeScript + Tailwind 4 + ESLint scaffold. Placeholder home page with MyDigiBouquet metadata; `noindex` until SEO-02 ships. Scripts: `lint`, `typecheck` (`next typegen && tsc`), `build`.
- **UX-00:** `docs/design/library-spec.md`, covering the photographic standard, file naming, manifest schema, slot templates and the provenance register format.

### Changed — 2026-12-08 (plan v0.4, owner change request)
- **Library size:** 16 → **24 flowers**, 6 → **8 greenery**, 6 → **8 bouquet styles**, 8 → **12 card designs**. Asset production now runs in 3 batches (weeks 2–7).
- **SEO:** 24 flower pages, and occasion pages 8 → 10 (one per card occasion).
- **Estimates:** 28 → 32.5 person-weeks; 10 → 12 calendar weeks. **Decided:** full set at launch, week 12.
- **Tracker:** added AI-04 (asset batch 3) and UX-06 (retouch batch 3).
- **PWA:** offline library cache estimate raised to about 5–7 MB.

### Changed — 2026-12-08 (plan v0.3, owner change request)
- **Select-only flow with a fixed, limited library:** Flowers (16) → Greenery (6) → Bouquet style (6) → Card (8 designs) → Send. Auto-arranged by slot templates with Shuffle. **No per-user AI generation** (ADR-003, ADR-004 replaced).
- **Asset policy:** the library is produced once, in-house, as original or licensed work, with a provenance register. Copying another site's images was requested and **declined** (copyright); the reference site is used for its flow pattern only.
- **Estimates:** 34.5 → 28 person-weeks; 12 → 10 calendar weeks. Running AI cost is now $0.
- **Tracker:** new asset production tasks (AI-01 style test, AI-02/03 batches, UX-03/04/05 retouch and cards), FS-05 composer, FS-15 abuse control. Removed AI pipeline tasks.
- **Agents:** the AI Image Engineer is now responsible for one-time library production.

### Changed — 2026-12-08 (plan v0.2, owner change request)
- **Business model:** freemium replaced by a **free platform funded by ads and donations**. Credits, subscription and Stripe billing were removed. Added AdSense with a certified CMP (ads never on the editor or recipient pages), a Stripe Payment Links tip jar, and AI daily allowances with a global spend cap (PRD §4, ADR-006).
- **Brand and domain:** product named **MyDigiBouquet** at **mydigibouquet.com**; ownership confirmation pending (PM-02, D1). Canonical host added to ADR-009.
- **Estimates:** MVP effort 36 → 34.5 person-weeks; calendar unchanged at 12 weeks.
- **Tracker:** FS-10 is now the tip jar. Added FS-14 (ads and CMP) and QA-05 (ad checks). QA-03 now covers the AI quota flow. FS-11 depends on auth instead of billing.
- **Risks:** AI cost without revenue (R3) and early ad revenue (R4) are now top risks.

### Added — 2026-12-08 (planning phase, no application code)
- Existing system audit. Result: greenfield. The reference product digitalbouquet.org was studied.
- Project docs: master plan, PRD, team responsibilities, roadmap, ADR-001…010 (proposed), task tracker.
- Seven specialist agent definitions in `.claude/agents/`.
