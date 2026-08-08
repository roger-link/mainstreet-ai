# MainStreet AI

A curated directory of AI tools for small and medium business owners, organized by business function (Marketing, Sales, Support, Operations, Finance, HR, Content) instead of by AI buzzword.

Static site — no build step, no backend. Plain HTML/CSS/vanilla JS, data-driven from `data/tools.json`.

## Structure

- `index.html` — homepage: hero, category browser, searchable/filterable directory grid
- `submit.html` — "Get listed" form for new tool submissions
- `advertise.html` — sponsor/featured-placement pricing page (primary monetization page)
- `about.html` — how listings and affiliate links work
- `data/tools.json` — the listings themselves (edit this to add/update tools)
- `css/style.css`, `js/app.js`, `js/nav.js`

## Running locally

No build step needed. From this directory:

```bash
python3 -m http.server 8934
```

Then open `http://localhost:8934`.

## Monetization model

- **Featured listings** ($79/mo) — badge + priority placement, sold via `advertise.html`
- **Newsletter sponsorship** ($149/send) — once there's a subscriber list
- **Affiliate links** — many listed tools have affiliate/referral programs

None of this is automatic — reaching $50/day requires actually selling featured placements and driving traffic (SEO, launching on Product Hunt / directories-of-directories, etc.). The site is the product; distribution is ongoing work.

## To do before "launch"

- [ ] Swap the Formspree placeholder in `submit.html` for a real form endpoint
- [ ] Replace `hello@mainstreet.ai` with a real inbox
- [ ] Verify pricing/tier claims in `data/tools.json` are still current before relying on them commercially
- [ ] Add real analytics (e.g. Plausible/Fathom) to `advertise.html` to prove traffic to sponsors

## Deploy

Hosted on GitHub Pages from the `main` branch root — no Actions workflow needed since there's no build step.
