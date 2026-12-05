# tarek.bd — Digital Business Card

Personal digital identity for **Abdullah Al Momin Tarek**, built to be opened from an NFC card.
Detailed experience, projects and skills live on the separate portfolio at **portfolio.tarek.bd**.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · shadcn/ui (Base UI) · Lucide · Motion

---

## Updating your details

Everything personal lives in **one file**: [`src/config/personal-info.ts`](src/config/personal-info.ts).

| Field | Notes |
| --- | --- |
| `contact.email` | Professional email |
| `contact.phone` | International format, e.g. `+880 1XXX-XXXXXX`. Set to `false` to keep it private |
| `contact.whatsapp` | A username like `@shikder.tarek` (links to `wa.me/shikder.tarek` without exposing your number), or a phone number |
| `social[]` | `{ platform, url }`. Platforms: `linkedin`, `github`, `facebook`, `instagram`, `x`, `youtube`, `telegram`, `website` |

Contact values can be:

- a **string**: shown on the page;
- **`false`**: kept private. Never shown anywhere, including the dev preview;
- **`null`**: not provided yet. In `npm run dev` it shows as a dashed "Not set" card; in production it is
  never rendered and never added to the JSON-LD.

> **WhatsApp usernames** are still rolling out, so some visitors' apps may not open `wa.me/<username>` links yet.
> The card has a copy button for the username, which can be pasted into WhatsApp's *New chat* search.
> If you turn on a **username key** in WhatsApp, new contacts will also need that key to reach you.

### Changing your portrait

The portrait is `public/images/profile.png` (a 4:5 photo of at least 900×1125 px works best; `.jpg` is fine too).

1. Replace the file and keep `photo.src` in `personal-info.ts` pointing at it.
2. Rebuild. The hero card image (optimized by `next/image`) and the social preview image (a ~65 KB JPEG, small enough for WhatsApp previews) update automatically.

## Scripts

```bash
npm run dev        # local development (shows placeholders)
npm run build      # production build: every route is prerendered static
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # Next route types + tsc
npm run check      # lint + typecheck + build
npm run assets     # regenerate favicon / app icons from src/app/icon.svg
```

## What's included

| Route | Purpose |
| --- | --- |
| `/` | The card: identity, contact & social links, portfolio link |
| `/opengraph-image` | 1200×630 JPEG social preview with your photo, generated at build time |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | SEO & "Add to Home Screen" |

Also: canonical URL, Open Graph `profile` metadata, Twitter card, `Person` JSON-LD, favicon/apple-touch icons,
copy-to-clipboard for email and WhatsApp, a tilting photo card with NFC pulse rings, live local time,
and `prefers-reduced-motion` support (tilt and pulse switch off).

```
src/
  app/                 page, layout, metadata files (OG image, icons, sitemap, robots)
  components/
    layout/            header, footer, local time, providers
    sections/          hero, connect, portfolio link
    ui/                shadcn primitives, contact card, tilt card, brand icons
  config/
    personal-info.ts   ← the only file you need to edit
  lib/                 contact links, clipboard, SEO helpers
scripts/
  generate-assets.mjs  favicon + app icons
```

---

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. In Vercel, choose **Add New → Project** and import the repo. The framework is detected as Next.js, so no settings are needed.
3. Deploy, then open **Project → Settings → Domains** and add:
   - `tarek.bd` (primary)
   - `www.tarek.bd`, set to **redirect to `tarek.bd`** (308)
4. In your **portfolio** project (a separate Vercel project), add the domain `portfolio.tarek.bd`.

Vercel issues and renews HTTPS certificates automatically once DNS resolves.

## DNS records (keeps your email working)

Keep your current DNS provider and add **only** the records below. **Do not move the nameservers** to Vercel:
that would mean re-creating every mail record there.

| Type | Name / Host | Value | For |
| --- | --- | --- | --- |
| `A` | `@` | The IP shown in Vercel's Domains panel (e.g. `216.198.79.1`; the legacy `76.76.21.21` also works) | `tarek.bd` |
| `CNAME` | `www` | Value shown by Vercel (e.g. `cname.vercel-dns.com`) | `www.tarek.bd` |
| `CNAME` | `portfolio` | Value shown by Vercel for the portfolio project | `portfolio.tarek.bd` |

**Leave these untouched:** `MX`, SPF (`TXT v=spf1 …`), DKIM (`*._domainkey`), DMARC (`_dmarc`), and any
`mail`, `webmail`, `autodiscover` or verification records.

Notes:

- The apex (`@`) must use an **A record**, not a CNAME. A CNAME at the apex conflicts with MX records and breaks email.
- If `@` already has an `A` record pointing at old hosting, replace only that record. Remove any `AAAA` on `@` that points elsewhere.
- If the zone has `CAA` records, add `0 issue "letsencrypt.org"` so Vercel can issue certificates.
- If Vercel asks for a `_vercel` TXT verification record, add it as shown; it doesn't affect mail.
- Check with `nslookup tarek.bd` and `nslookup -type=mx tarek.bd`. MX should be unchanged.

## NFC

- Write a single NDEF **URI** record: `https://tarek.bd`. Test with both iPhone and Android, then lock the tag.
- Always point it to `https://tarek.bd`, never to the portfolio URL.
- If you also print a QR code on the card, encode the same `https://tarek.bd` URL.
