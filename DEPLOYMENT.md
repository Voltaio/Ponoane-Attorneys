# Deployment notes

No hosting provider has been chosen. This project makes no assumption about
one, and nothing has been deployed or purchased. These notes record what any
host will need, so the choice can be made on facts.

## Runtime

- Node.js 20.9 or later (built and tested on Node 22).
- Install: `npm ci`
- Build: `npm run build`
- Start: `npm run start` (serves on port 3000 unless `PORT` is set)

There is no provider-specific configuration, adapter, edge runtime, image
service or SDK in the project. `output: "export"` and `output: "standalone"`
are deliberately not set; decide with the host.

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live origin, no trailing slash. Drives canonical addresses, the sitemap, robots and share images. |
| `SITE_INDEXABLE` | `true` only at launch. Until then every page carries noindex and robots.txt disallows crawling. |
| `ENQUIRY_TRANSPORT` | How enquiries are delivered. Only `console` exists (development). An email provider is still to be chosen. |

## Server-side features in use

The host must run Node.js, because of:

1. The enquiry form's Server Action (`app/contact/actions.ts`): validation, spam traps, rate limit and delivery.
2. Image optimisation through `next/image` (resizing and AVIF/WebP conversion on request).

Everything else is statically generated at build time.

## Before launch

- Choose an email provider and add its transport in `lib/enquiry/transport.ts`.
- The rate limit in `lib/enquiry/rate-limit.ts` is per process. If the host runs several instances, move it to a shared store.
- Run `npm run placeholders`. It must report zero, or every remaining item must be accepted by the firm.
- Set `copyStatus` to `"approved"` in `content/site.ts` once the firm has reviewed all copy.
- Add the LegalService structured data once the street address is confirmed (Google requires a name and an address).
- Fonts are downloaded from Google Fonts at build time and served from the site itself. The build machine needs that access; visitors never contact Google.
