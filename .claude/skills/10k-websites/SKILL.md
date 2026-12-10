---
name: 10k-websites
description: Design and build cinematic, premium multi-page websites with a scroll-directed hero, in Next.js App Router, TypeScript, Tailwind CSS and Motion. Media comes first from approved brand assets and user-supplied photography; a hero film is optional; nothing is ever paid for without explicit approval; hosting is decided only after the site is finished and approved. Use when asked to plan, design, build, extend, polish or test a page, hero or whole site in this repository, or to source or prepare imagery or footage for it.
---

# 10k Websites (multi-page Next.js edition)

Build websites that look like a premium agency made them: one directed idea, a cinematic scroll-directed hero, authored copy, purposeful motion everywhere, and an engineering floor that never breaks.

This is an adaptation of the original 10k-websites skill. The creative workflow, the gates, the hero laws and the scrub engineering standard are kept. Three things changed. The delivery: the original shipped one static `index.html` with no framework; this edition ships a multi-page Next.js application, and never a separate vanilla HTML site. The media: the original assumed paid AI generation; this edition works from existing and supplied assets first, and treats a hero film as optional. The hosting: the original deployed to one named host; this edition defers every hosting decision until the site is finished and approved. Every place where the two disagree is settled in "Resolved conflicts" at the end, and that section wins.

## Order of authority

1. What the user says in the current conversation.
2. The project's own instructions (project brief, `CLAUDE.md`, approved plan, approved brand assets and tokens).
3. This skill.
4. The files in `references/` beside this skill (the original static-site references, kept unchanged). Their techniques, numbers, code patterns and ffmpeg commands apply. Their static-site delivery details (single `index.html`, zip deploy, hand-patched og tags, plain script tags) do not, and neither do their instructions to connect a generation service, spend credits, connect a hosting provider or deploy. `references/README.md` lists what to ignore.

When two levels disagree, follow the higher one and say so in one line.

## Reference files

Read the reference for the phase you are in, not all of them at once. Start with `references/README.md`.

| File | Use it for |
|---|---|
| `references/design-package.md` | The structure of the Design Package (Phase 5) |
| `references/prompt-laws.md` | The twelve hero laws in full, brief templates and phrasing traps (Phases 4, 6, 7) |
| `references/ffmpeg-recipes.md` | Exact commands for video and still processing (Phases 6, 7) |
| `references/scrub-pipeline.md` | Working code and numbers for the scroll hero, legibility, entrances, motion rules and the self-test (Phases 8, 9) |
| `references/troubleshooting.md` | Symptom, cause and fix tables (any phase) |

## Non-negotiables

- **Gates are real.** Nothing is sourced at a cost, built on, or published past a ⛔ gate until the user approves it. Scaffolding with clearly marked placeholders is fine; presenting work built on unapproved imagery or footage as finished is not.
- **No spending without explicit approval.** Never spend money, buy credits, start a trial that needs payment details, or subscribe to anything unless the user has approved that exact cost in their own words. Do not assume any paid image or video tool is available.
- **Assets in priority order.** Approved brand assets first, then photography, footage and original images the user supplies, then what can be made in code (typography, SVG, gradients, grain), then free or affordable tools and correctly licensed free sources. Paid generation is a last resort and needs approval.
- **Never silently substitute, never quietly lower the bar.** If the right asset is missing, use a clearly marked placeholder, say what is missing and what it would take to get it, and let the user decide. Do not swap in a weaker asset, a different source or a lower-quality version without saying so.
- **A hero film is optional.** The cinematic direction and the scroll-driven hero are not. They are delivered with stills and motion design when there is no approved footage.
- **Hosting is deferred.** Do not choose a host, configure a hosting connector, buy hosting or a domain, or deploy anything. Hosting is decided after the site is finished and approved. Until then the project stays deployment-ready and host-neutral.
- **Never invent facts about a real business.** No invented addresses, phone numbers, credentials, biographies, awards, testimonials, client names or results. Missing facts get a visible `[PLACEHOLDER: what is needed]` marker and an entry in one tracked list.
- **Never fake a person.** Generate a likeness only from a photo of someone who has agreed to appear. Never present a generated person as real staff or a real client.
- **Approved brand wins.** An approved logo, palette or typeface is fixed. Do not recolour, redraw or "improve" it, and do not add an accent colour the project has not approved.
- **Done means tested.** Never say something works unless it was run and checked.
- **Edit files safely.** Follow "Safe file editing" below. Never rewrite copy or content with a shell one-liner.
- **Stay in the architecture.** Next.js App Router, TypeScript, Tailwind CSS and Motion. Do not add dependencies, change the stack, restructure the app, or build a separate vanilla HTML version without saying why and getting agreement.

## The stack contract

- Next.js App Router, React, TypeScript in strict mode, Tailwind CSS.
- Motion for React (`motion` package, imported from `motion/react`) for entrances, hovers, layout and route-enter animation.
- Server Components by default. `"use client"` only on the leaf components that need state, effects, browser APIs or Motion hooks.
- Content lives apart from presentation, in typed content modules (for example `content/site.ts`, `content/services.ts`), so copy ships verbatim and placeholders are easy to audit.
- Suggested shape, adapted to whatever the repository already uses:

