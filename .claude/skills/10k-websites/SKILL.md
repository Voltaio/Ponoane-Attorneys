---
name: 10k-websites
description: Design and build cinematic, premium multi-page websites with a scroll-directed hero film, in Next.js App Router, TypeScript, Tailwind CSS and Motion, using Higgsfield for all AI image and video generation and Hostinger for hosting. Use when asked to plan, design, build, extend, polish, test or deploy a page, hero or whole site in this repository, or to generate imagery or footage for it.
---

# 10k Websites (multi-page Next.js edition)

Build websites that look like a premium agency made them: one directed idea, a scroll-scrubbed hero film, authored copy, purposeful motion everywhere, and an engineering floor that never breaks.

This is an adaptation of the original 10k-websites skill. The creative workflow, the gates, the hero-video laws and the scrub engineering standard are kept. What changed is the delivery: the original shipped one static `index.html` with no framework; this edition ships a multi-page Next.js application. Every place where the two disagree is settled in "Resolved conflicts" at the end, and that section wins.

## Order of authority

1. What the user says in the current conversation.
2. The project's own instructions (project brief, `CLAUDE.md`, approved plan, approved brand assets and tokens).
3. This skill.
4. Any files in a `references/` folder beside this skill (the original static-site references). Their laws, numbers and ffmpeg commands apply. Their static-site delivery details (single `index.html`, zip deploy, hand-patched og tags, plain script tags) do not.

When two levels disagree, follow the higher one and say so in one line.

## Non-negotiables

- **Gates are real.** Nothing is generated, built on, or deployed past a ⛔ gate until the user approves it. Silent scaffolding during a render wait is fine; showing or finishing work on unapproved footage is not.
- **Money talk happens before money moves.** Preflight the exact price of every generation (it is free), say it in plain words, then spend.
- **Higgsfield only.** All AI images and video come from the Higgsfield connector. No other generator, no stock AI imagery, no silent substitution. If the connector is missing or out of credits, stop and say so.
- **Hostinger only.** The site is hosted and deployed on Hostinger. No Vercel, Netlify or other host, including for previews, unless the user changes this rule.
- **Never invent facts about a real business.** No invented addresses, phone numbers, credentials, biographies, awards, testimonials, client names or results. Missing facts get a visible `[PLACEHOLDER: what is needed]` marker and an entry in one tracked list.
- **Never fake a person.** Generate a likeness only from a photo of someone who has agreed to appear. Never present a generated person as real staff or a real client.
- **Approved brand wins.** An approved logo, palette or typeface is fixed. Do not recolour, redraw or "improve" it, and do not add an accent colour the project has not approved.
- **Done means tested.** Never say something works unless it was run and checked.
- **Stay in the architecture.** Do not add dependencies, change the stack, or restructure the app without saying why and getting agreement.

## The stack contract

- Next.js App Router, React, TypeScript in strict mode, Tailwind CSS.
- Motion for React (`motion` package, imported from `motion/react`) for entrances, hovers, layout and route-enter animation.
- Server Components by default. `"use client"` only on the leaf components that need state, effects, browser APIs or Motion hooks.
- Content lives apart from presentation, in typed content modules (for example `content/site.ts`, `content/services.ts`), so copy ships verbatim and placeholders are easy to audit.
- Suggested shape, adapted to whatever the repository already uses:

```
app/                    routes, layouts, metadata, sitemap.ts, robots.ts
components/hero/        ScrubHero (client), StaticHero (server), caption bands
components/motion/      Reveal, Stagger, RouteEnter and other small client wrappers
components/ui/          buttons, links, form fields, section labels
content/                typed copy and site facts, placeholders included
lib/                    hero gates, scrub engine hook, seo helpers
public/media/           processed hero video, stills (never raws)
```

Before adding anything, inspect the repository and reuse what is there.

## Hero tiers, chosen per page

- **Editorial hero (no film).** A composed still or typographic hero. The default for interior pages. No generation needed beyond stills, or none at all.
- **Tier 1.** One 6-second shot, about 400vh of pinned scroll. The default for a homepage film.
- **Tier 2.** A chained 15 to 20 second journey from 6-second segments, about 1000vh. Only when the story needs the distance and the budget is agreed.

