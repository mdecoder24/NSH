# HANDOVER.md — Living session context

> **Every new AI chat starts by reading this file.** Every session ends by updating it.
> Keep it short: current state, not history (history goes in `DIFFS.md`).

---

## Snapshot
- **Last updated:** 2026-12-01
- **Updated by:** Claude Opus 5.5 (docs setup session)
- **Current phase:** Phase 0 — Foundation
- **Current task:** none in progress
- **Next task:** `F-01` Scaffold Next.js 15 + TS + Tailwind v4 + pnpm
- **Branch:** `main` (no code yet)
- **Live URL:** none yet · **Preview URL:** none yet

## What exists right now
- [x] Client blueprint `NSH_BP.docx` (all page copy + design guidelines)
- [x] 15 governance/context docs (this set)
- [ ] Repo scaffold
- [ ] Supabase project
- [ ] Vercel project
- [ ] Resend account + verified sending domain
- [ ] Activity photos collected into `/public/images/activities/` (11 images were embedded in the blueprint — export originals in full resolution from the client)

## Open questions for the client (blockers)
| # | Question | Blocks |
|---|---|---|
| Q1 | Official email address | P-15 emails, P-23 |
| Q2 | Official phone number | Contact page, footer |
| Q3 | Domain / website URL | P-23, Resend domain, SEO canonical |
| Q4 | Brand kit (logo SVG, colours, fonts) — or approve provisional palette D-014 | F-02 sign-off |
| Q5 | Captions for each activity photo: title, location, date, short description | P-13 |
| Q6 | Consent status for photos showing students (minors) | P-13 |
| Q7 | Who receives enquiry emails? One inbox or per-interest routing? | P-15 |
| Q8 | Social media links | Footer |
| Q9 | SkillUp Circle fees/benefits (only needed for Phase 2) | Phase 2 unlock |

## Known gotchas
- The blueprint's top-level numbering restarts (About = 1, School = 3, Mentorship = 4, SkillUp = 5, Skill Economy & Contact unnumbered). Use page names, not numbers, when referencing.
- Membership tiers must be displayed **without prices**.
- Don't invent stats or testimonials — the client explicitly wants authenticity.

## Last session summary
Created the documentation set (CONSTRAINTS, ARCHITECTURE, DECISIONS, FLOW, CLAUDE/AGENTS, HANDOVER, CHECKLIST, BUGS, ROADMAP, ROLLBACK, DEPENDENCIES, DIFFS, ENV.template, MODELS, MENTAL-MODEL) from the NSH Blueprint. Tech stack chosen and logged in DECISIONS D-001…D-015. Brand colours are provisional (D-014).

## Next session should
1. Read CONSTRAINTS.md and ROADMAP.md.
2. Do **F-01** only.
3. Update this file + DIFFS.md.

---

### Template (replace the Snapshot + summary each session)
```
- Last updated: YYYY-MM-DD HH:MM IST
- Updated by: <human or model>
- Current task: <ID> — <status>
- Next task: <ID>
- Branch: feat/<id>-<name>
- What changed this session: 2–4 bullets
- Anything half-done: file + what's missing
- New blockers / questions:
```
