DECISIONS.md — NovaSkillHub Website

Log of why each library, pattern or structure was chosen — not just what. Format: one ADR-lite entry per decision. Never delete an entry; mark it Superseded by D-xxx instead. AI assistants: before proposing a change that contradicts an entry here, cite the entry and explain what changed.

D-001 · Next.js (App Router) as the framework
Date: 2026-12-01 · Status: Accepted
Context: The blueprint asks for a "modern, professional, visually rich" site with strong SEO (schools, mentors and partners will find it through search) and fast load on mobile networks in Tier 2/3 towns.
Decision: Next.js 15 App Router with static rendering by default.
Why: Static HTML for every content page = fast first paint and good SEO; Server Actions remove the need for a separate API for forms; next/image handles the photo-heavy galleries; team already ships React (Krudex standard).
Rejected: Plain React SPA (poor SEO, slower first paint); WordPress (client explicitly wants a custom, non-template feel; harder to keep fast); Astro (good fit, but team velocity is higher on Next.js).
D-002 · TypeScript strict mode
Why: Content objects for 6 long pages are typed so a missing field (e.g. a section without a heading) fails at build, not in production.
D-003 · Tailwind CSS v4 + CSS variable tokens
Why: Blueprint demands "consistent colour palette, typography and visual identity throughout". Tokens in one file (tokens.css) referenced by Tailwind keep everything consistent and let AI generate UI without inventing colours.
Rejected: CSS Modules (slower to iterate), component libraries like MUI (looks templated, heavy JS).
D-004 · Motion (motion/react) for animation — subtle only
Why: Blueprint wants "subtle scroll animations and interactive elements without affecting loading speed". Motion gives whileInView reveals with small bundle cost and built-in reduced-motion support.
Rule: fade/slide ≤ 24px, ≤ 400ms, once per element. No parallax on mobile, no scroll-jacking, no Lottie.
Rejected: GSAP (heavier, licence considerations for some plugins), AOS (unmaintained, jQuery-era).
D-005 · Supabase for data + storage
Context: Phase 1 needs to store form submissions and gallery metadata; Phase 2 needs auth + member profiles.
Why: Postgres with RLS, Storage for photos, and Auth ready for Phase 2 — one vendor, generous free tier, team familiarity.
Rejected: Google Sheets via Apps Script (no RLS, rate-limit issues, messy for Phase 2); Firebase (NoSQL is awkward for relational member/mentor/project data later).
D-006 · Server Actions + service role for form inserts (no anon insert policy)
Why: Keeps all validation, spam checks and rate-limiting on the server in one chain. Anon users cannot write to tables directly even if they find the anon key → no spam bots bypassing validation.
Trade-off: Service-role key must be guarded carefully (see CONSTRAINTS §3.3).
D-007 · Spam protection = honeypot + min fill time + IP-hash rate limit (no CAPTCHA)
Why: Many users are students on low-end phones; CAPTCHAs hurt conversion and accessibility. These three cheap layers stop most bots. Raw IPs are never stored (DPDP Act — data minimisation), only a salted hash.
Revisit if: > 20 spam submissions/week → add Cloudflare Turnstile (invisible mode) via a new decision.
D-008 · Resend for transactional email
Why: Simple API, React-email compatible, good deliverability, free tier is enough for enquiry volume. Each submission → (1) notification to team inbox, (2) short auto-reply to the submitter.
Rejected: Nodemailer + Gmail SMTP (rate limits, deliverability, app-password fragility).
D-009 · Content lives in /content/*.ts, not in JSX and not in a CMS
Why: The copy is long and client-approved. Keeping it in typed files separates "words" from "layout", makes client copy reviews a single diff, and stops AI from silently rewording text while editing components.
Rejected: Headless CMS (Sanity/Strapi) — no blog or frequent edits planned; adds cost and complexity. Revisit if the client wants to self-edit.
D-010 · No prices, payments or logins in Phase 1
Why: Blueprint states membership "benefits, access levels, fees and renewal terms will be defined separately". Building payments before that would be guesswork. SkillUp Circle "Join" = interest form until terms exist.
D-011 · Real photographs first, illustrations second, stock never (for people)
Why: Blueprint: "Prioritise authentic photographs from our actual activities… avoid excessive stock images." Illustrations (SVG) are used for concepts — ecosystem graphic, career pathways, Skills→Earnings journey, profession network.
D-012 · Fonts: Plus Jakarta Sans + Inter via next/font
Why: Friendly but professional; strong legibility at small sizes; self-hosted so no layout shift or Google Fonts request.
D-013 · Vercel Web Analytics instead of Google Analytics
Why: Cookieless → no consent banner needed; lighter script. Revisit if the client needs funnels/ads attribution.
D-014 · Brand colours — PROVISIONAL
Status: Proposed (needs client sign-off)
Decision: Until a NovaSkillHub brand kit is supplied, tokens use a provisional palette: Primary deep indigo #1E2A78, Accent saffron #F59E0B, Growth green #16A34A, Neutral slate scale. Chosen to feel educational, Indian and optimistic while passing AA contrast.
Action: Replace values in tokens.css when the brand kit arrives; log as D-0xx superseding this.
D-015 · Separate /become-a-mentor and /join pages instead of one giant contact form
Why: Mentors and members need different fields; a focused page per intent converts better and gives cleaner data. The general /contact form still exists for everything else with the 9 blueprint interest options.
Template for new entries
## D-0xx · <Decision title>
- **Date:** YYYY-MM-DD · **Status:** Proposed | Accepted | Superseded by D-0yy
- **Context:** what problem / constraint forced a choice
- **Decision:** what we chose
- **Why:** reasons, linked to blueprint or metrics
- **Rejected:** alternatives and why
- **Chosen by:** human | AI model name (log in MODELS.md too)