# Ritual by Padam — website

A static, single-page website for **Ritual by Padam** (Tirana): restaurant, cocktail bar and late-night venue.
No build step — just `index.html`, `styles.css` and `main.js`.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## What's on the page

- Intro animation, sticky navigation, mobile menu
- **EN / AL** language toggle (remembers the visitor's choice)
- Hero, story with stats, quote, marquee strip
- **Menu** with tabs: Kitchen, Cocktails, Wine, Brunch
- "Rituals" (brunch / dinner / late night), private events banner
- Gallery with lightbox, link to Instagram `@ritualbypadam`
- **Reservation form** — sends a pre-filled message to your WhatsApp
- Opening hours (today highlighted), address, Google Map
- Footer with newsletter field

## Editing content

Everything you'll want to change lives at the top of **`main.js`**:

- `CONFIG` — phone, WhatsApp number (receives reservations), email, address, map location, opening hours, bookable times.
  > The phone/WhatsApp number (069 876 8519) is from Ritual's Instagram posters. The address still defaults to Padam's public listing — confirm it before going live.
- `MENU` — every dish/drink with price (in Lek) and an English + Albanian description. The current items are **placeholders**.
- `I18N.sq` — Albanian translations of the page text. English text is written directly in `index.html`.

Photos: see [`assets/img/README.md`](assets/img/README.md). Until photos are added, the site shows candle-light CSS artwork.

## Deploying

Any static host works: GitHub Pages (Settings → Pages → deploy from this branch), Netlify or Vercel (drag & drop the folder), or your own server.

The newsletter form is front-end only — connect it to Mailchimp/Brevo/etc. when ready.
