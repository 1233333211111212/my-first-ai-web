# Project Notes — Problem 1.1: Squishy Break

> **Record note:** Sections 1–7 below are the original assignment record, frozen with the code at tag `final-checked` (`cc979be`) and kept as submitted. After the assignment was completed, the student asked for extra just-for-fun features. Those later changes are recorded separately in section 8.

## 1. My idea, before looking at the teacher's examples

My own idea was a **stress-relief squishy page**: a cute character sits on the screen, and I can click or tap it to squish it, like a little squishy toy. I wanted it to feel satisfying — something I would actually open and play with when I need a short break.

I chose this direction myself. My personal decisions were:

- **The stress-relief squishy concept** rather than a quiz, tracker or utility page.
- **The jelly/pudding style** (a round strawberry-milk jelly with cream and a cherry). When I was offered a mochi, a jelly pudding or a peach/cat style, I chose **jelly pudding**.
- The wish to be able to **squish it and poke it until it bursts**, which became the Milestone 2 improvement.
- After trying the page myself, I suggested that when one squishy bursts, a **different-looking** one could replace it. My younger brother independently agreed with this idea; it became the Milestone 3 feature.

The idea came from me, not from Appendix C's fallback list. The assignment says original ideas and adapted teacher examples receive equal credit; this one is original.

- **Working title:** Squishy Break
- **Intended audience:** students and anyone who wants a small, playful stress-relief break between tasks.
- **Purpose:** give a visitor an instantly understandable, satisfying squish-and-bounce interaction that is easy to repeat and reset. There is no winning, no score to chase and no account.

## 2. Version 1 scope, approved before coding

### Three small, visible features in version 1

1. **Squish interaction** — click or tap the jelly (or focus it and press Enter/Space); it squashes, bounces back and changes its face. The jelly is a real `<button>`, so keyboard users can operate it.
2. **Squish counter and Jiggle meter** — each squish increments the visible **Squishes** counter and fills the **Jiggle meter** by 10%. The counter and meter make repeated squishing visible.
3. **Reset jelly** — resets the counter and meter to zero, restores the original look/message and cancels running effects so the next squish starts cleanly.

### Original version 1 exclusion

**No burst/smash-into-pieces mode in version 1.** Version 1 was deliberately kept to doing the squish-and-bounce interaction well. The burst was later added as the planned Milestone 2 feature improvement, after the core was working. The three flavours were then added in Milestone 3 in response to feedback.

### Technical boundary

- Static site whose entry point is `index.html`, using plain HTML, CSS and JavaScript in separate local files.
- No frameworks, no external fonts/images/scripts, no build step, no backend, no accounts, no payments, no live AI calls.
- Works by double-clicking `index.html` or through the published URL; runtime assets use relative paths.
- All artwork is original CSS/SVG produced for this project.

## 3. Plan before coding

The student approved this plan before implementation began:

1. **Milestone 1 — first working version:** build the jelly pudding with its squish animation and a visible squish counter. Check that a click visibly squishes it and increments the counter.
2. **Milestone 2 — feature improvement:** add the Jiggle meter, the "poke it until it bursts" droplet effect and the Reset control. Check each behaviour.
3. **Milestone 3 — checked final version:** run normal, edge-case and reset/refresh/repeat checks; fix any real issues found; respond to real feedback; publish the checked final version.

### What was actually built

| Milestone | Commit | What changed | Verification |
|---|---|---|---|
| Milestone 1 — first playable version | `a5e0ba7` | `index.html`, `styles.css`, `app.js`: original strawberry jelly, squash-and-bounce animation, face reaction, counter | Edge test: initial count 0; first click count 1 with running animation and squished face; animation settled; second click count 2; no runtime errors |
| Milestone 2 — feature improvement | `b42cee2` | Added Jiggle meter, 10-squish burst with 18 droplets and ring, Reset button, live project screenshots | First full run found a real particle-cleanup bug (below); fixed; second full run passed 43/43 |
| Milestone 3 — checked final version | `cc979be`, tagged `final-checked` | Added Strawberry → Peach → Matcha flavour rotation from real feedback; added original SVG favicon to fix live 404; final README/project notes/evidence | Final run passed 49/49 with 0 script errors; published live URL re-opened and checked |