```
app/                    routes, layouts, metadata, sitemap.ts, robots.ts
components/hero/        ScrollHero (client), StaticHero (server), caption bands
components/motion/      Reveal, Stagger, RouteEnter and other small client wrappers
components/ui/          buttons, links, form fields, section labels
content/                typed copy and site facts, placeholders included
lib/                    hero gates, scroll engine hook, seo helpers
public/media/           processed stills and any approved hero video (never raws)
```

Before adding anything, inspect the repository and reuse what is there.

## Hero modes, chosen per page

- **Editorial hero.** A composed still or a purely typographic hero. The default for interior pages. It can need no imagery at all.
- **Scroll-directed still hero.** The cinematic scroll journey without video: a pinned stage, caption bands, and one to four stills directed by scroll (slow scale and drift, layered parallax, crossfades between frames, self-drawing vector lines). The default for a homepage when no approved footage exists. It costs nothing to produce beyond the stills themselves.
- **Film hero, Tier 1 (optional).** One shot of about 6 seconds scrubbed over about 400vh of pinned scroll. Only with footage the user has supplied or approved.
- **Film hero, Tier 2 (optional).** A 15 to 20 second journey over about 1000vh. Only when the story needs the distance, the footage exists or its cost is approved, and the user asks for it.

The page is designed so that it is complete and premium in the still mode. A film, if one arrives later, upgrades the same hero without a redesign: the bands, copy, gates and layout stay as they are. One scroll-directed hero per site is the norm; most interior pages are stronger with a still drawn from the same world.

## Media sourcing

1. **Take stock first.** List what exists: the approved logo and brand files, anything the user has uploaded, and anything already in the repository.
2. **Write the asset plan.** For every image or clip the site needs: what it shows, where it is used, the size and crop it must survive, and where it will come from, following the priority order in the non-negotiables.
3. **Ask for what only the user can provide.** Real photography of real people and places always beats anything generated. The user may also create original images elsewhere and upload them; give them a precise brief (subject, framing, aspect ratio, negative space, minimum resolution) so what arrives fits the layout.
4. **Free and affordable tools.** Before using one, confirm it is actually free for this use, read its licence for commercial use, and record it. Never enter payment details or start a paid trial.
5. **Paid options.** Only as a proposal: name the tool, the exact price and what it buys, and wait for explicit approval. Without approval the plan continues with the free route.
6. **Keep an asset register** (a short table in the Design Package or the repository): file, what it is, source, licence or permission, and status (approved, placeholder, awaiting upload).
7. **Inspect every asset before use**, whatever its source: resolution, composition, stray text or logos, third-party trademarks, and whether the negative space really holds the captions. An asset that does not meet the bar is reported, not quietly used.

Placeholders are drawn or typographic, visibly labelled, and built at the final aspect ratio so the layout does not shift when the real asset arrives.

## The workflow

Ten phases. Phases 1, 5, 8, 9 and 10 carry the numbers the original references use. The original SKILL.md was not available when this edition was written, so phases 2, 3 and 4 are reconstructed from those references, and phases 6, 7 and 10 are rewritten for this project: media from existing assets first, an optional film, and hosting deferred.

### Phase 1. Setup and preflight

The first thing the user sees is a short checklist, not design questions.

1. Read the project instructions, this skill and any `references/` files fully.
2. Inspect the repository: framework version, installed packages, existing components, tokens and content.
3. Take stock of the media that already exists (step 1 of "Media sourcing").
4. Verify the tools and re-check each one yourself; "done" from the user is never verification:
   - Node.js and the package manager the repo uses.
   - A controllable browser for testing (Playwright or headless Chrome).
   - ffmpeg, only if the project will process video or batch-resize stills. It is free. If it is absent and needed, say so before installing anything.
5. State the money position plainly: nothing in this workflow requires a paid tool, no paid service is assumed, and nothing will be bought without explicit approval.
6. No generation service and no hosting provider is connected or configured in this phase, or in any phase, unless the user asks for it.

### Phase 2. Discovery

Establish what is true and what is missing. Who the site is for, what it must make them do, what is confirmed, what is approved (logo, palette, type), and what is still outstanding. Sort every fact into confirmed, assumed or placeholder. Research the audience's real questions and objections; they feed the FAQ and the copy later.

### Phase 3. Site map and page roles

Multi-page sites are designed as a system first.

- List every route and give each page one job and one primary call to action. Across the site, calls to action funnel to one conversion destination (usually the contact or enquiry route).
- Decide the hero mode for each page.
- Decide what is shared (header, footer, navigation, type scale, motion tokens) and what gives each page its own composition. No two pages should read as the same template with different words.
- Every navigation link must lead somewhere real from the first build.

### Phase 4. Concept and storyboard

