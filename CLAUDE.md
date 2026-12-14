# antonbogatchenko.com: project rules

## What this is
Anton Bogatchenko's existing website (Helsinki) is a photography portfolio.
Repo: github.com/antonbogatchenko/site. Live at antonbogatchenko.com.

## The task: a restaurant services page
- We are building one new page: restaurant back-office and management services, plus its privacy notice. Each has a Finnish and an English version.
- Audience: restaurant owners and managers in Finland.
- The services page has nothing to do with photography. It is a separate offer that only lives on the same domain.
  - It gets its own link, which Anton shares directly. The photography site does not link to it.
  - No photography content on it: no galleries, portfolio photos, photography services or links to the portfolio.
  - Its own look, suited to restaurant owners. It does not need to match the photography pages.

## Scope: new pages only
- Only add new pages. Do not change anything that already exists: home page, galleries, components, root layout, global styles, config, workflow, README, existing images.
- If a task seems to need a change to an existing file, stop and ask Anton first.

## Stack and deploy
- Next.js 15 (App Router), static export: `output: "export"`, `trailingSlash: true`, images unoptimized.
- GitHub Pages via .github/workflows/deploy.yml on every push to `main`. Custom domain in public/CNAME (never remove it).
- `npm run build` must pass, and out/ must work as static files with trailing slashes (e.g. /tietosuoja/index.html).
- Two root layouts, so the services pages share nothing visible with the photography site:
  - `src/app/(photo)/`: the existing photography site (home, 404), unchanged apart from the move.
  - `src/app/(services)/`: Finnish pages, layout with `lang="fi"`.
  - `src/app/(services-en)/`: English pages under /en/, layout with `lang="en"`.
  - `src/app/_services/`: shared parts for both languages (styles, booking form, FI/EN toggle, footer, root `<html>`). No portfolio footer, no web fonts.
  - `src/app/global-not-found.tsx` (with `experimental.globalNotFound` in next.config.ts) keeps the site-wide 404.html the same as before.

## Git and publishing
- Never commit to or push to `main`. Pushing to `main` publishes the site.
- Work on branches cut from `website-drafts`.
- Anton approves every merge to `main`. Before asking, show desktop and mobile screenshots or a local preview.
- For design choices on new pages, propose options and wait for Anton's pick before making big changes.

## Facts: use only these
- Anton Bogatchenko, Helsinki.
- Business Manager for Restaurant Magu and Restaurant Lobo (fine dining) since 2024. Title: "Business Manager at Restaurant Magu & Lobo".
- Handles their finance and payroll material. Automated payroll preparation: 4–8 hours down to under 1 hour a month.
- In hospitality since 2017, including as a restaurant manager.
- MBA (Xamk), December 2026.
- Freelance photographer and video maker (not used on the services page).
- Contact: anton@antonbogatchenko.com, Instagram @antonbogatchenko, LinkedIn https://www.linkedin.com/in/antonbogatchenko/.
- Never invent facts, numbers, clients, testimonials or quotes. No prices anywhere. If something is missing, ask.

## Pages
- New pages, built from drafts/ on `website-drafts`. One language per page; Finnish is the default.
  | Page | Finnish (default) | English |
  |---|---|---|
  | Services | /ravintolapalvelut/ | /en/restaurant-services/ |
  | Privacy notice | /tietosuoja/ | /en/privacy/ |
  - A FI | EN toggle at the top of each page links to the same page in the other language. Plain links (work without JavaScript), with a fade via CSS view transitions.
  - Never link them from the photography pages. Keep `robots: { index: false }` until Anton says go (planned launch 7–13 Jan 2027).
  - Both services pages embed the same bilingual Google Form, with a fallback link.
  - Keep the privacy address exactly /tietosuoja/: the Google Form links to it.
  - The Google Workspace [to confirm] line was removed from the privacy notice at Anton's request (Dec 2026). Don't add it back.
- Existing pages, galleries and captions stay as they are.

## Writing
- British English. Short sentences, plain words. No marketing fluff.
- Finnish texts are Anton's drafts: never rewrite them. List anything that looks wrong so he can get it proofread.

## Images
- Use only Anton's photos in the repo (or ones he adds).
- Leave existing images as they are. New images: compress for the web and give meaningful alt text.

## Quality
- Mobile-first, readable contrast (WCAG AA), works with a keyboard, visible focus styles.
- Works without JavaScript where possible.
- No analytics, tracking, cookies or third-party scripts (except the Google Form embed Anton supplies).
- Keep it fast: no heavy libraries for small effects.

## Working style
- End each step with a short list: what changed, what's still open.
