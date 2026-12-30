# Squishy Break

**A tiny jelly for the moments when your brain needs a wobble.**

Squishy Break is my first AI-built web project for Homework 01 — Mathematical Modeling (AI Agents, GitHub and Your First Web Project). It began as a tiny practice page for Exercise 1.1, grew through the Git/GitHub workflow of Exercise 1.2, and became the individual project for Problem 1.1. After the assignment was completed, the student asked for a fun extra upgrade: more flavours and a rare full-screen goo explosion. That update is described below and is marked separately from the original checked milestone history.

## Live page and repository

- **Live page (GitHub Pages):** https://1233333211111212.github.io/my-first-ai-web/
- **Repository (public):** https://github.com/1233333211111212/my-first-ai-web
- **Entry point:** `index.html` in the root of this repository
- **Published from:** `main` branch, root folder, GitHub Pages

No server, installation, build command, login or API key is required. Open the live link, or download the folder and double-click `index.html`.

## Purpose

Squishy Break is a small stress-relief break for students and anyone who wants a light, playful pause between tasks. There is nothing to win and no account to create: squish a cute jelly with a cherry on top, watch it squash and bounce back, and see it jiggle. Every ten squishes it bursts, returns as a different flavour, and occasionally makes a spectacular mess.

## Features

### Version 1 core (three small visible features from the assignment)

1. **Squish interaction** — clicking, tapping or pressing Enter/Space on the jelly squashes it down, lets it wobble back and changes its face. The jelly is a real button, so it works with a mouse, touch and keyboard.
2. **Squish counter and Jiggle meter** — every squish adds one to the visible **Squishes** counter and fills the **Jiggle meter** by 10%. After ten squishes the meter is full and the jelly pops.
3. **Reset jelly** — returns the counter and meter to zero, restores the original Strawberry look and wording, cancels running animations, clears burst droplets and removes any full-screen splat so a fresh squish starts cleanly.

### Improvements added beyond version 1

- **Pop-and-return burst (Milestone 2):** on every tenth squish the jelly bursts into droplets with a soft ring, disappears for a moment and bounces back. The burst idea was deliberately left out of version 1 and added only after the core interaction was working.
- **Rotating flavours (Milestone 3, from real feedback):** after each burst the returning jelly is a different flavour/look, and the label above the meter updates. The student's younger brother tried the page, found it very cute and fun, and suggested swapping in another-looking squishy after one bursts; the student agreed and this feature is the response.
- **Post-submission update — seven flavours:** the cycle is now **Strawberry → Peach → Matcha → Chocolate → Blueberry → Lemon → Grape → Strawberry …** Each has its own glossy pudding colour, face contrast and matching burst-droplet palette.
- **Post-submission update — MEGA SPLAT (25% chance):** every burst has a **25% independent chance** to be a MEGA SPLAT. Instead of a small pop, the jelly's flavour explodes across the whole viewport as glossy goo blobs and drips. A card says "MEGA SPLAT! The jelly went everywhere!" and the page behind is locked until you wipe it clean. Click anywhere on the mess, press the **Wipe it clean** button, or press **Esc**; the overlay fades away and the new flavour jelly is waiting underneath. Reset also clears the splat if triggered programmatically. The random roll happens once per ten-squish burst and does not change the Squishes counter.
- **Small polish:** a custom original SVG favicon (fixing a live-console 404), responsive layout, reduced-motion support, and visible keyboard focus.

## Controls