All commits above are real changes on `main`; no empty commits were manufactured. The repository also keeps the earlier Exercise 1.2 history (`f2b7a62`, `deb8e9b`, merge `1be9a3b`, record `6dbab83`).

## 4. Expected-versus-actual checks

**Test environment:** Microsoft Edge `159.0.4402.78`, final local `index.html` loaded through `file://` in a separate headless Edge profile. Mouse checks used real CDP mouse pressed/released events at the jelly/reset button positions. The keyboard check used a real Enter keyDown/keyUp after focusing the jelly button. The script read values back from the live DOM after each action and captured screenshots. Final automated run on 30 December 2026: **49 passed, 0 failed, 0 runtime errors**. Raw result: `evidence/project-check-results.json`. The final published site was then opened in Edge for the online check in section D; raw result: `evidence/project-live-check-results.json`.

### A. Normal use

| Step | Expected | Actual |
|---|---|---|
| Fresh page load | Count 0, meter 0%, Strawberry label, initial prompt, Reset visible, no external asset requests | Count `0`, `0%`, label `Strawberry jelly`, prompt "Tap, click, or press Enter on the jelly.", Reset visible, external requests `[]` |
| Click jelly once, observe 130 ms later | Count 1, meter 10%, squish animation running, face squished, "Squish!" feedback | Count `1`, `10%`, jelly had 1 running animation, `faceSquished=true`, prompt "Squish! The jelly wobbled back into shape." |
| Wait for animation to settle | Animation ends, face returns, count stays 1 | `jellyAnimations=0`, `faceSquished=false`, count still `1`, opacity 1 |
| Continue clicking until 9 total | Count 9, meter 90% | Count `9`, `90%`, fill width `90%`, `aria-valuenow=90` |
| 10th click, observe during burst | Count 10, prompt "Pop!", droplets visible, meter discharges; returning jelly is a new look | Count `10`, prompt "Pop! The jelly burst into droplets and bounced right back.", droplets present, meter `0%`, label/flavour changed to `Peach jelly`/`peach` |
| After burst settles (about 1.1 s later) | Jelly fully visible again, no stuck animation, no stray droplets/ring, count remains 10 | `jellyOpacity=1`, `jellyAnimations=0`, `faceSquished=false`, particles `0`, rings `0`, label `Peach jelly`, count `10` |

Screenshots: `evidence/project-initial.png`, `evidence/project-squishing.png`, `evidence/project-burst.png`, `evidence/project-peach-jelly.png`.

### B. Edge cases

| Check | Expected | Actual |
|---|---|---|
| **20 clicks as fast as possible in a row** | Every click registers: count exactly 20. Meter ends at 0% after two bursts. Jelly returns visible, animation not stuck, no leftover droplets/ring, layout not broken. | Count `20`; meter `0%`; label/flavour `Matcha jelly`/`matcha` (two bursts advanced Strawberry→Peach→Matcha); `jellyOpacity=1`, `jellyAnimations=0`, `faceSquished=false`; particles `0`, rings `0`; droplets were observed during the rapid run (`34` present mid-run); `scrollWidth=1280` equals viewport, so no horizontal overflow |
| **Keyboard activation**: Tab/focus jelly, press Enter | Exactly one squish is added and the same feedback plays | After focus + real Enter: count went `20 → 21`, meter `10%`, prompt switched to "Squish!", animation ran mid-keypress and settled with `jellyAnimations=0`, `faceSquished=false` |
| **Small-screen layout and click**, 390 × 844 mobile emulation | Layout fits width without horizontal scrolling; initial state intact; click still counts | `scrollWidth=390`, no horizontal overflow; initial count `0`, `0%`, Reset visible; click → count `1`, `10%` |

There is also a reduced-motion branch in `app.js` (`prefers-reduced-motion`) that shortens face feedback and skips large motion; it is a small accessibility fallback. The automated 49-check run targeted the normal-motion path.

### C. Reset / refresh / repeat

