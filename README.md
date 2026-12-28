# Pivot Rule

Source for [pivotrule.com](https://pivotrule.com), the technical portfolio and
developer blog of David de la Nuez. The name comes from mathematical
optimization: a pivot rule decides which step the simplex method takes next.

**Status, 2026-12-28:** live at https://pivotrule.com, served by Railway as a
static site from the `deploy` branch. `docs/LAUNCH.md` records what was
verified at launch and the few checks still open.

## What is here

| Path | Purpose |
|---|---|
| `src/content/` | The site's text, in Markdown: `projects/`, `writing/`, `pages/` |
| `src/content.config.ts` | What frontmatter each kind of content must have |
| `src/pages/`, `src/layouts/`, `src/components/` | Templates |
| `src/styles/global.css` | The whole stylesheet: colors, typefaces, layout |
| `src/assets/projects/` | Logos of the projects shown, stored exactly as received |
| `src/lib/mark.ts` | The geometry of the mark, used by the masthead and the favicon |
| `src/site.config.ts` | Site name, favicon color, social image, Formspree form ID, footer links |
| `public/` | Files served as they are: two small scripts, the social sharing image and the response headers |
| `fixtures/` | Sample articles for viewing the writing templates. Never published |
| `scripts/verify-dist.mjs` | Checks the built site before it can be published |
| `docs/PRODUCT_BRIEF.md` | What the site is for and what it must do |
| `docs/EDITORIAL_BRIEF.md` | How project descriptions and site copy are written |
| `docs/DECISIONS.md` | Decisions and their reasoning, append-only |
| `docs/LAUNCH.md` | The launch checklist: what is verified, and the remaining steps in order |
| `docs/house-rules/` | The working agreements this project follows, copied from [coranglais/house-rules](https://github.com/coranglais/house-rules) at `v2.1` |
| `CLAUDE.md` | Instructions for AI coding agents working in this repository |
| `.githooks/`, `.github/workflows/` | The commit subject check, locally and in CI |
| `LICENSE`, `LICENSE-CONTENT.md` | Licensing, summarized below |

## Setting up a clone

Node 24 is required (`engines` in `package.json`). Then, once per clone:

```
npm ci
git config core.hooksPath .githooks
```

The second line activates the `commit-msg` hook, which rejects a commit whose
subject is not a [Conventional Commit](https://www.conventionalcommits.org/).
Git does not activate hooks from a repository by default, so a new clone has no
local check until this is run. CI runs the same check regardless.

## Working locally

| Command | What it does |
|---|---|
| `npm run dev` | The site at http://localhost:4321/, as it would be published: Writing appears only if an article exists |
| `npm run dev:fixtures` | The same, with the sample articles from `fixtures/writing/`, to see the writing templates |
| `npm run check` | The analyzer alone |
| `npm run build:review` | Analyzer, build and output check. Provisional text is reported and allowed |
| `npm run build` | The publishing build. As above, but provisional text fails it |
| `npm run preview` | Serves the last build from `dist/` |

On the development server only, http://localhost:4321/og-card/ shows the
artwork for the social sharing image. That page is never built.

The contact form on About posts to the Formspree form named by `formspreeId`
in `src/site.config.ts`. Do not send test messages from the development server:
the form's project accepts messages only from pivotrule.com and treats
anything else as spam (D-033).

## Gates

`npm run build` is what Railway runs, so each of these stops a deployment:

1. **Analyzer.** `astro check` must report nothing: no errors, warnings or hints
   (HR-019, analyzer-clean).
2. **Schema.** The build fails if any content file's frontmatter is missing a
   required field or has the wrong type.
3. **Output check.** `scripts/verify-dist.mjs` fails if provisional text would be
   published, if a development-only page was built, if Writing pages or the feed
   exist without an article (or the reverse), if the sitemap or any internal
   link points at a page that was not built, or if any page carries inline
   script or style.

CI runs on `main` and `deploy`. On `deploy` it runs the publishing build; on
`main` it runs `build:review`, so work can continue while text is provisional.

## Social sharing image

`public/og.png` is the image link previews show. It is a committed file, 1200
by 630 pixels, drawn by the development-only page `/og-card/` from the same
mark geometry, typefaces and colors as the site. To regenerate it after a
change to any of those, run the development server and capture that page at
exactly that size, for example with headless Edge or Chrome:

```
msedge --headless=new --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --screenshot=public/og.png http://localhost:4321/og-card/
```

It is captured, not generated in the build, because rendering text in a build
would depend on the fonts installed on the build machine.

## Adding a project

Create `src/content/projects/<slug>.md`. The slug becomes the address,
`/projects/<slug>/`.

```yaml
---
title: Project name
summary: What it does and why it exists, in a sentence or two.
order: 3                  # position in the grid, lowest first
status: In active use     # optional
tech: [Python, PostgreSQL]  # optional
links:                    # optional
  - label: Repository
    href: https://github.com/...
image: ./<slug>.png       # optional; put the file beside the Markdown
imageAlt: What the image shows   # required when there is an image
logo:                     # optional; the project's own logo
  light: ../../assets/projects/<name>-light.svg   # for light backgrounds
  dark: ../../assets/projects/<name>-dark.svg     # optional; for dark backgrounds
---
```

A logo appears small at the top right of the project's card and larger in the
header of its page, in the variant that suits the theme in force. A project
without one simply has none; no space is reserved. Logo files are stored byte
for byte as received (`.gitattributes` exempts them from line-ending
conversion).

The narrative below the frontmatter is ordinary Markdown. While the text is a
stand-in, add `provisional: true`; remove it when the text is final.

## Publishing an article

Articles are written elsewhere and arrive here finished (D-002). To publish one,
add `src/content/writing/<slug>.md`. The slug is the permanent address,
`/writing/<slug>/`, so choose it once.

```yaml
---
title: Article title
description: One or two sentences, used in lists, the feed and link previews.
published: 2026-12-22     # required, and displayed
updated: 2027-01-15       # optional; add after a substantive revision
projects: [shipnotes]     # optional; slugs of related projects
---
```

With the first article, the Writing link, the `/writing/` index, the homepage's
recent writing and `/rss.xml` all appear by themselves. Check with
`npm run dev`, commit, and publish as below.

## How changes reach the public

- Work is committed on `main`. Pushing `main` publishes nothing.
- The site will be published only from the `deploy` branch, by a deliberate
  `git push origin main:deploy`. See D-006 in `docs/DECISIONS.md`.
- AI agents commit and do not push. They do not change hosting, DNS or any
  other external service.

## Unpublished writing

Drafts and editorial notes are kept in a separate private repository and never
enter this one. The site builds from this repository alone. See D-002 and D-010.

## Things that are not obvious

- **The analyzer's threshold is `hint`, on purpose.** `astro check` prints
  unused variables, unreachable code and deprecated calls with the word
  "warning", but counts them as hints. With `--minimumFailingSeverity warning`
  it printed six such lines and exited 0 (Astro 7.5.3, checked 2026-12-22).
  Only `hint` makes them fail. See D-017.
- **No inline script or style anywhere.** `public/_headers` sets a
  Content-Security-Policy that allows scripts and styles only from the site's
  own files. That is why `astro.config.mjs` turns off stylesheet inlining and
  syntax highlighting, and why the two scripts live in `public/` and are loaded
  with a `src` attribute. See D-018.
- **Astro reports an empty Writing collection as a warning in the build log.**
  "The collection "writing" does not exist or is empty" is expected until the
  first article is published. It is a log line, not an analyzer finding.
- **Astro sends anonymous usage data** unless told not to. Set
  `ASTRO_TELEMETRY_DISABLED=1`, or run `npx astro telemetry disable` once per
  machine. CI sets the variable.
- **`npm audit` reports five vulnerable packages** (checked 2026-12-23), all on
  one path: `astro` 7.5.3 depends on `svgo` 4.1.0, which depends on
  `css-select` 6.0.0, `css-what` 7.0.0 and `domutils` 3.2.2. The advisories:
  - `css-what`: GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, GHSA-9j36-46c5-8qff
    (moderate).
  - `domutils`: GHSA-42h4-gpjh-8xhf and GHSA-67qx-9g9r-35qr (high);
    GHSA-qx47-vpjg-465w, GHSA-f3vc-4w2g-4762, GHSA-5pwf-qwq7-cwxj and
    GHSA-pvqx-4ghw-x6gp (moderate).

  All describe excessive CPU use or stack overflow when parsing hostile,
  deeply nested documents or selectors, and one describes CSS injection through
  a crafted selector. These packages run only at build time and only on this
  repository's own files; none of their code is in the published site, which
  is static. The practical exposure is nil unless untrusted SVG or CSS is
  committed. `npm audit fix --force` would downgrade Astro to 5.15.9, which is
  not worth it. Recheck after Astro updates `svgo`.
- **Addresses need their trailing slash on the development server.**
  `trailingSlash: 'always'` in `astro.config.mjs` makes `/review` and `/about`
  answer 404, with a page suggesting `/review/` and `/about/` (checked
  2026-12-23). Every link the site generates has the slash. In production
  Railway is more lenient: it serves `/about` with a 200, the same page as
  `/about/`, without redirecting (checked 2026-12-28). Each page's canonical
  link names the address with the slash.
- **Astro refuses a second development server** for the same project
  ("Another astro dev server is already running"). `astro dev --ignore-lock`
  with another `--port` starts one alongside.
- **Screenshots in a chosen color scheme.** Headless Edge follows the system
  setting. Its `--blink-settings=preferredColorScheme` flag hung on this
  machine (2026-12-22). Loading the page in an `<iframe>` whose style sets
  `color-scheme: light` works.

## Licensing

| Material | Terms |
|---|---|
| The website's implementation: source code, templates, stylesheets, scripts, hooks and configuration | MIT License, in `LICENSE` |
| Writing, project descriptions, branding, images and project documentation | Copyright David de la Nuez, all rights reserved, in `LICENSE-CONTENT.md` |
| `docs/house-rules/` | CC BY 4.0, adapted from coranglais/house-rules |
| Typefaces | SIL Open Font License, installed from npm |

`LICENSE` begins with a statement of scope, because the MIT grant does not
extend to the second, third and fourth rows.

## Facts checked against external sources

| Fact | Checked |
|---|---|
| Railway serves static Websites without a container, free on every plan | 2026-12-22, docs.railway.com/websites and railway.com/pricing |
| Railway's Hobby plan allows two custom domains per service | 2026-12-22, docs.railway.com/networking/domains/working-with-domains |
| Railway documents a trigger branch for services in general, and does not mention it for Website services | 2026-12-22, docs.railway.com/deployments/github-autodeploys and docs.railway.com/websites |
| Railway reads `_headers` from the output directory | 2026-12-22, docs.railway.com/websites |
| Railway's builder takes the Node version from `engines.node` in `package.json` | 2026-12-22, railpack.com/languages/node |
| Formspree's free plan: 50 submissions a month, unlimited forms, honeypot, restriction to one domain | 2026-12-22, formspree.io/plans and help.formspree.io |
| `pivotrule.com` uses Namecheap nameservers and has five MX records for email forwarding | 2026-12-22, public DNS lookup |
| The current Astro release is 7.5.3 and needs Node 22.23.4 or later | 2026-12-22, npm registry |
| Keyboard walk-through: tab order on six pages, skip link, theme control with Enter and Space, theme persistence, form labels, honeypot unreachable, visible focus outline on every stop | 2026-12-23, real key events sent to headless Edge over the DevTools protocol, 0 problems |
| First CI run on `main` passes: commit subjects, install, build | 2026-12-27, GitHub Actions run 52152387056 |
| Formspree form `mwlbadbk` exists and allows cross-origin requests from `https://pivotrule.com` | 2026-12-27, GET and OPTIONS requests only |
| Built site under its real headers: no Content-Security-Policy violations on any page; contact form validation, success and failure paths | 2026-12-27, headless Edge, requests to Formspree intercepted |
| First CI run on `deploy` passes with the strict publishing build | 2026-12-28, GitHub Actions run 52212181513 |
| Railway builds this project without extra configuration and serves it as static files; `_headers` is applied (all four headers present, including the Content-Security-Policy) and is not itself served | 2026-12-28, requests to the deployed site |
| Railway serves `/about` and `/about/` alike with a 200, without redirecting; unknown addresses return 404 with the site's own page; `http://` redirects to `https://` | 2026-12-28, requests to the deployed site |
| `https://pivotrule.com/` and `https://www.pivotrule.com/` both serve the site with valid certificates | 2026-12-28, requests from outside |
| Pushing `main` does not change the live site; pushing `deploy` publishes about a minute after CI passes | 2026-12-28, requests to the live site before and after each push |
| The contact form delivers a real message from the live site | 2026-12-28, test message by David |
| `www.pivotrule.com` does not redirect to the bare domain; it serves the site | 2026-12-28, requests from outside, before and after a fresh release |
| After the DNS change, pivotrule.com still has its five email-forwarding MX records and its SPF record | 2026-12-28, queried against 1.1.1.1 and 8.8.8.8 |
| Current major versions of the CI actions: `actions/checkout` v7, `actions/setup-node` v7 | 2026-12-22, GitHub releases |
