# Squishy Break

**A tiny squishy playground — squish it, design it, collect it.**

Squishy Break began as my first AI-built web project for Homework 01 — Mathematical Modeling (AI Agents, GitHub and Your First Web Project). It started as a tiny practice page for Exercise 1.1, grew through the Git/GitHub workflow of Exercise 1.2, became the individual project for Problem 1.1, and was later expanded at the student's request with more flavours, a rare full-screen MEGA SPLAT, a DIY squishy studio, diamonds, a gacha capsule machine and a collectible dex.

## Live page and repository

- **Live page (GitHub Pages):** https://1233333211111212.github.io/my-first-ai-web/
- **Repository (public):** https://github.com/1233333211111212/my-first-ai-web
- **Entry point:** `index.html` in the root of this repository
- **Published from:** `main` branch, root folder, GitHub Pages

No server, installation, build command, login or API key is required. Open the live link, or download the folder and double-click `index.html`. Everything runs in the browser; progress is saved locally with `localStorage`.

## Purpose

Squishy Break is a small stress-relief playground for students and anyone who wants a light, playful pause. You can squish classic jellies, design your own non-human little creature with its own personality and size, earn diamonds by popping squishies, and spend those diamonds on mystery capsule draws to complete a collectible dex. There is nothing to buy with real money and no account to create.

## Features

### Original assignment core (three small visible features)

1. **Squish interaction** — clicking, tapping or pressing Enter/Space on a squishy squashes it down, lets it wobble back and changes its face.
2. **Squish counter and meter** — every squish adds one to the visible **Squishes** counter and fills the meter; when it fills, the squishy pops.
3. **Reset** — returns the active squishy's counter, meter, look and effects to a clean starting state. It does **not** erase earned diamonds, burst progress, gacha collection or saved DIY pets.

### Earlier post-submission upgrades (kept and extended)

- **Seven classic flavours:** Strawberry → Peach → Matcha → Chocolate → Blueberry → Lemon → Grape → Strawberry. Each has its own glossy colour theme, face contrast and matching droplet palette. Classic Reset returns to Strawberry.
- **MEGA SPLAT (25% chance per burst):** instead of a normal pop, the exploded flavour covers the whole viewport with 30 glossy blobs and 16 drips. Click anywhere on the mess, click **Wipe it clean**, or press **Esc** to fade it away. The page behind is inert while the alert dialog is open. Reset also clears an active splat if triggered programmatically.

### New in the v3 "Squishy Playground" update

#### Four tabs plus a shared diamond wallet

The top navigation has **捏捏 (Squish)**, **DIY 工坊**, **抽奖 (Gacha)** and **图鉴 (Collection)**. A diamond wallet is visible on every tab. The first tab also has a **Play with** picker containing Classic Jelly, every gacha pet you own and every saved DIY creation.

#### Diamonds — earned by popping, spent on gacha

- Every **5 bursts** in the main **捏捏 (Squish)** play area earns **+1 diamond** automatically. Any active squishy counts (Classic Jelly, a drawn pet or a custom DIY pet). The under-stage chip shows `0/5 → 1/5 → …`; earning a diamond resets the counter to `0/5` and shows a toast.
- The counter counts **bursts**, not individual pokes: classic needs 10 pokes per burst, so five classic bursts = 50 pokes = 1 diamond. A shy pet bursts after only 5 pokes, so it is quicker.
- A gacha draw costs exactly **1 diamond**. With 0 diamonds the draw is rejected with a message telling you how many more bursts you need.
- Free DIY preview pokes never earn or cost diamonds.
- Diamonds and partial burst progress are saved; Reset and page refresh do not erase them.

#### DIY 工坊 — design your own squishy

