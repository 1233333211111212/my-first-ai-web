# Squishy Break

**A tiny strawberry-milk jelly for the moments when your brain needs a wobble.**

Squishy Break is my first AI-built web project for Homework 01 — Mathematical Modeling (AI Agents, GitHub and Your First Web Project). It began as a tiny practice page for Exercise 1.1, grew through the Git/GitHub workflow of Exercise 1.2, and is now the individual project for Problem 1.1.

## Live page and repository

- **Live page (GitHub Pages):** https://1233333211111212.github.io/my-first-ai-web/
- **Repository (public):** https://github.com/1233333211111212/my-first-ai-web
- **Entry point:** `index.html` in the root of this repository
- **Published from:** `main` branch, root folder, GitHub Pages

No server, installation, build command, login or API key is required. Open the live link, or download the folder and double-click `index.html`.

## Purpose

Squishy Break is a small stress-relief break for students and anyone who wants a light, playful pause between tasks. There is nothing to win and no account to create: you simply squish a cute jelly with a cherry on top, watch it squash and bounce back, and see it jiggle.

## Features

### Version 1 core (three small visible features)

1. **Squish interaction** — clicking, tapping or pressing Enter/Space on the jelly squashes it down, lets it wobble back and changes its face. The jelly is a real button, so it works with a mouse, touch and keyboard.
2. **Squish counter and Jiggle meter** — every squish adds one to the visible **Squishes** counter and fills the **Jiggle meter** by 10%. After ten squishes the meter is full and the jelly pops.
3. **Reset jelly** — returns the counter and meter to zero, restores the original look and wording, cancels any running animation and clears burst particles so a fresh squish starts cleanly.

### Improvements added beyond version 1

- **Pop-and-return burst (Milestone 2):** on every tenth squish the jelly bursts into droplets with a soft ring, disappears for a moment and bounces back. The burst idea was deliberately left out of version 1 and added only after the core interaction was working.
- **Rotating flavours (Milestone 3, from real feedback):** after each burst the returning jelly is a different flavour/look: **Strawberry → Peach → Matcha → Strawberry …** The label above the meter updates too. The student's younger brother tried the page, found it very cute and fun, and suggested that a jelly which breaks could be replaced by one with a different look; this feature is the response to that feedback.
- **Small polish:** a custom original SVG favicon (fixing a live-console 404), responsive layout, reduced-motion support, and visible keyboard focus.

## Controls

| Action | What happens |
|---|---|
| Click or tap the jelly | Squishes it; **Squishes** +1, **Jiggle meter** +10%, face changes |
| Repeat | Every 10th squish fills the meter; the jelly bursts into droplets, the meter resets to 0%, and the returning jelly has the next flavour |
| Reset jelly button | Counter → 0, meter → 0%, flavour → Strawberry, animations/particles cleared, prompt returns to the initial instruction |
| Keyboard | Tab to the jelly and press Enter or Space; Tab to **Reset jelly** and press Enter or Space |

There are three looks/flavours: **Strawberry** (pink, default), **Peach** (orange) and **Matcha** (green). The **Squishes** counter keeps counting across bursts; the **Jiggle meter** is the per-burst charge indicator.

## Opening locally

1. Open this repository folder.
2. Double-click `index.html` (or open Microsoft Edge and choose **File → Open**).
3. Everything is local and works offline. The only files loaded are `index.html`, `styles.css`, `app.js` and `favicon.svg`, all referenced by relative paths.

## Limits and scope

- Static front-end only: plain HTML, CSS and JavaScript. No framework, package manager, build step, backend, database, account system, payments, tracking or live AI calls.
- **Progress is not saved between visits** in this version. Refreshing the page starts fresh at zero squishes, 0% and Strawberry. This is intentional and is tested.
- No sound effects; squish is mouse/touch/keyboard activation only (no pressure sensitivity, dragging or physics engine).
- Fixed set of three flavours; the next flavour is determined by the cycle, not chosen by the user.
- The project is a tiny break toy, not a persistent habit tracker or medical tool.