| Check | Expected | Actual |
|---|---|---|
| Click 3 times, then click **Reset jelly** while the squish animation is still running | Count and meter return to 0, prompt resets, animation and squished face stop, no particles, original Strawberry remains; next click starts cleanly | Before reset: count `3`, animation active. After Reset: count `0`, `0%`, prompt "Tap, click, or press Enter on the jelly.", `jellyAnimations=0`, `faceSquished=false`, opacity 1, particles 0, flavour `strawberry`. Next click: count `1`, `10%`, animation played and settled |
| **Extra edge — Reset during a burst**: reach 10 squishes, wait until droplets and the new Peach jelly are visible, then Reset | Burst particles, ring and burst animation are cleared; state returns to fresh Strawberry at zero; jelly still usable immediately | Before Reset: `Peach jelly` with droplets present. After Reset: count `0`, `0%`, particles `0`, rings `0`, `jellyAnimations=0`, opacity 1, `faceSquished=false`, label `Strawberry jelly`/`strawberry`. Next click: count `1`, `10%`, animation settled normally |
| Click twice (count 2, meter 20%), then **refresh the page** | Version 1 does not save progress: a fresh initial state returns; no leftover particles; default Strawberry | Before refresh: count `2`, `20%`. After reload: count `0`, `0%`, initial prompt, flavour `strawberry`, opacity 1, particles 0, `faceSquished=false` |

Screenshot after Reset: `evidence/project-reset.png`; mobile screenshots: `evidence/project-mobile.png`, `evidence/project-mobile-squish.png`.

### D. Final published GitHub Pages check (online, in Edge)

After Milestone 3 (`cc979be`) was pushed, GitHub Pages served the updated files. The public URL https://1233333211111212.github.io/my-first-ai-web/ was opened in Microsoft Edge `159.0.4402.78` with a fresh browser profile and real mouse events.

| Step on the live URL | Actual result |
|---|---|
| Load page | Title "Squishy Break — A Tiny Jelly Break", state loaded, count 0, meter 0%, Strawberry jelly, Reset visible; loaded same-origin `styles.css`, `app.js` and `favicon.svg`; console/resource errors `0` (the earlier favicon 404 is gone) |
| Click jelly once | Count `1`, meter `10%`, prompt "Squish! The jelly wobbled back into shape.", animation ran and later settled, still Strawberry jelly |
| Click nine more times so the 10th total squish bursts | During burst: count `10`, meter `0%`, flavour/label `peach`/`Peach jelly`, `18` droplets present, jelly mid-burst at opacity `0`, prompt "Pop! The jelly burst into droplets and bounced right back." |
| Wait about 1.15 s | Jelly fully visible again (opacity `1`), droplets `0`, flavour/label still `peach`/`Peach jelly`, count remains `10` |
| Click **Reset jelly** | Count `0`, meter `0%`, flavour/label `strawberry`/`Strawberry jelly`, particles `0`, jelly visible, prompt "Tap, click, or press Enter on the jelly." |

Live screenshots: `evidence/project-live-page-burst.png` (online burst) and `evidence/project-live-page.png` (online page after Reset). The small documentation-only commit after `cc979be` records this live evidence; the page code is the code tagged `final-checked`.

## 5. Real issues found and fixes (honest revision record)

1. **Real bug — droplets were not removed after bursting.** The first comprehensive run (before the fix) reported leftover droplets: `17` after one burst and `34` after two bursts. Cause: the loop creating droplets used a function-scoped `var drop`; every animation's `onfinish` callback therefore called `remove()` on the same last droplet, leaving the others in the DOM (invisible at opacity 0, but still present and accumulating). **Fix:** per-iteration `let drop` in `app.js` so every droplet's finish handler removes its own element. **Re-check:** after the fix, particles and rings are `0` after one burst, after 20 rapid clicks, after Reset-during-burst, and the full suite passed.
2. **Real minor issue on the live site — missing favicon caused 404 console errors.** When the published milestone-2 page was opened online, Edge logged two "Failed to load resource: 404" entries for the browser's default `/favicon.ico` request. **Fix:** added an original `favicon.svg` and linked it in `index.html`. **Re-check after final deployment:** the live test was repeated; the published page loaded `styles.css`, `app.js` and `favicon.svg` with 200 responses and no console errors.
3. **Not an app bug — first keyboard assertion failed due to the test harness.** In the first run the "Enter adds one squish" checks failed. The page code did not block keyboard input; the test was dispatching a low-level `rawKeyDown` event that did not produce the native button activation a real Enter generates. The test was corrected to send a keyDown with text and keyUp; the native `<button>` then added exactly one squish. No application code was changed for this. This is recorded so the revision log is honest rather than invented.
4. **Improvement from real feedback, not a bug:** the student and the student's younger brother both suggested changing the jelly's appearance after it bursts. Added Strawberry → Peach → Matcha rotation in Milestone 3; Reset returns to Strawberry. Verified in the 49-check run.