- **Seven original non-human shapes:** Jelly 果冻, Kitty 猫猫, Bunny 兔兔, Dino 小恐龙, Ghost 幽灵, Alien 外星仔, Slime 史莱姆. The studio has no human/humanoid template and no upload/human option — as requested, only non-human creatures and things can be made.
- **Seven colour palettes:** Strawberry, Peach, Matcha, Chocolate, Blueberry, Lemon, Grape.
- **Four personalities with different reactions and burst thresholds:**

  | Personality | Poke behaviour | Bursts after |
  |---|---|---|
  | Chill 佛系 😌 | calm wobble and cosy lines | 10 pokes |
  | Giggly 爱笑 😆 | ticklish giggles and laughing lines | 8 pokes |
  | Shy 害羞 😳 | each poke raises **Shyness**; cheeks grow, eyes look away, lines become more flustered, then the 5th poke makes it burst from embarrassment | 5 pokes |
  | Grumpy 臭脸 😤 | angry eyebrows, frown and grumbling lines; gets grumpier until it blows its top | 8 pokes |

- **Three visible sizes:** Pocket 迷你 ×0.78, Classic 标准 ×1.00, Jumbo 超大 ×1.28. They also scale the active pet, gacha result and dex thumbnails.
- **Free live preview:** the preview on the left updates instantly when you change shape, colour, personality, size or name. Clicking it pokes it with the chosen personality's reactions (including the shy escalation and burst) without spending or earning anything.
- **Name:** optional, up to 16 characters, rendered as plain text (never as HTML).
- **Save up to 12 creations** to "我的捏捏". Each saved card shows its name, shape, personality and size, with **去捏它** (load it into the play tab) and **删除** (remove it). Saved pets also appear in the Play with picker.
- **No human shapes:** only the seven built-in non-human silhouettes exist; there is no free-form upload that could create a human form.

#### 抽奖 Gacha — the Squishy Capsule machine

- A colourful original CSS capsule machine shakes when you draw. Each draw costs **1 diamond** and immediately reveals a collectible squishy card.
- **Four rarity tiers, 14 collectible squishies:**

  | Rarity | Tier chance | Pool | Collectibles |
  |---|---:|---:|---|
  | Common 普通 | 55% | 5 | Berry Jelly, Bubble Slime, Cotton Bun, Mochi Cat, Sprout Dino |
  | Rare 稀有 | 30% | 4 | Cocoa Cat, Lavender Bun, Marshmallow Boo, Taro Alien |
  | Epic 史诗 | 12% | 3 | Galaxy Cat, Aurora Boo, Sunny Pudding |
  | Legendary 传说 | 3% | 2 | Starlight Boo, Prism Pudding |

  The tier is rolled first by cumulative rarity chance, then an item is picked uniformly inside that tier. The odds chips are always shown in the Gacha tab. Epic pets have a soft golden glow; Legendary ones have a rainbow palette and animated golden/violet glow.
- **New or duplicate:** a new pet is marked **NEW! 新图鉴已收录 ✨**. A duplicate still costs the diamond and increments that pet's owned star count (`×2`, `×3`, …); it does not create a second dex entry. Each drawn pet's species, personality and size determine how it behaves when played.
- **Insufficient diamonds:** the draw button is greyed but still clickable to explain what is missing; no diamond is deducted and no card changes.
- **Test transparency:** production uses ordinary `Math.random()`. Automated tests override it only to force deterministic outcomes and restore it immediately afterwards.

#### 图鉴 Collection — the squishy dex

- **14 dex cards** in the book: locked cards are grey silhouettes with `???`, their rarity badge and "Gacha draw to unlock"; owned cards reveal the original coloured pet, name, shape, personality, size, rarity and owned count (`×N`).
- The header shows **已收集 N / 14** and per-rarity progress such as `普通 Common 1/5`.
- Every owned card has **去捏它**, which loads that pet into the Play tab. The tab badge in the navigation also shows `N/14`.
- All unlocks and duplicate counts persist.

#### Saved progress (local browser storage)

The page stores a single JSON object under `localStorage` key `squishyBreak.save.v3`:

```json
{"diamonds":0,"burstProgress":0,"totalBursts":0,"owned":{},"drawnTotal":0,"custom":[]}
```

It persists diamonds, burst progress, total bursts, gacha ownership counts, total draws and saved DIY pets. The active play pet and current squish count are session state and start back at Classic Jelly on reload. No data leaves the browser; there is no backend or cloud sync.

## Controls

