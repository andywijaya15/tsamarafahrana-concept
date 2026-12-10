# Tsamara Fahrana — concept redesign

An unofficial one-page concept for [tsamarafahrana.com](https://www.tsamarafahrana.com), built as a portfolio piece.

**Live:** https://tsamarafahrana-concept.ndik.workers.dev

## What this is

- Editorial wellness direction: bone, forest green and clay; Fraunces + Karla.
- Single page, plain HTML/CSS/JS, no build step.
- Sections: hero, client logos, the quiet problem, three offers, corporate wellness, about, testimonials, free e-book, FAQ, enquiry form.
- Real prices, credentials and testimonials are taken from Tsamara's public site and belong to her.
- Design and code by [Andy](https://github.com/andywijaya15). Not affiliated with or endorsed by Tsamara Fahrana.

## Demo behaviour

- Both forms validate and show success messages, but send nothing.
- CTA links preselect the relevant enquiry topic.
- FAQ is an accordion; mobile menu traps scrolling behind a backdrop.
- No backend, no analytics, no cookies.

## Run locally

```bash
python3 -m http.server 8080
```

Open http://127.0.0.1:8080.

## Deploy

Cloudflare Worker serving the repo as static assets:

```bash
npx wrangler deploy
```

## Notes

- The page is `noindex` so it does not compete with the original site in search.
- Photos and written content come from the original site. Replace them with licensed assets before any commercial use.
- `img/logos/` holds individual logos extracted from the original client wall for layout.