The first comprehensive run had 38 passed / 5 failed assertions; 4 of the 5 came from the test-harness keyboard issue above and 1 (reported as 2 particle checks) was the real closure bug. After fixing the bug and correcting the test key event, the next run passed 43/43. The final Milestone 3 run passed 49/49.

## 6. One real person's feedback and the student's response

- **Who:** the student's younger brother (family; name not recorded).
- **What he did:** he tried the online Squishy Break page, poked/squished the jelly and looked at what happened.
- **What he said (relayed by the student):** he thought it was **very cute and very fun** ("非常可爱，很好玩"), and his opinion matched the student's suggestion: **after one squishy is poked until it bursts, there could be another-looking squishy to replace it** ("一个捏捏碎了可以换一个另外一个样子的捏捏"). No point of confusion was reported.
- **Student's own experience:** the student opened the online link successfully, poked the jelly, liked how it looked ("非常可爱"), had no confusion, and made the same suggestion about swapping in another look after bursting.
- **Student's response / action taken:** the student agreed with the feedback and asked for it to be part of the final version. The final Milestone 3 build does exactly that: each pop swaps in a differently coloured and freshly labelled jelly — **Strawberry → Peach → Matcha → Strawberry** — while Reset restores the original Strawberry. The final README and project notes record this as the direct response, and the final screenshots `project-peach-jelly.png` and `project-matcha-jelly.png` show the result. No other requests for change were reported.

## 7. What the AI did and what the student verified

### AI assistant (DSH agent)

- Converted the approved scope into small steps; wrote and changed `index.html`, `styles.css`, `app.js`, `favicon.svg` and all project documentation.
- Ran real-browser checks in Edge (including the 49 assertions on the final build), captured screenshots, diagnosed the droplet-cleanup bug and the favicon 404, fixed them and re-tested.
- Used Git locally to create real Milestone 1/2/3 commits; after student approval pushed them to public GitHub; enabled GitHub Pages from `main` / root via the GitHub API; opened the published URL in Edge and checked that its files loaded and its squish/counter/Reset worked online.
- Did not invent peer feedback, bugs, test results or credentials. One-time device codes, passwords and tokens were never written into the repository or the notes.

### Student

- Came up with the original squishy stress-relief idea before looking at the example list; chose the jelly/pudding style; approved the plan and the v1 scope (three features plus exclusion).
- Created the GitHub account and completed all GitHub sign-in/authorization personally; confirmed public visibility; reviewed and approved the Exercise 1.2 commit, feature branch push/PR and merge, and the project milestone pushes/Pages publication.
- Opened and clicked the Exercise 1.1 practice page personally and reported it worked.
- Opened the published Squishy Break link personally, squished the jelly, reported that the link worked, liked the look, had no confusion and suggested swapping in another-looking jelly after one bursts.
- Asked the younger brother to try it, relayed his real feedback, and agreed to adopt the suggestion.

### Supporting documents

- `setup-notes.md` — Exercise 1.1 tool/version/model/cost/quota/budget and observed button behaviour.
- `exercise-1.2-record.md` — repository, commit and PR links, local-update evidence, one prompt–execution–check record, commit/push/pull explanations.
- `README.md` — purpose, features, live URL, controls, limitations, credits and milestone history.
- `evidence/` — setup screenshots, working-page screenshots and project screenshots; no credentials.

## 8. Post-submission addendum — seven flavours and MEGA SPLAT

This section is **not** part of the original graded milestone record above. The student said the homework was done and asked, as a fun extension, to add chocolate and other flavours, plus a certain probability that a burst would explode and cover the whole screen in goo.

