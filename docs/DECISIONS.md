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

## D-016 — Provisional text cannot be published

2026-12-22

The templates were built before the final project and page text existed, so
`main` holds stand-in text. Content that is a stand-in carries
`provisional: true` in its frontmatter, and its pages are marked in the built
HTML. `npm run build`, which is what Railway runs, fails while any such page
exists. `npm run build:review` reports them and passes, and is what CI runs on
`main`.

This makes "do not deploy the placeholders" a property of the build instead of
something to remember. It also bounds the exception in D-006: if Railway builds
`main` once while the service is being connected, that build fails for as long
as any text is provisional.

## D-017 — The analyzer fails on hints, not only on warnings

2026-12-22

HR-019 (analyzer-clean) asks for zero warnings. The obvious setting,
`astro check --minimumFailingSeverity warning`, does not deliver that. A file
written to test the gate, containing an unused import, an unused variable,
unreachable code and a call to a deprecated function, produced six lines that
`astro check` labels "warning". It tallied them as "0 warnings, 6 hints" and
exited 0 (Astro 7.5.3, @astrojs/check 0.9.12, checked 2026-12-22).

With `--minimumFailingSeverity hint` the same file exits 1. The gate therefore
uses `hint`. This is stricter than the rule's wording and is the only setting
that fails on everything the tool itself calls a warning.

## D-018 — A strict Content-Security-Policy, and what follows from it

2026-12-22

`public/_headers` allows scripts, styles, fonts and images only from the site
itself, and form posts only to Formspree. It is the policy already in use on
David's personal site. Consequences accepted with it:

- Stylesheets are never inlined into pages (`build.inlineStylesheets: 'never'`).
- The two scripts, for the theme control and the contact form, are plain files
  in `public/`, loaded with a `src` attribute. They are not type-checked.
- Code blocks have no syntax highlighting. Astro's built-in highlighter colors
  code with inline style attributes, which the policy blocks. Plain monochrome
  code also suits the book-like page. Class-based highlighting could be added
  later without loosening the policy.
- The build's output check fails on any inline script or style, so a later
  change cannot quietly break the policy.

Railway applying `_headers` to a Website is documented (docs.railway.com/websites,
checked 2026-12-22) and has not yet been observed for this site.

## D-019 — Review aids exist only on the development server

2026-12-22

Two things help review and must never be published: the sample articles in
`fixtures/writing/`, and the `/review/` page that compares the candidate marks,
typefaces and accent colors.

The sample articles are read only when the site runs in `fixtures` mode
(`npm run dev:fixtures`). In every other mode the writing collection is
`src/content/writing/`. The review page asks for its paths only on the
development server, so a build writes no such page, and its alternative
typefaces are linked from `node_modules` instead of imported, so a build copies
none of their files. The output check fails if a `/review/` page ever appears.

## D-020 — Typefaces are installed from npm and served from the site

2026-12-22

The working pairing is Source Serif 4 with Source Sans 3, both under the SIL
Open Font License, installed as `@fontsource-variable` packages. The lockfile
pins them, the build needs no network access to a font service, and no
visitor's request goes to a third party. The pairing itself remains subject to
the prototype review in D-005; Literata with Public Sans is the alternative on
the review page.

The default social sharing image is deferred until the mark is chosen, because
it would be drawn from the mark. Pages carry titles, descriptions and the other
sharing metadata without an image until then.

## D-021 — Typefaces, accent and palette are settled

2026-12-23 · decided by David

After reviewing the prototype, David approved Source Serif 4 with Source Sans
3, the oxblood accent, and the warm light and dark palettes as built. The
masthead layout, project grid, writing index and general article typography
are retained. This closes the typeface and color questions that D-005 and
D-020 left to prototype review; no further exploration is needed.

The alternatives are removed from the review page and from the dependencies:
Literata, Public Sans and the slate blue accent.

## D-022 — A modest homepage introduction, with approved copy

2026-12-23 · decided by David

