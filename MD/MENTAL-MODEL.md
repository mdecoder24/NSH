# MENTAL-MODEL.md — How the NovaSkillHub site works, in plain English

> Read this when you've been away for a while, or before you ask an AI to change something. No code — just how the pieces fit, so you stay in control of your own app.

---

## 1. The one-sentence version
It's a set of fast, mostly static web pages that tell NovaSkillHub's story across four pillars, plus a few forms that drop visitors' details into a private database and email the team.

## 2. The story the site tells (and why pages exist)

NovaSkillHub's idea is a ladder:

> **Learn a skill (School) → Get guided (Mentorship) → Join people (SkillUp Circle) → Earn from the skill (Skill Economy)**

Each pillar has its own page. The **Home** page shows the ladder as one connected ecosystem graphic and sends people to the right pillar. **About** explains the why (vision, mission, philosophy). **Activities** proves it's real with actual photos. **Contact / Become a Mentor / Join** are where visitors raise their hand.

Every page ends with a call-to-action button. Every button leads to one of three places: a section on the same page, the contact form (with the right interest pre-ticked), or a dedicated form page. That's the whole navigation logic.

## 3. The four moving parts

| Part | Think of it as | What it does |
|---|---|---|
| **Next.js app** (hosted on Vercel) | The building | Turns our content files into web pages and handles form submissions on the server |
| **Content files** (`/content`) | The script | All the words from the client's blueprint. Pages just "read the script out" in nice layouts |
| **Supabase** | The locked filing cabinet + photo album | Stores form submissions (locked — only our server can open it) and activity photos (public album) |
| **Resend** | The postman | Emails the team when someone submits, and sends the visitor a thank-you |

## 4. What happens when someone fills a form
1. They type their details and tick the consent box.
2. Their browser checks the obvious mistakes instantly (missing email etc.).
3. The form goes to **our server**, not straight to the database.
4. The server checks: Is this a bot (hidden trap field filled, or form filled impossibly fast)? Is the data valid? Has this visitor already sent too many forms in the last hour?
5. If all good, the server — holding the master key — writes one row into the right table.
6. The server asks Resend to email the team and the visitor. If email fails, the submission is still saved.
7. The visitor sees "Thank you".

Why this way? Because the database never trusts the browser. Visitors can *only* add data through our server's checks, and *nobody* outside can read the submissions.

## 5. What happens when someone views a page
Most pages are built once, ahead of time, into plain HTML. Vercel serves them from servers close to the visitor — so they load fast even on a weak phone connection in a small town. Only the bits that need interaction (menu, tabs, carousels, forms) load extra JavaScript.

The photo gallery is refreshed from Supabase about once an hour, so new photos appear without redeploying the site.

## 6. Where things live (so you know what to ask for)

| If you want to change… | Look at / ask the AI to edit |
|---|---|
| Wording on a page | `/content/<page>.ts` (copy only) |
| Colours, fonts, spacing site-wide | `src/styles/tokens.css` (log in DECISIONS first) |
| Menu items, phone, email, social links, button destinations | `src/config/site.ts` |
| The "I am interested in" options | `src/config/interests.ts` |
| Layout of a section | `src/components/sections/<Section>.tsx` |
| Which sections a page shows | `src/app/<page>/page.tsx` |
| Photos | Upload to Supabase Storage → add a row in `gallery_items` → set published |
| Who gets enquiry emails | `EMAIL_TEAM_INBOX` env var in Vercel |
| Form fields / validation | `src/lib/schemas/<form>.ts` + matching form component + a DB migration |

## 7. Where to see the data
Supabase Dashboard → Table Editor:
- `enquiries` — Contact form
- `mentor_applications` — Become a Mentor
- `partner_requests` — schools, companies, masterclass requests
- `membership_interest` — SkillUp Circle sign-ups
- `gallery_items` — photos on the site

Change a row's `status` (new → contacted → closed) to track follow-ups. Export to CSV anytime.

## 8. What's deliberately NOT there yet
- No logins or member accounts (Phase 2)
- No payments or prices (fees not defined by client)
- No Skill Economy marketplace (Phase 3)
- No blog/CMS, no chatbot, no LMS/SMS (those are products NovaSkillHub *talks about*, not features of this site)

If an AI starts building any of these, stop it — see CONSTRAINTS.md.

## 9. The safety nets
- **CONSTRAINTS.md** — what AI must never touch
- **CHECKLIST.md** — how you prove a change works
- **ROLLBACK.md** — how you undo when it doesn't
- **Vercel** keeps every past deployment; one click restores the last good version
- **Git branches** — every task on its own branch, so `main` stays clean

## 10. If you only remember three things
1. **Words live in `/content`, looks live in `tokens.css`, links live in `config/site.ts`.**
2. **Forms → our server → locked database → email.** The browser never talks to the database directly for writes.
3. **One task, one branch, one checklist.** Never let an AI do two features at once.