### What was added

1. **Four new flavours, seven total.** The cycle is now Strawberry → Peach → Matcha → Chocolate → Blueberry → Lemon → Grape → Strawberry. Every flavour has an original CSS colour theme, a readable face with appropriate contrast (Chocolate uses cream-coloured eyes and smile), a matching label, and its own burst-droplet and ring colours. Reset returns to Strawberry.
2. **MEGA SPLAT event at 25% per burst.** When a ten-squish burst occurs, the page draws one random number and compares it with `0.25`. In the normal outcome (75%) the existing small droplet burst plays. In the MEGA SPLAT outcome (25%) the old flavour's colours are sprayed as a fixed full-viewport overlay of 30 large glossy goo blobs plus 16 drips, expanding outward from the jelly area. A tilted cream card announces "MEGA SPLAT! The jelly went everywhere!" with a **Wipe it clean** button. The jelly still advances to the next flavour behind the mess, the Squishes counter still increases by one, and the Jiggle meter still resets for the next burst. Clicking anywhere on the overlay, activating **Wipe it clean**, or pressing **Esc** fades the goo away and unlocks the page. The background page is marked `inert` while the alert dialog is open, focus moves to **Wipe it clean**, and focus is cleared from the hidden button after wiping. Reduced-motion mode skips the big animations/particles and shows the static cover/message instead.
3. **Updated documentation and evidence.** README, this addendum, and new screenshots are committed after `c471df1` and tagged `v2-splat`.

### Extra checks actually run (30 December 2026, Microsoft Edge 159.0.4402.78)

- **Original regression suite re-run:** **52 passed, 0 failed, 0 runtime errors**. For deterministic old checks, the test harness overrides `Math.random` only while the burst click is dispatched: `0.99` forces the normal outcome, and the real random function is restored immediately for natural droplet variety. The suite also asserts the overlay stays hidden on normal bursts.
- **New-feature suite:** **17 passed, 0 failed, 0 runtime errors**. Outcomes are forced only in the test harness (`0` = mega, `0.99` = normal); production code still uses 25% randomness.
  - Seven-flavour cycle: after bursts at counts 10, 20, 30, 50, 60 and 70 the labels/flavours were Peach, Matcha, Chocolate, Blueberry (after the mega burst), Lemon, Grape, and back to Strawberry respectively; each non-mega burst returned cleanly with no hidden overlay.
  - Forced MEGA SPLAT on the Chocolate burst at count 40: overlay active; `#mega-splat` fixed rectangle exactly `0,0,1280×900`; 30 `.goo-blob` and 16 `.goo-drip` elements; card title "The jelly went everywhere!", kicker "MEGA SPLAT!"; Wipe button visible and focused; page `inert=true`; HTML has `splat-active`; underlying new label is Blueberry; count 40, meter 0%.
  - Actual mouse click on **Wipe it clean**: overlay hidden, 0 goo elements, page inert false, overlay class removed, all particles/rings/animations settled, Blueberry jelly fully visible and usable, count/meter preserved.
  - Second forced MEGA SPLAT on a Strawberry burst: count 80, overlay active, new flavour Peach; real Esc keypress closed it after the fade, overlay hidden, goo 0, inert false, page usable.
  - Screenshots inspected: `evidence/project-mega-chocolate-splat.png`, `evidence/project-chocolate-jelly.png`, `evidence/project-blueberry-jelly.png`, `evidence/project-lemon-jelly.png`, `evidence/project-grape-jelly.png`.
- **Final online verification:** after pushing and waiting for GitHub Pages to report `built`, the live URL was opened in a fresh Edge profile and the new-feature suite was run against the deployed site. Result: **17 passed, 0 failed, 0 runtime errors**. On the live page the forced Chocolate MEGA SPLAT covered a full `1280×900` viewport with 30 blobs + 16 drips, wiping restored interactivity (`inert=false`), the returning Blueberry jelly was visible, and the full flavour cycle reached Grape then returned to Strawberry. Evidence: `evidence/project-live-v2-check-results.json` and the `evidence/project-live-v2-*.png` screenshots.

No new application bug was found in these two update suites. The old assignment bug record in section 5 remains unchanged and is not rewritten.
