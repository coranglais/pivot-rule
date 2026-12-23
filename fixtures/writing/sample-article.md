---
title: A sample article for checking the template
description: Placeholder text that exercises the article layout. It is a fixture, not an article, and is never published.
published: 2026-12-01
updated: 2026-12-15
projects: [pivot-rule]
---

This is a fixture. It exists so the article template can be reviewed with realistic structure before any real article is published, and it appears only when the site runs in fixtures mode.

The reference for long-form pages is a well-typeset book. One serif carries the text. The measure is held to about sixty-eight characters, the leading is generous, and nothing in the margins competes with the paragraph being read.

## A second-level heading

A paragraph can carry *emphasis*, **strong emphasis**, a [link to the projects](/projects/), and a short piece of `inline code`. Lists are available when the content is a list:

- A first item.
- A second item, long enough to wrap onto another line so the hanging indent and the spacing between lines can be checked at narrow widths.
- A third item.

### A third-level heading

> A quotation is set off by a rule and a quieter color. It is for quoting someone, not for decoration.

Code is set in the system monospace face and scrolls sideways when a line is too long:

```python
def ratio_test(column, rhs):
    """Return the index of the leaving row, or None if unbounded."""
    ratios = [(b / a, i) for i, (a, b) in enumerate(zip(column, rhs)) if a > 1e-9]
    return min(ratios)[1] if ratios else None
```

Tables are plain:

| Step | Entering | Leaving | Objective |
|---|---|---|---|
| 1 | x2 | s1 | 12 |
| 2 | x1 | s3 | 17 |

A final paragraph closes the fixture.