The first homepage opened with a large occupational headline. It is replaced
by David's name as a moderately sized serif heading, about 28 to 30 pixels on
desktop, followed by two short paragraphs at body size. Neither the name nor
the description is to dominate the page; the reference for proportion is the
homepage named in D-005. The name carries no "Ph.D.".

The copy is David's, approved as written, and lives in
`src/content/pages/home.md`. The homepage introduction is therefore no longer
provisional. The project text still is, so the publishing build still refuses
the homepage (D-016).

## D-023 — The first mark candidates are rejected; a second round is under review

2026-12-23 · decided by David

None of the three marks from the first review (outlined pentagon, constraint
lines, solid region) was approved. In all three the arrow was too small beside
the region.

The second round follows a tighter brief: an asymmetric, irregular convex
polygon with one relatively long edge; an arrow that starts at or near a vertex
and runs along that edge, not necessarily to the next vertex; the directed
movement dominant and the region as context; two-dimensional, monochrome and
simple. The Steepest Edge logo is conceptual inspiration only, not a design to
reproduce.

Three candidates (Diagonal, Base, Steep) are on the review page at enlarged,
masthead and favicon sizes in light and dark. "Diagonal" is in the masthead as
a working choice so that pages render. The mark is not final until David has
reviewed the candidates.

## D-024 — Smaller refinements from the first design review

2026-12-23 · decided by David

- Article titles use the full prose measure, and the rule under an article or
  project header aligns with the prose column. The measure is now a fixed
  length, so text set in different fonts shares one column edge.
- The footer links to GitHub and LinkedIn.
- Syntax highlighting and mathematical typesetting are deferred until an actual
  article needs them. This confirms the plain code blocks of D-018.
- Astro is not downgraded to clear `npm audit`. The advisories are in
  build-time dependencies and are listed in the readme with their identifiers.

## D-025 — Diagonal is the direction for the mark; the homepage structure stays

2026-12-23 · decided by David

Of the second-round candidates (D-023), Diagonal is the preferred direction.
Base and Steep are dropped. The concept is right but the arrow was too heavy,
so one more pass adjusts weights only: a lighter shaft and head, a smaller
origin dot, an outline that stays lighter than the arrow, and a slightly
shorter arrow, so that it reads as motion along the edge and does not
overpower the mark. The pass is judged at masthead and favicon size first.

The review page shows a refined weight, a lighter one, and the previous round
for comparison. "Refined" is in the masthead as the working choice. The mark is
still not final.

The homepage keeps its current structure, with no further broad redesign for
now. David judges that the remaining flatness comes from provisional card text
and the absence of project-specific artifacts, so the homepage is revisited
only once real project content starts replacing the placeholders.

## D-026 — The mark is final

2026-12-23 · decided by David

David approved the "Refined" weight of the Diagonal mark from D-025 exactly as
rendered: an irregular four-sided region with a long rising edge, and an arrow
from its lower vertex along about two thirds of that edge. Legibility at actual
masthead and favicon size took precedence over how it looks enlarged. There is
to be no further exploration or geometric adjustment.

The unselected weights and the review page are removed. `src/lib/mark.ts` now
describes one mark, and the masthead, the favicon and the social sharing image
are all drawn from it.

The default social sharing image, deferred in D-020, now exists as
`public/og.png`: the mark in the accent color, the wordmark, David's name and
the site address on the light palette. It is captured from a development-only
page and committed, because rendering text during the build would depend on
the fonts installed on the build machine. The readme gives the steps.

## D-027 — An editorial brief governs project descriptions and site copy

2026-12-23 · decided by David

`docs/EDITORIAL_BRIEF.md` records the principles for project descriptions and
professional-facing website copy: first person, precise, understated, concrete
examples over assertions, candid about AI involvement and about limitations,
accurate about what is deployed, released, experimental or unfinished. It also
lists what to avoid, including promotional language, résumé entries dressed
as narrative, and job-search positioning.

It does not govern David's own articles.

The five project entries are to be drafted from the reviewed dossiers under
this brief. A written draft is not an approved one: each entry stays
provisional until David approves it (D-016).

