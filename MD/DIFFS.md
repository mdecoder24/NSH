# DIFFS.md — Audit trail of approved changes

> One row per **approved and merged** change. Newest at the top. This is what you read to answer "when did X change and who/what wrote it?"
> Fill after the human approves the diff and it's committed. Commit hash = short hash (7 chars).

---

## Log

| Date (IST) | Commit | Branch / PR | ROADMAP ID | Summary | Files touched | Written by (model) | Approved by | CHECKLIST |
|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | `———` (not yet committed) | `feat/p-12-gallery-clarity` | P-12, P-13 | Improved gallery crop/focal presentation and clearer mobile menu alignment | components/gallery/*, components/layout/Header.tsx, components/layout/MobileNav.tsx | Copilot SDK in VS Code | pending | §1 ✅; targeted gallery/mobile tests ✅; build ✅ |
| 2026-12-01 | `———` (not yet committed) | `main` | D-028 | Exercise-book redesign with scroll drawings | tokens, globals, layout, hand, sections, pages, e2e | Claude Opus 5.5 | pending | 59 E2E; Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-026 | Full redesign: rising bars | tokens, globals, layout, sections, gallery, all pages, e2e | Claude Opus 5.5 | pending | 57 E2E; Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-025 | Dark mode | tokens, globals, layout, Header, ThemeToggle, theme config, two drawings, e2e | Claude Opus 5.5 | pending | 56 E2E; Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-024 | 3D removed, flat design | scene3d, three, illustrations, sections, ui, gallery, styles, e2e | Claude Opus 5.5 | pending | 44 E2E; Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-023 | Bharat 2047 section and 3D scene on Home | page, BharatSection, scene3d, three, site.ts, e2e, illustrations | Claude Opus 5.5 | pending | E2E 43 of 44 (B-005); Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-021, D-022 | Section map, unified cards and lists, client logo | layout, sections, pages, styles, images/brand | Claude Opus 5.5 | pending | 43 E2E, Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-020 | Shadow tokens, motion system, icon balls | styles, ui, sections, gallery, layout, forms | Claude Opus 5.5 | pending | 42 E2E, Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | D-019 | 3D scenes, photo wall, coverflow, tilt | lib/scene3d, components/three, gallery, sections, images/illustrations | Claude Opus 5.5 | pending | 42 E2E, Lighthouse not run |
| 2026-12-01 | `———` (not yet committed) | `main` | F-01 to P-21 | Full Phase 0 and Phase 1 site, pending approval | app, content, tests, migration 0001 | Claude Opus 5.5 | pending | §1 ✅, §2 except Lighthouse, §3 partial, §4 not run |
| 2026-12-01 | `———` (not yet committed) | `main` | DOCS | Added 15 project governance docs from NSH Blueprint | `docs/*.md`, `CLAUDE.md`, `AGENTS.md` | Claude Opus 5.5 | Kushwant KR | n/a (docs only) |

---

## Release tags

| Tag | Date | Commit | Notes |
|---|---|---|---|
| — | — | — | First tag will be `v0.1.0` after Phase 0 |

---

## Rules
- Only approved changes are logged. Rejected attempts go in `BUGS.md` if they taught us something.
- Commit messages follow: `<type>(<roadmap-id>): <summary>` — e.g. `feat(P-15): enquiry form with server action and resend`.
  Types: `feat`, `fix`, `refactor`, `style`, `docs`, `chore`, `test`, `perf`.
- If a commit was reverted, add a row with the revert hash and link the original row: `Reverts a1b2c3d`.
- "Written by" must match a row in `MODELS.md`.

### Row template
```
| 2026-12-04 14:20 | `a1b2c3d` | feat/P-15-enquiry-form (#7) | P-15 | Enquiry form + action + emails | components/forms/EnquiryForm.tsx, app/actions/submit-enquiry.ts, lib/schemas/enquiry.ts | Claude Opus 5.5 | Kushwant | §1 §3 ✅ |
```

### Useful commands
```bash
git log --oneline --decorate -20
git log --pretty=format:'%h | %ad | %s' --date=short -- src/app/actions/
git show --stat <hash>
```
