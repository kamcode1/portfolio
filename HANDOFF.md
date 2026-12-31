# Handoff

> Generated: 2026-12-31 15:26 EAT
> Project: Kam Ephrem portfolio (`kamcode1/portfolio`, Cloudflare Pages project `kam-ephrem-portfolio`)
> Session summary: Improved the live portfolio (prerendering, speed, SEO, accessibility), linked every credential to its public certificate, and added two more credentials. Everything is committed, pushed and deployed.

## Goal

Keep the single-page portfolio at https://kam-ephrem-portfolio.pages.dev polished, fast and accurate. There is no open task: this file briefs the next session so a follow-up request can be handled without re-discovering how the project works.

## Current State

**Working (verified on the live site on 2026-12-31):**
- The live site serves commit `a5d5d20`. `main` on GitHub holds the same code; the working branch locally is `redesign`, which tracks `origin/main`.
- The page is prerendered to static HTML with inlined CSS and hydrated by React. It renders fully with JavaScript off.
- Lighthouse mobile on the live site after the first deploy of the session: performance 99, accessibility 100, best practices 100, SEO 100, LCP 1.9 s (before: 72 / 96 / 100 / 92, LCP 5.2 s). Not re-run after the later credential commits.
- Credential links, each clicked on the live site and opening in a new tab:
  - Hero AWS badge and AWS Solutions Architect card → `https://www.credly.com/badges/453f8057-8b77-4d70-9bda-feb71c9cb16b`
  - Hero FMVA badge and FMVA card → `https://credentials.corporatefinanceinstitute.com/74c272af-0529-4284-82d1-002370f0bb67`
  - AWS Cloud Practitioner card → `https://www.credly.com/badges/3bc6b5cb-7436-4f19-a1ab-a8e09e22930f`
  - Google Cloud skill badge card → `https://www.credly.com/badges/ec06c1f0-3f7f-4f99-b443-7207c91d4683`
- The Cloud Practitioner card reads "Issued October 2023 · Renewed October 2026 · Active until October 2029". The owner confirmed the renewal; Credly's public data gives the expiry as 2029-10-22.
- GitHub Actions CI (build + `npm run check`) passes.
- `public/_headers` (CSP, caching) is active on Cloudflare; the live page logs no console errors.

**Broken:**
- Nothing known.

**Decided:**
- The "Approach" section stays removed. It repeated three of the four Expertise cards almost word for word; the owner reviewed the comparison and chose to keep it out. The old version is in commit `4fead6b` if it is ever wanted as a starting point.

## Files in Play

| File | Why It Matters |
|------|---------------|
| `src/App.jsx` | All page content and components. Credential URLs are constants at the top (`AWS_CERT`, `AWS_CCP_CERT`, `GCP_BADGE`, `CFI_CERT`). Hero badges are `a.chip-a` / `a.chip-b`; credential cards have ids `cred-aws`, `cred-fmva`, `cred-aws-ccp`, `cred-gcp`. |
| `styles.css` | All styles, including `@font-face`, reveal and entrance animation rules, reduced-motion and print blocks. Inlined into the HTML at build time. |
| `build.mjs` | esbuild client bundle, server-side prerender of `<App />`, CSS inlining and font preloads. `--serve` runs the same pipeline with watch and live reload on port 4173. |
| `index.html` | HTML template: meta and Open Graph tags, JSON-LD (`ProfilePage` / `Person`, listing all four credentials with URLs), and the `<!--app-head-->` / `<!--app-html-->` placeholders the build fills. |
| `src/main.jsx` | Browser entry; hydrates when `#root` has prerendered children. |
| `scripts/check.mjs` | Post-build checks (prerendered, no missing local files, anchors resolve, JSON-LD valid). Runs in CI and inside `npm run deploy`. |
| `public/_headers` | Cloudflare Pages CSP, security headers, and immutable caching for `/assets/*`. |
| `public/` (other) | Portrait in AVIF and JPEG at 600 / 800 / 1000 px, `og-image.jpg`, icons, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `404.html`. |
| `src/fonts/` | Self-hosted Latin subsets of Inter (variable) and Instrument Serif. |
| `package.json`, `.github/workflows/ci.yml`, `README.md` | Scripts (`dev`, `build`, `check`, `preview`, `deploy`), CI and docs. |

## What Has Been Tried (and Why It Failed)

### Attempt 1: Signing in to Credly with Google inside an embedded browser
- **What:** Opened the Credly sign-in page in an embedded (Electron) browser tab.
- **Why it failed:** Google returned "Error 400 (Bad Request)". Google sign-in only worked in a regular Chrome window.

