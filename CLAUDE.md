<!-- Agent rules vendored from github.com/coranglais/house-rules @ v2.1 (a301d16), 2026-12-22 -->

@docs/house-rules/CLAUDE_FRAGMENT.md

# Pivot Rule

Requirements are in `docs/PRODUCT_BRIEF.md`. How project descriptions and site
copy are written is in `docs/EDITORIAL_BRIEF.md`. Decisions are in
`docs/DECISIONS.md`, which is append-only: a reversal is a new entry that begins
"Supersedes: D-0nn".

## Commands

- `npm run build:review` must pass before any commit that touches code or
  content: analyzer with nothing reported, build, and the output check.
- `npm run build` is the publishing build and also fails on provisional text.
  Do not make it pass by removing `provisional: true` from text David has not
  approved as final.
- Set `ASTRO_TELEMETRY_DISABLED=1` when running Astro commands.
- No inline script or style in any page (D-018). The output check enforces it.

## Publication

- Production deploys from the `deploy` branch only (HR-004,
  irreversible-explicit-act). Never push to any branch.
- Never change Railway, DNS, Formspree or GitHub settings. Say what David
  should do instead.
- Run `git config core.hooksPath` before the first commit in a clone. If it does
  not print `.githooks`, say so: the commit subject check is not active.

## Private editorial material

Unpublished drafts and editorial notes live in a separate private repository,
`private-personal-brand`. This repository is public.

- Do not open, search, quote, summarize or copy anything in the private
  repository. Nothing from it enters this repository, its history, its commit
  messages or its build output.
- Work on the local draft preview does not change this. Build and test the
  preview against fixture files that you create in a temporary directory outside
  both repositories. Only David points the preview at his real drafts.
- If a task appears to need private content, stop and ask.

## Content

- Do not write article prose. David writes his own articles.
- No em dashes in professional-facing website prose. The restriction does not
  apply to engineering documentation, commit messages or David's own articles.
- Do not describe David as a mathematician. Describe his software development
  experience and his background in mathematical optimization and Operations
  Research.
- The vendored files in `docs/house-rules/` are copied verbatim and are not
  edited here.
- Never invent project facts, metrics, status or rationale. Project content
  comes from the repository dossiers David supplies.
