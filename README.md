# Sri Radhe Radhe Furniture

**Live:** https://sri-radhe-radhe-furniture.vercel.app

A single-page website for a handcrafted solid-sheesham furniture business.
Plain HTML, CSS and JavaScript — no build step, no dependencies.

## Deploy

The repo is connected to Vercel, so every push to `main` publishes to
production automatically. For a manual deploy from this folder:

```bash
vercel --prod
```

## Run it

```bash
cd sri-radhe-radhe-furniture
python3 -m http.server 8000
# open http://localhost:8000
```

Open `index.html` directly also works, though a local server is closer to production.

## Structure

```
index.html        all sections: hero, collections, craft, process, showroom, enquiry
css/styles.css    design tokens at the top (:root), then components and breakpoints
js/main.js        sticky header, mobile menu, scroll reveal, action bar, WhatsApp form
assets/           photography (hero, collections, craft, showroom)
```

## Before going live — replace these placeholders

Everything below is sample content and must be swapped for the real details:

| Where | Placeholder |
| --- | --- |
| Phone | `+91 98765 43210` (in `index.html` links and `WHATSAPP_NUMBER` in `js/main.js`) |
| Email | `hello@sriradheradhefurniture.in` |
| Address | Furniture Market, Faizabad Road, Lucknow 226016 |
| Hours | Mon–Sat 10 am–8 pm, Sunday by appointment |
| Lead time | "4–6 weeks" in the hero facts |
| Promise | "Ten-year repair promise" in the enquiry points and trust strip |
| Photography | Generated images in `assets/`; replace with real product photos |

Collections, testimonials and prices were deliberately not invented — the site
quotes per piece after a drawing is approved.

## Design system

Colors live in `:root` at the top of `css/styles.css`:

- `--ivory` `#f6f2ea` / `--cream` `#faf9f6` — page grounds
- `--burgundy` `#6e0b12` — accent, about 5% of any screen
- `--gold` `#c8a96b` — hairlines, labels, hovers
- `--charcoal` `#1a1714` — showroom and footer sections

Display type is Cormorant Garamond, body is Inter, both loaded from Google Fonts.

## Notes

- The enquiry form has no backend. It validates the name and mobile number, then
  opens WhatsApp with the message pre-filled.
- The mobile action bar (Call / WhatsApp / Visit) appears below 920 px and hides
  as you scroll down.
- Scroll reveals and smooth scrolling are disabled when the visitor has
  `prefers-reduced-motion` enabled.
