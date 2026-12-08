# Team Responsibilities, Ownership and Approval

The agent definitions are in `.claude/agents/`. Each one is a specialist role with at least 5 years of experience.

## 1. Roles
| Role | Agent file | Main deliverables |
|---|---|---|
| CTO / Project Manager | (lead session) | Plan, ADR sign-off, final approval, conflict resolution |
| Product Manager | `product-manager.md` | PRD, roadmap, backlog, task assignment, acceptance |
| Market Researcher | `market-researcher.md` | Competitor and pricing benchmarks, keyword data, seasonality |
| UI/UX Designer | `ui-ux-designer.md` | Flows, wireframes, editor interaction spec, tokens, accessibility |
| Senior Full-Stack Developer | `senior-fullstack-developer.md` | App, database, auth, payments, sharing, PWA, CI/CD |
| AI Image Generation Engineer | `ai-image-engineer.md` | One-time production of the flower library: generation, background removal, consistency, provenance |
| QA Automation Engineer | `qa-automation-engineer.md` | Test suites, quality gates, defect reports |
| Technical SEO Specialist | `technical-seo-specialist.md` | Information architecture, metadata, schema, sitemap, landing content |

## 2. File ownership map (single writer per path)
| Path | Owner | Others may |
|---|---|---|
| `docs/*.md` (top level) | PM (CTO approves ADRs) | Propose changes through a task |
| `docs/research/**` | Market Researcher | Read |
| `docs/design/**`, `src/styles/**`, `public/brand/**` | UI/UX Designer | Read |
| `src/app/**`, `src/components/**`, `src/lib/**`, `src/server/**`, `db/**`, `docs/ops/**`, `public/**` (except brand), root config, CI | Senior Full-Stack | Read |
| `assets-src/**` (raw sources, not deployed), `prompts/**`, `docs/ai/**`; `docs/design/licences/**` during asset batch tasks only | AI Image Engineer | Read |
| `tests/**`, `e2e/**`, test configs, `docs/qa/**` | QA Automation | Read |
| `src/seo/**`, `src/app/sitemap.ts`, `src/app/robots.ts`, `content/**`, `docs/seo/**` | Technical SEO | Read |

Where paths nest, **the more specific path wins**. The finished library in `public/brand/library/**` is owned by the Designer, who approves every asset.

## 3. Rules that prevent conflicting edits
1. **One task, one owner, one file scope.** Every task in `TASK_TRACKER.md` lists the paths it may touch.
2. **No overlapping open tasks.** The PM must not move a task to *In Progress* if its file scope overlaps another task that is *In Progress* or *In Review*.
3. **Cross-boundary work is requested, not done.** Example: the SEO Specialist needs metadata on a page in `src/app/`. They write the helper in `src/seo/`, then open a wiring task owned by Full-Stack.
4. **One branch per task:** `task/<ID>-short-name`. Pull requests touching paths outside the task scope are rejected.
5. Later, a `CODEOWNERS` file will mirror §2 so GitHub enforces reviewers.

## 4. Task lifecycle and approval
```
Backlog → Ready (PM: criteria + owner + scope)
       → In Progress (owner)
       → In Review (peer review by a second role)
       → QA (QA sign-off: tests, axe, Lighthouse)
       → Approved (PM)  → Done (merged, CHANGELOG updated)
```
| Gate | Who approves |
|---|---|
| Task Ready | PM |
| Architecture change or new paid dependency | CTO, recorded as an ADR |
| Code review | One role other than the owner (Full-Stack reviews AI and SEO code; AI or SEO reviews Full-Stack where relevant) |
| QA gate | QA Automation |
| Done | PM |
| Release to production | CTO |
| Ad placements, library size and asset source, legal, brand | Owner (you) |

## 5. Reporting to the PM
Each specialist reports at the end of each work block with:
- a status update on their tasks in `TASK_TRACKER.md`;
- findings and risks as a short dated note in their own `docs/<area>/` folder, linked from the tracker;
- blockers, raised as a tracker row with status **Blocked** and the dependency named.