## D-028 — Project pages may offer downloadable resources

2026-12-23 · decided by David

- Project detail pages may offer downloadable supplementary resources where
  they give the reader something of real value.
- The first is the Musician Genealogy Project's one-page overview, offered as
  "Project overview (PDF)" beside the project's other resource links near the
  top of its detail page.
- PDFs are hosted by Pivot Rule itself.
- The MGP document keeps its own visual identity, subject to factual and
  editorial review before publication.
- Downloadable resources are optional. Other projects do not need equivalent
  documents.
- Download links do not appear on homepage cards.
- The implementation is to be a small optional field in the content schema, not
  a template exception for one project.

Not yet done, by decision: the PDF is not in this repository, the document has
not been modified, and the schema field does not exist. These are handled with
project imagery after editorial review.

## D-029 — Editorial rulings for the project drafts

2026-12-23 · decided by David

Before the five project pages were drafted, David settled the questions the
source material raised. They are now part of `docs/EDITORIAL_BRIEF.md`.

- **Ownership.** All five projects are his own, conceived and built from
  nothing. Pages show that through substance and do not suggest he inherited a
  product or built to another's specification. Creating a product is distinct
  from typing every line of it; AI-assisted implementation does not reduce
  ownership of the problem, the conception, the architecture or the decisions.
- **AI involvement.** Candid, without a disclaimer on every page. The House
  Rules and Pivot Rule pages explain the method; other pages mention it where it
  bears on their story.
- **Incidents.** The portfolio is not an incident register. A security incident
  in one project is left out entirely, and where two accounts of an incident
  disagree on its timing, the page tells the lesson and not the timing.
- **Status.** Pre-release software is described as pre-release, with no implied
  production release or outside adoption.
- **Links.** Private repositories are not linked; public sites are.
- **People.** Musicians and teaching relationships already on a project's
  public site may be named and illustrated.
- **Pivot Rule's own page** is written for the launched site, with every claim
  that depends on the launch flagged for verification before publication.

## D-030 — Project pages lead with the product, not with postmortems

2026-12-26 · decided by David

The first drafts of the five project pages were reviewed independently. They
were factually sound but leaned too far toward engineering postmortems: several
pages were mostly a sequence of bugs and their fixes.

The revision rebalances each page toward original conception, motivation,
design decisions and actual functionality. An especially instructive anecdote
stays; the others are cut and remain available as material for David's own
articles. The principle is added to `docs/EDITORIAL_BRIEF.md` under "Balance".

Rulings made with the revision:

- The Pivot Rule page names its collaborators: ChatGPT for product, design and
  editorial work and independent review, and Claude Code for implementation.
  David keeps architectural authority and the final decision.
- The Musician Genealogy Project page states David's connection to the
  subject: he plays oboe in several New York City ensembles.
- The Cuando page separates activity records, which stay on the device unless
  the user exports or backs them up, from diagnostic crash reporting. It makes
  no absolute claim that nothing leaves the device.
- Shipnotes has not been used for an actual app release, confirmed by David on
  2026-12-26.
- The site is described as having no application server, not as running no
  code: it uses a little client-side JavaScript. The masthead and favicon are
  generated from the mark's definition, while the social sharing image is
  captured from it separately, so the three share a source but the image can
  fall out of date.

All five entries remain provisional.

## D-031 — Project imagery waits until after launch

2026-12-27 · decided by David

The site launches with text-only project cards and project pages. Screenshots,
diagrams and other project imagery are added afterwards.

Until then no placeholder imagery is introduced, and the layouts are not
redesigned to compensate for its absence. The optional `image` field in the
project schema stays as it is, unused. The homepage and project pages were
reviewed in their text-only state on 2026-12-27 at desktop and mobile widths.

## D-032 — Editorial approval of the launch content

2026-12-27 · decided by David

