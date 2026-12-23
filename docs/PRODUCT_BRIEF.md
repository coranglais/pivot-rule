# Pivot Rule: Product Brief

**Revision 1 | December 22, 2026**

*Public edition, prepared 2026-12-22. Markdown formatting was restored and references to private circumstances were removed before this brief entered the public repository. See D-003 in `docs/DECISIONS.md`.*

*Reconciled with `docs/DECISIONS.md` on 2026-12-22: article URLs (D-008), light and dark appearance (D-011), the scope of the em-dash rule and how David is described (D-015), and the list of remaining verification items. Where the two documents differ, the decision log is the later word.*

This brief supersedes conflicting decisions in the December 18, 2026 Revision 2 project handoff. The handoff is a private working document and is not part of this repository. The professional positioning and editorial principles it established are restated here.

## 1. Purpose

Pivot Rule (pivotrule.com) is David de la Nuez's personal technical portfolio and developer blog. The name derives from mathematical optimization and his doctoral research on the simplex method.

The site is intended to have enduring value.

Its objectives are to:

- Present substantive evidence of software engineering, mathematical expertise and technical judgment.
- Provide a permanent home for selected software projects and technical writing.
- Make projects discoverable to technical colleagues, prospective employers, users and contributors.
- Facilitate writing without imposing a publishing schedule.

The site is not an online CV, commercial landing page, personal branding funnel or audience-growth operation.

## 2. Professional and editorial identity

Present David as an experienced software developer and mathematical problem solver whose principal commercial application domain has been municipal finance.

Do not frame him as a newcomer to software engineering, and do not describe him as a mathematician. Describe his software development experience and his background in mathematical optimization and Operations Research.

Convey intellectual curiosity, engineering judgment, breadth and personality through actual work and specific examples. Avoid generic branding language, inflated claims and unnecessary technology inventories.

David writes his own articles. AI may assist with research, organization, factual verification and editorial review, but should not generate article prose by default.

Do not use em dashes in professional-facing website prose. The restriction does not apply to engineering documentation, commit messages or David's own articles, where his authorial choices are preserved.

Guiding principles:

- The content is the asset; the website is the delivery mechanism.
- The blog is the exhaust from doing real work.
- Take the work seriously without taking yourself too seriously.

## 3. Information architecture

Public routes:

| Route | Purpose |
|---|---|
| `/` | Introduction, selected projects, recent writing when available |
| `/projects/` | Complete curated project index |
| `/projects/[slug]/` | Individual project detail pages |
| `/writing/` | Chronological index of published articles |
| `/writing/[slug]/` | Individual articles |
| `/about/` | Professional background, personal interests and contact |

The masthead links to Home. Primary navigation is Projects, Writing and About.

Hide Writing navigation and empty writing sections until at least one article is published. An article is not required for launch.

Use stable, human-readable article slugs without dates in the URL. Every published article must display its publication date. Support an optional displayed last-updated date for substantive revisions. Both dates are maintained explicitly in frontmatter, not derived from Git history.

## 4. Homepage

The homepage should include:

- Pivot Rule wordmark and mathematical mark.
- Concise introduction identifying David by full name and establishing his technical background.
- Grid of selected project tombstones.
- Recent articles when available.
- Unobtrusive professional and contact links.

Avoid oversized hero sections, animated introductions, skill bars, career timelines and generic recruitment-oriented calls to action.

No portrait on the homepage. A photograph may be added to About if desired.

## 5. Portfolio

Initial project collection:

1. Musician Genealogy Project
2. Cuando
3. Shipnotes
4. AI Development House Rules
5. Pivot Rule

Use a two-column grid on desktop and a single column on smaller screens. With five entries, the final tombstone occupies one ordinary grid position.

Each tombstone should contain:

- Project name.
- Concise description of what it does and why it exists.
- Modest technical context where useful.
- Authentic logo, screenshot or other visual artifact where appropriate.
- Link to its dedicated project page.

Do not manufacture imagery merely to fill a uniform image slot.

Project detail pages share a consistent opening structure but permit flexible Markdown narratives. Relevant content includes purpose, status, technologies, screenshots, architecture, engineering decisions, constraints, tradeoffs, limitations and external links.

Repository dossiers provide the factual basis for the four existing projects. Prepare Pivot Rule's own dossier after implementation.

Never invent metrics, adoption, performance, architecture, release status or engineering rationale. Distinguish current functionality from planned functionality.

