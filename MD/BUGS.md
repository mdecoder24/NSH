# BUGS.md — Hallucinations, regressions & fixes ledger

> Every time an AI invents something, breaks something, or a subtle edge case bites — log it here. AI agents read this to avoid repeating the same mistake.
> IDs: `B-###` (bug/regression) · `H-###` (hallucination). Never delete rows; mark Fixed.

---

## Open

| ID | Date | Type | Area | What happened | Impact | Owner | Status |
|---|---|---|---|---|---|---|---|
| B-005 | 2026-12-01 | Bug | Root layout | Intermittent React #418 on roughly 1 to 3% of production loads, all page types sampled; present in 601d006. Instrumented React: `<main>` completes before its children are claimed. Trial of Suspense around children gave 0/480 against 13/480, but it outlined Home's content into a hidden block, so it was not adopted. Single root element did not help. Cause inside React/Next not confirmed | Page re-renders on the client; a random e2e page test can fail | Kushwant | Open |

## Fixed

| ID | Date found → fixed | Type | Root cause | Fix (commit) | Prevention added |
|---|---|---|---|---|---|
| B-001 | 12-01 → 12-01 | Bug | Blank experience coerced to 0 by z.coerce | Preprocess blank to undefined (uncommitted) | Unit test |
| B-002 | 12-01 → 12-01 | Bug | RHF focused the checkbox group instead of the first invalid field | Focus by page order (uncommitted) | E2E test |
| B-004 | 12-01 → 12-01 | Bug | 3D reveal and tilt caused 5px sideways scroll on phones | overflow-x-clip on main (uncommitted) | E2E test with motion on |
| B-003 | 12-01 → 12-01 | Bug | pathLength with non-scaling-stroke cut route lines short | Wipe with clip-path (uncommitted) | — |

---

## Pre-loaded watch-list (known AI failure modes for *this* stack)

Check for these in every review. If one happens, log it above with an ID.

| # | Watch for | Correct behaviour |
|---|---|---|
| W-01 | Importing `framer-motion` | Package is `motion`; import from `motion/react` |
| W-02 | Tailwind v3 config (`tailwind.config.js` with `theme.extend`) | v4 uses `@theme` in CSS; no JS config needed |
| W-03 | `@supabase/auth-helpers-nextjs` | Deprecated. Use `@supabase/ssr` (Phase 2 only) |
| W-04 | Using `useFormState` from `react-dom` | React 19: `useActionState` from `react` |
| W-05 | `next/router` in App Router | Use `next/navigation` |
| W-06 | `export const revalidate` placed inside a client component | Only in server route files |
| W-07 | `getServerSideProps` / `getStaticProps` | Pages Router APIs — not used here |
| W-08 | Service-role client imported into a `"use client"` file | Must stay in `server-admin.ts`; add `import "server-only"` |
| W-09 | Inventing stats ("5,000+ students trained", "50+ schools") | Forbidden — CONSTRAINTS §4 |
| W-10 | Rewording blueprint copy while "cleaning up" a component | Copy lives in `/content`; never edited in component tasks |
| W-11 | Inventing an email/phone (e.g. `info@novaskillhub.com`) | Keep `TODO_` placeholders |
| W-12 | `next/image` with remote Supabase URL but no `images.remotePatterns` | Add the project host pattern in `next.config.ts` |
| W-13 | Adding prices to SkillUp Circle tiers | Fees not defined — D-010 |
| W-14 | `lucide-react` icon names that don't exist (e.g. `Robot`) | Verify on lucide.dev — e.g. use `Bot`, `Cpu` |
| W-15 | `cookies()` / `headers()` used synchronously | Next 15: they are async — `await headers()` |
| W-16 | Embla carousel without `aria-roledescription` / pause control | Add accessible controls |
| W-17 | Rate-limit check done after the insert | Must be before insert (FLOW §2 order) |
| W-18 | Hydration mismatch from `Date.now()` / `Math.random()` in server-rendered markup | Generate in client effect or pass from server |
| W-19 | Spelling "Nova Skill Hub" / "Skillup Circle" | NovaSkillHub / SkillUp Circle |
| W-20 | Whole-file rewrite for a 3-line change | Reject; ask for a minimal diff |

---

### Entry template
```
| B-001 | 2026-12-05 | Regression | EnquiryForm | Phone field rejects +91 numbers with spaces | Valid leads blocked | Kushwant | Open |
```
Fixed row:
```
| B-001 | 12-05 → 12-06 | Regression | zod regex didn't strip spaces | normalisePhone() before parse (a1b2c3d) | Unit test added for "+91 98480 12345" |
```