Find the brand premise: ONE real word or idea from the subject's world that the whole site teaches and sells. Then design the hero journey by the twelve laws below, before sourcing or making anything. Write the storyboard: the journey in one sentence, the composed resting frame, where the captions live in frame, and which hero mode it is designed for. Storyboard for the still mode first; note what a film would add if one became available.

⛔ **CONCEPT GATE.** The user approves the premise, the site map, the storyboard and the hero mode.

### Phase 5. The Creative Director's Loop and the Design Package

Write one document that holds every creative decision, complete, before any asset is sourced or made. Its original structure is in `references/design-package.md`; the version below extends it to many pages. Whoever picks it up should need nothing else to build the right site. It is written at two levels.

**Site level**

1. The brand premise, one short paragraph.
2. The palette as tokens with named roles (canvas, panel, text primary, text secondary, emphasis, borders). If the project has an approved palette, use it exactly and choose or grade the imagery toward it. Only when no palette exists is it sampled from the approved hero imagery after the media gate.
3. The type trio: a display face with character, a quiet body face, a mono for small labels, with exact weights. Never Inter or Roboto as display. Approved project faces win.
4. The motion tokens: two easing curves, standard durations, stagger steps.
5. The signature element: one invented device unique to this site. If removing it would barely change the site, it is not a signature.
6. The vector layer plan: hand-drawn SVG motifs, self-drawing lines, dividers, and where each lives.
7. The asset plan and asset register from "Media sourcing".
8. The engineering list, naming the full standard so the build cannot half-remember it.

**Per page**

1. The page's job and its one call to action.
2. For a scroll-directed hero (still or film), the band map: one row per band with range (a starting point), what the imagery is doing at that moment, verbatim copy, and one named entrance that echoes it.
3. The static-hero copy block: headline, subline and call to action composed to stand over the still with no journey behind them. On this stack it is also what the server renders, so it is the SEO and no-JavaScript version too.
4. The section outline in order, each section with verbatim copy and its layout skeleton. No two adjacent sections share a skeleton. Where the page carries a FAQ, it answers the real objections found in discovery, in the clients' own words.
5. The one interactive moment, if this page carries it, and the section it lives in.
6. Form microcopy and the success and error states.
7. Metadata: title, description, and the Open Graph image.

Two rules govern the package: every line of copy in it ships verbatim, and every number in it is a starting point that testing may move.

⛔ **PACKAGE GATE.** The user approves the Design Package.

### Phase 6. Hero stills and site imagery

1. Work through the asset plan in priority order: approved brand assets, user-supplied photography and originals, code-drawn artwork, then free or affordable tools with a confirmed licence. When writing a brief, read the templates and the two phrasing traps (negative space, true centring) in `references/prompt-laws.md`.
2. Where an asset must come from the user, send the brief and continue building against a labelled placeholder at the final aspect ratio.
3. Inspect every candidate (step 7 of "Media sourcing") and check the hero still with the site header mocked over it at a wide and a short window.
4. Process approved stills once: about 1920px wide for full-bleed use, one clean compression pass, originals kept outside `public/`.
5. If the only route to an asset is a paid one, stop and propose it with the exact price. Do not proceed on that asset without approval.

⛔ **MEDIA GATE.** The user approves the hero stills and the key imagery, and confirms which items remain placeholders.

### Phase 7. The hero film (optional, skipped by default)

Reference: `references/prompt-laws.md` for the shot and `references/ffmpeg-recipes.md` for every command. Skip this phase unless the user wants a film and one of these is true: they have supplied footage, they have approved a free route, or they have approved the exact cost of a paid one. Skipping it loses nothing; the still hero is the finished design.

When it does run:

1. Judge the footage against the twelve laws before building on it, whatever its source. If footage is being commissioned or generated, write the shot from the templates below.
2. For any paid route, check the real price first and present it. The user approves the amount and the tool before anything is spent. A failed attempt is reported with what it cost; a retry needs the same approval.
3. Extract start, middle and end frames from the raw and inspect them. Check that the ending truly rests with the one-command ending-rest check in `references/ffmpeg-recipes.md`. If it drifts, trim to the last steady frame before considering a new take.
4. Tier 2 journeys are joined from segments in a single encode, with every seam inside motion.

⛔ **VIDEO GATE.** The user approves the film. Three failed takes on one concept means the concept is wrong; go back to Phase 4.

5. Process only after approval:
   - Scrub encode: `ffmpeg -i raw.mp4 -c:v libx264 -crf 18 -preset slow -g 8 -keyint_min 8 -pix_fmt yuv420p -movflags +faststart -an public/media/hero-scrub.mp4`. The 8-frame keyframe interval is what makes scrubbing smooth. Target roughly 4 to 8 MB for a 6-second clip.
   - Stills: first frame and ending frame as high-quality JPEGs for the static hero and for reuse in a lower section.
   - Raw footage and review frames live outside the repository (or in a git-ignored work folder). Only processed files enter `public/media/`.

### Phase 8. The build (Next.js)

Build in this order: tokens and fonts, layout shell and navigation, the homepage to a finished standard, then the remaining pages. The build wires the Design Package in exactly and never paraphrases its copy. The full standard is in "The Next.js build standard" below. Before building or changing a scroll-directed hero, read `references/scrub-pipeline.md` and port its code by the rules in "Porting the reference code".

