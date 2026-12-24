# Vendor one-link quote page

A single-page, phone-first site for a WhatsApp-first vendor: services with
prices, an instant quote estimator, tap-to-call, prefilled WhatsApp booking,
opening hours with an open/closed badge, directions and optional payment
details. Plain HTML/CSS/JS — no build step, no framework, no CDN, no backend,
no monthly bill. Works offline after the first load (service worker).

Built as one done-for-you template: clone the repo per vendor, edit
`vendor.js`, turn on GitHub Pages, and hand over the link.

## Files

| File | What it is |
|---|---|
| `index.html` | Page structure |
| `style.css` | All styling (no Tailwind CDN — it is development-only) |
| `vendor.js` | **The only file to edit per vendor** — name, phone numbers, services, prices, hours, zones, payment |
| `app.js` | Renders the page from `vendor.js`, runs the quote maths and the WhatsApp link |
| `sw.js` | Offline cache |
| `manifest.webmanifest` | Lets customers "add to home screen" |

## How the quote works

1. Customer ticks services (each has a quantity).
2. Picks a speed (standard / priority / emergency multiplier) and an area
   (transport fee).
3. Page shows an estimate **range** (total ±10%, rounded). The range is
   deliberate: "from" prices vary by model/job, and a single exact figure
   would be a promise the vendor can't always keep.
4. "Send booking on WhatsApp" opens `wa.me` with the whole quote — items,
   speed, area, estimate, name, date and notes — prefilled. Nothing is
   stored anywhere; no accounts, no database, no Supabase/PocketBase to
   keep alive.

## Make a copy for a real vendor (about 10 minutes)

1. Copy this repo (GitHub → Use this template, or just clone and push under a
   new name like `brightfix-repairs`).
2. Open `vendor.js` and replace **every** sample value:
   - `businessName`, `tagline`, `whatsappNumber`, `callNumber` (digits only,
     e.g. `2348012345678`)
   - `address` / `mapsQuery`
   - `hours` for each day
   - `services` with the vendor's real starting prices in naira
   - `urgencyOptions`, `zones`
   - `payment` — only fill this in on the client's own copy, never trust a
     public demo. Leave `accountNumber` empty to hide the section.
   - set `isSample: false` to remove the sample badge.
3. Push, then in the repo: **Settings → Pages → Source: Deploy from a branch →
   `main` / `(root)`**. The live link is
   `https://<username>.github.io/<repo>/`.
4. Open the link on a phone. Test: tick a service, check the estimate range,
   tap WhatsApp and confirm the message arrives prefilled.
5. Also do the free presence-pack basics with the vendor: set up/clean their
   Google Business Profile with the same name, address and phone, and ask
   past customers for Google reviews. The page helps people find and contact
   the shop; the Google profile is what makes them findable in search.

## What this is not

- **Not a marketplace/directory.** One page per vendor, sold done-for-you.
  Directory cold-start (no customers until vendors join) is avoided on purpose.
- **Not self-serve software.** Generic one-link tools already exist in Nigeria
  (free tiers, ₦2,500–₦5,000/month pro plans). The offer here is the setup,
  the prices written properly, and the Google profile — work a vendor won't
  do alone.
- **No payments taken on the page.** Payment details are copy-buttons only,
  shown exactly as the vendor provides them.

## Suggested test pricing (not guaranteed rates)

About ₦25,000–₦35,000 setup for this page plus Google profile cleanup,
deposit first, optional small monthly care fee only if the vendor agrees.
Treat as a starting price to test with the first real pitches, then adjust.

## Sample data warning

The shipped `vendor.js` uses a fictional business ("BrightFix Repairs"), a
sample `2348000000000` number and sample prices/hours. Replace all of it
before showing the page to a paying vendor as their own.
