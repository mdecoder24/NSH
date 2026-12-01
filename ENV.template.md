# ENV.template.md — Every secret & setting, in plain English

> This file explains each environment variable. **It never contains real values.**
> Real values live in `.env.local` (local, git-ignored) and in Vercel → Project → Settings → Environment Variables.
> `NEXT_PUBLIC_` = visible in the browser. Anything without that prefix must stay server-side.

---

## Copy-paste skeleton for `.env.local`
```bash
# --- Site ---
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# --- Supabase ---
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# --- Email (Resend) ---
RESEND_API_KEY=
EMAIL_FROM=
EMAIL_TEAM_INBOX=

# --- Security ---
IP_HASH_SALT=
```
Also create `.env.example` with the same keys and **empty** values, committed to git.

---

## Variable-by-variable

### `NEXT_PUBLIC_SITE_URL`
- **What:** The site's own base address, used for canonical URLs, sitemap, Open Graph links and links inside emails.
- **Public?** Yes (it's just the domain).
- **Values:** `http://localhost:3000` locally · Vercel preview: leave unset (code falls back to `VERCEL_URL`) · Production: the official domain from the client (HANDOVER Q3).
- **If wrong:** Social share previews and sitemap point to the wrong site.

### `NEXT_PUBLIC_SUPABASE_URL`
- **What:** The address of our Supabase project (database + photo storage).
- **Where to find:** Supabase Dashboard → Project Settings → API → *Project URL*.
- **Public?** Yes — safe in the browser.
- **If wrong:** Gallery images and activity list fail to load.

### `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **What:** The "visitor" key. It can only do what RLS policies allow — in our case, read *published* gallery items. It cannot read form submissions.
- **Where:** Supabase → Project Settings → API → *anon / public* key (newer projects: *publishable* key).
- **Public?** Yes, by design. Safety comes from RLS, not from hiding this key.
- **If wrong:** Gallery is empty.

### `SUPABASE_SERVICE_ROLE_KEY` 🔴
- **What:** The master key — bypasses all security rules. Used only by Server Actions to save form submissions.
- **Where:** Supabase → Project Settings → API → *service_role* key (newer projects: *secret* key).
- **Public?** **NEVER.** Never prefix with `NEXT_PUBLIC_`, never paste into chat, never log it.
- **If leaked:** Anyone can read every enquiry (names, phones, emails). Rotate immediately (ROLLBACK §9).
- **If wrong:** Forms fail with "Something went wrong".

### `RESEND_API_KEY` 🔴
- **What:** Lets the site send emails (team notifications + auto-replies).
- **Where:** resend.com → API Keys → create with *Sending access* only, restricted to our domain.
- **Public?** No.
- **If leaked:** Someone could send spam as NovaSkillHub. Revoke in Resend.
- **If wrong/missing:** Submissions still save; emails silently fail (logged).

### `EMAIL_FROM`
- **What:** The "From" address on emails, e.g. `NovaSkillHub <hello@yourdomain>`.
- **Rule:** Domain must be verified in Resend (SPF/DKIM records added in DNS). Until then use `onboarding@resend.dev` for testing only.
- **Blocked by:** HANDOVER Q1 / Q3.

### `EMAIL_TEAM_INBOX`
- **What:** Where new-enquiry notifications go. Comma-separate multiple addresses.
- **Blocked by:** HANDOVER Q7.

### `IP_HASH_SALT` 🔴
- **What:** A random secret mixed into visitor IP addresses before hashing, so we can rate-limit spam without storing real IPs (privacy).
- **Generate:** `openssl rand -hex 32`
- **Public?** No.
- **Note:** Changing it resets rate-limit memory (harmless).

---

## Platform-provided (don't set manually)
| Var | Set by | Used for |
|---|---|---|
| `VERCEL_URL` | Vercel | Fallback site URL on preview deploys |
| `VERCEL_ENV` | Vercel | `production` / `preview` / `development` — e.g. suppress emails on preview |
| `NODE_ENV` | Next.js | |

## Environment matrix
| Var | Local | Preview | Production |
|---|---|---|---|
| Supabase project | local CLI (`supabase start`) or dev project | **dev** project | **prod** project |
| Resend | test key, `onboarding@resend.dev` | test key, emails only to team | live key, verified domain |
| `IP_HASH_SALT` | any | own value | own value |

## Phase 2 additions (not yet)
`RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` 🔴, `RAZORPAY_WEBHOOK_SECRET` 🔴 — will be documented here when M-07 unlocks.
