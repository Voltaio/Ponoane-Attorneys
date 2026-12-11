# Ponoane Attorneys, Notaries & Conveyancers

The firm's website. Next.js App Router, TypeScript, Tailwind CSS and Motion,
built to the approved Design Package and the `10k-websites` skill in
`.claude/skills/`.

## Working on it

```
npm install
cp .env.example .env.local
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` then `npm run start` | Production build, served locally |
| `npm run typecheck` | TypeScript, strict |
| `npm run lint` | ESLint |
| `npm run placeholders` | Lists what the firm has still to supply or confirm, and fails if any of it could show on a live page |

## Where things live

| Folder | Contents |
| --- | --- |
| `app/` | Routes, metadata, sitemap and robots |
| `components/hero/` | The homepage opening sequence and its stylesheet |
| `components/motion/` | Reveal, stagger and wipe wrappers |
| `components/sections/` | Page sections |
| `components/ui/` | Header, footer, buttons, the beam, form, placeholders |
| `content/` | All copy and firm facts, typed. `firm.ts` is the firm's story from its company profile. Insights articles are MDX in `content/insights/` |
| `lib/` | The scroll engine, hero conditions, enquiry handling, SEO helpers |
| `public/brand/` | The approved lockup, unmodified |
| `public/media/` | The statue photograph (original, unmodified) and the two scale layers |

## Rules that are easy to break

- **Nothing about the firm is invented, and no placeholder is shown.** The live pages are written from what is known. Where a fact is missing the page says nothing about it. What the firm has still to supply or confirm is listed in `content/awaiting.ts`, which is never rendered.
- **The registered name is Ponoane Attorneys Inc.** (`site.legalName`). The company profile's "(Pty) Ltd" is wrong; the firm's representative corrected it on 11 December 2026. The logo is untouched.
- **The firm's company profile is the authority for its facts.** The firm's story is in `content/firm.ts`, its people in `content/people.ts` and its practice areas in `content/services.ts`, each written from the profile. On a practice page, every statement about the firm or Mr Ponoane is the profile's; the explanation of the law around it is general, and claims no service the profile does not name. The firm must review all copy before launch.
- **Two switches in `content/site.ts`.** `features.insights` keeps the Insights section off (out of the navigation, homepage and sitemap, its addresses answering "not found") until there are articles the firm has approved. `features.clientNames` shows the clients the profile names; set it to `false` to show kinds of client until each one has consented to being named.
- **Contact details are exactly as the firm's representative supplied them** (`site.contact`), including the two contact persons and their mobile numbers. **Left off the public site on purpose:** the list of referees in the profile, and any photograph of Mr Ponoane (his wish).
- **The five brand colours are the only colours.** They are defined once in `app/globals.css`.
- **The logo and the statue photograph are never edited.** The scale layers are separate files made from a copy.
- **Hosting is not chosen.** See `DEPLOYMENT.md`.
