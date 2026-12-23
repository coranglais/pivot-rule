# Pivot Rule

Source for [pivotrule.com](https://pivotrule.com), the technical portfolio and
developer blog of David de la Nuez. The name comes from mathematical
optimization: a pivot rule decides which step the simplex method takes next.

**Status, 2026-12-22:** this repository holds the project's foundation
documents and safeguards. The website itself has not been built yet, and
nothing is deployed.

## What is here

| Path | Purpose |
|---|---|
| `docs/PRODUCT_BRIEF.md` | What the site is for and what it must do |
| `docs/DECISIONS.md` | Decisions and their reasoning, append-only |
| `docs/house-rules/` | The working agreements this project follows, copied from [coranglais/house-rules](https://github.com/coranglais/house-rules) at `v2.1` |
| `CLAUDE.md` | Instructions for AI coding agents working in this repository |
| `.githooks/` | Git hooks kept in the repository |
| `LICENSE`, `LICENSE-CONTENT.md` | Licensing, summarized below |

## Setting up a clone

Run this once in each clone, on each machine:

```
git config core.hooksPath .githooks
```

It activates the `commit-msg` hook, which rejects a commit whose subject is not
a [Conventional Commit](https://www.conventionalcommits.org/). Git does not
activate hooks from a repository by default, so a new clone has no check until
this is run.

## How changes reach the public

- Work is committed on `main`. Pushing `main` publishes nothing.
- The site will be published only from the `deploy` branch, by a deliberate
  `git push origin main:deploy`. See D-006 in `docs/DECISIONS.md`.
- AI agents commit and do not push. They do not change hosting, DNS or any
  other external service.

## Unpublished writing

Drafts and editorial notes are kept in a separate private repository and never
enter this one. The site builds from this repository alone. See D-002 and D-010.

## Licensing

| Material | Terms |
|---|---|
| The website's implementation: source code, templates, stylesheets, scripts, hooks and configuration | MIT License, in `LICENSE` |
| Writing, project descriptions, branding, images and project documentation | Copyright David de la Nuez, all rights reserved, in `LICENSE-CONTENT.md` |
| `docs/house-rules/` | CC BY 4.0, adapted from coranglais/house-rules |

`LICENSE` begins with a statement of scope, because the MIT grant does not
extend to the second and third rows.

## Facts checked against external sources

| Fact | Checked |
|---|---|
| Railway serves static Websites without a container, free on every plan | 2026-12-22, docs.railway.com/websites and railway.com/pricing |
| Railway's Hobby plan allows two custom domains per service | 2026-12-22, docs.railway.com/networking/domains/working-with-domains |
| Railway documents a trigger branch for services in general, and does not mention it for Website services | 2026-12-22, docs.railway.com/deployments/github-autodeploys and docs.railway.com/websites |
| Railway's builder takes the Node version from `engines.node` in `package.json` | 2026-12-22, railpack.com/languages/node |
| Formspree's free plan: 50 submissions a month, unlimited forms, honeypot, restriction to one domain | 2026-12-22, formspree.io/plans and help.formspree.io |
| `pivotrule.com` uses Namecheap nameservers and has five MX records for email forwarding | 2026-12-22, public DNS lookup |
| The current Astro release is 7.5.3 and needs Node 22.23.4 or later | 2026-12-22, npm registry |
