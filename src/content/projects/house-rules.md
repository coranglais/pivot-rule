---
title: AI Development House Rules
summary: Working agreements for building software alone with AI coding agents. Each rule is classified by how it is enforced, by tooling, by an instruction to the agent or by my own attention.
order: 4
status: Public and versioned, in use on my own projects
links:
  - label: Repository
    href: https://github.com/coranglais/house-rules
provisional: true
---

I build software with AI coding agents, and I work alone. I decide the architecture, make the technical decisions, investigate the problems, direct the implementation and review what comes back. What I don't have is a team. Nobody reviews my pull requests and nobody remembers last Tuesday. I work on several machines, in scattered sessions, directing agents that hold context I can't see and that sometimes report state they aren't actually reading.

House Rules is what I wrote down after about eight months of working that way: a short set of working agreements that I start each project with. It is not a theory of AI-assisted development. The rules are dated and personal, and each one is there because its absence cost me something.

## How a rule is enforced matters more than what it says

Every rule carries a field recording how it is enforced, and the field has three values:

- **Structural.** Configured once, after which the mistake is unavailable.
- **Agent.** An instruction in the agent's context, followed insofar as the agent reads it.
- **Human.** Dependent on my attention, every time.

The deploy rule shows the difference. "Be careful what you deploy" is a human rule, and it works until the day I'm tired. Configuring the host to build only from a dedicated `deploy` branch is a structural one: an unfinished commit on `main` cannot ship, whether or not anyone is paying attention.

Attention is the scarce resource, so the list matters less than the direction rules move in. The rules file says so itself:

> Moving a rule from `human` or `agent` to `structural` is the main way this document improves. A rule that can't be moved is a rule to be honest about.

As of the version tagged in October 2026 there are 23 rules: five structural, six agent and twelve human. More than half still depend on me remembering, which is a fair measure of how far there is to go.

## Two rules and what they cost

**Don't accept an agent's report of state it isn't currently reading.** In a single session, an agent told me three times how many commits I was ahead of the remote, and was wrong three times. Each answer came from stale context instead of from running the command, and each number was plausible. The rule is that anything with cheap ground truth gets checked by running the command. It is classified as human, because the failure is me accepting the summary.

**Values owned elsewhere are read, not copied.** An export feature in one of my apps wrote its schema version into each file as a literal. The schema later moved on and the literal stayed where it was. Nothing disagreed with anything, so there was nothing to detect: a constant that duplicates a value owned elsewhere stays right until the source moves once, and nothing signals when it does. The fix was not to correct the number. It was to read the value from its owner, because correcting a literal leaves you holding a literal. I don't know of a lint that catches this in general, so asking who owns each new constant is the only check I have.

## The gates

The agent rules mostly put a decision of mine between an agent and anything that is hard to undo. Work that involves judgment runs in two phases: a read-only reconnaissance that reports findings and is allowed to stop, then implementation after I have read it and approved. Agents commit freely and never push; the push is my review gate. Agents don't change remote or external state at all. An agent can tell me exactly what to click in a cloud console. It doesn't click.

The [Pivot Rule project page](/projects/pivot-rule/) shows the same rules applied to a small product.

## What is in the repository

Four things, all Markdown, public under CC BY 4.0:

- The canonical ruleset, with a permanent identifier for every rule. It is the source of truth.
- A fragment of the rules written for an agent, to be placed in its instructions.
- An annotated commentary that gives the incident behind each rule.
- A structured backlog template for projects that adopt the rules.

There is no tooling. Adopting the rules means copying files and configuring the structural ones yourself. The repository holds itself to the same rules and keeps a public backlog of where it falls short, including a documented check that one of my own later commits broke.

If you borrow them, take the rules where you can name your own cost. The rest will feel like ceremony, and rules that feel like ceremony get waived exactly when they matter.
