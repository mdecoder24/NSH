ARCHITECTURE.md — NovaSkillHub Website

High-level map of the stack, database, routes and components. Read this before touching any code. Source of truth for content: NSH Blueprint (NSH_BP.docx). Source of truth for why: DECISIONS.md.

Last updated: 2026-12-01

1. What this site is

A modern, visually rich, fully responsive website for NovaSkillHub (Hyderabad, Telangana) presenting its four pillars and capturing leads:

School Skill Development
Mentorship & Career Development
SkillUp Circle (membership community)
Skill Economy (skills → projects → earnings)

Phase 1 is a marketing + lead-capture site (no logins, no payments). Later phases add member profiles and the Skill Economy (see ROADMAP.md).

2. Stack
Layer	Choice	Notes
Framework	Next.js 15 (App Router) + React 19	Static rendering by default; Server Actions for forms
Language	TypeScript (strict)	No any without a comment explaining why
Styling	Tailwind CSS v4 + CSS variables in src/styles/tokens.css	Single palette & type scale site-wide
Animation	Motion (motion/react, formerly Framer Motion)	Subtle scroll reveals only; respects prefers-reduced-motion
Icons	lucide-react	Only icon library
Carousel	embla-carousel-react	Activity galleries
Validation	zod	Shared schemas client + server
Forms	react-hook-form + @hookform/resolvers	
Database / Storage	Supabase (Postgres + Storage)	RLS on every table
Email	Resend	Enquiry notifications to the NSH team + auto-reply
Hosting	Vercel	Preview deploy per branch
Analytics	Vercel Web Analytics	Cookieless; no consent banner needed
Fonts	next/font — Plus Jakarta Sans (headings) + Inter (body)	Self-hosted, no layout shift
3. Directory structure
novaskillhub/
├── content/                    # Client copy from the blueprint (DO NOT REWORD)
│   ├── about.ts
│   ├── school.ts
│   ├── mentorship.ts
│   ├── skillup-circle.ts
│   ├── skill-economy.ts
│   └── contact.ts
├── public/
│   └── images/
│       ├── activities/         # Real NSH photos (never delete) — optimised .webp
│       ├── illustrations/      # SVG illustrations (pillars, ecosystem, journeys)
│       └── og/                 # Open Graph images per page
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Fonts, <Header/>, <Footer/>, analytics
│   │   ├── page.tsx            # Home
│   │   ├── about/page.tsx
│   │   ├── school-skill-development/page.tsx
│   │   ├── mentorship/page.tsx
│   │   ├── skillup-circle/page.tsx
│   │   ├── skill-economy/page.tsx
│   │   ├── activities/page.tsx         # Activities & Impact gallery
│   │   ├── contact/page.tsx
│   │   ├── become-a-mentor/page.tsx
│   │   ├── join/page.tsx               # SkillUp Circle membership interest
│   │   ├── privacy/page.tsx
│   │   ├── actions/                    # Server Actions (one file per form)
│   │   │   ├── submit-enquiry.ts
│   │   │   ├── submit-mentor.ts
│   │   │   └── submit-membership.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── layout/   Header, MobileNav, Footer, Container, Section
│   │   ├── ui/       Button, Card, Badge, Input, Select, Textarea, Checkbox, Toast
│   │   ├── sections/ Hero, PillarGrid, EcosystemGraphic, StepFlow, FeatureList,
│   │   │             SkillAreaTabs, IconCardGrid, AudienceGrid, CTABand,
│   │   │             ProfessionNetwork, JourneyArrow, StatsPlaceholder(none — see CONSTRAINTS)
│   │   ├── gallery/  FeaturedImage, ImageGrid, ActivityCarousel, Lightbox
│   │   └── forms/    EnquiryForm, MentorForm, MembershipForm, FormField, Honeypot
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── server-admin.ts # service-role client (server only)
│   │   │   └── public.ts       # anon client (gallery reads)
│   │   ├── email/resend.ts     # send notification + auto-reply
│   │   ├── schemas/            # zod schemas (enquiry, mentor, membership)
│   │   ├── security/           # honeypot, min-fill-time, rate-limit helpers
│   │   └── seo.ts              # metadata builder
│   ├── config/
│   │   ├── site.ts             # name, contact placeholders, nav, social links
│   │   └── interests.ts        # "I am interested in" options (from blueprint)
│   └── styles/
│       ├── globals.css
│       └── tokens.css          # colours, radii, shadows, type scale
├── supabase/
│   ├── migrations/
│   └── seed.sql                # gallery_items seed from real photos
└── docs/  (these 15 .md files)
4. Routes & page sections
Route	Blueprint section	Key sections / components
/	Overview + Design §6	Hero → EcosystemGraphic (4 pillars) → pillar teasers → Activities carousel → Who We Serve → CTABand
/about	1. About	Intro, Vision, Mission (list), 8 Core Objectives (IconCardGrid), Philosophy, Approach (StepFlow: Learn→Access→Practice→Get Guided→Grow), Who We Serve, Long-Term Vision, Belief
/school-skill-development	3. School	Hero (2 CTAs), Education Gap, 5 Elements, SkillAreaTabs (A–H), Teacher Training, StepFlow (6 steps), Infrastructure (Labs/LMS/SMS cards), Mentorship & Competitions, Who Can Partner, Outcomes, CTA
/mentorship	4. Mentorship	Hero, Why, 7 Offers, Masterclasses, Career Readiness, StepFlow (Connect→Match→Learn→Interact→Progress), Mentor Network, Rural focus, Become a Mentor, Partner, CTA
/skillup-circle	5. SkillUp Circle	Hero, Why, ProfessionNetwork (12 member types), Benefits (8), Activities, StepFlow (6), Membership Model (5 tiers — no prices), Values, Vision, Join CTA
/skill-economy	Skill Economy	Hero, JourneyArrow (Skills→Opportunities→Projects→Earnings→Growth), How it works, Opportunities per member, Ways to Earn, For Businesses, Rural Talent, CTA
/activities	Design §1	Featured image, filterable ImageGrid, ActivityCarousel, Lightbox (title, location, date, description)
/contact	Contact	Connect With Us list, Partner With Us cards, How We Work Together, Get in Touch details, EnquiryForm
/become-a-mentor	Mentorship §9	Short pitch + MentorForm
/join	SkillUp §10	Membership type picker + MembershipForm (interest only, Phase 1)
/privacy	—	Data-use notice required by forms (DPDP Act 2023)

