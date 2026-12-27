---
title: AI Development House Rules
summary: Working agreements for building software alone with AI coding agents, covering how rules are enforced, who decides, and how knowledge survives between sessions.
order: 4
status: Public and versioned, in use on my own projects
links:
  - label: Repository
    href: https://github.com/coranglais/house-rules
provisional: true
---

I build software with AI coding agents, and I work alone. I decide the architecture, make the technical decisions, investigate the problems, direct the implementation and review what comes back. What I don't have is a team.  I work on several machines, in scattered sessions, directing agents that hold context I can't see and that sometimes report state they aren't actually reading.

House Rules grew out of good habits I developed along the way, becoming a short set of working agreements with which I start each project. Starting a new project without House Rules feels like walking out the front door in pyjamas. I could do it, but something would feel off. It is not a theory of AI-assisted development. Each rule is there because its absence cost me something, and they are still changing.

## Enforcement

A rule that depends on my remembering it works until the day I'm tired or distracted. "Be careful what you deploy" is that kind of rule. Configuring the host to build only from a dedicated `deploy` branch is a different kind: an unfinished commit on `main` cannot ship, whether or not anyone is paying attention.

So every rule records how it is enforced. A structural rule is configured once, after which the mistake is prevented from occurring at all. An agent rule is an instruction in the agent's context, followed insofar as the agent reads it. A human rule depends on my attention every time. Wherever it is practical, I try to move a rule away from my own vigilance and into tooling.

## Authority

Several rules put a decision of mine between an agent and anything that is hard to undo. Work that involves judgment runs in two phases: a read-only reconnaissance that reports its findings, then implementation after I have read the report and approved. Agents commit freely and never push; the push is my review gate. Agents don't change remote or external state at all.

In a single session, an agent told me three times how many commits I was ahead of the remote, and was wrong three times, each time from stale context. The rule that came out of it is simple: when something can be readily verified, check it directly rather than relying on the agent's recollection.

The [Pivot Rule project page](/projects/pivot-rule/) shows these rules applied to a small product.

## Continuity

I work on several projects, often from different machines, and sometimes return to a project after weeks or months away. I need to be able to pick up where I left off without reconstructing what was discussed in previous AI sessions. The same is true of any coding agent I bring into the project.

House Rules includes a structured backlog format that I use across several projects, including [Cuando](/projects/cuando/), the [Musician Genealogy Project](/projects/musician-genealogy/) and [Shipnotes](/projects/shipnotes/). Three characteristics of the format are particularly useful.

Items are stable. Each has a permanent identifier, and a resolved item is kept, with its history, instead of deleted. A reference made months ago still points at the same thing, and a question already settled does not have to be worked out again.

Items are checkable. Each states what would prove it done, which is a prerequisite for delegating it to an agent, and records when its claims were last checked against the code. An item copied from an old document otherwise looks as current as a live one.

Items accumulate understanding. What investigation found and what was decided are added with their dates, and nothing is rewritten. A decision records the alternative that lost and why. Where a fix taught something larger than the bug, the closed item states the general hazard so it can be recognized elsewhere.

## The repository

It holds four documents, public under CC BY 4.0: the canonical ruleset, a version written for an agent's instructions, a commentary giving the incident behind each rule, and the backlog template.