| Where | Action | Result |
|---|---|---|
| 捏捏 | Click/tap active squishy, or Tab to it and press Enter/Space | Squish animation, face reaction, counter/meter advance |
| 捏捏 | Every 10th classic poke (or personality threshold for custom/drawn pets) | Burst; 25% chance of MEGA SPLAT; +1 toward diamond |
| 捏捏 | Every 5th burst in the play area | +1 💎 and burst progress resets to 0/5 |
| 捏捏 | **Reset jelly** | Clears active pet's poke state and effects; keeps diamonds, progress, collection and saved DIY pets |
| Play with picker | Click a chip | Switch active play pet (Classic, owned gacha pet or saved DIY pet) |
| DIY 工坊 | Choose shape/colour/personality/size, type name, click preview | Free interactive preview; no diamonds involved |
| DIY 工坊 | **保存我的捏捏** | Saves creation (max 12); appears in My Squishies and Play with picker |
| 图鉴 / 我的捏捏 | **去捏它** | Loads that pet into the Play tab |
| 我的捏捏 | **删除** | Removes that DIY pet from save and picker; if active, play falls back to Classic Jelly |
| 抽奖 | **抽一发 · 1 💎** | Requires ≥1 diamond; deducts 1; reveals card; unlocks or increments collection |
| Gacha result / collection | Gained pets | Persist in save; duplicates count `×N`; all owned pets are playable |
| Language of the UI | Mostly English with Chinese labels for the new playground features | Fine for the student and the original English assignment |

## Opening locally

1. Open this repository folder.
2. Double-click `index.html` (or open Microsoft Edge and choose **File → Open**).
3. Everything is local and works offline. Runtime files loaded: `index.html`, `styles.css`, `extras.css`, `app.js`, `extras.js` and `favicon.svg`, all referenced by relative paths. No packages or build step.

## Limits and scope

- Static front-end only: HTML, CSS and vanilla JavaScript. No framework, package manager, build step, backend, database, account system, payments, tracking or live AI calls.
- **Progress is local to this browser profile.** Clearing site data / using another browser or device starts over. There is no cloud sync or export/import yet.
- **No real money, ads or paid random items.** Diamonds are earned only by playing; there is no purchase or trading. RNG is client-side and not audited for competitive fairness; it is a casual toy.
- **No human creation:** DIY offers only seven built-in non-human shapes and no uploads. Any text name is allowed but names are plain text labels, not shapes.
- Maximum **12 saved DIY pets**. Names are trimmed to 16 characters. Gacha pool is fixed at 14; tiers are fixed at 55/30/12/3 for now. Duplicates only increase owned counts; there is no trading, selling, crafting or pity timer yet.
- Active play pet and current poke count reset to Classic Jelly on refresh; saved economy/collection/DIY persist.
- No sound effects; squish is mouse/touch/keyboard activation only. Reduced-motion support shortens face feedback and skips the large splat/goo animations while keeping the logic.
- The project is a tiny break toy, not a persistent habit tracker, gambling product or medical tool.

## Project files

| File | What it is |
|---|---|
| `index.html` | Four-tab playground markup, accessible controls, MEGA SPLAT dialog and toast |
| `styles.css` | Base design, original jelly pudding art, seven classic flavour themes, burst particles, MEGA SPLAT overlay |
| `extras.css` | New playground layout, DIY studio, gacha machine, collection/dex cards, six extra species layers, personality blush/brows, rarity themes and responsive rules |
| `app.js` | Core data (species, colours, personalities, 14 gacha pets), classic play, animation, MEGA SPLAT, diamond economy, save/load, pet picker, free preview animation |
| `extras.js` | Tabs, DIY form and preview logic, saving/deleting DIY pets, gacha draw/result logic, collection rendering |
| `favicon.svg` | Original jelly icon for the browser tab |
| `README.md` | This file: purpose, features, live URL, controls, limits, credits, checks and history |
| `setup-notes.md` | Exercise 1.1 tool/model/access-cost/pricing/quota/budget and first-run record |
| `exercise-1.2-record.md` | Exercise 1.2 repository/commit/PR links, local-update evidence, prompt–execution–check record |
| `project-notes.md` | Original assignment record plus dated post-submission addenda for each fun update |
| `evidence/` | Setup, project, flavour, splat, DIY, gacha, collection, mobile and live-check screenshots plus raw test JSON files |

