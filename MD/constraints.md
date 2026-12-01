# CONSTRAINTS.md — NovaSkillHub Website
 
> **Hard rules for any AI assistant (Claude, Codex, Antigravity, Copilot, Cursor) working on this repo.**
> If a task appears to require breaking one of these, STOP and ask the human. Do not "work around" a constraint.
 
Last reviewed: 2026-12-01 · Owner: Kushwant KR (Krudex Global)
 
---
 
## 1. Files AI must NEVER touch without explicit written approval in the prompt
 
| Path | Why |
|---|---|
| `.env`, `.env.local`, `.env.production` | Secrets. Never read aloud, never print, never commit. Edit `ENV.template.md` instead. |
| `supabase/migrations/*` (existing files) | Applied migrations are immutable. Add a **new** migration; never edit an old one. |
| `public/images/activities/**` | Real NovaSkillHub photographs supplied by the client. Never delete, rename, crop, or replace with stock. |
| `content/**/*.md` / `content/**/*.ts` (copy) | Client-approved website copy from the NSH Blueprint. Do not reword, "improve", or shorten. Only fix typos when asked. |
| `src/styles/tokens.css` | Design tokens. Changes must go through DECISIONS.md first. |
| `next.config.ts` security headers block | Security headers (CSP etc.). Only change with a DECISIONS.md entry. |
| `CONSTRAINTS.md`, `DEPENDENCIES.md`, `ROLLBACK.md` | Human-owned governance files. AI may *propose* edits, never apply them silently. |
| `package-lock.json` / `pnpm-lock.yaml` | Only changed as a side effect of an **approved** dependency install. Never hand-edited. |
| `.github/workflows/**` | CI. Out of scope unless the task is explicitly "CI". |
 
## 2. Dependencies
 
- **Never install a package that is not listed in `DEPENDENCIES.md` → Approved.** If you think one is needed, write a proposal in your reply and stop.
- Never install a second library that does the same job as an approved one (e.g. no `axios` — use `fetch`; no `moment`/`dayjs` — use `Intl`; no second animation or icon library).
- Never import from a package path you have not verified exists in `node_modules`. Hallucinated imports = automatic reject.
- No CDN `<script>` tags. Everything goes through npm and the bundler.
## 3. Logic AI must never change
 
1. **Form security chain** — `honeypot → min-fill-time → zod validation → rate-limit RPC → insert → email`. Do not remove, reorder, or bypass any step, even "for testing".
2. **Supabase RLS policies.** Never disable RLS on any table. Never add a `select` policy for `anon` on `enquiries`, `mentor_applications`, `partner_requests`, or `membership_interest`.
3. **Service-role key** is used *only* in server code (`src/lib/supabase/server-admin.ts`). Never import it into a client component, never prefix it with `NEXT_PUBLIC_`.
4. **Consent checkbox** on every form that collects personal data. Never pre-tick it.
5. **No payment logic.** SkillUp Circle fees are "to be defined separately" per the blueprint. Do not build checkout, pricing tables, or Razorpay/Stripe integration until ROADMAP Phase 3 is unlocked.
6. **No user accounts / login in Phase 1.** Membership is an *interest form* only. Do not add Supabase Auth UI until Phase 2 is unlocked.
## 4. Content & brand rules
 
- The brand is written **NovaSkillHub** (one word, camel-case). Sub-brands: **SkillUp Circle**, **Skill Economy**. Never "Nova Skill Hub", "Skillup", "Skill-Up".
- Placeholders from the blueprint — `[Add Official Email Address]`, `[Add Official Contact Number]`, `[Add Website URL]` — must stay as visible `TODO` values in `src/config/site.ts`, **never invented**.
- Never fabricate statistics, testimonials, partner logos, mentor names, school names, or "X students trained" counters. The blueprint says: *"Let the real work speak."*
- Never use stock photos of people where an activity photo exists. Illustrations/icons are fine.
- No photos of identifiable minors without the `consent: true` flag in `gallery_items`. If unsure, blur or skip.
## 5. Things that are out of scope (reject the task, don't attempt)
 
- Building the LMS or Student Management System mentioned in the School page (those are *described* products, not part of this website).
- A Skill Economy marketplace with listings, bids, or payouts (Phase 3, locked).
- Chatbots / AI features on the site (not in the blueprint).
- Blog/CMS (not in the blueprint).
- Translating the site into Telugu/Hindi (languages are a *course* topic, not a site requirement).
## 6. Process constraints
 
- One feature per prompt (see `ROADMAP.md`). If the diff touches more than the task's listed files, stop and explain.
- Never run `git push --force`, `git reset --hard` on shared branches, or `supabase db reset` against a linked remote project.
- Never commit directly to `main`. Branch: `feat/<roadmap-id>-short-name`.
- Every change must pass `CHECKLIST.md` before the human approves it.
 