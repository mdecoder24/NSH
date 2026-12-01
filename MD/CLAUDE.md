# CLAUDE.md — NovaSkillHub Website (AI instructions)

> Global conventions for every AI coding agent on this repo. The same content is mirrored in `AGENTS.md` (Codex / Antigravity / Cursor read that file). **Edit both together.**

## 0. Read order at the start of every session
1. `HANDOVER.md` — where we left off
2. `CONSTRAINTS.md` — what you must never do
3. `ROADMAP.md` — pick the **one** task marked `NEXT`
4. `ARCHITECTURE.md` + `FLOW.md` — only the sections your task touches
5. `DEPENDENCIES.md` — before writing any `import`

At the end of every session: update `HANDOVER.md`, append to `DIFFS.md`, log any new decision in `DECISIONS.md`, log your model in `MODELS.md`, record any hallucination/bug in `BUGS.md`.

## 1. Project in one paragraph
Marketing + lead-capture website for **NovaSkillHub**, a Hyderabad-based skill-development and mentorship initiative focused on rural and Tier 2/3 learners. Four pillars: School Skill Development, Mentorship & Career Development, SkillUp Circle (community), Skill Economy. Built by Krudex Global. Copy comes verbatim from the client blueprint and lives in `/content`.

## 2. Tech stack (do not deviate)
Next.js 15 App Router · React 19 · TypeScript strict · Tailwind CSS v4 · motion/react · lucide-react · embla-carousel-react · react-hook-form + zod · Supabase (Postgres + Storage) · Resend · Vercel. Package manager: **pnpm**.

## 3. Commands
```bash
pnpm dev            # local dev on :3000
pnpm build          # must pass before any PR
pnpm lint           # eslint, zero warnings
pnpm typecheck      # tsc --noEmit
pnpm test           # vitest (schemas, security helpers)
pnpm test:e2e       # playwright (forms, nav) — needs pnpm dev running
supabase db diff -f <name>   # create a new migration (never edit old ones)
```

## 4. Code conventions
- **Server Components by default.** Add `"use client"` only when the component needs state, effects, or browser APIs.
- File names: `kebab-case.tsx` for routes, `PascalCase.tsx` for components, `camelCase.ts` for utils.
- One component per file. Props typed with an exported `type XProps`.
- Imports use the `@/` alias (`@/components/ui/Button`). No deep relative `../../../`.
- No default exports except Next.js route files (`page.tsx`, `layout.tsx`, etc.).
- Data fetching only in Server Components or Server Actions — never `useEffect` + fetch.
- All user input is validated with the **shared zod schema** in `src/lib/schemas/` on both client and server.
- Errors: Server Actions return `{ ok: false, fieldErrors?, message? }`, never throw to the client.
- No `console.log` in committed code (use `console.error` in server catch blocks only).

## 5. Styling conventions
- Use Tailwind utilities mapped to tokens: `bg-primary`, `text-ink`, `bg-accent`, `text-muted`, `rounded-card`, `shadow-card`. **Never hard-code hex values** or arbitrary values like `bg-[#123456]`.
- Type scale: `text-display` (hero), `text-h1`…`text-h4`, `text-body`, `text-small`. Headings font = Plus Jakarta Sans, body = Inter.
- Spacing rhythm: section padding `py-16 md:py-24`; container `max-w-7xl px-4 md:px-6`.
- Cards: `rounded-card bg-surface shadow-card p-6`, hover lift `hover:-translate-y-1 transition`.
- Mobile-first. Every new section must be checked at 360px width.
- Animation: wrap with `<Reveal>` (our motion wrapper). Do not call `motion` directly in pages. Respect reduced motion (Reveal handles it).
- Images: always `next/image` with `alt`, `sizes`, and explicit aspect ratio. Hero images get `priority`; nothing else does.
- Icons: `lucide-react` only, `size={24} strokeWidth={1.75}` default, `aria-hidden` when decorative.

## 6. Content rules
- Copy comes from `/content/*.ts`. **Do not reword it.** If a layout needs shorter text, ask.
- Brand spelling: **NovaSkillHub**, **SkillUp Circle**, **Skill Economy**.
- Never invent numbers, testimonials, partner logos, mentor names, or contact details. Use the `TODO_` placeholders in `src/config/site.ts`.
- Indian English spelling (organise, programme only where blueprint uses it — blueprint uses "program"; follow the blueprint).

## 7. Accessibility (non-negotiable)
- Semantic landmarks: one `<h1>` per page, ordered headings, `<nav>`, `<main>`, `<footer>`.
- All interactive elements reachable by keyboard with a visible focus ring (`focus-visible:ring-2 ring-accent`).
- Form inputs have `<label>`; errors linked with `aria-describedby`; error summary announced with `role="alert"`.
- Colour contrast AA minimum. Don't convey meaning with colour alone.

## 8. How to work with me (the human)
- **One ROADMAP task per prompt.** State the task ID at the top of your reply.
- Before editing, list the files you plan to touch. If it's more than the task scope, stop and ask.
- Prefer small diffs. Never rewrite a whole file to change a few lines.
- If you're unsure whether a package/API exists, say so — do not guess. (See `BUGS.md` for past hallucinations.)
- After coding, run through `CHECKLIST.md` and paste the results.
- Never commit, push, or run migrations against the remote DB unless I say so.
