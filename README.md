# Hardy Here — public site repository

Source of the [Hardy Here](https://elatroniks-sudo.github.io/hardy-here-site/)
website: the English landing page in the root and the Telegram mini app in
`app/`. GitHub Pages serves this repository from the root of `main`
(`.nojekyll` is present; there is no build step on the GitHub side).

Live addresses:

- Landing (English): `https://elatroniks-sudo.github.io/hardy-here-site/`
- Landing (Spanish): `…/es/` · Landing (Russian): `…/ru/`
- Mini app (PWA, also opens in any browser): `…/app/`
- Link preview card for messengers: `…/og-image.png` (1200×630)

## What is in the repository

| Path | What it is |
|---|---|
| `index.html` | English landing. One file: styles in `<style>`, no JavaScript, no third-party libraries, system fonts only. |
| `es/`, `ru/` | Spanish and Russian landing pages (same product, older layout). |
| `app/` | Built mini app (PWA). Copied here as-is by the publish script — do not edit by hand. |
| `assets/` | Brand set (sign, icons, backgrounds) and app screenshots used by the landing. |
| `brand/`, `shots/` | Copies used by the `es/` and `ru/` pages; kept so nothing breaks. |
| `og-image.png` | 1200×630 preview card cropped from Igor's brand banner (`assets/brand/banner.webp`). |
| `sw.js` | Retires the old service worker of the app that used to live at the site root. |
| `robots.txt` | Landing open to search engines; `/app/` stays out until the beta launch. |
| `SITE_SPEC.md` | Internal specification of the landing: data sources, design system, open items. |

## How it is published

The site is assembled by `scripts/publish.py` in the private repository
(`elatroniks-sudo/hardy-here`): it copies the landing from `landing/` into the
root and the app build from `app/dist` into `app/`, then pushes to this
repository. A publish keeps only `.git/`, `assets/`, `SITE_SPEC.md` and this
`README.md` from what is already here, so new root-level files must be added
to that keep list in `publish.py` or placed under `landing/`.

The landing source of truth for the pipeline is `landing/index.html` in the
private repository; it must stay byte-identical with the `index.html` here.

## Open items (fill in by hand)

- **Telegram channel** — the project has no channel yet. When one appears,
  add the link to the footer of `index.html` (and `es/`, `ru/`).
- **Custom domain** — `hardyhere.com` was not purchased; the canonical URL
  stays on `elatroniks-sudo.github.io`.
- **Fresh screenshots** — `assets/shots/` is from December 21, 2026 and does
  not show catalog additions made later. Retake with `node scripts/landing_shots.mjs`
  then `python3 -I scripts/landing_assets.py` in the private repository after
  a new `npm run build` in `app/`.
- **User-facing "beta/test" wording** — the landing says "live test build";
  the exact public wording is Igor's decision.
- **og-image.png** — regenerate the crop if Igor's banner changes.