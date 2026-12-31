# Kam Ephrem — Portfolio

Personal portfolio for Kam Ephrem, technology and operations leader based in Addis Ababa.

**Live site:** https://kam-ephrem-portfolio.pages.dev

## Overview

A single-page, responsive portfolio covering selected work, areas of expertise, background, credentials, and contact links.

- **Prerendered.** The build renders the page to static HTML and inlines the CSS, so it paints without waiting for JavaScript, works with scripts disabled, and is readable by search engines and link previews. React then hydrates it to add the interactive touches (scroll reveals, count-up figures, the mobile menu).
- **Self-contained.** Fonts are self-hosted; the page makes no third-party requests.
- **Accessible.** Semantic landmarks, a skip link, visible focus states, AA colour contrast, a keyboard-operable mobile menu (Escape closes it), reduced-motion support, and a print stylesheet.
- **Discoverable.** Open Graph and Twitter metadata, schema.org `ProfilePage`/`Person` structured data, `robots.txt`, and a sitemap.

## Tech stack

- [React 19](https://react.dev/)
- [esbuild](https://esbuild.github.io/) for bundling, prerendering and the local dev server
- Plain CSS (no framework)
- Hosted on [Cloudflare Pages](https://pages.cloudflare.com/)

## Getting started

Requires Node.js 20 or later (`.nvmrc` pins 22).

```sh
npm install
npm run dev
```

Open http://127.0.0.1:4173. The dev server rebuilds and reloads the page on file changes; stop it with `Ctrl+C`.

## Scripts

| Command           | Description                                   |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the local dev server with live reload   |
| `npm run build`   | Produce the prerendered, minified site in `dist/` |
| `npm run check`   | Verify the built site (prerendered, no missing files, valid metadata) |
| `npm run preview` | Build, then serve `dist/` the way Cloudflare Pages does, including `_headers` |
| `npm run deploy`  | Build, check and deploy `dist/` to Cloudflare Pages |

## Project structure

```
.
├── index.html        # HTML shell: SEO, social and structured-data metadata
├── styles.css        # All site styles (inlined into the page at build time)
├── build.mjs         # Build: bundle, prerender to static HTML, dev server
├── scripts/check.mjs # Post-build sanity checks
├── src/
│   ├── main.jsx      # Browser entry point (hydrates the prerendered page)
│   ├── App.jsx       # Page content and components
│   └── fonts/        # Self-hosted fonts (Latin subsets)
├── public/           # Static files copied to dist/ as they are
│   ├── _headers      # Cloudflare Pages security and caching headers
│   ├── 404.html      # Not-found page
│   └── ...           # Portrait (AVIF + JPEG), social image, icons, robots.txt, sitemap
├── wrangler.jsonc    # Cloudflare Pages configuration
└── .github/workflows # CI
```

## Deployment

Deployment uses [Wrangler](https://developers.cloudflare.com/workers/wrangler/). After logging in once with `npx wrangler login`:

```sh
npm run deploy
```

This publishes to the `kam-ephrem-portfolio` Cloudflare Pages project. Pushes to GitHub do not deploy automatically unless the repository is connected to the Pages project (build command `npm run build`, output directory `dist`).

## Continuous integration

GitHub Actions builds the site and runs `npm run check` on every push to `main` and on every pull request.

## Content

Project descriptions are based on public repository READMEs and professional profiles, and were not independently tested. Portfolio content, text, and branding are © Kam Ephrem; all rights reserved.

The bundled fonts, [Inter](https://rsms.me/inter/) and [Instrument Serif](https://github.com/Instrument/instrument-serif), are licensed under the SIL Open Font License 1.1.

If the site moves to a custom domain, update the URLs in `index.html`, `public/robots.txt` and `public/sitemap.xml`.