Professional case studies may be added later, subject to confidentiality and intellectual property considerations.

## 6. Visual direction

The primary visual reference is Vernon's homepage at https://vernonsteward.com/, represented by the supplied December 22 screenshot.

Borrow its restraint, typography, warm background, spacing, restrained accent color and orderly presentation. Do not reproduce its branding or commercial structure.

For long-form reading, the governing reference is a well-typeset book rather than a contemporary online magazine.

Typography, spacing, hierarchy and imagery should serve comprehension. Decorative elements must earn their place.

Design characteristics:

- Warm neutral background and dark, legible text.
- Restrained accent color.
- Well-chosen serif and sans-serif typography.
- Comfortable reading measure, approximately 65–75 characters for articles.
- Subtle borders and horizontal rules where useful.
- Wider canvas for the project grid than for article bodies.
- Responsive layouts, accessible contrast and keyboard navigation.
- Light and dark appearance, following system preference by default, with a simple manual override.

Avoid gradients, glass effects, heavy shadows, gratuitous animation, floating technology logos, decorative pull quotes and other distractions associated with generic AI-generated websites.

Exact fonts, colors and spacing are to be refined against the rendered prototype.

## 7. Mathematical identity

Retain a simple monochrome SVG mark alongside the Pivot Rule wordmark.

The mark should abstract a feasible region with a directed pivot from one vertex to an adjacent vertex. Use an arrow to communicate direction rather than highlighting a two-edge path.

The mark should be mathematically meaningful, legible at small sizes and suitable for a favicon.

Exact geometry remains subject to visual review. No elaborate branding exercise is required.

## 8. Writing and editorial workflow

The existing private GitHub repository `private-personal-brand` remains the home of:

- The original post ideas file.
- Unpublished article drafts.
- Private editorial notes.
- Other nonpublic editorial source material.

Preserve the existing organization where practical. Do not create another repository solely for drafts.

Use ordinary Markdown and the normal text editor.

Published articles move into Pivot Rule's public content collection only after editorial approval.

A local writing desk or draft index rendering unpublished articles in the actual Astro template is desirable if it can be implemented simply and safely.

Local preview may optionally read from the existing private repository. It must not create a production dependency on that repository.

If integrated preview requires disproportionate engineering, defer it. Ordinary Markdown preview remains sufficient to begin writing.

The production build must not require access to private drafts or editorial materials. Never copy these materials into the public repository, its Git history or public deployment artifacts.

Preserve the original backlog. Do not generate article prose during migration.

## 9. Technical architecture

| Component | Decision |
|---|---|
| Framework | Astro |
| Content | Markdown and Astro Content Collections |
| Repository | Public GitHub repository |
| Hosting | Railway Websites, subject to verification |
| Domain | pivotrule.com |
| Deployment | Git-connected static deployment from `deploy` |
| Runtime | Static HTML, CSS and assets |
| Database | None |
| Backend | None |
| CMS | None |
| Contact | Formspree using David's existing account |

Use client-side JavaScript only where it provides meaningful functionality.

The production site is regenerated from its source content at build time. No database queries or server-side application logic are required when readers visit.

Use a small reusable component and template structure. Avoid unnecessary dependencies or a bespoke framework.

CC must verify the current Railway Websites offering, static hosting configuration, plan terms, custom domain support, HTTPS, build behavior and deployment branch controls.

Confirm Formspree configuration and account availability before connecting the form. The intended solution uses the existing account rather than introducing another service.

If the proposed hosting or contact arrangement is incompatible with these requirements, report the issue before implementing an alternative.

## 10. Repository and licensing

Pivot Rule's implementation is publicly available under the MIT license.

David's original writing, project descriptions and branding remain copyrighted, with all rights reserved.

Third-party materials retain their applicable licenses.

Document the licensing boundary clearly in the repository and applicable license files. The MIT grant must not inadvertently extend to excluded editorial content or branding.

The public repository is itself portfolio evidence. Maintain a purposeful, readable engineering history.

## 11. House Rules

The canonical AI Development House Rules in `RULES.md` govern implementation. Include the versioned agent fragment in `CLAUDE.md`.

Apply relevant rules, including:

- HR-001 (secrets-gitignored): exclude secrets before the first relevant commit.
- HR-004 (irreversible-explicit-act): production builds exclusively from `deploy`, never `main`.
- HR-005 (recon-before-doing): read-only recon followed by explicit implementation approval.
- HR-006 (recon-may-stop): explicit stop conditions.
- HR-007 (verify-against-tree): evidence for technical claims.
- HR-008 (stale-state-reports): verify readily observable state directly.
- HR-009 (human-pushes): agents commit; David pushes.
- HR-010 (human-clicks): David performs remote and external configuration changes.
- HR-011 (branch-before-commit): verify the current branch.
- HR-012 (atomic-commits), HR-013 (conventional-commits) and HR-014 (commit-bodies-why): purposeful commit history.
- HR-015 (docs-canonical-in-repo): durable canonical repository documentation.
- HR-016 (checked-fact-dated): record verification dates.
- HR-017 (decisions-logged): retain decisions, reasoning and explicit supersession.
- HR-018 (env-findings-in-repo): document non-obvious environment findings.
- HR-019 (analyzer-clean) and HR-020 (gates-fail-closed): appropriate static analysis and build gates.
- HR-022 (read-owned-values): avoid duplicated sources of truth.

Apply the full canonical rules where relevant rather than relying on this summary.

Database migration rules are not applicable to the proposed static architecture.

## 12. Launch acceptance criteria

The launch is complete when:

- Home, Projects, About and five substantive project detail pages are finished.
- Project content and external links have been verified.
- The site has a coherent, restrained visual identity and mathematical mark.
- Representative desktop and mobile layouts have been reviewed.
- Keyboard navigation, contrast and basic accessibility checks pass.
- Article templates and publishing infrastructure work.
- Published articles display dates.
- Empty public writing navigation and sections are omitted.
- Private drafts and editorial notes are absent from the public repository and production output.
- Production routes, assets, metadata, sitemap and RSS contain no unpublished material.
- Appropriate page titles, descriptions and social sharing metadata are present.
- The contact form works, subject to proprietor configuration and testing.
- The build is reproducible and relevant analysis checks pass.
- Deployment runs exclusively from `deploy`.
- The custom domain and HTTPS work.
- The workflow for adding projects and publishing articles is documented.
- ChatGPT and David have independently reviewed the rendered site and material defects have been corrected.

A published article is welcome but not required.

## 13. Explicit exclusions

Do not delay launch for:

- Extensive professional case studies.
- A backlog of published articles.
- Search or analytics infrastructure.
- Newsletter subscriptions.
- Interactive mathematical demonstrations.
- Custom CMS or browser-based editor.
- Complex draft-preview integration.
- A bespoke design system.
- Personal-domain or Steepest Edge migrations.

Aim for approximately one focused day of foundation implementation. This is a scope heuristic, not a deadline.

## 14. Decision register

| Decision | Reasoning |
|---|---|
| Public website repository | Engineering history has independent portfolio value. |
| MIT code license | Enable permissive reuse of implementation. |
| Copyrighted original content | Preserve editorial intellectual property rights. |
| Private drafts in `private-personal-brand` | Existing canonical editorial home; no extra repository needed. |
| Self-contained production build | Draft privacy is structural rather than dependent on filtering alone. |
| Optional integrated draft preview | Convenience must not dictate repository architecture. |
| Vernon's homepage as visual reference | Concrete example of restrained, readable design. |
| Book-inspired article layouts | Prioritize sustained reading and comprehension. |
| Two-column project grid | Compact, orderly presentation without visual clutter. |
| No homepage portrait | Lead with the person’s work rather than appearance. |
| Directed monochrome pivot mark | Meaningful mathematical identity with minimal visual complexity. |
| Five initial projects | Include Pivot Rule itself as evidence of engineering practice. |
| Formspree | Reuse existing contact infrastructure. |
| Dedicated deployment branch | Deliberate human publication gate. |

### Superseded decisions

The public repository and separate private editorial storage supersede the December 18 handoff's recommendation of an initially private Pivot Rule repository.

The optional external draft-preview arrangement supersedes any requirement to store drafts within the website repository.

The two-column grid, directed pivot mark and Vernon visual reference replace earlier exploratory layout and aesthetic proposals.

Five initial projects supersede the previous four-project launch collection.

### Remaining verification and review

- Railway trigger-branch setting for a Website service, to be confirmed in the dashboard when the service is created (D-006).
- Creation of the Pivot Rule form in Formspree (D-009).
- Implementation of the local draft desk, if it stays small (D-010).
- Final logo geometry, fonts, palette and spacing.
- Repository-verified project content and suitable imagery.

These items must not be silently resolved by changing the approved architecture.