David approved the text of the homepage introduction, the About page and all
five project pages: Musician Genealogy Project, Cuando, Shipnotes, AI
Development House Rules and Pivot Rule. The pages went through agent drafts
(D-027, D-029), an independent review and rebalancing (D-030), a from-scratch
rewrite of Shipnotes, and David's own revisions, which are the final text.

The `provisional` flag is removed from each approved page. One correction was
made to approved prose with David's agreement, a typo on the Pivot Rule page.

The contact section's copy is approved as built, with a serial comma added to
its introduction: "Questions, corrections, and conversation are all welcome."

## D-033 — The contact form is connected; clarification to D-009

2026-12-27 · decided by David

The contact form posts to Formspree form `mwlbadbk`, in David's existing
account. The form ID is a public identifier and is in `src/site.config.ts`.

D-009 said the form would be "restricted to `pivotrule.com`" as though the
restriction were a property of the form. It is not. Formspree's domain
restriction is set on a **project**, and applies to every form in it. David
therefore created a separate Pivot Rule project to hold this form, so that its
restriction can name pivotrule.com without affecting his personal site's form,
which stays as it is. D-009 otherwise stands.

Consequences:

- A message sent from any other address, including Railway's generated one, is
  treated as spam. The form is tested only on the production domain.
- The restriction works from the referring origin. The site's
  `Referrer-Policy: strict-origin-when-cross-origin` sends the origin on
  cross-origin requests, which is what Formspree's documentation requires; a
  policy of `no-referrer` or `same-origin` would cause every message to be
  marked as spam (help.formspree.io, restrict-to-domain, checked 2026-12-22).
  No page overrides the header.

What the repository can and cannot show: the form exists and answers
cross-origin requests from `https://pivotrule.com` (checked 2026-12-27 without
submitting anything). Which project it belongs to, and where it delivers, are
visible only in the Formspree dashboard.

## D-034 — Editorial approval and deployment verification are separate

2026-12-27 · decided by David

The Pivot Rule project page says things that are true only once the site is
deployed: that it is live at pivotrule.com, that pushing `main` publishes
nothing, that CI runs on both branches. Its `provisional` flag blocked the
deployment that would make them true.

The flag means that text is not editorially approved (D-016). It was never a
record of whether a page's statements had been verified in production. David
has approved the text, so the flag comes off, and the publication gate is left
exactly as it was: no bypass, no exception for one page.

The deployment-dependent statements are verified separately, in this order:

1. The site is deployed to Railway's generated address, which is treated as
   public although nothing links to it.
2. Every such statement is checked there (`docs/LAUNCH.md`).
3. Only then is the custom domain attached. That is the moment of publication,
   and the moment "Live at pivotrule.com" becomes true.

If a statement fails its check, the configuration or, with David's approval,
the text is corrected before the domain is attached.

## D-035 — Deferred until after launch

2026-12-27 · decided by David

These are not part of the launch and are not to be started before it:

- Project imagery (already D-031).
- The Musician Genealogy Project overview PDF and the schema field for
  downloadable resources (D-028).
- The first article.
- Mathematical typesetting and syntax highlighting (D-024), until an article
  needs them.
- The local draft desk (D-010). It was "last, and only if it stays small"; it is
  now explicitly after launch. Ordinary Markdown preview is enough to write.

## D-036 — Projects may show their own logo, starting with MGP

2026-12-28 · decided by David

D-031 deferred project imagery until after launch. The site is live, and this
is the first addition. It is a logo, not a screenshot or diagram; those remain
to come.

- A project may have a logo of its own: an optional `logo` field in the project
  schema with a `light` variant and an optional `dark` one. No other project
  gets a placeholder, and no space is reserved on cards without one.
- The Musician Genealogy Project uses its existing acronym logo, the M, a
  treble clef standing for the G, and the P on a staff, without the full-name
  lockup.
- On a card the logo is 48 pixels tall at the top right, floated so that the
  title and summary wrap around it. Titles and summaries therefore start at the
  same height on every card, with or without a logo, and the two-column grid is
  unchanged. On the project page it is 104 pixels tall beside the header text,
  and 72 pixels tall above it on narrow screens.
