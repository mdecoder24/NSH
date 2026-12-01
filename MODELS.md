# MODELS.md — Which AI model built which subsystem

> Track every model that writes code or docs here. When a subsystem misbehaves, this tells you who wrote it and which model to (or not to) use for the fix.
> Update at the end of each session. "Model" = exact model name + tool (e.g. *Claude Opus 5.5 via Claude Code*, *GPT-5 via Codex*, *Gemini via Antigravity*).

---

## Subsystem ownership

| Subsystem | ROADMAP IDs | Primary model / tool | Other contributors | Human reviewer | Quality notes |
|---|---|---|---|---|---|
| Project docs (these 15 files) | DOCS | Claude Opus 5.5 (claude.ai) | — | Kushwant KR | — |
| Scaffold & config | F-01, F-06 | | | | |
| Design tokens & UI primitives | F-02, F-03, F-05 | | | | |
| Layout (header/nav/footer) | F-04 | | | | |
| Database & RLS | F-07 | | | | |
| Content transcription | F-08 | | | | Must be verified line-by-line vs blueprint |
| Section components & graphics | P-01, P-02, P-05, P-08, P-10 | | | | |
| Pages | P-03, P-04, P-06, P-07, P-09, P-11, P-16, P-20 | | | | |
| Gallery | P-12, P-13 | | | | |
| Forms & security | P-14, P-15, P-17, P-18, P-19 | | | | High-risk — prefer strongest available model + human review |
| Perf / a11y pass | P-22 | | | | |

## Session log

| Date | Model + tool | Task IDs | Outcome | Issues (→ BUGS.md ID) |
|---|---|---|---|---|
| 2026-12-01 | Claude Opus 5.5 (claude.ai) | DOCS | 15 docs created from NSH Blueprint | — |

## Model scorecard (fill in as you learn)

| Model + tool | Good at (on this repo) | Bad at / watch for | Hallucination count |
|---|---|---|---|
| | | | |

## Guidance for picking a model
- **Security-sensitive code** (forms, RLS, Server Actions): use the strongest reasoning model you have, then review manually against CHECKLIST §3–4.
- **Big visual sections** (Ecosystem graphic, ProfessionNetwork): a model with strong front-end/SVG output; check a11y afterwards.
- **Content transcription** (F-08): any model, but verify by diffing against the blueprint text — models tend to "tidy" copy.
- **Small fixes**: the fastest/cheapest model is fine; still run CHECKLIST §1.
- Don't mix two models on the same file in the same task — makes blame and BUGS triage harder.