## Checks actually run

All checks used **Microsoft Edge 159.0.4402.78** in an isolated headless profile with real mouse pressed/released events and real key events, reading back the live DOM and inspecting screenshots.

### Original assignment version — tag `final-checked` at `cc979be`

- **49/49 checks passed, 0 runtime errors** (normal, edge, reset/refresh/repeat, 390×844 mobile). A real droplet-cleanup closure bug was found and fixed; details in `project-notes.md` section 5.

### Post-submission update 1 — seven flavours + MEGA SPLAT (tag `v2-splat` at `6579db2`)

- **52/52 classic regression checks passed, 0 errors.**
- **17/17 new-feature checks passed, 0 errors** (seven-flavour full cycle, forced MEGA SPLAT with Chocolate on the full 1280×900 viewport, 30 blobs + 16 drips, Wipe/Esc cleanup, page inert/unlocked, new flavour waiting).
- Repeated online in Edge against the deployed GitHub Pages site: **17/17 passed, 0 errors**.

### Post-submission update 2 — DIY + diamonds + gacha + collection (tag `v3-playground`)

- **Classic regression:** 52/52 passed, 0 errors.
- **Seven-flavour + MEGA SPLAT regression:** 17/17 passed, 0 errors.
- **New v3 feature suite:** **45/45 passed, 0 errors.** With real clicks/preview interactions it verified:
  - fresh save starts at 0 💎 and `0/5`; **50 real classic clicks = 5 bursts = exactly +1 💎**, progress resets to `0/5`, toast announces the reward;
  - first gacha draw with the earned diamond costs exactly 1 💎 and reveals forced **Epic Galaxy Cat**; a second click with 0 💎 is rejected with a message and changes nothing;
  - forced **Common Berry Jelly**, **Rare Lavender Bun**, **Legendary Prism Pudding** all reveal correctly with 55/30/12/3 odds displayed; a forced duplicate of Prism Pudding costs another 💎, shows `×2` in the result and collection, increments owned count only;
  - collected badge becomes `4/14`, dex shows 4 unlocked coloured cards, 10 grey silhouettes, rarity progress Common 1/5, Legendary 1/2;
  - clicking **去捏它** on Galaxy Cat loads it into Play (cat, grape, Chill, Epic, Jumbo ×1.28) and a real poke works; Reset keeps Galaxy Cat active;
  - DIY exposes exactly seven non-human species, seven colours, four personalities and three sizes; no human option; preview title auto-generates e.g. 蜜桃猫猫;
  - free preview: Shy raises `--shy` through 0.200 → 0.400 → 0.600 → 0.800 on pokes 1–4 with escalating shy lines, then the 5th poke bursts ("Too shy") and costs/earns nothing; it recovers to calm;
  - Giggly preview says "…tickles!" and Grumpy preview says "Hmph…" — distinct personality reactions;
  - DIY size choice visibly changes Pocket ×0.78 vs Jumbo ×1.28;
  - built and saved a **large grape-coloured shy bunny named 害羞小兔** (bunny / grape / shy / large) via option clicks + name input + real Save click; save JSON, My Squishies card, pet picker chip and toast all updated;
  - clicking **去捏它** on the saved bunny loads it into Play with Shyness meter ×1.28; real pokes 1–4 escalate shyness 20→80% and blush; 5th poke bursts with "KYAAA! Too shy…", count 5, meter resets, burst progress goes from 0/5 to 1/5 and counter to 6 after the next poke starts the shy cycle again; Reset keeps 害羞小兔 active while keeping diamonds/progress;
  - reload preserves 1 💎, 1/5 burst progress, owned gacha pets/counts, saved DIY bunny, picker chips, `4/14` badge and 4 owned dex cards; active pet returns to Classic Jelly;
  - deleting the DIY pet removes it from save, list and picker and shows the empty state;
  - 390×844 mobile layout opened all four tabs with no horizontal overflow.