One film per site is the norm. A second film has to earn its weight; most interior pages are stronger with a still drawn from the same world (the film's ending frame is a free, on-brand asset).

## The workflow

Ten phases. Phases 1, 5, 8, 9 and 10 carry the numbers the original references use. The original SKILL.md was not available when this edition was written, so phases 2, 3, 4, 6 and 7 are reconstructed from those references.

### Phase 1. Setup and preflight

The first thing the user sees is a short checklist, not design questions.

1. Read the project instructions, this skill and any `references/` files fully.
2. Inspect the repository: framework version, installed packages, existing components, tokens and content.
3. Verify the tools and re-check each one yourself; "done" from the user is never verification:
   - Node.js and the package manager the repo uses.
   - ffmpeg (needed for all video processing).
   - Higgsfield connector: confirm with a balance call that returns real numbers.
   - A controllable browser for testing (Playwright or headless Chrome).
4. Give the honest-costs talk for generation: a hero image is about 2 credits at the proven defaults, a hero video roughly 10 to 55 depending on the model, every price can be checked free first, and a free trial covers about one hero pipeline plus a retry. Check current plans on higgsfield.ai instead of trusting a number written here.
5. Hostinger is not set up here. It waits for Phase 10.

If the session cannot reach a connector (common in cloud sessions), say which one and continue only with phases that do not need it.

### Phase 2. Discovery

Establish what is true and what is missing. Who the site is for, what it must make them do, what is confirmed, what is approved (logo, palette, type), and what is still outstanding. Sort every fact into confirmed, assumed or placeholder. Research the audience's real questions and objections; they feed the FAQ and the copy later.

### Phase 3. Site map and page roles

Multi-page sites are designed as a system first.

- List every route and give each page one job and one primary call to action. Across the site, calls to action funnel to one conversion destination (usually the contact or enquiry route).
- Decide the hero tier for each page.
- Decide what is shared (header, footer, navigation, type scale, motion tokens) and what gives each page its own composition. No two pages should read as the same template with different words.
- Every navigation link must lead somewhere real from the first build.

### Phase 4. Concept and storyboard

Find the brand premise: ONE real word or idea from the subject's world that the whole site teaches and sells. Then design the film by the twelve laws below, before generating anything. Write the storyboard: the journey in one sentence, the composed ending frame, where the captions live in frame, and for Tier 2 where every seam lands.

⛔ **CONCEPT GATE.** The user approves the premise, the site map and the storyboard.

### Phase 5. The Creative Director's Loop and the Design Package

Write one document that holds every creative decision, complete, before any generation. Whoever picks it up should need nothing else to build the right site. It is written at two levels.

**Site level**

1. The brand premise, one short paragraph.
2. The palette as tokens with named roles (canvas, panel, text primary, text secondary, emphasis, borders). If the project has an approved palette, use it exactly and direct the footage toward it. Only when no palette exists is it sampled from the approved footage after the video gate.
3. The type trio: a display face with character, a quiet body face, a mono for small labels, with exact weights. Never Inter or Roboto as display. Approved project faces win.
4. The motion tokens: two easing curves, standard durations, stagger steps.
5. The signature element: one invented device unique to this site. If removing it would barely change the site, it is not a signature.
6. The vector layer plan: hand-drawn SVG motifs, self-drawing lines, dividers, and where each lives.
7. The engineering list, naming the full standard so the build cannot half-remember it.

**Per page**

1. The page's job and its one call to action.
2. For a film hero, the band map: one row per band with range (a starting point), footage moment, verbatim copy, and one named entrance that echoes the footage.
3. The static-hero copy block: headline, subline and call to action composed to stand over the still with no journey behind them. On this stack it is also what the server renders, so it is the SEO and no-JavaScript version too.
4. The section outline in order, each section with verbatim copy and its layout skeleton. No two adjacent sections share a skeleton.
5. The one interactive moment, if this page carries it, and the section it lives in.
6. Form microcopy and the success and error states.
7. Metadata: title, description, and the Open Graph image.

Two rules govern the package: every line of copy in it ships verbatim, and every number in it is a starting point that testing may move.

⛔ **PACKAGE GATE.** The user approves the Design Package.

### Phase 6. The start frame (Higgsfield)

1. Preflight the image price with `get_cost: true` and say it.
2. Generate the start frame at 16:9, 2k, composed as frame one of the motion, using the start-frame template in the laws section.
3. Inspect it yourself for stray text, logos, trademarks, anatomy and whether the negative space really holds the captions. Fix a stray mark with a cheap image edit; never animate a trademarked frame.

⛔ **FRAME GATE.** The user approves the start frame.

### Phase 7. The film (Higgsfield, then ffmpeg)

1. Preflight the SAME planned shot across the top two or three video models in the connector's current catalog. Present real prices and the honest trade-off. The user chooses the model.
2. Generate image-to-video at 1080p, 6 seconds, standard mode, no audio. Decline preset suggestions and retry with the literal prompt.
3. Extract start, middle and end frames from the raw and inspect them. Run the ending-rest check. If the ending drifts, trim to the last steady frame before considering a re-roll.
4. Tier 2: gate each segment separately, chain from a full-quality PNG of the previous segment's last frame (upload with `media_upload`, PUT the bytes to the presigned URL, then `media_confirm`), and join the raws in one encode.

⛔ **VIDEO GATE.** The user approves the film. Three failed videos on one concept means the concept is wrong; go back to Phase 4 instead of rewriting the prompt again.

5. Process only after approval:
   - Scrub encode: `ffmpeg -i raw.mp4 -c:v libx264 -crf 18 -preset slow -g 8 -keyint_min 8 -pix_fmt yuv420p -movflags +faststart -an public/media/hero-scrub.mp4`. The 8-frame keyframe interval is what makes scrubbing smooth. Target roughly 4 to 8 MB for a 6-second clip.
   - Stills: first frame and ending frame as high-quality JPEGs for the static hero and for reuse in a lower section.
   - Raw generations and review frames live outside the repository (or in a git-ignored work folder). Only processed files enter `public/media/`.

### Phase 8. The build (Next.js)

Build in this order: tokens and fonts, layout shell and navigation, the homepage to a finished standard, then the remaining pages. The build wires the Design Package in exactly and never paraphrases its copy. The full standard is in "The Next.js build standard" below.

### Phase 9. The copy gate and the self-test

Run both before the user sees anything. Report what was found and what was fixed.

**Copy gate.** Search the content modules and page files for viewer-facing text and require: zero em dashes, zero stock words (for example elevate, seamless, unlock, unleash, cutting-edge, world-class, tailored solutions, navigate the complexities, look no further, in today's fast-paced world), and a read-through for AI tells such as reflexive triplets and empty staccato. Deliberate brand devices written in the Design Package stay. Then run the placeholder audit: list every `[PLACEHOLDER]` still present.

**Self-test.** The checklist is in "Quality floor and self-test" below.

⛔ **REVIEW GATE.** The user reviews the tested build.

### Phase 10. Deploy (Hostinger)

Only when the user says they want the site online. The flow is in "Hostinger deploy" below.

⛔ **DEPLOY GATE.** The user confirms the address before anything goes live, every time a new address is involved.

## The twelve hero-video laws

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
12. **The standing guards.** Write "no text, no logos, no lettering anywhere" into every prompt, decline presets, and never build on unapproved footage.

**Start frame template**

```
[SUBJECT] at [POSITION IN FRAME], composed as the first moment of a motion
that will [ONE-SENTENCE JOURNEY]. [LIGHTING: source, direction, mood].
[PALETTE: the brand colours described as materials and light, not hex codes].
[ATMOSPHERE: the ambient life the scene carries]. Intentional negative space
at [WHERE THE CAPTIONS WILL LIVE]. Cinematic, photorealistic, 16:9.
No text, no logos, no lettering anywhere.
```

Never name reserved space as darkness or emptiness, or the model paints literal black panels. Describe one continuous world filling the frame edge to edge, with the calm region as part of it.

**Video template**

```
One continuous shot, no cuts. [SUBJECT] [VERB OF THE JOURNEY] from [START STATE]
to [END STATE] along [THE EXPLICIT TRAJECTORY]. The [SUBJECT] stays alive
throughout: [SMALL NATURAL MOTION]. The scene stays alive: [AMBIENT LIFE].
The shot ends at rest: [THE COMPOSED FINAL FRAME, fully described].
No text or lettering anywhere.
```

**Chaining (Tier 2).** Only the last segment ends at rest; middle segments end mid-motion. Texture identity does not carry across generations, so every seam lands inside motion or a moment that motivates a refresh (a blur beat, a shift of light). Abstract worlds chain most reliably. If a seam still shows, join with a quarter-second crossfade in a single encode.

## The Next.js build standard

### Server and client split

- Pages, layouts, section markup and all copy render on the server. The page must be complete, readable and navigable with JavaScript disabled.
- The static hero is a Server Component: the composed still through `next/image` with `priority` and correct `sizes`, with headline, subline and call to action as real text. It is the default render for every visitor and the largest-contentful-paint element.
- The scrub hero is a client component that enhances the static hero after hydration. It never decides its mode during render. Reading `matchMedia` in render causes hydration mismatches; decide in an effect and let CSS own the layout difference.

### The scrub engine (client, inside one hook)

All of the original engineering standard applies, expressed in React:

- **Tall pinned hero, sticky full-viewport stage.** Progress through the pinned region maps 0 to 1 and drives the video's time. Size it in vh: about 400vh for Tier 1, about 1000vh for Tier 2.
- **Fetch the video as a Blob** from `/media/...` and play the object URL, so seeking works even where Range requests are not honoured. Over about 8 MB, stream it with an honest progress ring, re-arm a 20 second stall watchdog on every chunk, and fall back to the still on failure. Start the fetch only after the still has painted. Revoke the object URL and abort the fetch in the effect cleanup.
- **Lerp the displayed time** in a `requestAnimationFrame` loop that is frame-rate independent (`1 - Math.pow(1 - k, dt / 16.667)`), rests when converged, and never runs while the hero is off screen (IntersectionObserver).
- **Gate the seeks.** Never write `currentTime` while a seek is in flight; coalesce to the newest target, issue one follow-up on `seeked`, and reset the busy flag on `error`.
- **No React state per frame.** The loop writes through refs and CSS custom properties (`--k` per band), delta-gated so converged bands cost nothing. State changes only for discrete events such as ready or failed.
- **Clean up everything on unmount** (listeners, observers, rAF, object URLs). Client-side navigation means the hero mounts and unmounts many times; Strict Mode will run effects twice in development and the engine must survive it.
- **The video is decorative:** `muted`, `playsInline`, `preload="none"`, `aria-hidden`, `tabIndex={-1}`, no controls, promoted to its own compositor layer.

### The static-hero gates (five conditions, identical in CSS and JS)

Some visitors keep the static hero. Define the five strings once in `lib/hero-gates.ts` and mirror them character for character in one CSS block:

1. `(max-width: 720px)`
2. `(orientation: portrait) and (max-width: 1024px)`
3. `(orientation: portrait) and (pointer: coarse)`
4. `(orientation: landscape) and (pointer: coarse) and (max-height: 560px)`
5. `(prefers-reduced-motion: reduce)`

The gate is decided live. Subscribe to the `change` event of all five queries and arm or disarm the scrub from one function, in both directions. The video fetch lives only inside the armed path, so gated visitors never download it. The static hero is a designed layout, not an apology.

### Captions, legibility and choreography

- Each caption owns a band of progress. Every beat gets a fully visible plateau of roughly 80 to 130vh with eased ramps of about 20vh. Validate with the flick test (wheel steps of 120, 240 and 360px): readable for 5 to 6 normal flicks, never skippable at 360px. A failing beat is merged into a neighbour, never squeezed.
- Four legibility layers over footage: a global base scrim, a per-band scrim that deepens with the band, a three-layer text shadow (off on buttons), and a chip backing for small labels. Audit the worst pixel under each band with scrims applied: at least 3.5 to 1.
- Each band gets one entrance that echoes what the footage is doing (scatter, drift-down, word-punch, blur-to-sharp, rise into a staged settle, or one invented for this film). Transform and opacity only, scrubbed off `--k`, reversible on scroll-up. Band one opens settled through a one-time load ramp.
- Split headline text once, with a seeded generator so offsets are identical on server and client. Keep the full sentence in a visually hidden span and mark the split copy `aria-hidden`.

### Motion around the hero

- Use Motion for section reveals (`whileInView` with `viewport={{ once: true }}`), staggered children, hover and press states, the mobile navigation, and shared-layout moments. Wrap the app in `MotionConfig` with `reducedMotion="user"`, and use `useReducedMotion` where behaviour must change, not just duration.
- Keep Motion in small client wrappers (`Reveal`, `Stagger`) so sections stay Server Components. Where only a simple animated element is needed inside a Server Component, `import * as motion from "motion/react-client"`.
- Use `LazyMotion` with the `m` component if the animation bundle becomes a measurable cost.
- **Route transitions are enter-only by default.** Animate the incoming page from `app/template.tsx`. Exit animations fight the App Router and are not attempted unless the project approves a tested approach.
- Nothing snaps. Two easing curves as tokens, used everywhere. Animate only `transform` and `opacity`.
- One living element per section at whisper level, paused off screen and on hidden tabs.
- One designed interactive moment per site that lets the visitor perform the brand's idea. Releasing early eases back; reduced motion gets the final state at once.
- No scroll hijacking. Native scrolling stays native; smoothness comes from the lerped film and eased entrances. A smooth-scroll library is a dependency decision for the user.

### Tailwind and tokens

- Brand colours, type families, easing curves and durations are defined once as theme tokens and CSS variables. No raw hex values in components.
- The canvas is never pure `#000` or `#fff` unless the approved palette says so.
- Emphasis appears in rare doses. With no approved accent colour, emphasis comes from inversion, weight, scale and space, not from a new colour.
- Size text blocks in `ch` on the text element itself, never on a container.
- `overflow-x: clip` on both `html` and `body`, with `hidden` first as the fallback.

### Fonts, images, metadata

- Fonts through `next/font`, self-hosted, trimmed to the weights in use, exposed as CSS variables. Confirm the licence before using any face.
- Images through `next/image` with real `alt` text, explicit dimensions and `sizes`. Supporting stills are processed once to about 1920px wide.
- Metadata through the Metadata API: `metadataBase` from an environment variable holding the live origin, a unique title and description per route, canonical URLs, Open Graph images, plus `app/sitemap.ts`, `app/robots.ts` and structured data where the project calls for it.

### Forms and server code

- Validate on the server in a Server Action or Route Handler, with spam protection and clear success and error states. Never collect sensitive documents through a public form.
- Secrets live in Hostinger environment variables and a git-ignored local env file. Never in the repository.

## Quality floor and self-test

**Floor**

- Semantic landmarks, a skip link, one `h1` per page and a real heading order.
- Computed contrast: 4.5 to 1 for body text, 3 to 1 for large text and interface borders.
- `:focus-visible` styled. Touch targets at least 44px under `(pointer: coarse)`.
- Reduced motion honoured completely and live, in both directions: final states shown, drives stopped, no video request made.
- Complete without the video: block the video URL and the page is still whole over the still.
- Decorations never collide with content. Text rows align on the baseline. Masked text keeps room for descenders.

**Self-test (run all of it, adversarially)**

1. `tsc --noEmit`, lint and a production build all pass. Test against the production build, not only the dev server.
2. Screenshots at 1440x900, 1280x800, 375x812 and 375x667 for every page.
3. Every link, button and navigation route works, including the mobile menu and client-side navigation back to the homepage (the hero must re-arm cleanly).
4. Submit every form: success, validation failure and server failure states.
5. Scrub the hero at the top, middle and bottom, then fast. Run the flick test and the worst-frame legibility audit.
6. Prove every entrance plays.
7. Try to force the page sideways.
8. Reduced motion on at load, then flipped on and off while the page is open.
9. Touch emulation for the coarse-pointer gates; rotate and resize across the gates.
10. Video blocked: page complete. JavaScript disabled: content readable and navigable.
11. Zero console errors and zero hydration warnings at desktop and phone sizes.
12. The fresh-eyes pass, last: look as a first-time visitor. Does anything float unexplained, repeat a neighbour's skeleton, or read as filler? Fix it before the user sees it.

If screenshots show a blank stage where the film should be, verify through the DOM (`currentTime`, band `--k` values) before calling it broken; promoted video layers often do not composite into automated screenshots.

## Hostinger deploy

1. **Hosting talk, now and not earlier.** Hostinger's web and cloud hosting plans run Node.js web apps, with Next.js as a supported framework. Check current plans and prices on hostinger.com instead of trusting a number written here. A user who already has a plan needs nothing new.
2. **Connect.** Add the Hostinger connector using the command on Hostinger's own connector page (recorded form: `claude mcp add hostinger -- npx -y hostinger-api-mcp`, with `npx.cmd` on Windows). Trigger the sign-in with a harmless read such as listing websites, and confirm it returns real data. Discover the connector's current tool names in the session; do not rely on names remembered from older versions.
3. **Settle the address.** List the domains on the account. Propose a matching domain or a free temporary subdomain and let the user choose. Never assume, and never invent a domain. Deploys overwrite what is on the target, so confirm the target every time.
4. **Choose the deploy mode.**
   - **Node.js web app (default).** Needed whenever the site uses Server Actions, Route Handlers, on-demand image optimisation or any server rendering. Connect the GitHub repository in hPanel so pushes to the production branch redeploy, or deploy through the connector's deploy tool. Set environment variables in hPanel, including the live origin used by `metadataBase`. `NEXT_PUBLIC_` values are baked in at build time and need a redeploy to change.
   - **Static export.** Only for a site with no server features at all (`output: "export"`). Deploy the contents of `out/`, never the folder itself.
5. **Verify the live site yourself** before saying it is done: every route returns 200 over HTTPS, the video URL serves, the console is clean, the hero scrubs, the form submits, and link previews show the right image and address. A brand-new domain's certificate can take a few minutes; a security warning straight after the first deploy is usually that.
6. **Speed receipts.** Measure on the live URL and report real numbers only: page weight without the video, load time, the video's size and arrival time. Never present an estimate as a measurement.
7. **The user's real-device test.** Hand over the link for desktop and phone on a real network, with the top and bottom of the hero checked in Chrome.
8. Iteration is cheap. Re-verify the live page after every deploy and watch for stale caches.

## Troubleshooting rules worth memorising

- Scrub works locally but not live: the host is not honouring Range requests. The Blob fetch is the fix.
- Choppy at the top and bottom of the hero: ungated seeks or per-frame DOM writes. Still choppy after both: the keyframe interval is too long; re-encode with `-g 8 -keyint_min 8`.
- Hero blank after rotating or resizing: the mode was decided once instead of live.
- An entrance never plays: a later rule won the cascade, or the element was animated before hydration finished.
- Hydration warning on the hero: something read the viewport or a media query during render.
- Hero dead after navigating away and back: an effect cleanup is missing or the engine kept module-level state.
- A flagged or failed generation: check the balance first (flagged jobs are not charged), then rewrite the prompt in plain product-photography language.
- **The two-hang rule.** A second consecutive hang on the same tool means it is down. Stop, say so, and restart it. Never make a third call into a hung subsystem.

## Resolved conflicts with the original skill

| Original (static single page) | This edition (Next.js multi-page) |
|---|---|
| One `index.html`, no framework, no build step | Next.js App Router application with typed routes and shared layouts |
| One page, one call-to-action anchor | Many pages, one job and one primary call to action per page, one conversion destination for the site |
| Hero film on the only page | Hero tier chosen per page; one film per site as the norm |
| Poster set only from JavaScript | Static hero server-rendered through `next/image`; only the video stays behind the gated client path |
| Plain script, per-frame globals | One client hook with refs and CSS variables, full cleanup, Strict Mode safe |
| CSS-only entrances with an IntersectionObserver class | Motion for entrances, hovers and route enter; the scrub drive stays a hand-written rAF loop |
| Fonts by link tag with preconnect | `next/font`, self-hosted |
| `og:image` and `og:url` patched by hand at a `DEPLOY STEP` comment | Metadata API with `metadataBase` from an environment variable |
| Palette sampled from the footage | An approved brand palette wins; the footage is directed toward it |
| An accent colour for the call to action | Only if the project has approved one; otherwise emphasis by contrast and scale |
| Form handled by JS-only state, mailto or a third-party form service | Server-side validation in a Server Action or Route Handler |
| Zip the folder contents and use Hostinger's static deploy | Hostinger Node.js web app by default; static export only with no server features |
| Speed argument: "no framework, no backend" | Speed argument rests on measured receipts from the live site |
| Fictional-brand disclosure in the footer | Real businesses only get verified facts and marked placeholders |
| Signup link for the original author's partner programme | Removed; the user chooses their own Hostinger plan |
