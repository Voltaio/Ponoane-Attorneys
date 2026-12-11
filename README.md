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
| `npm run placeholders` | Lists every fact the firm has still to supply |

## Where things live

| Folder | Contents |
| --- | --- |
| `app/` | Routes, metadata, sitemap and robots |
| `components/hero/` | The homepage opening sequence and its stylesheet |
| `components/motion/` | Reveal, stagger and wipe wrappers |
| `components/sections/` | Page sections |
| `components/ui/` | Header, footer, buttons, the beam, form, placeholders |
| `content/` | All copy and firm facts, typed. Insights articles are MDX in `content/insights/` |
| `lib/` | The scroll engine, hero conditions, enquiry handling, SEO helpers |
| `public/brand/` | The approved lockup, unmodified |
| `public/media/` | The statue photograph (original, unmodified) and the two scale layers |

## Rules that are easy to break

- **Nothing about the firm is invented.** An unknown fact is `pending("what is needed")` in `content/` and shows as a marked placeholder.
- **The five brand colours are the only colours.** They are defined once in `app/globals.css`.
- **The logo and the statue photograph are never edited.** The scale layers are separate files made from a copy.
- **Hosting is not chosen.** See `DEPLOYMENT.md`.