| Action | What happens |
|---|---|
| Click or tap the jelly | Squishes it; **Squishes** +1, **Jiggle meter** +10%, face changes |
| Repeat | Every 10th squish fills the meter; the jelly bursts, the meter resets to 0%, and the returning jelly has the next flavour |
| Normal burst (75%) | Small droplets and a ring in the burst flavour's colours; jelly bounces back as the next flavour |
| MEGA SPLAT (25% of bursts) | The whole screen is covered by giant glossy goo blobs and drips of the exploded flavour; a message card appears; the page behind is inert |
| Wipe the splat | Click anywhere on the overlay, click **Wipe it clean**, or press Esc: overlay fades, goo clears, and the new jelly is usable again |
| Reset jelly button | Counter → 0, meter → 0%, flavour → Strawberry, animations/particles/splat cleared, prompt returns to the initial instruction |
| Keyboard | Tab to the jelly and press Enter or Space; Tab to **Reset jelly**/**Wipe it clean** and press Enter or Space; Esc wipes a mega splat |

### The seven flavours

| Order | Flavour | Look |
|---|---|---|
| 1 | **Strawberry** (default) | Glossy pink jelly, dark berry face |
| 2 | **Peach** | Warm peach-orange jelly, cocoa-brown face |
| 3 | **Matcha** | Light matcha-green jelly, deep green face |
| 4 | **Chocolate** | Milk-chocolate pudding with cream-coloured eyes and smile |
| 5 | **Blueberry** | Bright blue jelly, navy face |
| 6 | **Lemon** | Sunny yellow jelly, warm brown face |
| 7 | **Grape** | Purple jelly, deep violet face |

The **Squishes** counter keeps counting across bursts; the **Jiggle meter** is the per-burst charge indicator. The flavour cycle is deterministic; only the MEGA SPLAT chance is random.

## Opening locally

1. Open this repository folder.
2. Double-click `index.html` (or open Microsoft Edge and choose **File → Open**).
3. Everything is local and works offline. The only files loaded are `index.html`, `styles.css`, `app.js` and `favicon.svg`, all referenced by relative paths.

## Limits and scope

- Static front-end only: plain HTML, CSS and JavaScript. No framework, package manager, build step, backend, database, account system, payments, tracking or live AI calls.
- **Progress is not saved between visits.** Refreshing the page starts fresh at zero squishes, 0% and Strawberry. This is intentional and is tested.
- No sound effects; squish is mouse/touch/keyboard activation only (no pressure sensitivity, dragging or physics engine).
- Fixed set of seven flavours; the next flavour is determined by the cycle, not chosen by the user. MEGA SPLAT is a random surprise at 25% per burst; it is not a skill or timing challenge.
- While the splat overlay is open it deliberately blocks interaction with the page behind; wipe it to continue. The overlay uses original CSS shapes, not an image.
- The project is a tiny break toy, not a persistent habit tracker or medical tool.

## Project files

| File | What it is |
|---|---|
| `index.html` | Page structure, accessible controls and the MEGA SPLAT alert dialog |
| `styles.css` | All visual design: jelly artwork, seven flavour themes, burst particles, full-screen goo overlay |
| `app.js` | Squish state, counter/meter logic, bursts, flavour rotation, 25% splat chance, overlay wipe and Reset |
| `favicon.svg` | Original jelly icon for the browser tab |
| `README.md` | This file: purpose, features, live URL, controls, limits, credits and history |
| `setup-notes.md` | Exercise 1.1 tool, model, access/cost route, dated price source, quota, budget and first-run record |
| `exercise-1.2-record.md` | Exercise 1.2 repository/commit/PR links, local-update evidence and prompt–execution–check record |
| `project-notes.md` | Problem 1.1 brief/plan/checks/feedback/roles, plus a short post-submission addendum |
| `evidence/` | Setup, project, flavour, MEGA SPLAT and live-check screenshots plus raw automated-check results |

## Checks actually run

**Original assignment version (tag `final-checked`, commit `cc979be`):** exercised in **Microsoft Edge 159.0.4402.78** with real mouse press/release events and a real keyboard event. Final automated run passed **49 of 49 checks** with **0 script errors**, covering normal use, 20 rapid clicks, keyboard Enter, Reset during a squish, Reset during a burst, refresh and a 390 × 844 mobile viewport. The published URL was also opened in Edge and its squish/count/reset/burst/new-flavour behaviour verified online.

**Post-submission update (seven flavours + MEGA SPLAT):**

- **Regression suite:** 52/52 checks passed, 0 script errors. It repeats all original normal, edge, reset/refresh/repeat and mobile checks. For deterministic regression runs the random roll is forced to the normal (non-mega) outcome only inside the test harness, so the existing checks do not become flaky; asserting that the overlay stays hidden is included.
- **New-feature suite:** 17/17 checks passed, 0 script errors. It forces each random outcome in the test harness (`Math.random` returns `0` for mega, `0.99` for normal — the real page uses `Math.random() < 0.25`) and verifies:
  - the full cycle Strawberry → Peach → Matcha → Chocolate → Blueberry → Lemon → Grape → Strawberry with matching labels, counts 10/20/30/40/50/60/70 and no hidden leftover overlays;
  - the MEGA SPLAT path triggered on a Chocolate burst: counter 40, meter 0%, new returning label Blueberry, overlay visible as a full-viewport fixed layer at 1280×900, exactly 30 glossy goo blobs + 16 drips, message "MEGA SPLAT! The jelly went everywhere!", focus moved to **Wipe it clean**, page behind inert and scroll locked;
  - clicking **Wipe it clean** fades and hides the overlay, clears all 46 goo elements, restores page interactivity, and shows the new Blueberry jelly fully visible with no leftover particles or animations;
  - a second forced mega splat closes with the **Esc** key and returns to the usable page;
  - Chocolate, Blueberry, Lemon and Grape screenshots were visually inspected for correct colours and contrast.
- **Online re-check after deployment:** the final published page was opened again in Edge after pushing; the live check loaded the updated assets with no console errors and verified the new flavour cycle and a forced MEGA SPLAT → Wipe flow end-to-end. Details: `evidence/project-live-v2-check-results.json` and the `evidence/project-*.png` screenshots.

A real bug was found and fixed during the original assignment testing: after a burst, droplet elements were left in the page because the loop callbacks shared one function-scoped variable. Giving each droplet its own per-iteration binding fixed the cleanup; stray particles fell from 34 to 0 after repeated bursts. Details and the honest record (including a test-harness timing issue that was not an app bug) are in `project-notes.md`.

## Assets and data credits

- **Artwork and icon:** all jelly/pudding shapes, cream, cherry, face, highlights, plate, shadows, burst droplets, goo blobs, drips and `favicon.svg` are original CSS/SVG created for this project with the AI assistant. No third-party images, illustrations or icon packs were used. The full-screen splat is generated at runtime from original CSS shapes; it is not a bitmap or copied artwork.
- **Fonts:** system fonts only (`Segoe UI`, `Trebuchet MS`, system fallbacks). No web fonts are downloaded.
- **Data:** no external dataset. Counters and meter values are local interface state only. Flavour names are friendly descriptors for seven original colour treatments.
- **Libraries:** none. No external scripts, styles, fonts or network requests at runtime.

## Repository history and meaningful project milestones

The repository keeps the earlier exercise work in its history. The original Problem 1.1 assignment contains these meaningful versions on `main`:

| Milestone | Git commit | Meaning |
|---|---|---|
| Milestone 1 — first playable version | `a5e0ba7` | Original strawberry jelly with squish animation, face reaction and squish counter; tested in Edge |
| Milestone 2 — feature improvement | `b42cee2` | Added Jiggle meter, pop/burst effect with droplets, Reset button; fixed stray-particle cleanup; comprehensive checks passed |
| Milestone 3 — checked final version | `cc979be` (tagged `final-checked`) | Added flavour rotation from peer feedback, original favicon fix for live 404, final documentation and evidence; re-tested 49/49. This is the frozen assignment submission. |

The original final published build was opened in Edge after deployment and passed the live squish → burst into Peach → Reset back to Strawberry check; `c471df1` records that verification in `project-notes.md` and `evidence/project-live-check-results.json`. Tag `final-checked` deliberately remains on `cc979be` as the frozen assignment version.

**After the assignment:** the student asked for chocolate and more flavours plus a chance of a full-screen goo explosion. This post-submission update is kept as a separate commit on `main`, tagged **`v2-splat`**, after `c471df1`. It is a fun extension, not a manufactured assignment milestone. Earlier history still includes the Exercise 1.1 practice page commit `f2b7a62`, the reviewed/merged Exercise 1.2 reset-button feature `deb8e9b` via PR #1 merge commit `1be9a3b`, and evidence record `6dbab83`.
