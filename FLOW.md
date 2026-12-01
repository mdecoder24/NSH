# FLOW.md — How data moves through the NovaSkillHub site

> Diagrams render on GitHub / VS Code (Mermaid). Phase 1 has **no auth and no client-side state store** — keep it that way until ROADMAP Phase 2.

Last updated: 2026-12-01

---

## 1. System overview

```mermaid
flowchart LR
    U[Visitor<br/>mobile / desktop] -->|HTTPS| V[Vercel Edge / CDN]
    V -->|static HTML + JS| U
    V --> N[Next.js app<br/>Server Components + Server Actions]
    N -->|service-role insert| DB[(Supabase Postgres<br/>RLS on)]
    N -->|anon select published| DB
    N -->|send| R[Resend]
    R -->|notification| T[NSH team inbox]
    R -->|auto-reply| U
    ST[(Supabase Storage<br/>activities bucket)] -->|public image URLs| NI[next/image optimiser]
    NI --> U
```

## 2. Form submission flow (Contact, Mentor, Partner, Membership)

```mermaid
sequenceDiagram
    autonumber
    actor V as Visitor
    participant F as Form (client component)
    participant SA as Server Action
    participant DB as Supabase (service role)
    participant RS as Resend

    V->>F: Fill fields + tick consent
    F->>F: zod validate (instant field errors)
    F->>SA: submit(formData) incl. honeypot + startedAt
    SA->>SA: 1. honeypot empty?  else → fake success, drop
    SA->>SA: 2. now - startedAt ≥ 3s?  else → fake success, drop
    SA->>SA: 3. zod.safeParse (server)  else → return field errors
    SA->>DB: 4. rpc check_rate_limit(table, ip_hash, 1h, 5)
    DB-->>SA: allowed? else → "Too many requests" error
    SA->>DB: 5. insert row (status = 'new')
    DB-->>SA: id
    SA->>RS: 6. team notification + auto-reply (non-blocking)
    RS-->>SA: ok / error (logged, not shown to user)
    SA-->>F: { ok: true }
    F-->>V: Success state + "We'll get back to you within 2 working days"
```

**Rules**
- Steps 1–5 are mandatory and in this order (CONSTRAINTS §3.1).
- Email failure must **not** fail the submission — the row is already saved; error is logged to Vercel logs.
- Bots get a *fake* success so they don't learn what tripped them.
- The raw IP never leaves the Server Action — only `sha256(ip + IP_HASH_SALT)` is stored.

## 3. Gallery / Activities read flow

```mermaid
flowchart TD
    A[Build or ISR revalidate every 1h] --> B[Server Component<br/>/activities, home carousel]
    B -->|anon client: select * from gallery_items<br/>where published = true order by sort_order| C[(Supabase)]
    C --> B
    B --> D[Render FeaturedImage + ImageGrid<br/>with next/image from Storage URL]
    D --> E[Client: Lightbox / Carousel<br/>hydrates only interactive parts]
```

Adding photos: Admin uploads to Storage bucket `activities` → inserts `gallery_items` row in Supabase dashboard with `published = false` → reviews → flips to `true`. Site picks it up on next revalidate (≤ 1h) or via `revalidatePath('/activities')`.

## 4. CTA routing (blueprint buttons → destinations)

```mermaid
flowchart LR
    subgraph School page
      S1[Explore Our Programs] --> SA1["#skill-areas"]
      S2[Partner With Us] --> C1["/contact?interest=institutional"]
      S3[Bring Skill Development to Your School] --> C2["/contact?interest=school"]
    end
    subgraph Mentorship page
      M1[Explore Mentorship] --> MA1["#offers"]
      M2[Become a Mentor / Join Our Mentor Network] --> BM["/become-a-mentor"]
      M3[Become an Industry Partner / Organise a Masterclass] --> C3["/contact?interest=corporate"]
    end
    subgraph SkillUp Circle
      K1[Become a Member / Join SkillUp Circle] --> J["/join"]
      K2[Explore the Community / Explore Membership] --> KA1["#membership-model"]
      K3[Become a Community Contributor] --> J2["/join?type=mentor"]
    end
    X[Contact Our Team] --> CT["/contact"]
```

`?interest=` pre-selects the matching checkbox in the enquiry form; `?type=` pre-selects membership type. Mapping lives in `src/config/site.ts → ctaRoutes`.

## 5. State

| State | Where | Lifetime |
|---|---|---|
| Form field values / errors | react-hook-form (local component) | until submit |
| Submission result | `useActionState` | until page leave |
| Mobile nav open | `useState` in `MobileNav` | page |
| Skill-area tab, lightbox index | `useState` | page |
| Pre-selected interest | URL search param | URL |

No global store (Redux/Zustand/Context) — none needed in Phase 1.

## 6. Auth (Phase 2 — not yet built)

```mermaid
sequenceDiagram
    actor M as Member
    participant A as Supabase Auth (email OTP)
    participant P as profiles table (RLS: own row)
    M->>A: request OTP
    A-->>M: email code
    M->>A: verify
    A-->>M: session cookie (@supabase/ssr)
    M->>P: create/update own profile
    Note over P: Membership approval by admin sets profiles.status = 'active'
```
Locked until ROADMAP Phase 2. Do not implement.

## 7. Personal data inventory (for /privacy page)

| Data | Collected by | Purpose | Retention |
|---|---|---|---|
| Name, email, phone, role, organisation, message | All forms | Respond to enquiry / application | 24 months, then delete or anonymise |
| Interests, membership type, expertise | Forms | Route to right team | same |
| IP hash | Server Action | Rate limiting | 30 days (scheduled delete) |
| Analytics (cookieless, aggregated) | Vercel | Traffic stats | per Vercel policy |
