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
D-016 · White canvas everywhere
Date: 2026-12-01 · Status: Accepted
Context: Kushwant asked for a white background in the build prompt.
Decision: canvas and surface tokens are white on every page, header and footer. Depth comes from hairlines, photographs and the card shadow. D-014 colours are used only for type, lines and controls.
Rejected: tinted or dark section bands.
Chosen by: human
D-017 · Route-map visual language
Date: 2026-12-01 · Status: Proposed (needs sign-off)
Context: The blueprint asks for graphics that show pillars, people and steps connecting, without excessive decoration.
Decision: one line colour per pillar (School indigo, Mentorship saffron, SkillUp Circle green, Skill Economy ink). Process and network graphics are drawn as routes and stations.
Why: the drawings explain connection, use only D-014 colours, and need no extra library.
Chosen by: Claude Opus 5.5
D-018 · Bundled photos until Supabase is connected
Date: 2026-12-01 · Status: Accepted for Phase 1 development
Decision: the gallery reads Supabase when its env vars exist; otherwise it shows the photos in public/images/activities. Blueprint images 2, 3, 4 and 11 are excluded under the minors rule until the client confirms consent.
Chosen by: Claude Opus 5.5
D-019 · Real 3D without a 3D library
Date: 2026-12-01 · Status: Superseded by D-024 (3D requested by Kushwant; approach needs sign-off)
Context: Kushwant asked for a 3D, better-looking site. DEPENDENCIES.md bans `three` as heavy and outside the design brief.
Decision: a small hand-written WebGL 2 renderer in src/lib/scene3d, fetched only when a scene is on screen. Still renders show with reduced motion, data saver or no WebGL 2. Every scene has a pause control. Photo wall, coverflow and tilting cards use CSS 3D transforms. No new package; tokens.css and CSP unchanged.
Rejected: `three` (banned), Spline embeds (third-party script), pre-rendered video (heavy).
Chosen by: human (3D), Claude Opus 5.5 (approach)
D-020 · Depth and motion system
Date: 2026-12-01 · Status: Proposed (shadows and animation requested by Kushwant; details need sign-off)
Context: Kushwant asked for a better UI with shadow effects and animations. ARCHITECTURE section 2 says "subtle scroll reveals only", so this goes further than the original brief.
Decision: tokens.css gains layered, ink-tinted shadows (card, lift, float, photo, ball). Motion is CSS: scroll-driven entrances, hero entrance, scroll progress line, image parallax, hover and press states. Nothing loops without a pause control, and reduced motion switches all of it off. Browsers without scroll-driven animations show the content at rest.
Rejected: a page-transition or animation library (not approved, JS budget).
Chosen by: human (request), Claude Opus 5.5 (details)
D-021 · One page structure
Date: 2026-12-01 · Status: Proposed (better organisation requested by Kushwant; details need sign-off)
Context: pages ran to 11,500px with no way to see where you are, four card styles and colours that changed without meaning.
Decision: About and the four pillar pages share one structure: hero, intro strip, then a section map (a route with one stop per section, labels from the blueprint) beside the content. One card grid, one checklist panel, one photo frame, one colour per page. Rules between sections removed. tokens.css: smaller h1/h2 maximum, larger card radius. No copy changed, order unchanged.
Chosen by: human (request), Claude Opus 5.5 (details)
D-022 · Client logo in use
Date: 2026-12-01 · Status: Accepted for use (requested by Kushwant); spelling and vector master open
Decision: the symbol from `NSH Logo.jpeg` is hand-traced to public/images/brand/mark.svg for white backgrounds and used in the header, footer, phone menu and favicon. The name is set as "NovaSkillHub" per CONSTRAINTS section 4, not "NovaSKillHub" as in the image. The image's tagline and service row (including "SaaS") are not used: they are not in the blueprint. D-014 colours unchanged.
Rejected: placing the JPEG (black background).
Chosen by: human (use the logo), Claude Opus 5.5 (tracing)
D-023 · Bharat 2047 section on Home
Date: 2026-12-01 · Status: Accepted (requested by Kushwant); wording needs client sign-off
Context: Kushwant asked for a connecting-people visual on the landing page telling Bharat 2047. The blueprint does not mention it.
Decision: heading "Bharat 2047" (his words) with a live 3D scene of linked people and a network forming 2047. All other text is verbatim blueprint copy (About vision, SkillUp Circle chain). No government emblem, logo, slogan or claim of affiliation, and no map of India. The scene sways instead of spinning so the number stays readable.
Chosen by: human (topic), Claude Opus 5.5 (design)
D-024 · Flat design; 3D removed
Date: 2026-12-01 · Status: Accepted (requested by Kushwant). Supersedes D-019 and the 3D parts of D-020 and D-023.
Context: Kushwant asked for a normal website with much less 3D.
Decision: the WebGL renderer, its scenes and still renders, the curved photo wall, coverflow, tilting cards, glossy balls, raised buttons, parallax and scroll progress line are deleted. Heroes and pillar cards show real activity photos. One soft shadow scale, flat buttons, a short fade on scroll. D-021 structure and all copy unchanged.
Rejected: keeping one 3D scene (the request was for a normal site).
Chosen by: human (request), Claude Opus 5.5 (details)
D-025 · Dark mode
Date: 2026-12-01 · Status: Accepted (requested by Kushwant); dark palette needs sign-off
Decision: tokens.css gains a second set of values under :root[data-theme="dark"]; components keep using the same tokens. A header toggle (client component ThemeToggle) saves the choice in localStorage; a small inline script in the root layout applies it before first paint. White (D-016) stays the default and the system setting is not followed. Security headers unchanged.
Rejected: a theme package (not approved), per-component dark: classes (two palettes to maintain).
Chosen by: human (request), Claude Opus 5.5 (details)
D-026 · Redesign: rising bars
Date: 2026-12-01 · Status: Proposed (full redesign requested by Kushwant; colours and look need sign-off). Supersedes D-017 and the layout half of D-021; narrows D-016 (the page stays white, but panels and the footer may be solid colour).
Context: Kushwant rejected the flat card design outright. It looked like a template: small photos, one card grid, dots and lines, every section at one volume.
Decision: one motif from the client logo, the slanted rising bar, used for pillar columns, photo crops, steps and the closing band. Palette taken from the logo (blue, gold, navy; green kept). Solid colour panels, one per pillar, with fixed fills in both themes. Larger type and photos, bento cards, typographic rows. The side section map becomes a sticky bar. Copy, order, forms and routes unchanged. Home shows the pillars in the hero, so EcosystemGraphic is replaced by RisingPillars.
Rejected: 3D (D-024), stock photos, new fonts or packages.
Chosen by: human (request), Claude Opus 5.5 (design)
D-028 · Drawn by hand: the exercise book
Date: 2026-12-01 · Status: Proposed (full freedom given by Kushwant; asked for a human touch and scroll effects based on edtech). Supersedes the D-026 layout; keeps its palette. D-027 (chapters) lives on feat/p-12-gallery-clarity and is not used here.
Context: five designs were rejected as looking AI-made. All were arrangements of clean cards.
Decision: the site looks like a student's exercise book: white squared and ruled paper, pen marks, highlighter, taped photo prints, index cards, a class register and a school blackboard. Scroll effects come from learning: a pencil draws the route, chalk writes Bharat 2047, a highlighter sweeps, a pen ticks the register, prints swing on a classroom string, a paper plane leaves. All flat 2D (D-024), driven by scroll position in two small client components (Scrub, PencilRoute); nothing loops; reduced motion and no-JS show the finished drawing. One handwriting font, Kalam (Indian Type Foundry, via next/font, no package), for labels and a few key lines only; headings stay Plus Jakarta Sans and body Inter. tokens.css: smaller display sizes, paper, highlighter, board, wood and print colours.
Rejected: gsap and lottie (banned), 3D, stock or generated illustration, pinning text-heavy sections.
Chosen by: human (request), Claude Opus 5.5 (design)
Template for new entries
## D-0xx · <Decision title>
- **Date:** YYYY-MM-DD · **Status:** Proposed | Accepted | Superseded by D-0yy
- **Context:** what problem / constraint forced a choice
- **Decision:** what we chose
- **Why:** reasons, linked to blueprint or metrics
- **Rejected:** alternatives and why
- **Chosen by:** human | AI model name (log in MODELS.md too)