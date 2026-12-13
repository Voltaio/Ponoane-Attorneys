# Deployment notes

Production target (chosen 13 Dec 2026, not yet purchased): RegisterDomain.co.za
Node.js App Hosting (cPanel, CloudLinux Node.js Selector, Passenger). The site
is built as a self-contained standalone server, so the host never installs
packages or builds.

## Release on cPanel Node.js hosting

1. Build the package on a computer (not the server):
   `npm ci && npm run package:release -- --site-url=https://the-domain`
   Add `--indexable` only at launch, once the firm has approved the copy.
   Output: `release/ponoane-site.zip` (about 37 MB).
2. cPanel > Setup Node.js App > Create application: Node.js 22 (20.9 at
   least), mode Production, application root e.g. `ponoane-site`, application
   URL the domain, startup file `server.js`.
3. Upload the zip into the application root with File Manager, extract it,
   and delete the zip. Do not run "NPM Install": the package already contains
   its modules.
4. Add the environment variables below (`ENQUIRY_TRANSPORT`, `RESEND_API_KEY`,
   `ENQUIRY_FROM`, `ENQUIRY_TO`) in the application's settings, then Restart.
   `NEXT_PUBLIC_SITE_URL` and `SITE_INDEXABLE` are fixed at build time by step 1.
5. Point the domain's A record at the host (or use its nameservers) and issue
   the free SSL certificate in cPanel, then force HTTPS.

## Runtime

- Node.js 20.9 or later (built and tested on Node 22).
- Install: `npm ci`
- Build: `npm run build`
- Start: `npm run start` (serves on port 3000 unless `PORT` is set)

There is no provider-specific adapter, edge runtime, image service or SDK in
the project. `output: "standalone"` is set for the cPanel host (`npm start`
prints a warning with it; run `node .next/standalone/server.js` instead).

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live origin, no trailing slash. Drives canonical addresses, the sitemap, robots and share images. |
| `SITE_INDEXABLE` | `true` only at launch. Until then every page carries noindex and robots.txt disallows crawling. |
| `ENQUIRY_TRANSPORT` | How enquiries are delivered: `resend` in production, `console` in development (logs only). |
| `RESEND_API_KEY` | Sending-only Resend key. Host settings only, never committed. |
| `ENQUIRY_FROM` | Sender on the domain verified in Resend, e.g. `Ponoane Attorneys website <website@the-domain>`. |
| `ENQUIRY_TO` | Inbox that receives enquiries (comma-separate several). |

## Server-side features in use

The host must run Node.js, because of:

1. The enquiry form's Server Action (`app/contact/actions.ts`): validation, spam traps, rate limit and delivery.
2. Image optimisation through `next/image` (resizing and AVIF/WebP conversion on request).

Everything else is statically generated at build time.

## Before launch

- Verify the domain in Resend (its DNS records) and set the three Resend variables above.
- The rate limit in `lib/enquiry/rate-limit.ts` is per process. If the host runs several instances, move it to a shared store.
- Run `npm run placeholders`. It must report zero, or every remaining item must be accepted by the firm.
- Set `copyStatus` to `"approved"` in `content/site.ts` once the firm has reviewed all copy.
- Add the LegalService structured data once the street address is confirmed (Google requires a name and an address).
- Fonts are downloaded from Google Fonts at build time and served from the site itself. The build machine needs that access; visitors never contact Google.