- The variant shown follows the system setting unless the reader has chosen a
  theme with the footer control. Both variants are in the page and the
  stylesheet shows one, because a `<picture>` element with a media query would
  ignore the manual choice.
- The logo has empty alternative text. It always sits beside the project's
  title, so naming the project again would only repeat it.
- The files are copied from the MGP project's brand assets and kept byte for
  byte, including the C2PA content-credentials metadata embedded in each, which
  records that the artwork was produced with Claude. David chose to keep that
  provenance attached. The published files were compared with the sources by
  checksum on 2026-12-28 and are identical; `.gitattributes` exempts them from
  line-ending conversion so they stay that way.
- The files live in this repository. The site has no runtime dependency on the
  MGP website or repository.

## D-037 — Optional aggregate analytics through Cloudflare Web Analytics

Supersedes: D-018 in part. Qualifies: D-020.

2027-01-01 · decided by David

### What is permitted and what is not

Pivot Rule may measure readership and page performance in aggregate: how many
times pages are viewed, where visits are referred from, which countries,
browsers and device types they come from, and how quickly pages load.

The following are prohibited, whatever the provider: tracking individual
visitors, persistent visitor identifiers, cookies used for analytics,
fingerprinting, advertising trackers, individual browsing histories and
session recordings.

The line between the two is this. Each page view produces one anonymous
measurement about a page: its path, its referrer, its timings. Those
measurements are counted and averaged for reporting. That is permitted. What
is prohibited is anything that would tie measurements to a person: recognizing
the same visitor on a later visit, joining one visitor's page views into a
history, or telling one visitor from another. A measurement describes a page
load. It must never describe a reader.

### Provider

Cloudflare Web Analytics is the first provider, using its manual JavaScript
beacon, because the site is not proxied through Cloudflare. As its
documentation stood on 2027-01-01, and on Cloudflare's own statements, which
have not been verified independently:

- The beacon "does not store any data in the browser or access any storage
  data, such as cookies, localStorage, sessionStorage, IP address, or
  IndexedDB".
- Cloudflare says it does not fingerprint individuals by IP address, User
  Agent string or other data, and that the IP address is discarded at its
  nearest data center and not stored.
- A visit is counted when a page view's referrer has a different hostname
  from the site's. No visitor is identified to count it, and no count of
  unique visitors is documented.
- The only identifier the beacon sends is an ID for a single page load,
  generated in the page and not kept.
- It reports the path, the referrer, performance timings and Core Web Vitals,
  the last with CSS selectors for the page elements measured.

This is enough to satisfy the principles above. It is not a claim that
readers are anonymous to Cloudflare, whose servers necessarily receive each
request, and it is not a claim of compliance with any law. The site makes
neither claim. The option Cloudflare documents for excluding visitors in the
EU applies to sites proxied through Cloudflare; with the manual beacon every
visitor's page view is reported.

If Cloudflare's practice stops matching these statements, analytics are turned
off, which takes one variable.

### The exception to D-018

D-018 stands, with one narrow exception. It allowed scripts only from the site
itself and connections only to Formspree. When analytics are on, and only
then, the policy also allows:

- `https://static.cloudflareinsights.com` in `script-src`, for the beacon.
- `https://cloudflareinsights.com` in `connect-src`, for its reports.

These are the two origins Cloudflare's documentation names. Nothing else in the
policy changes, and the rule against inline script and style is untouched: the
beacon is an external script tag.

The trade-off is accepted knowingly. The beacon is code that Cloudflare hosts
and can change, running in the site's pages with the same access to them as
the site's own scripts. Subresource Integrity would normally limit that risk
by pinning the exact file, and it is not available: Cloudflare states that for
the manual installation "there is no current way to safely apply an
`integrity` attribute because we do not support version-pinning our beacon
script". The site therefore trusts Cloudflare, and the security of Cloudflare's
delivery of that file, for as long as analytics are on. What limits the
exposure: the pages hold no accounts, sessions or secrets; the policy still
confines what any script can load and where it can send; and the only data a
visitor enters is the contact form. Copying the script into the repository
would restore pinning but would run an unsupported, ageing copy against an
endpoint Cloudflare says accepts only its own beacon, so it was not chosen.

