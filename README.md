# OPAC — Static Website

This static site is designed for the **Osteopathic Political Action Committee (OPAC)** to educate osteopathic physicians and students and encourage support.

## Contents
- `index.html` — homepage with About, Impact, Why Support, Students, Support Levels, Donate, and FAQ
- `styles.css` — responsive, accessible design (dark UI)
- `script.js` — mobile nav, donate form demo, validation, and mailto invoice fallback
- `assets/favicon.png` — placeholder favicon

## Customize
- Replace `opac@example.org` with your real email addresses in `index.html` and `script.js`.
- Swap `assets/favicon.png` with your logo (same filename for convenience).
- Update copy in each section to reflect official OPAC language, governance, and compliance rules.

## Payment Processing
The demo donate form does **not** process payments. To accept contributions:
- Integrate a fundraising platform (e.g., Anedot, Givebutter, Stripe) and change the form to POST to their endpoint, **or**
- Link the donate buttons to your existing giving page.

## Compliance
The site includes a generic compliance notice. Confirm final text with counsel and your treasurer. Add state-specific disclaimers if applicable.

## Deploy
- Works on GitHub Pages, Netlify, Cloudflare Pages, S3, etc.
- No build step required — plain HTML/CSS/JS.