## Project files

| File | What it is |
|---|---|
| `index.html` | Page structure and accessible controls |
| `styles.css` | All visual design, the jelly artwork and its styles (original work, no external assets) |
| `app.js` | Squish state, counter/meter logic, burst particles, flavour rotation and Reset |
| `favicon.svg` | Original jelly icon for the browser tab |
| `README.md` | This file: purpose, features, live URL, controls, limits, credits and history |
| `setup-notes.md` | Exercise 1.1 tool, model, access/cost route, dated price source, quota, budget and first-run record |
| `exercise-1.2-record.md` | Exercise 1.2 repository/commit/PR links, local-update evidence and prompt–execution–check record |
| `project-notes.md` | Problem 1.1 brief and plan, personal design decisions, expected-vs-actual checks, real bugs/fixes, peer feedback and response, AI/student roles |
| `evidence/` | Setup and project screenshots, plus the final automated-check results |

## Checks actually run

The final build was exercised in **Microsoft Edge 159.0.4402.78** using real mouse press/release events and a real keyboard event on the rendered page. The final automated run passed **49 of 49 checks** with **0 script errors**, covering normal use, 20 rapid clicks, keyboard Enter, Reset during a squish, Reset during a burst, refresh and a 390 × 844 mobile viewport. The published GitHub Pages URL was also opened in Edge and its squish/count/reset behaviour was verified online.

A real bug was found and fixed during testing: after a burst, droplet elements were left in the page because the loop callbacks shared one function-scoped variable. Giving each droplet its own per-iteration binding fixed the cleanup; stray particles now fall from 34 to 0 after repeated bursts. Details and the honest record (including a test-harness timing issue that was not an app bug) are in `project-notes.md`.

## Assets and data credits

- **Artwork and icon:** all jelly/pudding shapes, cream, cherry, face, highlights, plate, shadows, burst droplets and the `favicon.svg` are original CSS/SVG created for this project with the AI assistant. No third-party images, illustrations, icon packs or illustrations were used.
- **Fonts:** system fonts only (`Segoe UI`, `Trebuchet MS`, system fallbacks). No web fonts are downloaded.
- **Data:** no external dataset. Counters and meter values are local interface state only. Flavour names are descriptors for the three original colour treatments.
- **Libraries:** none. No external scripts, styles, fonts or network requests at runtime.

## Repository history and meaningful project milestones

The repository keeps the earlier exercise work in its history. The Problem 1.1 project itself contains these meaningful versions on `main`:

| Milestone | Git commit | Meaning |
|---|---|---|
| Milestone 1 — first playable version | `a5e0ba7` | Original strawberry jelly with squish animation, face reaction and squish counter; tested in Edge |
| Milestone 2 — feature improvement | `b42cee2` | Added Jiggle meter, pop/burst effect with droplets, Reset button; fixed stray-particle cleanup; comprehensive checks passed |
| Milestone 3 — checked final version | `cc979be` (tagged `final-checked`) | Added flavour rotation from peer feedback, original favicon fix for live 404, final documentation and evidence; re-tested 49/49. This is the version published to GitHub Pages. |

The final published build was opened in Edge after deployment: it loaded `styles.css`, `app.js` and `favicon.svg` successfully, showed no console errors, and passed the live squish → burst into a new Peach jelly → Reset back to Strawberry behaviour. A later documentation-only commit records that live verification in `project-notes.md` and `evidence/project-live-check-results.json`; the page code is the Milestone 3 code tagged `final-checked`.

Earlier history includes the Exercise 1.1 practice page commit `f2b7a62`, the reviewed/merged Exercise 1.2 reset-button feature `deb8e9b` via PR #1 merge commit `1be9a3b`, and the evidence record `6dbab83`. These are real commits, not manufactured empty milestones.