The exception covers this one script from this one origin. It is not a
precedent for other third-party scripts, and the output check fails on any
other script from another site.

### The qualification of D-020

D-020 chose self-hosted typefaces partly so that "no visitor's request goes to
a third party". That remains true of the typefaces and of every build without
analytics. With analytics on, each page view makes two requests to Cloudflare:
one for the script and one to report. D-020's choice and its reasoning are
unchanged; its sentence can no longer be read as a statement about the whole
site.

### Optional, and off by default

The repository is public. A clone must not report to David's Cloudflare
account and must not show a statement about analytics it does not have. So:

- The site token is read from the environment variable
  `CLOUDFLARE_ANALYTICS_TOKEN` when the site is built. Absent or empty means no
  analytics. The token is not in the repository. It is a public identifier,
  printed in every page that carries the beacon, not a secret.
- It is honored only by the publishing build. The development server, the
  fixtures preview and the review build run in other modes and ignore it. The
  review build gained a mode of its own for this (`astro build --mode review`);
  with no token its output is identical, file for file, to the publishing
  build's (checked 2027-01-01).
- `public/_headers` never names Cloudflare. A build hook adds the two origins
  to the copy in `dist/` when, and only when, the pages it has just written
  carry the beacon.
- The About page states the use of analytics when, and only when, the beacon
  is present. The wording is David's: "This site uses Cloudflare Web Analytics
  to measure readership and page performance in aggregate. The analytics script
  uses no cookies or persistent visitor identifiers." The second sentence is
  about the analytics script on purpose: the site's own theme control keeps the
  reader's light or dark choice in the browser's local storage.
- The output check fails the build unless these agree: the beacon on every page
  exactly once or on none, the two origins in the policy exactly when the
  beacon is present, the statement on About likewise, no other script from
  another site, and no beacon in a review build.

The Pivot Rule project page said that the theme control and the contact form
were all the JavaScript the site runs. David replaced that sentence with: "A
little JavaScript runs in your browser for theme selection and the contact
form. The site also supports optional, cookieless readership analytics."

### Enabling it in production

David creates the site in Cloudflare Web Analytics for the hostname
`pivotrule.com`, sets `CLOUDFLARE_ANALYTICS_TOKEN` in the Railway service's
variables and deploys. Removing the variable and deploying turns it off. The
steps, and how to check the result in the browser and in Cloudflare's
dashboard, are in the readme under "Readership analytics". No change to DNS,
to the `deploy` branch or to CI is involved, and no credential is stored
anywhere.

### Not yet observed

Checked locally on 2027-01-01 with a made-up token and Cloudflare's hosts
unreachable, so that nothing was sent: the beacon, the policy and the statement
appear together and are absent together. Still to be observed in production:
that Railway passes the variable to the build of a static Website, that
Cloudflare's dashboard snippet matches the tag in `src/layouts/Base.astro`,
and that Cloudflare accepts reports from the site under its
`Referrer-Policy: strict-origin-when-cross-origin`, since Cloudflare validates
the hostname and requires the `Referer` header.

## D-038 — Cuando shows its app icon

2027-01-02 · decided by David

Cuando's project entry uses the app's existing launcher icon as its logo,
through the optional field from D-036. No schema or template change was needed.

- The file is `cuando-icon-purple-v2.png`, copied unchanged from the Cuando
  project's icon assets and compared with the source by checksum. It is 1024
  pixels square and 35 KB, small enough to serve as it is.
- One file serves both themes. The icon is a rounded purple tile with
  transparent corners and carries its own ground, so it reads the same on the
  light and dark palettes and needs no second variant.
- Placement and size follow the MGP logo: 48 pixels on cards, 104 pixels on the
  project page, 72 pixels above the title on narrow screens.
