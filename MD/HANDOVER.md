# HANDOVER.md — Living session context

> **Every new AI chat starts by reading this file.** Every session ends by updating it.
> Keep it short: current state, not history (history goes in `DIFFS.md`).

---

## Snapshot
- **Last updated:** 2026-12-01
- **Updated by:** Claude Opus 5.5 via Claude Code
- **Current phase:** Phase 1, code complete and awaiting human review
- **Current task:** F-01 to P-21 in REVIEW (one-task rule and feature-branch rule waived by Kushwant for this run)
- **Next task:** P-22 (Lighthouse not yet run), then P-23
- **Branch:** `main` (committed by Kushwant up to f60ac18; dark mode D-025 and redesign D-026 uncommitted)
- **Live URL:** none yet · **Preview URL:** none yet

## What exists right now
- [x] Client blueprint `NSH_BP.docx`, governance docs
- [x] Next.js site: 11 pages, 4 forms, gallery, security chain, unit and E2E tests
- [x] Migration 0001 written, **never executed** (no Supabase project, Docker off)
- [ ] Supabase project · [ ] Vercel project · [ ] Resend account
- [ ] Full-resolution activity photos (blueprint copies are 780–1424 px wide)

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
| Q10 | The blueprint's Skill Economy section 5 stops mid-sentence ("…talent beyond major"). Send the rest, and its closing CTA | Skill Economy page |
| Q11 | Logo traced from `NSH Logo.jpeg` is live (D-022). Supply the vector master, and confirm the spelling: the image reads "NovaSKillHub" (capital K) | Header, favicon |
| Q12 | Confirm subjects in the seven published photos are adults who agreed to publication | P-13 |
| Q13 | Legal review of the privacy notice wording | P-20 |

## Known gotchas
- The blueprint's top-level numbering restarts (About = 1, School = 3, Mentorship = 4, SkillUp = 5, Skill Economy & Contact unnumbered). Use page names, not numbers, when referencing.
- Membership tiers must be displayed **without prices**.
- Don't invent stats or testimonials — the client explicitly wants authenticity.

## Last session summary
Gallery clarity and mobile header alignment pass added on `feat/p-12-gallery-clarity`:
- Featured and grid photos now use less aggressive responsive aspect ratios and deliberate focal positions.
- Gallery frames have consistent borders and elevation; mobile and lightbox rendering are more robust.
- Mobile menu is now a clearly bordered, 44px button and the header has tighter responsive spacing.
- Verified `typecheck`, `lint`, unit tests, production build, mobile menu/lightbox tests, sideways-scroll test, and activities dark-mode a11y. Targeted gallery tests pass at 360, 768, and 1280px.

Built F-01 to P-21 on `main`. Copy in `/content` was generated from the blueprint and checked line by line. Typecheck, lint, build, 11 unit tests and 57 browser tests pass, including axe at 360, 768 and 1280 px.

Flat design (D-024, requested): all 3D from D-019, D-020 and D-023 removed; it remains in git at 57006e0. Photos in heroes and pillar cards, flat buttons, short fade on scroll.

Exercise book (D-028, needs sign-off, uncommitted on main): hand-drawn system in src/components/hand (Scrub writes scroll progress to --p; PencilRoute draws through [data-anchor]; Mark, Highlight, Doodle, Print). Kalam font added through next/font. Removed RisingPillars, PillarGrid; `motion` is unused in src. The D-027 chapters and the P-12 gallery edits are on feat/p-12-gallery-clarity (5d3daa3); merging it will conflict in pages, sections and tokens. 59 browser tests.

Redesign (D-026, needs sign-off): rising-bar motif and colours from the client logo, solid pillar panels, RisingPillars, RowList, sticky section bar. Removed EcosystemGraphic, Station, IconBadge, Reveal; ARCHITECTURE and CLAUDE section 5 still name some of these, and `motion` may now be unused. 57 browser tests.

Dark mode (D-025): tokens under `[data-theme="dark"]`, header toggle, saved per browser; white is the default. 56 browser tests pass, including axe in dark on every route at 360 and 1280 px. Palette needs sign-off.

Bharat 2047 section on Home (D-023, now flat): photo, blueprint copy, community row; wording needs client sign-off. 44 of 44 browser tests passed, but B-005 is intermittent and still open.

One page structure (D-021, awaiting sign-off): section map, one card grid, one list panel, one colour per page.

Not verified: entrances in Safari and Firefox (only Chrome tested), frame rate on real low-end phones, database inserts, RLS, rate limiting, emails (need Supabase and Resend), and Lighthouse scores.

## Next session should
1. Review the site against the blueprint, page by page.
2. Connect Supabase, run the migration, then CHECKLIST §3 and §4.
3. Schedule `purge_ip_hashes()` daily.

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