CTA button → destination map lives in src/config/site.ts (ctaRoutes) so every blueprint button resolves to one place.

5. Database schema (Supabase / Postgres)

All tables: id uuid pk default gen_random_uuid(), created_at timestamptz default now(), RLS enabled.

enquiries (Contact form)
column	type	notes
full_name	text not null	2–100 chars
organisation	text	optional
email	citext not null	
phone	text not null	E.164-ish, India default +91
role	text not null	"Your Role / Profession"
interests	text[] not null	values from config/interests.ts (9 options)
message	text not null	10–2000 chars
source_page	text	route the form was on
consent	boolean not null	must be true
status	enquiry_status default 'new'	enum: new, contacted, in_progress, closed, spam
ip_hash	text	sha256(ip + salt) for rate limiting — never raw IP
mentor_applications

full_name, email, phone, linkedin_url, current_role, organisation, expertise text[], experience_years int, mentoring_mode (online|offline|both), city, bio, consent, status (new|shortlisted|onboarded|declined), ip_hash.

partner_requests (Become an Industry Partner / Organise a Masterclass / Bring Skill Development to Your School)

org_name, contact_name, email, phone, partner_type (school|college|corporate|ngo|investor|government|other), request_type (school_program|masterclass|industry_partner|investment|other), city, message, consent, status, ip_hash.

membership_interest (SkillUp Circle — Phase 1)

full_name, email, phone, membership_type (student|professional|mentor|founder|institutional), profession, city, interests text[], message, consent, status, ip_hash.

gallery_items (Activities & Impact)

title, location, event_date date, description, image_path (Storage key), category (school_visit|workshop|masterclass|mentorship|institutional|pilot), featured bool, sort_order int, published bool default false, minors_consent bool default false.

RLS summary
table	anon	authenticated	service_role
enquiries / mentor_applications / partner_requests / membership_interest	none (inserts go through Server Action using service role)	none	all
gallery_items	select where published = true	same	all
Functions
check_rate_limit(p_table text, p_ip_hash text, p_window interval, p_max int) returns boolean — security definer; counts rows by ip_hash in window.
Storage
Bucket activities (public read, service-role write). Images ≤ 400 KB webp, 3 sizes generated by next/image.
6. Component conventions
Server Components by default. "use client" only for: forms, carousel, lightbox, mobile nav, SkillAreaTabs, motion wrappers.
Page content is imported from /content/*.ts (typed objects), never hard-coded in JSX — keeps client copy in one reviewable place.
Sections are composable: each page = array of <Section> blocks. New layout ideas = new section component, not page-specific hacks.
Each form = FormComponent (client) + schema (shared) + action (server). No API routes for forms.
7. Third-party services
Service	Used for	Env vars
Supabase	DB, Storage	NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
Resend	Emails	RESEND_API_KEY, EMAIL_FROM, EMAIL_TEAM_INBOX
Vercel	Hosting, analytics	(platform-managed)
—	IP hashing salt	IP_HASH_SALT
8. Non-functional targets
Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95
LCP < 2.5 s on 4G; CLS < 0.1; total JS on content pages < 150 KB gzipped
WCAG 2.1 AA (contrast, keyboard nav, focus rings, alt text on every photo)
Breakpoints: 360 / 768 / 1024 / 1280 / 1536