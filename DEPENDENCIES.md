# DEPENDENCIES.md — Approved package list

> **AI must not install anything not listed under Approved.** To add one: propose it (name, why, size, alternatives) → human approves → add here + `DECISIONS.md` entry.
> Versions are minimum majors; exact versions are pinned by `pnpm-lock.yaml`.

Last reviewed: 2026-12-01

---

## ✅ Approved — runtime (`dependencies`)

| Package | Version | Purpose | Notes |
|---|---|---|---|
| `next` | ^15 | Framework | App Router only |
| `react`, `react-dom` | ^19 | UI | |
| `@supabase/supabase-js` | ^2 | DB + Storage client | |
| `server-only` | latest | Guards server modules from client import | Use in `server-admin.ts`, email, security |
| `zod` | ^3 (or ^4 if already chosen at F-01 — pick one, never both) | Schema validation | |
| `react-hook-form` | ^7 | Form state | |
| `@hookform/resolvers` | ^3 | zod ↔ RHF bridge | |
| `motion` | ^11 | Animation | Import from `motion/react`. **Not** `framer-motion` |
| `lucide-react` | latest | Icons | Only icon set |
| `embla-carousel-react` | ^8 | Carousels | |
| `resend` | ^4 | Transactional email | Server only |
| `clsx` | ^2 | Conditional classes | |
| `tailwind-merge` | ^2 | Merge Tailwind classes in `cn()` | |
| `@vercel/analytics` | ^1 | Cookieless analytics | |

## ✅ Approved — dev (`devDependencies`)

| Package | Purpose |
|---|---|
| `typescript` | |
| `@types/node`, `@types/react`, `@types/react-dom` | |
| `tailwindcss` ^4, `@tailwindcss/postcss` | Styling |
| `eslint`, `eslint-config-next` | Lint |
| `prettier`, `prettier-plugin-tailwindcss` | Format |
| `vitest`, `@vitejs/plugin-react` | Unit tests |
| `@playwright/test` | E2E tests |
| `@axe-core/playwright` | Automated a11y checks in E2E |
| `supabase` (CLI) | Migrations, type generation |

## 🟡 Pre-approved for later phases (do NOT install before the phase unlocks)

| Package | Phase | Purpose |
|---|---|---|
| `@supabase/ssr` | 2 | Auth cookies in App Router |
| `razorpay` | 2 (M-07) | Membership payments — needs pricing decision |
| `@react-email/components` | 1 (optional) | Nicer email templates — approve at P-15 if plain HTML isn't enough |

## ❌ Banned (and what to use instead)

| Don't use | Use instead | Why |
|---|---|---|
| `framer-motion` | `motion` | Renamed package; avoid duplicates |
| `axios`, `node-fetch` | native `fetch` | Built-in |
| `moment`, `dayjs`, `date-fns` | `Intl.DateTimeFormat` | Only simple date formatting needed |
| `lodash` | native JS | Bloat |
| `jquery`, `aos`, `wow.js` | `motion` | Legacy |
| `gsap`, `lottie-react`, `three` | — | Heavy; not in design brief |
| `react-icons`, `@heroicons/*`, `font-awesome` | `lucide-react` | One icon set |
| `swiper`, `react-slick`, `slick-carousel` | `embla-carousel-react` | One carousel lib |
| `@mui/*`, `antd`, `chakra-ui`, `bootstrap` | Tailwind + own `ui/` | Templated look, heavy |
| `formik`, `yup` | `react-hook-form` + `zod` | One form/validation stack |
| `nodemailer` | `resend` | D-008 |
| `@supabase/auth-helpers-nextjs` | `@supabase/ssr` (Phase 2) | Deprecated |
| `styled-components`, `@emotion/*` | Tailwind | One styling system |
| `next-seo` | Next.js Metadata API | Built-in |
| Any package with < 10k weekly downloads | ask | Supply-chain risk |

## Verification before any install
```bash
pnpm view <pkg> version time.modified repository.url   # does it exist? maintained?
pnpm why <pkg>                                          # already present transitively?
```
Hallucinated package names are a known AI failure — if `pnpm view` errors, the package does not exist. Log it in `BUGS.md` as `H-###`.