- Screenshots were visually inspected. Two real visual defects found during inspection and fixed before the final run:
  1. **Gacha/collection avatar alignment:** static pet thumbnails inherited the active jelly's `transform-origin: 50% 92%`, so scaled-down pets were shifted downward and overlapped card names/traits. Static avatars now use `transform-origin: 50% 50%`, producing centered thumbnails with clean text spacing.
  2. **Large bunny ears overlapping stats:** with a Jumbo pet the tall ears reached the meter bar tail. The status block was narrowed so stats and ears no longer collide; settled screenshots confirm the label, meter and ears are clear.
- Three first-run assertion mismatches were **test expectations only**, not app bugs (duplicate draw count off by one in the expectation, `"0"` vs `"0.000"` numeric formatting, and an expected trait string missing a middle dot). Assertions were corrected; features behaved correctly and the final run passed 45/45.
- **Final live verification:** after pushing and waiting for GitHub Pages to rebuild, the live URL was opened in Edge with a fresh profile and the full new-feature suite (45 checks) was run against the deployed site. Result: **45 passed, 0 failed, 0 runtime errors** — including earning a diamond through 50 live clicks, spending it on gacha, forced rarity draws, duplicate accounting, collection rendering, DIY preview and saving a shy bunny, playing it, persistence across reload, deletion and four-tab mobile layout. Results: `evidence/project-live-v3-check-results.json`; live screenshots: `evidence/project-live-v3-*.png`.

## Assets and data credits

- **Artwork and icon:** all pudding/jelly bodies, ears, bunny ears, dino plates/tail, ghost arms, alien antennae, slime bubbles, faces, brows, cheeks, cream, cherry, highlights, plates, shadows, burst droplets, goo blobs, drips, capsule machine, capsules, cards and `favicon.svg` are original CSS/SVG created for this project with the AI assistant. No third-party images, sprites, illustrations or icon packs were used. The only emoji are ordinary system-rendered UI icons (🍮🐱🐰🦕👻👽💧💎 etc.).
- **Fonts:** system fonts only (`Segoe UI`, `Trebuchet MS`, system fallbacks). No web fonts are downloaded.
- **Data:** no external dataset. Gacha pool, names, personality prompts, colours and odds are original fictional content authored for this toy. Counters, wallet, collection and DIY saves are local interface state in `localStorage`.
- **Libraries:** none. No external scripts, styles, fonts or network requests at runtime.

## Repository history and meaningful milestones

The repository keeps all earlier assignment work. The **original graded Problem 1.1 project** contains these real milestones on `main`:

| Milestone | Git commit | Meaning |
|---|---|---|
| Milestone 1 — first playable version | `a5e0ba7` | Original strawberry jelly with squish animation, face reaction and squish counter; tested in Edge |
| Milestone 2 — feature improvement | `b42cee2` | Added Jiggle meter, pop/burst droplets, Reset button; fixed stray-particle cleanup; comprehensive checks passed |
| Milestone 3 — checked final version | `cc979be` (tagged `final-checked`) | Flavour rotation from real feedback, original favicon fix, final documentation/evidence; re-tested 49/49. Frozen assignment submission. |

`c471df1` records original live verification. After the assignment:

- **`6579db2` (tag `v2-splat`)** — post-submission update 1: added Chocolate, Blueberry, Lemon and Grape flavours (seven total, matching droplet palettes) and the 25% MEGA SPLAT full-screen goo event with Wipe/Esc cleanup, tests and screenshots. `b6f0166` records live verification.
- **v3 playground update (tag `v3-playground`)** — post-submission update 2: four-tab interface, diamond earning (5 bursts → 1), spend-1-per-draw gacha with four rarities and 14 collectibles, persistent collection/dex, saved/playable DIY studio with seven non-human species, seven colours, four personalities (including escalating Shy), three sizes, free interactive preview and localStorage persistence. The follow-up documentation commit records the final live verification.

These later updates are fun extensions requested by the student after the assignment was completed; they are kept separate from the frozen `final-checked` submission and are not manufactured assignment milestones. Earlier assignment history still includes practice page `f2b7a62`, Exercise 1.2 feature `deb8e9b`, PR #1 merge `1be9a3b`, and record `6dbab83`.