### Attempt 2: Reading the signed-in Credly dashboard by script
- **What:** Tried to list badge links from the signed-in page through AppleScript.
- **Why it failed:** Chrome has "Allow JavaScript from Apple Events" turned off, which is the secure default and should stay off.
- **What worked instead:** Credly exposes a public endpoint, `https://www.credly.com/users/<profile-slug>/badges.json`, that lists every public badge with its id, issue date and expiry date. No sign-in is needed. The public badge page is `https://www.credly.com/badges/<id>`.

### Attempt 3: Taking the FMVA link from an open certificate tab
- **What:** Used the CFI certificate that was open in a browser tab.
- **Why it failed:** That tab was the "Business Valuation Modeling Part II" course certificate, the link the site already used, not the FMVA designation.
- **What worked instead:** The certificate page links to the public CFI wallet (`https://credentials.corporatefinanceinstitute.com/profile/kamnoah/wallet`), which lists the FMVA credential itself, issued July 22, 2022.

### Attempt 4: Verifying CFI credential pages with curl
- **What:** Fetched the CFI credential URL with curl to confirm its title.
- **Why it failed:** The page is a client-rendered Accredible app, so curl only sees the generic title "Accredible • Certificates, Badges and Blockchain". Verify these in a browser and allow about five seconds for the real title to load.

### Attempt 5: Headless Chrome with `--blink-settings=scriptEnabled=false`
- **What:** Screenshot of the site with scripts disabled.
- **Why it failed:** No screenshot file was produced with that flag under `--headless=new`.
- **What worked instead:** Serve a copy of `dist/` with the `<script type="module">` tag removed and screenshot that, with `--virtual-time-budget=5000` so the CSS entrance animation has finished.

## Current Best Theory

No open problem. The reliable loop for a change is: edit → `npm run build && npm run check` → preview with `npx wrangler pages dev dist` (it honours `_headers`, so CSP problems show up locally) → check desktop (1440×900) and mobile (390×844) in a browser → commit → push → deploy → re-check the live site.

## Next Steps

Nothing is owed. Likely follow-ups:

1. If the site moves to a custom domain, update the URLs in `index.html` (canonical, Open Graph, JSON-LD), `public/robots.txt` and `public/sitemap.xml`.
2. If the portrait changes, regenerate every size with `sharp` (present in `node_modules` as a wrangler dependency, not a direct dependency): JPEG and AVIF (`quality: 55, effort: 6`) at 600, 800 and 1000 px wide, named `public/kam-ephrem-<width>.<ext>`.
3. If a credential is renewed or added, the public Credly endpoint above is the source for dates; update the matching card in `src/App.jsx` and the `hasCredential` list in `index.html`.
4. Re-run Lighthouse against the live site if a larger change lands.

To ship a change:

```sh
npm run build && npm run check
git add -A && git commit            # on local branch `redesign`
git push origin redesign:main       # the branch tracks origin/main
npx wrangler pages deploy dist --project-name kam-ephrem-portfolio --branch main
```

## Key Constraints

- Owner's decision: keep the Approach section removed.
- Owner's decision: show the AWS Cloud Practitioner and Google Cloud skill badge in Credentials, and note the October 2026 renewal on the Cloud Practitioner card.
- Owner's instruction: this handover file is kept in the repository. The repository is public, so keep private working notes, credentials and machine-specific details out of it.
- Owner's approvals to deploy have been given per batch of changes. Do not assume a standing approval: confirm before deploying new work unless the request itself is to change the live site.
- The agent chose: text-only credential badges (AWS / FMVA / GCP) rather than issuer logo images; inlining the CSS; AVIF with JPEG fallback and no WebP; allowing `static.cloudflareinsights.com` in the CSP in case Cloudflare Web Analytics is enabled (not verified). All open to change.
- Fact of the project: page content must only state what the owner has confirmed or what appears on their public profiles (Credly, the CFI wallet, LinkedIn, GitHub). Do not invent roles, metrics or dates.
- Fact of the project: the CSP in `public/_headers` blocks third-party scripts, fonts and images. Any new external resource must be self-hosted or added to the CSP, then tested with `wrangler pages dev`.
- Fact of the project: pushing to GitHub does not deploy. Deployment is the manual `wrangler pages deploy`, which needs a logged-in wrangler.
- Fact of the project: bundled files have hashed names and are cached for a year, while the HTML is always revalidated. If someone reports seeing an old version, a hard refresh fixes it.

## Memory Pointers

- Observations: #2432 (build rewritten to prerender), #2436 (animations as progressive enhancement), #2439 (static files, headers, build check), #2549 (FMVA credential found in the CFI wallet), #2551 (two credentials added, FMVA link repointed), #2560 (live credential links verified).
- Searches worth re-running: `portfolio prerender Credly FMVA credential deploy Cloudflare Pages`; `portfolio hero portrait badges`.
