# Restaurant services page: roadmap

Goal: the restaurant services page and privacy notice are live and polished on **Tuesday 12 January 2027**. Wednesday 13 January is a spare day, within the planned launch window of 7–13 January.
Finnish holidays to plan around: 24–26 Dec, 1 Jan, Loppiainen 6 Jan.

## Where we are (Mon 14 Dec 2026) ✅
- Services page and privacy notice built, Finnish and English, with the FI | EN toggle:
  /ravintolapalvelut/ · /en/restaurant-services/ · /tietosuoja/ · /en/privacy/
- Google Form embedded and fits without scrolling inside it.
- The services pages have their own layout. The photography site is unchanged.
- Everything is `noindex` and unlinked, on the `redesign` branch.
- Milestones are in Anton's Google Calendar as all-day "Website M1…M7" events (added 14 Dec, marked free).

## Milestones

| # | Milestone | When | What "done" means |
|---|---|---|---|
| **M1** | **Content ready** | by Fri 18 Dec | All wording decided. Finnish sent to a proofreader |
| **M2** | **Design** | 15–23 Dec | Visual design agreed and built, step by step with Anton's review |
| **M3** | **Proofread in** | by Mon 4 Jan | Proofreader's corrections applied to the Finnish text |
| **M4** | **Quality pass** | 28 Dec – 7 Jan | Tested on real phones and browsers. Accessible, fast, no errors |
| **M5** | **Launch ready** | Fri 8 Jan | Pull request into `main` reviewed by Anton. Content frozen |
| **M6** | **Live** | Tue 12 Jan | Merged and deployed. Live checks pass and the form works |
| **M7** | **After launch** | 13–20 Jan | First enquiries handled and small fixes made. Then decide on search indexing |

## M1 · Content ready (by Fri 18 Dec)

Anton's decisions:
- [ ] **Shpat Qerimi quote:** use it or skip it? If yes, the exact wording from the letter (4 Aug 2026).
- [ ] **English tab title:** OK with "Back-office help for restaurants"?
- [ ] **Link back to services from the privacy notice?**
- [ ] **Link previews** (WhatsApp, LinkedIn, email): title and short text only, or also an image?
- [ ] **Search engines at launch:** remove `noindex` on launch day, or keep it for a while and share the link only?

Fixes in the Google Form (Anton):
- [ ] Remove the stray "·" after "Omistaja / Owner" and after "10–30".
- [ ] Add English to "Muu:", making it "Muu / Other:".
- [ ] Send a test response in each language, check it reaches the Sheet, then delete it.

Proofreading:
- [ ] Book a Finnish proofreader before the holidays. Claude prepares one file with all the Finnish text, including the lines Claude wrote (form fallback lines, form title for screen readers, page titles).

Worth checking: GDPR Article 13 asks whether data is transferred outside the EU/EEA. The Google Workspace line was removed at Anton's request and stays out. If anyone checks the notice (proofreader or legal), ask them about this point.

## M2 · Design (15–23 Dec)
One step at a time, each one reviewed by Anton:
1. **Type and spacing:** font sizes, line lengths and spacing between sections.
2. **Top of the page:** name and role, a short summary, and a "Book a free walkthrough" button that jumps to the form.
3. **Colour:** one accent colour suited to restaurants, checked for contrast.
4. **Sections:** "What I do" and "How it works" as clearer blocks, for example numbered steps.
5. **The numbers:** make "4–8 h → under 1 h a month" stand out.
6. **Form area and footer:** final polish.
7. **Privacy notice:** apply the same style.

No photography and no portfolio photos (see CLAUDE.md).

## M3 · Proofread in (by Mon 4 Jan)
- [ ] Apply the proofreader's corrections to both Finnish pages.
- [ ] Anton approves the final Finnish text.

## M4 · Quality pass (28 Dec – 7 Jan)
- [ ] **Real devices:** an iPhone (Safari), an Android phone (Chrome), and desktop Chrome, Safari and Firefox. Some of this is on Anton, because Claude can only test in a headless browser.
- [ ] **Accessibility:** contrast, keyboard only, screen reader basics, and zoom to 200%.
- [ ] **Speed:** a Lighthouse score of 95+ on mobile for both services pages.
- [ ] **Form:** the height recheck after the form edits, and the fallback link.
- [ ] **Link previews:** check how the link looks when shared, in Finnish and English.
- [ ] **No tracking:** only the site and the Google Form load anything.
- [ ] **Photography site:** a pixel-by-pixel comparison against the live site, to prove nothing changed.

## M5–M6 · Launch
- **Fri 8 Jan:** Claude opens a pull request from `redesign` into `main`, with screenshots and a preview. Anton reviews it.
- **Mon 11 Jan:** last fixes only.
- **Tue 12 Jan, morning:**
  - Anton approves, and Claude merges.
  - Claude watches the GitHub Pages deploy.
  - Claude checks every live address, the toggle, the form and the 404 page.
  - Anton sends one real test enquiry.
- **Rollback plan:** a single revert commit restores the current site within minutes.
- **Then:** Anton shares the links on LinkedIn, by email and with restaurants directly.

## M7 · After launch (13–20 Jan)
- [ ] Handle the first enquiries and make small fixes.
- [ ] Delete test responses from the Sheet.
- [ ] Decide on search indexing (remove `noindex`), if it wasn't done at launch.

## Risks
| Risk | How we handle it |
|---|---|
| Proofreader is slow over the holidays | Book this week. If the text comes back late, launch with the current Finnish and update it afterwards |
| Design takes more rounds | Design is planned to finish 23 Dec, which leaves 2 weeks of buffer before code freeze |
| The form changes after the height check | Recheck the heights in M4 and again on launch day |
| `globalNotFound` is an experimental Next.js feature | It's tested now. Don't upgrade Next before launch |
