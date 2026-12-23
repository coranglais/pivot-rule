# Decisions

Decisions and their reasoning (HR-017, decisions-logged). Entries are never
edited or removed. A reversal is a new entry that begins "Supersedes: D-0nn".

D-001 to D-006 restate decisions made in `docs/PRODUCT_BRIEF.md`, section 14,
so that later entries have something to supersede. The rest were made on the
dates shown.

---

## D-001 — A static Astro site with no backend, database or CMS

2026-12-22 · decided by David, from the product brief

The site is Markdown content rendered to static HTML, CSS and assets by Astro at
build time. Nothing runs when a reader visits. The content is the asset and the
website is the delivery mechanism, so the content stays in portable Markdown and
the implementation stays small. Client-side JavaScript is used only where it
does something useful.

## D-002 — A public repository, with unpublished writing kept elsewhere

2026-12-22 · decided by David, from the product brief

The website repository is public because its engineering history is itself
portfolio evidence. Unpublished drafts and editorial notes stay in the existing
private repository, `private-personal-brand`, and are never copied here.

The production build depends only on this repository. Draft privacy is therefore
structural: the private files are not present where production builds run. It
does not depend on a filter being correct.

This replaces an earlier recommendation, in a private planning document, to
keep the website repository private at first with drafts stored inside it.

## D-003 — The planning handoff stays private; the brief is published in a public edition

2026-12-22 · decided by David

The project began from a handoff document written for a private planning
conversation. It contains personal circumstances and titles of unpublished
article ideas, so it is not in this repository.

`docs/PRODUCT_BRIEF.md` is the public edition of the brief. Before its first
commit, the Markdown escaping left by a copy and paste was removed mechanically,
and three passages were edited to remove references to private circumstances:
the note about the handoff, one sentence in section 1 and one in section 2. No
requirement changed.

## D-004 — Five initial projects, including Pivot Rule itself

2026-12-22 · decided by David, from the product brief

The launch collection is the Musician Genealogy Project, Cuando, Shipnotes, AI
Development House Rules and Pivot Rule. Pivot Rule is included as evidence of
engineering practice. Project content comes from repository dossiers, and
nothing about a project is invented.

## D-005 — Visual direction

2026-12-22 · decided by David, from the product brief

The reference for restraint and layout is the homepage at
https://vernonsteward.com/: warm neutral background, restrained typography and
accent color, orderly spacing. Its branding and commercial structure are not
copied. Long-form pages follow a well-typeset book. Projects appear in a
two-column grid on desktop and one column on small screens. There is no portrait
on the homepage. The identity is a monochrome mark showing a directed pivot from
one vertex of a feasible region to an adjacent one.

Typeface pairings, the accent color and the mark's geometry are chosen from
alternatives reviewed against a rendered prototype, not decided in advance.

## D-006 — Hosting on Railway Websites, published only from `deploy`

2026-12-22 · decided by David

Railway serves the site as a static Website service. Static sites run without a
container and are free on every plan (docs.railway.com/websites and
railway.com/pricing, checked 2026-12-22).

Production builds from the `deploy` branch and never from `main` (HR-004,
irreversible-explicit-act). Pushing `main` is the review gate and publishes
nothing. Publishing is the separate act `git push origin main:deploy`.

Railway's documentation describes a trigger branch for services in general
(docs.railway.com/deployments/github-autodeploys, checked 2026-12-22) and does
not mention it for Website services specifically. David's personal site already
runs as a Railway Website bound to a `deploy` branch, set up on 2026-12-21. The
setting is to be confirmed in the Railway dashboard when this service is
created.

One exception is accepted. Connecting the repository may cause a single build
of `main` to a Railway-generated address before the trigger branch is set. That
is tolerable as long as `main` holds nothing unfit to publish at that moment,
and no workaround is to be engineered for it.

Pull request environments stay disabled, because preview addresses are not
documented as access-controlled.

## D-007 — `pivotrule.com` is the canonical address

2026-12-22 · decided by David

The bare domain is canonical, and `www.pivotrule.com` redirects to it. Both
hostnames attach to the one Railway service, which fits the Hobby plan's limit
of two custom domains per service
(docs.railway.com/networking/domains/working-with-domains, checked 2026-12-22).
The redirect is a Railway Edge Rule.

The domain's DNS is at Namecheap and carries five MX records for email
forwarding (public DNS lookup, 2026-12-22). They must survive the change. The
record for the bare domain is therefore an ALIAS, because a CNAME there would
hide the MX records.

## D-008 — Undated article addresses, with dates kept in frontmatter

