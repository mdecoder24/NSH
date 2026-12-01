# ROLLBACK.md — Safe recovery recipes

> When an AI refactor goes sideways, use these. **Read the "check first" line before running anything.** Prefer the gentlest recipe that works.
> Golden rule: `main` history is never rewritten. On `main`, undo with `git revert`, not `reset`.

---

## 0. Before every AI task (prevention)
```bash
git switch main && git pull
git switch -c feat/<roadmap-id>-<short-name>     # e.g. feat/P-15-enquiry-form
git status                                        # must be clean before letting the AI edit
```
Tag before risky work: `git tag pre-<id>` (e.g. `pre-P-22`).

---

## 1. AI changed files but nothing is committed yet

**Undo one file:**
```bash
git restore path/to/file.tsx
```
**Undo everything uncommitted (keeps new untracked files):**
```bash
git restore .
```
**Also remove new files the AI created:**
```bash
git clean -nd          # DRY RUN — check the list first
git clean -fd          # then delete
```
**Keep the changes aside in case some are useful:**
```bash
git stash push -u -m "ai-attempt-P-15"
git stash list         # later: git stash show -p stash@{0}
```

## 2. Bad commit on your feature branch (not pushed / only you use the branch)
```bash
git log --oneline -10                 # find the last good hash
git reset --soft HEAD~1               # undo last commit, keep changes staged
git reset --hard <good-hash>          # discard everything after good-hash (branch only!)
```
Recover something you just reset away:
```bash
git reflog                            # find the lost hash
git switch -c rescue <hash>
```

## 3. Bad commit already on `main` or pushed/shared
```bash
git revert <bad-hash>                 # creates an inverse commit — safe
git revert <oldest>^..<newest>        # revert a range
git revert -m 1 <merge-hash>          # revert a merged PR
git push
```

## 4. Restore a single file from an earlier version
```bash
git log --oneline -- src/components/sections/Hero.tsx
git restore --source=<good-hash> src/components/sections/Hero.tsx
```
Typical use: AI did a full-file refactor of one component and broke it.

## 5. Accidentally edited client copy in `/content`
```bash
git diff main -- content/
git restore --source=main content/
```

## 6. Bad dependency install
```bash
git restore package.json pnpm-lock.yaml
pnpm install --frozen-lockfile
```

## 7. Production deploy is broken (Vercel)
Fastest: Vercel Dashboard → Project → Deployments → last good deployment → **⋯ → Promote to Production** (instant rollback, no rebuild).
CLI:
```bash
vercel rollback                       # to previous production deployment
vercel rollback <deployment-url>
```
Then fix forward with `git revert` on `main` so the next deploy doesn't reintroduce the bug.

## 8. Bad database migration
**Check first:** never edit or delete an applied migration file.
- **Local:** `supabase db reset` (rebuilds from migrations + seed — local only).
- **Remote:** write a **new** down-migration:
```bash
supabase migration new revert_<name>
# write the inverse SQL (drop column / restore policy etc.)
supabase db push            # only after human approval
```
- Data loss risk? Supabase Dashboard → Database → Backups → restore point (paid plans: PITR). Take a manual backup before any destructive migration:
```bash
supabase db dump --data-only -f backup-$(date +%F).sql
```

## 9. Leaked secret committed
1. **Rotate the key immediately** (Supabase → API settings / Resend → API keys). Rotation matters more than history cleanup.
2. Update Vercel env vars, redeploy.
3. Remove from history only if the repo is private and not yet widely cloned (`git filter-repo`), and coordinate with the team.
4. Log in `BUGS.md`.

## 10. Nuclear option (feature branch is hopeless)
```bash
git switch main
git branch -D feat/<id>-<name>
git switch -c feat/<id>-<name>-v2
```
Then re-prompt the AI with a smaller scope and a reference to the BUGS.md entry.

---

| Situation | Recipe |
|---|---|
| Uncommitted mess | §1 |
| Bad local commit | §2 |
| Bad commit on main | §3 |
| One file broken | §4 |
| Copy changed | §5 |
| Package mess | §6 |
| Prod down | §7 |
| DB broken | §8 |
| Key leaked | §9 |
