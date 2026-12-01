# ROADMAP.md — NovaSkillHub Website

> Scoped, atomic tasks. **AI tackles exactly one task per prompt.** Each task lists the files it may touch and its "done when".
> Status: `TODO` · `NEXT` (only one at a time) · `WIP` · `REVIEW` · `DONE` · `BLOCKED`
> Phases 2 and 3 are **LOCKED** — do not start any task in them until the human changes the phase header to `UNLOCKED`.

---

## Phase 0 — Foundation

| ID | Task | Files in scope | Done when | Status |
|---|---|---|---|---|
| F-01 | Scaffold Next.js 15 + TS + Tailwind v4 + pnpm, ESLint, Prettier | root config files | `pnpm build` passes on empty app | REVIEW |
| F-02 | Design tokens (colours D-014, radii, shadows, type scale) + fonts via next/font | `src/styles/tokens.css`, `globals.css`, `app/layout.tsx` | Token preview page renders all tokens | REVIEW |
| F-03 | UI primitives: Button, Card, Badge, Input, Select, Textarea, Checkbox | `src/components/ui/*` | Storybook-free demo route `/_dev/ui` shows all states incl. focus/disabled | REVIEW |
| F-04 | Layout: Header (desktop nav + CTA), MobileNav (sheet), Footer, Container, Section | `src/components/layout/*`, `config/site.ts` | Keyboard-navigable at 360px & 1280px | REVIEW |
| F-05 | `Reveal` motion wrapper with reduced-motion support | `src/components/ui/Reveal.tsx` | No motion when OS setting on | REVIEW |
| F-06 | SEO helper, `sitemap.ts`, `robots.ts`, default OG image | `src/lib/seo.ts`, `app/sitemap.ts`, `app/robots.ts` | Lighthouse SEO ≥ 95 on empty page | REVIEW |
| F-07 | Supabase project + migration 0001 (all Phase 1 tables, enums, RLS, `check_rate_limit`) | `supabase/migrations/0001_init.sql` | `supabase db reset` locally passes; RLS tests pass | REVIEW |
| F-08 | Content files: transcribe blueprint into typed `/content/*.ts` | `content/*`, `content/types.ts` | Every blueprint heading/paragraph present; diff reviewed by human | REVIEW |

## Phase 1 — Pages & lead capture (MVP)

| ID | Task | Files in scope | Done when | Status |
|---|---|---|---|---|
| P-01 | Section components: Hero, IconCardGrid, StepFlow, FeatureList, CTABand, AudienceGrid | `components/sections/*` | Each renders from content props, responsive | REVIEW |
| P-02 | EcosystemGraphic (4 pillars connected, SVG, animated on reveal) | `components/sections/EcosystemGraphic.tsx`, `public/images/illustrations/` | Accessible (text alternative list), works without JS | REVIEW |
| P-03 | Home page | `app/page.tsx` | Hero → Ecosystem → pillars → activities teaser → CTA | REVIEW |
| P-04 | About page | `app/about/page.tsx` | All 8 blueprint sections present | REVIEW |
| P-05 | SkillAreaTabs (A–H) component | `components/sections/SkillAreaTabs.tsx` | Arrow-key tab nav, stacks as accordion on mobile | REVIEW |
| P-06 | School Skill Development page | `app/school-skill-development/page.tsx` | All 11 sections, CTAs wired per FLOW §4 | REVIEW |
| P-07 | Mentorship & Career page (+ career-pathway illustration) | `app/mentorship/page.tsx` | All 11 sections | REVIEW |
| P-08 | ProfessionNetwork graphic (12 member types) | `components/sections/ProfessionNetwork.tsx` | Profile-style cards + network lines | REVIEW |
| P-09 | SkillUp Circle page | `app/skillup-circle/page.tsx` | All 10 sections; membership tiers **without prices** | REVIEW |
| P-10 | JourneyArrow (Skills→Opportunities→Projects→Earnings→Growth) | `components/sections/JourneyArrow.tsx` | Horizontal desktop / vertical mobile | REVIEW |
| P-11 | Skill Economy page | `app/skill-economy/page.tsx` | All sections | REVIEW |
| P-12 | Gallery components: FeaturedImage, ImageGrid (category filter), ActivityCarousel, Lightbox | `components/gallery/*` | Keyboard + swipe; ESC closes lightbox | REVIEW |
| P-13 | Activities page + seed real photos into Storage & `gallery_items` | `app/activities/page.tsx`, `supabase/seed.sql` | Images ≤ 400 KB webp, captions present | REVIEW |
| P-14 | Security helpers (honeypot, min-fill-time, ip-hash, rate-limit call) + unit tests | `lib/security/*`, tests | Vitest green | REVIEW |
| P-15 | Enquiry form + Server Action + Resend emails | `components/forms/EnquiryForm.tsx`, `app/actions/submit-enquiry.ts`, `lib/schemas/enquiry.ts`, `lib/email/*` | E2E: submit → row in DB → 2 emails | REVIEW |
| P-16 | Contact page | `app/contact/page.tsx` | `?interest=` pre-selects checkbox | REVIEW |
| P-17 | Become-a-Mentor page + form + action | `app/become-a-mentor/*`, `forms/MentorForm.tsx`, `actions/submit-mentor.ts` | E2E pass | REVIEW |
| P-18 | Join (SkillUp interest) page + form + action | `app/join/*`, `forms/MembershipForm.tsx`, `actions/submit-membership.ts` | `?type=` pre-selects tier | REVIEW |
| P-19 | Partner request handling (masterclass / industry / school) via enquiry form variants | `actions/submit-partner.ts`, schema | E2E pass | REVIEW |
| P-20 | Privacy page + consent copy | `app/privacy/page.tsx` | Linked from every form & footer | REVIEW |
| P-21 | 404 page, loading states, error boundary | `app/not-found.tsx`, `app/error.tsx` | — | REVIEW |
| P-22 | Performance & a11y pass | any (fixes only) | Lighthouse mobile targets in ARCHITECTURE §8 met on all pages | NEXT |
| P-23 | Production launch: domain, env vars, Resend domain verification, final content placeholders filled | Vercel/Supabase dashboards | Live on official domain; CHECKLIST §6 signed | BLOCKED (needs official email, phone, domain from client) |

## Phase 2 — SkillUp Circle members — 🔒 LOCKED
Unlock condition: client defines membership benefits, access levels, fees and renewal terms.

| ID | Task |
|---|---|
| M-01 | Supabase Auth (email OTP) with `@supabase/ssr` |
| M-02 | `profiles` table + RLS (own row; public fields view) |
| M-03 | Profile create/edit (student / professional / mentor / founder / institutional) |
| M-04 | Admin approval workflow (interest → active member) |
| M-05 | Member directory with filters (profession, city, skills) |
| M-06 | Events & masterclasses listing + RSVP |
| M-07 | Membership payments (Razorpay) — needs pricing decision first |

## Phase 3 — Skill Economy marketplace — 🔒 LOCKED
Unlock condition: Phase 2 live + legal review of payments/escrow/terms.

| ID | Task |
|---|---|
| E-01 | Service listings by members |
| E-02 | Project requirement posts by businesses |
| E-03 | Proposals / applications |
| E-04 | Portfolio & reviews |
| E-05 | Payments & payouts |

---

## Prompt template for a task
```
Task: P-15 (Enquiry form + Server Action + Resend emails)
Read: HANDOVER.md, CONSTRAINTS.md, FLOW.md §2, ARCHITECTURE.md §5 (enquiries)
Only touch the files listed for P-15. List them before you start.
When done: run CHECKLIST.md, update HANDOVER.md and DIFFS.md.
```