2026-12-22 · decided by David

An article's address is `/writing/[slug]/`, with a stable, readable slug and no
date in it, so an address does not go stale when an article is revised. Every
published article displays its publication date. An article may also display a
last-updated date after a substantive revision.

Both dates are written explicitly in the article's frontmatter. They are not
derived from Git history, which records when a file changed, not when the
author considers the article published or revised, and which a rebase or a
formatting change would disturb.

## D-009 — Contact through Formspree, reusing the personal site's form if it suits

2026-12-22 · decided by David

The contact form posts to Formspree under David's existing account, so no new
service is introduced. The free plan allows 50 submissions a month and
unlimited forms, with a honeypot and restriction to one domain
(formspree.io/plans and help.formspree.io, checked 2026-12-22).

Pivot Rule gets its own form, restricted to `pivotrule.com`. The existing form
is restricted to the personal site's domain.

The personal site's implementation submits in place when JavaScript is
available and falls back to an ordinary form post. It is to be reviewed and
reused if that is straightforward and accessible, in preference to a plainer
form that does less.

## D-010 — A local draft desk, built last and only if it stays small

2026-12-22 · decided by David

A page in the local development server may render unpublished drafts from the
private repository in the real article template. It is the last piece of the
foundation and is deferred if it needs disproportionate effort. Ordinary
Markdown preview is enough to start writing.

Two constraints are fixed:

- The private draft collection is loaded only in development mode. Hiding the
  routes is not sufficient. A production build must not read private material
  at all, even when run on a machine where the drafts location is configured.
- Building the mechanism does not authorize an agent to read the private
  repository. It is built and tested against fixture files made for the
  purpose. `CLAUDE.md` says so.

## D-011 — Light and dark appearance at launch

2026-12-22 · decided by David

The site follows the reader's system preference by default and offers a simple
manual override. Both palettes are reviewed against the prototype.

## D-012 — Licensing boundary

2026-12-22 · decided by David

The implementation is under the MIT License. Writing, project descriptions,
branding, images and project documentation are copyrighted with all rights
reserved. Third-party material keeps its own license.

The standard MIT text grants rights in "associated documentation files", which
could be read to include the prose in this repository. `LICENSE` therefore
opens with a statement of scope that names what the grant excludes, and
`LICENSE-CONTENT.md` gives the terms for the excluded material. The cost is
that GitHub may not recognize the file as plain MIT and may label the license
"Other". An accurate grant matters more than the label.

Site prose is kept in `src/content/` and not in templates, so the boundary
follows directory paths.

## D-013 — House Rules vendored at v2.1

2026-12-22 · decided by David

`docs/house-rules/` holds `RULES.md`, `CLAUDE_FRAGMENT.md` and `HOUSE_RULES.md`
as copied from github.com/coranglais/house-rules at tag `v2.1` (a301d16). The
root `CLAUDE.md` imports the fragment. `RULES.md` carries a one-line header
recording the source, tag and date, as the rules' own adoption steps ask. The
other two files already name their source tag.

## D-014 — Enforcement proportionate to a small static site

2026-12-22 · decided by David

Checks that run by themselves:

- `.gitignore` excludes secrets from the first commit (HR-001,
  secrets-gitignored).
- GitHub secret scanning and push protection are enabled on the repository as a
  second layer.
- A `commit-msg` hook in `.githooks/` rejects subjects that are not
  Conventional Commits (HR-013, conventional-commits). It is activated once per
  clone and repeated in CI, which is the real enforcement.
- The build runs the analyzer first and stops on warnings as well as errors
  (HR-019, analyzer-clean). Railway runs the same build, so a tree that fails
  the analyzer cannot be published.

Gates that are a person's judgment: the push (HR-009, human-pushes), every
change to an external service (HR-010, human-clicks), and the review of commits
for one logical change each with a body that explains why.

No linter, formatter gate, hook framework or separate secret scanner is added.
The analyzer, the build and one small check of the built output are enough for
a site of this size.

## D-015 — Editorial clarifications: em dashes and how David is described

2026-12-22 · decided by David

The brief's rule against em dashes covers professional-facing website prose:
the homepage, About, project pages and similar copy. It does not cover
engineering documentation, commit messages or David's own articles, where his
authorial choices stand. An earlier version of `CLAUDE.md` applied it to
documentation and commit messages as well, which went further than the brief.

Site copy does not call David a mathematician. It describes his software
development experience and his background in mathematical optimization and
Operations Research. Final homepage and About copy is reviewed separately.
