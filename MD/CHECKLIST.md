# CHECKLIST.md — Prove the AI's code works before approving a diff

> Run the relevant sections for every task. The AI pastes results in its reply; the human spot-checks. **A diff with any unchecked box in §1 is rejected.**

---

## §1. Always (every diff)
- [ ] Task ID stated; diff only touches files listed for that task in `ROADMAP.md`
- [ ] `pnpm typecheck` — 0 errors
- [ ] `pnpm lint` — 0 errors, 0 warnings
- [ ] `pnpm build` — succeeds; no new "dynamic" route where static was expected
- [ ] `pnpm test` — green
- [ ] No new package, or the package is in `DEPENDENCIES.md` → Approved
- [ ] Every new `import` resolves to a real export (open the file / `node_modules` type to confirm)
- [ ] No hard-coded hex colours, no `bg-[#...]` arbitrary values
- [ ] No `console.log`, no commented-out code blocks, no `// TODO` without a ROADMAP ID
- [ ] No secrets, keys or `.env` values in the diff (`git diff | grep -iE "key|secret|token"` reviewed)
- [ ] Client copy in `/content` unchanged (unless task is F-08 or a typo fix)
- [ ] `HANDOVER.md` and `DIFFS.md` updated

## §2. UI / page tasks
- [ ] Renders correctly at **360px, 768px, 1280px** (screenshot each)
- [ ] One `<h1>`; headings in order; landmarks present
- [ ] Tab through the page: every interactive element reachable, visible focus ring, no trap
- [ ] All images use `next/image`, have meaningful `alt` (decorative = `alt=""`), correct `sizes`
- [ ] Only the hero image has `priority`
- [ ] Animations: turn on OS "reduce motion" → no movement
- [ ] Every blueprint button on the page links to the destination in FLOW §4
- [ ] Compared section-by-section with the blueprint: nothing missing, nothing invented
- [ ] Lighthouse mobile (incognito): Perf ≥ 90, A11y ≥ 95, SEO ≥ 95, BP ≥ 95 — paste scores
- [ ] No horizontal scroll at 360px

## §3. Form tasks
- [ ] Empty submit → field errors shown, focus moves to first error, error summary announced
- [ ] Invalid email/phone → correct messages
- [ ] Consent unchecked → blocked
- [ ] Valid submit → success state; row visible in Supabase with `status='new'`
- [ ] Team notification email received; auto-reply received (check spam)
- [ ] Honeypot filled (via devtools) → fake success, **no** row inserted
- [ ] Submit in < 3s (script) → fake success, no row
- [ ] 6 submissions in 1 hour from same IP → 6th rejected with friendly message
- [ ] Resend API key removed temporarily → submission still saves, error logged, user sees success
- [ ] `?interest=` / `?type=` pre-selection works
- [ ] Raw IP not stored anywhere (check row: only `ip_hash`)
- [ ] Works with JS disabled? (Server Action progressive enhancement — at least submits)

## §4. Database / migration tasks
- [ ] New migration file created; **no existing migration edited**
- [ ] `supabase db reset` locally succeeds
- [ ] RLS enabled on every new table (`select relname, relrowsecurity from pg_class ...`)
- [ ] As `anon`: `select` on form tables returns 0 rows / permission denied
- [ ] As `anon`: `insert` on form tables denied
- [ ] As `anon`: `gallery_items` returns only `published = true`
- [ ] Generated types updated (`supabase gen types typescript`)

## §5. Dependency changes
- [ ] Package exists on npm, > 100k weekly downloads or explicitly approved, maintained in last 12 months
- [ ] Bundle impact measured (`pnpm build` route sizes before/after)
- [ ] Added to `DEPENDENCIES.md` with reason + `DECISIONS.md` entry

## §6. Pre-launch (P-23)
- [ ] All `TODO_` placeholders in `config/site.ts` replaced with client-confirmed values
- [ ] Production env vars set in Vercel (see `ENV.template.md`); preview uses separate Supabase project or schema
- [ ] Resend sending domain verified (SPF, DKIM, DMARC)
- [ ] Canonical URLs, sitemap and OG images use the production domain
- [ ] Google Search Console verified, sitemap submitted
- [ ] 404 page, privacy page live
- [ ] All forms tested end-to-end on production
- [ ] Photos of minors have `minors_consent = true` or are excluded
- [ ] Client sign-off on every page against the blueprint
- [ ] Rollback point tagged: `git tag v1.0.0`
