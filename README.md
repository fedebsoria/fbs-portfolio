# Federico Bernardo Soria — Portfolio

Static personal portfolio website for **Federico Bernardo Soria** (Linux Systems Administrator · Infrastructure & Automation), built with zero external JS dependencies and designed for Cloudflare Pages.

## Features

- Responsive layout with a classic phosphor-green CLI palette and custom pixel-art server rack background.
- Bilingual **ES / EN** switcher (`lang.js`) with `localStorage` persistence and dynamic ARIA labels.
- Copy-to-clipboard contact alias button (no static `mailto:` link exposed in HTML) with screen-reader status announcements.
- Hardened HTTP security headers via `_headers` for Cloudflare Pages.

## Project Structure

- `index.html` — Semantic page structure and inline SVG icons.
- `styles.css` — Responsive styles, CSS custom properties, mobile background handling, and reduced-motion support.
- `lang.js` — Safe DOM-based ES/EN translation logic and clipboard helper.
- `assets/server-rack-bg.jpg` — Pixel-art server rack background image.
- `_headers` — Security headers (CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).

## Deployment (Cloudflare Workers Static Assets)

- **Live URL:** `https://portfolio.federicosoria.work/`
- **Config:** `wrangler.jsonc` & `.assetsignore`
- **Build command:** *(empty)*
- **Deploy command:** `npx wrangler deploy`

## Attribution

Built collaboratively by **Federico Bernardo Soria** and **Google Gemini** (AI-assisted development with manual review, code quality auditing, and security checks).