### Phase 9. The copy gate and the self-test

Run both before the user sees anything. Report what was found and what was fixed.

**Copy gate.** Search the content modules and page files for viewer-facing text and require: zero em dashes, zero stock words (for example elevate, seamless, unlock, unleash, cutting-edge, world-class, tailored solutions, navigate the complexities, look no further, in today's fast-paced world), and a read-through for AI tells such as reflexive triplets and empty staccato. Deliberate brand devices written in the Design Package stay. Then run the placeholder audit: list every `[PLACEHOLDER]` still present, in copy and in imagery, against the asset register.

**Self-test.** The checklist is in "Quality floor and self-test" below. The flick-test harness and the contrast audit code are in `references/scrub-pipeline.md`; known failures and their fixes are in `references/troubleshooting.md`.

⛔ **REVIEW GATE.** The user reviews the tested build.

### Phase 10. Hosting and deployment (deferred)

This phase does not start until the whole site is finished and the user has approved it, and then only when the user asks for it. Until that moment: no host is chosen, no hosting connector is configured, nothing is purchased and nothing is deployed.

What this skill does before then is keep the project ready for any host. The requirements are in "Deployment readiness" below.

⛔ **HOSTING GATE.** The user chooses the hosting provider, approves any cost, and confirms the address. Only after that is a deployment plan written for the chosen host.

## The twelve hero laws

Each law is explained in full in `references/prompt-laws.md`. They were written for a hero film, and they govern a scroll-directed still hero just as well: read "motion" as the directed movement of the stills and "footage" as the imagery. Laws 2, 3 and 8 matter mainly when there is real video.

1. **The motion agrees with the scroll.** Scrolling down must read as going down, opening up or arriving.
2. **One subject, one continuous motion, no cuts.** Never ask for one thing to become a different thing.
3. **Lock the path, free the body.** Rigid trajectory, living subject, living scene.
4. **Plan the ending first.** The final frame is where the page rests. Compose it with generous margin, and check it with the site header mocked over it at a wide and a short window.
5. **Choose forgiving subjects.** Light, mist, fabric, fluids, architecture at a distance. Keep risky detail (hands, faces, familiar objects) far, simple and moving.
6. **Prefer a vertical motion axis.**
7. **Compose for the layout.** The action lane stays clear; the words flank it.
8. **Sell the boundary crossings** with the physical lens moment.
9. **If the hero features a product, brand it or frame it close.**
10. **Text over footage earns its legibility** against the worst frame of its band, never the average.
11. **Pace text in scroll distance, not seconds.** Sites are read in flicks.
12. **The standing guards.** No text, logos or lettering baked into hero imagery (write it into every brief and prompt), no third-party trademarks in frame, and never present work built on unapproved imagery or footage as finished.

**Hero still brief (for a photographer, the user's own image-making, or any generator)**

```
[SUBJECT] at [POSITION IN FRAME], composed as the first moment of a motion
that will [ONE-SENTENCE JOURNEY]. [LIGHTING: source, direction, mood].
[PALETTE: the brand colours described as materials and light, not hex codes].
[ATMOSPHERE: the ambient life the scene carries]. Intentional negative space
at [WHERE THE CAPTIONS WILL LIVE]. Cinematic, photorealistic, 16:9.
No text, no logos, no lettering anywhere.
```

Never name reserved space as darkness or emptiness, or the model paints literal black panels. Describe one continuous world filling the frame edge to edge, with the calm region as part of it.

**Film shot brief (only when Phase 7 runs)**

```
One continuous shot, no cuts. [SUBJECT] [VERB OF THE JOURNEY] from [START STATE]
to [END STATE] along [THE EXPLICIT TRAJECTORY]. The [SUBJECT] stays alive
throughout: [SMALL NATURAL MOTION]. The scene stays alive: [AMBIENT LIFE].
The shot ends at rest: [THE COMPOSED FINAL FRAME, fully described].
No text or lettering anywhere.
```

**Joining segments (Tier 2).** Only the last segment ends at rest; middle segments end mid-motion. Fine texture rarely matches across separate takes, so every seam lands inside motion or a moment that motivates a change (a blur beat, a shift of light). If a seam still shows, join with a quarter-second crossfade in a single encode.

## The Next.js build standard

### Server and client split

- Pages, layouts, section markup and all copy render on the server. The page must be complete, readable and navigable with JavaScript disabled.
- The static hero is a Server Component: the composed still through `next/image` with `priority` and correct `sizes`, with headline, subline and call to action as real text. It is the default render for every visitor and the largest-contentful-paint element.
- The scroll-directed hero (still or film) is a client component that enhances the static hero after hydration. It never decides its mode during render. Reading `matchMedia` in render causes hydration mismatches; decide in an effect and let CSS own the layout difference.

### The scroll engine (client, inside one hook)

One engine drives both scroll-directed modes. The original engineering standard applies, expressed in React.

**Shared by the still and film modes**

- **Tall pinned hero, sticky full-viewport stage.** Progress through the pinned region maps 0 to 1. Size it in vh: about 300 to 400vh for a still journey or a Tier 1 film, about 1000vh for Tier 2.
- **Lerp the displayed progress** in a `requestAnimationFrame` loop that is frame-rate independent (`1 - Math.pow(1 - k, dt / 16.667)`), rests when converged, and never runs while the hero is off screen (IntersectionObserver).
- **No React state per frame.** The loop writes through refs and CSS custom properties (`--p` for the stage, `--k` per band), delta-gated so converged bands cost nothing. State changes only for discrete events.
- **Clean up everything on unmount** (listeners, observers, rAF). Client-side navigation means the hero mounts and unmounts many times; Strict Mode will run effects twice in development and the engine must survive it.

**Still mode**

- The stills are layers on the stage, driven by `--p`: slow scale and drift, parallax between a background and a foreground layer, opacity crossfades between frames, and self-drawing SVG lines. Transform and opacity only.
- The first still is the server-rendered static hero image, so there is no swap or flash when the engine arms. Later stills load lazily, sized through `next/image`, and only inside the armed path.
- Keep the movement small and slow. The aim is a camera that breathes, not a slideshow.

**Film mode (only with an approved film)**

- **Fetch the video as a Blob** from `/media/...` and play the object URL, so seeking works on any host, including ones that do not honour Range requests. Over about 8 MB, stream it with an honest progress ring, re-arm a 20 second stall watchdog on every chunk, and fall back to the still on failure. Start the fetch only after the still has painted. Revoke the object URL and abort the fetch in the effect cleanup.
- **Gate the seeks.** Never write `currentTime` while a seek is in flight; coalesce to the newest target, issue one follow-up on `seeked`, and reset the busy flag on `error`.
- **The video is decorative:** `muted`, `playsInline`, `preload="none"`, `aria-hidden`, `tabIndex={-1}`, no controls, promoted to its own compositor layer.
- The film sits over the same stage, bands and stills, so adding or removing it changes one layer and nothing else.

### Porting the reference code

`references/scrub-pipeline.md` holds tested vanilla JavaScript and CSS. Keep its logic and numbers; change only its delivery:

- **One hook, for example `lib/use-scroll-hero.ts`.** Everything the reference keeps in script-level variables (`target`, `shown`, `rafId`, `seekBusy`, `pendingTime`, band caches) lives in refs inside the hook. Nothing at module level, so two mounts never share state.
- **Refs, not selectors.** Replace `document.querySelector` with refs passed to the hook. Replace `classList` toggles for state with a `data-state` attribute written through the stage ref, styled from CSS.
- **Effects with cleanup.** Every `addEventListener`, observer, timer, `matchMedia` listener and `requestAnimationFrame` is set up in an effect and removed in its cleanup. Scroll listeners are passive.
- **Typed.** Bands are a typed array (`{ start: number; end: number; ramp?: number; spread?: number }`) that comes from the Design Package, not from numbers scattered through markup.
- **Paths.** `assets/...` becomes `/media/...` under `public/`. Stills go through `next/image`.
- **The maths, unchanged:**
  - Progress: scroll distance through the pinned hero divided by its height minus one viewport, clamped 0 to 1.
  - Smoothing: `shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.667))`, with `dt` capped at 100ms; stop the loop when the gap is under 0.0005.
  - Band opacity: smoothstep in over `f` and out over `f`, where `f = Math.min(0.02, (end - start) / 3)`. The first band skips the ease-in and the last band skips the ease-out.
  - Band assembly: `k = clamp((p - start) / (ramp ?? Math.min(0.025, (end - start) * 0.35)), 0, 1)`, written as `--k` only when it has moved by more than 0.008.
  - Band one opens settled: `k = Math.max(scrollK, loadK)`, where `loadK` eases from 0 to 1 once after the page appears.
- **Still mode uses the same loop.** It writes the smoothed progress as `--p` on the stage and the stills read it in CSS (`transform: scale(calc(1 + 0.06 * var(--p)))` and similar). No video code is loaded at all.
- **Where the CSS lives.** The scrims, the text-shadow token and the entrance rules use `calc()` on custom properties, so they go in one stylesheet or CSS module for the hero, using the theme tokens. Do not force them into long arbitrary Tailwind classes.
- **Scrim colours come from the brand.** The reference scrims use a near-black. Here they are built from the palette's dark tone at the same alphas, then re-audited for contrast.

### The static-hero gates (five conditions, identical in CSS and JS)

Some visitors keep the static hero. Define the five strings once in `lib/hero-gates.ts` and mirror them character for character in one CSS block:

1. `(max-width: 720px)`
2. `(orientation: portrait) and (max-width: 1024px)`
3. `(orientation: portrait) and (pointer: coarse)`
4. `(orientation: landscape) and (pointer: coarse) and (max-height: 560px)`
5. `(prefers-reduced-motion: reduce)`

The gate is decided live. Subscribe to the `change` event of all five queries and arm or disarm the scroll engine from one function, in both directions. The extra stills and any video are requested only inside the armed path, so gated visitors never download them. The static hero is a designed layout, not an apology.

### Captions, legibility and choreography

- Each caption owns a band of progress. Every beat gets a fully visible plateau of roughly 80 to 130vh with eased ramps of about 20vh. Validate with the flick test (wheel steps of 120, 240 and 360px): readable for 5 to 6 normal flicks, never skippable at 360px. A failing beat is merged into a neighbour, never squeezed.
- Four legibility layers over hero imagery, moving or still: a global base scrim, a per-band scrim that deepens with the band, a three-layer text shadow (off on buttons), and a chip backing for small labels. Audit the worst pixel under each band with scrims applied, across every still or frame that band sits on: at least 3.5 to 1.
- Each band gets one entrance that echoes what the imagery is doing. Transform and opacity only, scrubbed off `--k`, reversible on scroll-up. Band one opens settled through a one-time load ramp. The menu, with CSS for each in `references/scrub-pipeline.md`:
  - **Scatter.** Characters fly in from seeded random offsets. Echoes particles or fragments gathering.
  - **Grid snap-align.** Characters slide in horizontally in reading order. Echoes things lining up.
  - **Blur-to-sharp.** Two stacked copies crossfaded by opacity, the soft one with a static blur. Never animate `filter`. The entrance for a quiet beat.
  - **Word-punch with overshoot.** Words scale past 1 and settle. Echoes an impact.
  - **Word-by-word rise into a staged settle.** Headline, then subline, then the call to action. The proven ending.
  - **Drift-down.** Words settle from above. Echoes a fall or a descent.
  - **Approach-from-depth.** The line grows into place. Echoes a forward push.
  - **Halves parting.** Two halves slide outward from the centre. Echoes doors or folds opening.
  - **Weave.** Characters arrive alternately from above and below. Echoes strands crossing.
  - Or one invented for this hero, on the same fixed engineering.
- Choose entrances that suit the brand's register. A restrained brand uses the quiet ones (rise, blur-to-sharp, drift-down, approach) and small distances; scatter and punch are for louder subjects.
- Tune a beat from its band data, never from the loop: `ramp` lengthens or shortens the assembly, `spread` sets the character stagger.
- Split headline text once, in a pure function with a seeded generator, so the server-rendered markup and the client's are identical and hydration is clean. Keep the full sentence in a visually hidden span and mark the split copy `aria-hidden`.

### Motion around the hero

- Use Motion for section reveals (`whileInView` with `viewport={{ once: true }}`), staggered children, hover and press states, the mobile navigation, and shared-layout moments. Wrap the app in `MotionConfig` with `reducedMotion="user"`, and use `useReducedMotion` where behaviour must change, not just duration.
- Keep Motion in small client wrappers (`Reveal`, `Stagger`) so sections stay Server Components. Where only a simple animated element is needed inside a Server Component, `import * as motion from "motion/react-client"`.
- Use `LazyMotion` with the `m` component if the animation bundle becomes a measurable cost.
- **Route transitions are enter-only by default.** Animate the incoming page from `app/template.tsx`. Exit animations fight the App Router and are not attempted unless the project approves a tested approach.
- Nothing snaps. Two easing curves as tokens, used everywhere. Animate only `transform` and `opacity`.
- One living element per section at whisper level, paused off screen and on hidden tabs.
- One designed interactive moment per site that lets the visitor perform the brand's idea. Releasing early eases back; reduced motion gets the final state at once.
- No scroll hijacking. Native scrolling stays native; smoothness comes from the lerped hero and eased entrances. A smooth-scroll library is a dependency decision for the user.

### Six motion pitfalls

Each of these shipped as a real bug. They apply to any hand-written CSS animation, and the last lines give the Motion equivalents.

1. **An entrance never plays.** A later rule won the cascade over its starting state. Scope start and end states under the container (`.card .part`, `.card.in .part`) and prove every entrance plays.
2. **Hovers lag on later items of a staggered group.** The rule that zeroes `transition-delay` after the entrance is weaker than the `:nth-child` rules that set it. Make the cleanup match or beat them, then hover the second and third items to prove it.
3. **A scroll-driven style stops responding.** The element also has an entrance animation with `forwards`, whose final value wins forever. Put the entrance on the parent and the dynamic style on a child.
4. **A background loop snaps when it starts.** It has a positive delay. Use negative delays so every loop is mid-cycle at first paint.
5. **A pause on a container does nothing.** `animation-play-state` is not inherited. Pause with one body class: `body.paused *, body.paused *::before, body.paused *::after { animation-play-state: paused !important }`, toggled on `visibilitychange`.
6. **Hovers start snapping after a script runs.** JavaScript overwrote `el.style.transition`. Toggle a class or data attribute that declares the full transition instead.

With Motion and Tailwind on this stack:

- One system owns each property on each element. Do not put a Tailwind `transition` class on an element whose `transform` or `opacity` Motion animates; they fight and the result lags or snaps. Put the hover on a child, or let Motion own both.
- The same parent and child split solves pitfall 3: a Motion entrance on the wrapper, the scroll-driven custom property on the element inside.
- Stagger through variants on the parent, so no delay is left behind on the children after the entrance.
- Loops written with Motion stop when off screen and when the tab is hidden, the same as CSS loops.

### Design pitfalls that read as machine-made

- **No two adjacent sections share a layout skeleton.**
- **One signature element**, with the boldness spent there and everything else quiet.
- **One environment.** A single fixed background layer behind the whole page (a very slow drift, a soft grain) so scrolling feels like moving through one place. At whisper level, inside the approved palette, cycling at 60 seconds or longer, and still under reduced motion.
- **Emphasis in rare doses.**
- **Default looks to avoid when there is no brand direction:** a cream canvas with a serif and a terracotta accent; near-black with acid green; near-black with warm amber and a high-contrast serif; hairline-border brutalism. They are banned as places to land by habit, not as subjects.
- **An approved brand identity is never one of these pitfalls.** In this repository, Ponoane's ivory, navy and editorial serif direction is intentional and approved. Do not question it, soften it, or "correct" it toward something else. What keeps it from reading as generic is execution: typography treated as the main design element, generous and deliberate spacing, the signature element, distinct compositions per page, and no stock legal imagery.

### Safe file editing

- Change files with the editor tool, one exact replacement at a time. Never use shell find-and-replace (`sed`, `perl -pi`, PowerShell replace) on content, copy or component files; it can misread UTF-8 and corrupt every special character on the page.
- If a script must write a file, read and write with explicit UTF-8, then check the special characters (quotation marks, ampersands, accented letters) afterwards.
- Read a file before overwriting it, and never replace a whole file to change a few lines.
- Copy that came from the Design Package is changed only in the content modules, and only on purpose.
- Never edit the approved logo or brand files, and never edit the files in `references/`.
- After any multi-file change, review the diff before reporting it, and confirm nothing outside the intended files moved.

### Tailwind and tokens

- Brand colours, type families, easing curves and durations are defined once as theme tokens and CSS variables. No raw hex values in components.
- The canvas is never pure `#000` or `#fff` unless the approved palette says so.
- Emphasis appears in rare doses. With no approved accent colour, emphasis comes from inversion, weight, scale and space, not from a new colour.
- Size text blocks in `ch` on the text element itself, never on a container.
- `overflow-x: clip` on both `html` and `body`, with `hidden` first as the fallback.

### Fonts, images, metadata

- Fonts through `next/font`, self-hosted, trimmed to the weights in use, exposed as CSS variables. Confirm the licence before using any face.
- Images through `next/image` with real `alt` text, explicit dimensions and `sizes`. Supporting stills are processed once to about 1920px wide. Avoid a custom image loader or remote image service tied to one provider.
- Metadata through the Metadata API: `metadataBase` from an environment variable holding the live origin, a unique title and description per route, canonical URLs, Open Graph images, plus `app/sitemap.ts`, `app/robots.ts` and structured data where the project calls for it.

### Forms and server code

- Validate on the server in a Server Action or Route Handler, with spam protection and clear success and error states. Never collect sensitive documents through a public form.
- Secrets are read from environment variables, set locally in a git-ignored env file and documented by name in `.env.example`. Never in the repository, and never tied to one provider's settings screen.

## Quality floor and self-test

**Floor**

- Semantic landmarks, a skip link, one `h1` per page and a real heading order.
- Computed contrast: 4.5 to 1 for body text, 3 to 1 for large text and interface borders.
- `:focus-visible` styled. Touch targets at least 44px under `(pointer: coarse)`.
- Reduced motion honoured completely and live, in both directions: final states shown, drives stopped, no extra stills or video requested.
- Complete without the extras: block the later stills and any video URL and the page is still whole over the first still.
- Decorations never collide with content. Text rows align on the baseline. Masked text keeps room for descenders.

**Self-test (run all of it, adversarially)**

1. `tsc --noEmit`, lint and a production build all pass. Test against the production build, not only the dev server.
2. Screenshots at 1440x900, 1280x800, 375x812 and 375x667 for every page.
3. Every link, button and navigation route works, including the mobile menu and client-side navigation back to the homepage (the hero must re-arm cleanly).
4. Submit every form: success, validation failure and server failure states.
5. Scroll the hero at the top, middle and bottom, then fast, in whichever mode the page uses. Run the flick test and the worst-frame legibility audit.
6. Prove every entrance plays.
7. Try to force the page sideways.
8. Reduced motion on at load, then flipped on and off while the page is open.
9. Touch emulation for the coarse-pointer gates; rotate and resize across the gates.
10. Hero media blocked (later stills and any video): page complete. JavaScript disabled: content readable and navigable.
11. Zero console errors and zero hydration warnings at desktop and phone sizes.
12. Measure the production build locally and report real numbers only: page weight per route without hero media, the weight of the hero media, and a Lighthouse run for performance, accessibility and SEO. Never present an estimate as a measurement.
13. The fresh-eyes pass, last: look as a first-time visitor. Does anything float unexplained, repeat a neighbour's skeleton, or read as filler? Fix it before the user sees it.

If a film is in use and screenshots show a blank stage where it should be, verify through the DOM (`currentTime`, band `--k` values) before calling it broken; promoted video layers often do not composite into automated screenshots.

## Deployment readiness (hosting deferred)

No host is chosen yet, so the project makes no assumption about one. Keep all of this true throughout the build:

- **Standard build, standard start.** `next build` and `next start` work with no provider-specific configuration. No host-specific adapters, config files, edge runtimes, proprietary image or cache services, or provider SDKs.
- **Configuration through environment variables only.** The live origin (used by `metadataBase`, canonical URLs, the sitemap and robots) and every secret come from environment variables, each listed with a description in `.env.example`. No hard-coded domain anywhere.
- **Server features are a recorded decision.** Server Actions and Route Handlers (for example the enquiry form) need a host that runs Node.js. Keep a short list of every server-side feature the site uses, so the hosting choice can be made on facts. Do not set `output: "export"` or `output: "standalone"` speculatively; note which would apply and decide with the host.
- **Email and form delivery stay behind one small interface**, so the sending service can be chosen later without touching the form.
- **Nothing depends on a particular CDN or on Range-request support.** The film mode's Blob fetch already covers the second.
- **A deployment notes file** records the Node.js version, build and start commands, the environment variables, and the server features in use.
- **The production build is verified locally** as part of the Phase 9 self-test, so the site is known to work before any host is involved.

When the user is ready (the HOSTING GATE in Phase 10), present the options that fit the recorded requirements with their real current prices, let the user choose, and only then plan the deployment for that host. After a deployment the user has approved: verify every route over HTTPS yourself, check the form, the console and link previews on the live address, measure real speed numbers there, and hand the link to the user for a test on their own desktop and phone.

## Troubleshooting rules worth memorising

- A film scrubs on one server but not another: the server is not honouring Range requests. The Blob fetch is the fix.
- Choppy at the top and bottom of the hero: ungated seeks or per-frame DOM writes. Still choppy after both: the keyframe interval is too long; re-encode with `-g 8 -keyint_min 8`.
- Hero blank after rotating or resizing: the mode was decided once instead of live.
- An entrance never plays: a later rule won the cascade, or the element was animated before hydration finished.
- Hydration warning on the hero: something read the viewport or a media query during render.
- Hero dead after navigating away and back: an effect cleanup is missing or the engine kept module-level state.
- Still hero feels like a slideshow: the movement is too large or too fast, or the crossfades land on a caption's plateau. Slow it down and move the crossfades between bands.
- An asset arrives that does not fit its crop: say so and ask for a reframe or a different image; do not stretch, upscale or quietly replace it.
- **The two-hang rule.** A second consecutive hang on the same tool means it is down. Stop, say so, and restart it. Never make a third call into a hung subsystem.

## Resolved conflicts with the original skill

| Original (static single page) | This edition (Next.js multi-page) |
|---|---|
| One `index.html`, no framework, no build step | Next.js App Router application with typed routes and shared layouts |
| One page, one call-to-action anchor | Many pages, one job and one primary call to action per page, one conversion destination for the site |
| A hero film on the only page, always | Hero mode chosen per page; the scroll-directed hero is kept, the film is optional, and stills carry the journey by default |
| Paid AI generation assumed, on one named service | No paid tool assumed; brand assets and supplied photography first, free tools next, paid options only as an approved proposal |
| Credits spent after a price check | Nothing is spent without the user's explicit approval of the exact cost |
| Poster set only from JavaScript | Static hero server-rendered through `next/image`; extra stills and any video stay behind the gated client path |
| Plain script, per-frame globals | One client hook with refs and CSS variables, full cleanup, Strict Mode safe |
| CSS-only entrances with an IntersectionObserver class | Motion for entrances, hovers and route enter; the scroll drive stays a hand-written rAF loop |
| Fonts by link tag with preconnect | `next/font`, self-hosted |
| `og:image` and `og:url` patched by hand at a `DEPLOY STEP` comment | Metadata API with `metadataBase` from an environment variable |
| Palette sampled from the footage | An approved brand palette wins; the imagery is chosen and graded toward it |
| An accent colour for the call to action | Only if the project has approved one; otherwise emphasis by contrast and scale |
| Form handled by JS-only state, mailto or a third-party form service | Server-side validation in a Server Action or Route Handler |
| Connect one named host and deploy a zip as the last phase | Hosting deferred until the site is finished and approved; the project stays host-neutral and deployment-ready |
| Speed argument: "no framework, no backend" | Speed argument rests on real measurements of the production build |
| Fictional-brand disclosure in the footer | Real businesses only get verified facts and marked placeholders |
| Signup link for the original author's hosting partner programme | Removed; the user chooses any provider, later |
| Six reference files, including `deploy.md` | Five kept unchanged in `references/`; `deploy.md` left out; `references/README.md` says what does not apply |
| A list of banned looks applied to every site | Applied only where no brand direction exists; an approved identity always wins |
