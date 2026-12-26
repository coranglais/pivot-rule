# Pivot Rule: Editorial Brief

**Approved by David de la Nuez, 2026-12-23; balance section added 2026-12-26.**
Recorded as D-027, D-029 and D-030 in `docs/DECISIONS.md`.

## Scope

This brief governs project descriptions and professional-facing website copy:
the homepage, About, project cards and project detail pages.

It does not govern David's own articles. He writes those himself, and his
authorial choices stand there.

## Editorial principles

- Write in the first person, conversationally but precisely.
- Address technically curious readers, including experienced engineers.
- Favor an understated, thoughtful voice, with humor where it arises naturally.
- Demonstrate competence through concrete examples rather than assertions of
  competence.
- Explain why each project needed to exist.
- Emphasize interesting engineering problems, decisions, tradeoffs and lessons.
- Treat technologies as supporting evidence, not the narrative itself.
- Be candid about AI involvement and the respective contributions of David and
  his coding agents where relevant.
- Distinguish deployed, released, experimental and unfinished software
  accurately.
- Acknowledge material limitations without reproducing internal defect
  inventories.
- Let personality emerge from the subject matter.
- Use only as much prose as the project warrants.
- Do not use em dashes in professional-facing website copy.

## Avoid

- Generic AI-generated promotional language.
- Self-congratulatory adjectives and unsupported claims.
- Résumé entries disguised as narratives.
- Exhaustive technology inventories or architecture documentation.
- Repetitive accounts of AI-assisted development.
- Sanitized success stories.
- Job-search positioning or calls to prospective employers.
- Forced narrative uniformity across projects.

## Balance

A project page is about the product first: why David conceived it, what moved
him to build it, the design decisions he made, and what it actually does.

- Keep an engineering anecdote when it is especially instructive. One told well
  is usually enough.
- Do not let a page become a series of postmortems or an inventory of defects.
  Stories that do not fit are possible material for David's own articles.
- Prefer the general point to incidental specifics such as exact timeout
  values.
- State what is missing briefly. A closing list of everything unbuilt is a
  defect inventory by another name.

## Ownership

All five projects are things David conceived and developed from the ground up.
Each page makes that apparent through its origin story, product decisions,
architecture and engineering narrative.

- Do not imply that he inherited an existing product or implemented someone
  else's specification.
- Distinguish original product creation from personally handwriting every line
  of code. AI-assisted implementation does not diminish ownership of the
  problem, the conception, the architecture or the technical decisions.
- Show this through the substance of each project. Do not repeat a stock phrase
  such as "zero-to-one" from page to page.

## AI involvement

Be candid about AI involvement without diminishing David's engineering
contribution. He retains architectural authority, makes the technical
decisions, investigates problems, directs implementation and reviews the
resulting work.

- Do not append an AI disclaimer to every project.
- The House Rules and Pivot Rule pages are the natural places to explain his
  AI-assisted development method in depth.
- Elsewhere, discuss AI involvement where it is relevant to that project's
  particular engineering story.

## Status and incidents

- Describe pre-release software as pre-release. Do not imply a production
  release or outside adoption that the evidence does not show.
- The portfolio is not an internal incident register. Security incidents and
  defect inventories stay out of it. An engineering lesson can be told without
  the incident's forensic detail.
- Private repositories are not linked. A project with a public website links to
  that.
- People and relationships already documented on a project's public site may
  be named.

## What a project page should communicate

In general, and not as a fixed outline:

- What the project is.
- Why it exists.
- What makes its engineering interesting.
- What exists today and, where appropriate, what was learned.

Pages do not need identical section headings, lengths or narrative structures.

## Facts

- Project content is written from the reviewed project dossiers and, for Pivot
  Rule itself, from this repository. Nothing about a project is invented:
  no metrics, adoption, performance, architecture, release status or rationale.
- If a material fact is missing or ambiguous, it is flagged for David's review
  and left out. It is not guessed.
- Sensitive implementation details and private information do not become
  publishable merely because they appear in a dossier.
- Site copy describes David as a software developer with a background in
  mathematical optimization and operations research. It does not call him a
  mathematician (D-015).

## Approval

A draft is not approved because it was written. Each project entry keeps
`provisional: true` in its frontmatter until David approves that entry, and the
publishing build refuses provisional text (D-016).
