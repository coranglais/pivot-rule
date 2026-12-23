# Pivot Rule: Editorial Brief

**Approved by David de la Nuez, 2026-12-23.** Recorded as D-027 in
`docs/DECISIONS.md`.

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
