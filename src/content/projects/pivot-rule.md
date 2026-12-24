---
title: Pivot Rule
summary: The site you are reading. A small static home for my projects and writing, with no database, no backend and no CMS. It is here as an example of how I build a small thing carefully, including the places where the care caught something.
order: 5
provisional: true
status: Live at pivotrule.com
tech: [Astro, Markdown, TypeScript, GitHub Actions, Railway]
links:
  - label: Repository
    href: https://github.com/coranglais/pivot-rule
  - label: Decision log
    href: https://github.com/coranglais/pivot-rule/blob/main/docs/DECISIONS.md
---

Pivot Rule is this website. It is Markdown rendered to static HTML when the site is built, and nothing runs when you visit. I wanted a permanent home for my projects and my writing, and I decided early that the content is the asset and the website is only the delivery mechanism. So the content stays in portable Markdown and the implementation stays small.

That is not much of an engineering story on its face, and I would rather not inflate it. It is listed among the projects because a small product shows working habits plainly. What follows is mostly about those habits.

## The name and the mark

In the simplex method, a pivot rule decides which step to take next: from the current vertex of the feasible region, which adjacent vertex to move to. My doctoral research was on the simplex method, so the name was not a hard choice.

The mark draws the same idea: an irregular four-sided region, and an arrow that starts at one vertex and runs along the longest edge. It exists in the source as a short list of vertices and a few stroke weights. Candidates were compared by changing numbers. I rejected the whole first round because the arrow was too small beside the region, and I judged the final one at masthead and favicon size, not enlarged, since that is where it has to work. The masthead and the favicon are generated from that one description, and the image that link previews show is captured from a page drawn from it, so the three cannot drift apart.

## Who did what

I built the site with AI coding agents, under the working agreements described on the [House Rules](/projects/house-rules/) page. I decided what the site is and is not, made the architectural and technical decisions, investigated the problems, and reviewed the work. The agents wrote the implementation behind the gates those rules describe: nothing changed until I had read their findings and approved a plan, and nothing was pushed, published or configured except by me. A second AI, separate from the one writing code, acted as product and editorial reviewer.

Each decision is recorded with its reasoning in an append-only log in the repository. The rest of this page is drawn from it.

## Where the care caught something

### A gate that did not gate

One of my rules is that a build must fail on analyzer warnings. The analyzer has a setting for exactly that, a minimum failing severity of "warning". Before relying on it, I asked for the gate to be proven with a negative test, a file written to fail: an unused import, an unused variable, unreachable code and a call to a deprecated function. The analyzer printed every finding with the word "warning", counted all of them as hints, and exited successfully.

The build now fails on hints. That is stricter than the rule's wording, and it is the only setting that fails on everything the tool itself calls a warning. Nothing about the first configuration looked wrong. Only the deliberate failure showed it.

### Drafts that cannot leak

The repository is public, because its engineering history is part of the evidence. Unpublished writing is kept in a separate private repository and never enters this one. The content schema has no draft flag: everything in the writing collection is published. Draft privacy therefore does not depend on a filter being correct. The files are simply not present where the site is built.

### Placeholder text that cannot be published

The templates were built before the text existed, so for a while every project page held a stand-in. Each stand-in carried a flag, and the publishing build fails while any flagged page remains. That turned "do not deploy the placeholders" into a property of the build instead of something to remember. This page was one of them until I approved it.

### A strict policy and its price

The site's content security policy allows scripts, styles, fonts and images only from the site itself. The price is no inline script or style anywhere. The two small scripts, for the theme control and the contact form, are plain files that are not type-checked. Code blocks have no syntax highlighting, because the built-in highlighter colors code with inline styles. Plain code suits a page modeled on a book, and highlighting and mathematical typesetting are deferred until an article needs them. The build also inspects its own output and fails on any inline script or style, so a later change cannot quietly break the policy.

## Publishing

Work is committed on `main`, and pushing `main` publishes nothing. The site is published only from a separate branch, by one deliberate command that I run myself:

```
git push origin main:deploy
```

Continuous integration runs on both branches, and on `deploy` it runs the publishing build with every gate above. The host, Railway, serves the result as static files.

## What is here

Project pages, an About page with a contact form, and templates for articles. The Writing section appears by itself when the first article is published and is absent until then. There is no search, no analytics and no newsletter. If the site ever needs more, an article will have asked for it first.
