# 10k-websites references

These five files are the original 10k-websites reference documents, kept unchanged. They were written for a single static `index.html` page built with paid AI video and deployed to one named host. This project is different, so read them through `../SKILL.md`, which always wins.

Do not edit these files. Changes in approach belong in `SKILL.md`.

## What each file holds and when to read it

| File | Contents | Read it when |
|---|---|---|
| `scrub-pipeline.md` | The scroll-hero engineering standard with working code: loader, smoothing loop, seek gating, caption bands, flick test, legibility system and contrast audit, the nine text entrances, the static-hero gates, motion rules, design direction, quality floor and self-test | Before building or changing any scroll-directed hero, and before the Phase 9 self-test |
| `prompt-laws.md` | The twelve hero laws in full, the image and video brief templates, the phrasing traps, and how to join film segments | When storyboarding a hero (Phase 4) and when writing a brief for a still or a shot (Phases 6 and 7) |
| `design-package.md` | The structure of the Design Package | When writing the Design Package (Phase 5) |
| `ffmpeg-recipes.md` | Exact ffmpeg commands for encoding, trimming, stills, the ending-rest check and joins | Only when processing video or batch-resizing stills (Phases 6 and 7). ffmpeg is free |
| `troubleshooting.md` | Symptom, cause and fix tables from real builds | When something misbehaves, before inventing a diagnosis |

## How to use them

1. Read `SKILL.md` first. Open a reference only for the phase you are in.
2. Take the technique, the numbers and the reasoning. Translate the delivery to this stack: Next.js App Router, TypeScript, Tailwind CSS and Motion. The translation rules are in "Porting the reference code" in `SKILL.md`.
3. Numbers are starting points. Test them as the references describe.

## What does not apply here

Ignore these parts wherever they appear:

- **Paid generation.** Instructions to connect or use Higgsfield, check a credit balance, preflight credit costs, pick a video model, or upload media to a generation service. No paid tool is assumed, and nothing is spent without the user's explicit approval. The laws and brief templates around those instructions still apply to any image or footage, whatever its source.
- **Hosting.** Instructions to connect Hostinger, sign in to a hosting connector, zip and deploy, or patch tags at a `DEPLOY STEP` comment. Hosting is deferred until the site is finished and approved. The original `deploy.md` is intentionally not included, so references to it point at nothing; use "Deployment readiness" in `SKILL.md` instead.
- **The static single-page build.** `index.html`, an `assets/` folder, plain script tags, fonts by link tag with `preconnect`, hand-written og tags, an inline favicon, one call-to-action anchor for the whole site, and the claim that the site is fast because it has no framework. This project is a multi-page Next.js application and no vanilla HTML version is built.
- **Palette and accent rules that override the brand.** Sampling the palette from footage, adding an accent colour, and the list of banned looks all give way to an approved brand identity. Ponoane's ivory, navy and serif direction is the approved brief, not a default to avoid.
- **A film as a requirement.** The references assume a hero video. Here it is optional; the same engineering drives a hero made from stills.
- **Fictional brands.** The site is for a real firm. Nothing is invented.
- **Setup steps for the original workflow**, such as extracting a skill zip or restarting the app to load connectors.
