# Federico Bernardo Soria — Portfolio

Static personal portfolio website for **Federico Bernardo Soria** (Linux Systems Administrator · Infrastructure & Automation), built with zero external JS dependencies and deployed on **Cloudflare Workers Static Assets**.

## Features

- Responsive layout with a classic phosphor-green CLI palette and custom pixel-art server rack background.
- Bilingual **ES / EN** switcher (`public/lang.js`) with `localStorage` persistence and dynamic ARIA labels.
- Copy-to-clipboard contact alias button (no static `mailto:` link exposed in HTML) with screen-reader status announcements.
- Hardened HTTP security headers (`HSTS`, strict `CSP` with Trusted Types, `COOP`, `CORP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) via `public/_headers`.
- Dedicated `./public` allowlist directory so repository files and secrets are never deployed.
- Security disclosure files (`SECURITY.md` and `public/.well-known/security.txt`).

## Project Structure

- `public/index.html` — Semantic page structure, metadata/Open Graph tags, and inline SVG icons.
- `public/styles.css` — Responsive styles, CSS custom properties, mobile background handling, and reduced-motion support.
- `public/lang.js` — Safe DOM-based ES/EN translation logic and clipboard helper.
- `public/assets/server-rack-bg.jpg` — Pixel-art server rack background image.
- `public/assets/fonts/` — Self-hosted `Sansation` WOFF2 font files (zero third-party requests).
- `public/_headers` — Security and cache headers for Cloudflare Workers Static Assets.
- `public/.well-known/security.txt` — Security contact metadata (RFC 9116).
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration (`workers_dev: false`, `preview_urls: false`).
- `.assetsignore` — Defense-in-depth exclusion list.
- `SECURITY.md` — Vulnerability reporting policy.

## Deployment (Cloudflare Workers Static Assets)

- **Live URL:** `https://portfolio.federicosoria.work/`
- **Config:** `wrangler.jsonc` (`assets.directory: "./public"`)
- **Build command:** *(empty)*
- **Deploy command:** `npx wrangler deploy`

## Attribution

Built collaboratively by **Federico Bernardo Soria** and **Google Gemini** (AI-assisted development with manual review, code quality auditing, and security checks).
