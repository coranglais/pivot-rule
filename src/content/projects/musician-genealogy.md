---
title: Musician Genealogy Project
summary: A community-driven web app that maps who studied with whom across generations of musicians, drawn as an interactive lineage tree. It exists because every teaching relationship is worth recording, not only the famous ones.
order: 1
status: Live and public, in active development
tech:
  - FastAPI
  - PostgreSQL
  - React
  - D3
  - Claude API
links:
  - label: musician-genealogy.org
    href: https://www.musician-genealogy.org/
provisional: true
---

Most musicians can tell you who they studied with. Many can tell you who taught their teacher. After that the trail usually goes cold. The Musician Genealogy Project started with that question, "who taught my teacher?", and with two sites that had already done careful work on it, pianist-genealogy.com and oboefiles.com. What I wanted to add was a way to see a lineage instead of looking it up in a table: a tree you can walk, with teachers above and students below.

The project's motto is "Every teacher matters. Every lineage counts." I treat it as a design constraint more than a slogan. A genealogy of musicians drifts easily toward a hall of fame, where the lines worth drawing are the ones that pass through famous players and famous conservatories. Most teaching does not happen there. So the project documents a teaching relationship regardless of who is in it, it is non-commercial, it needs no account to browse, and anyone can contribute. That last commitment is where most of the interesting engineering came from.

## A model for messy history

A lineage looks like a tree on screen, but it is not one. Musicians have several teachers, so the data is a directed graph, and the tree on a musician's page is a view of that graph centered on one person. It grows in both directions, loading further generations only as you expand them. Open Elaine Douvas's page and her students fan out beneath her, with their own students below.

The same two people can also be recorded more than once, because a relationship belongs to a teacher, a student and an institution together. Studying with someone at a conservatory and again at a summer festival are two facts, not one.

Historical records are rarely tidy, and I tried not to pretend otherwise. Dates are stored as text, because what survives is often only a year, or part of one. Musicians can carry alternate names, which covers transliterations and maiden names, and search ignores diacritics so that a name can be found by someone who does not know how to type it.

The project launched with oboe and is built for any instrument. The starting data also includes a few cellists and a piano lineage that runs back to Beethoven.

## Letting people say it in their own words

A structured form is the obvious way to collect lineage data, and the site has one. It is also a good way to lose the contributors I most wanted: people who know exactly who they studied with, and where, and have no interest in learning my schema. So a contributor can instead describe their musical education in plain language, and a language model turns that description into candidate records.

I treat the model's output the way I would treat any input from a stranger. The model is given no database context. The contributor's text is marked as untrusted before it is sent, and the tests include prompt-injection attempts. What comes back is checked against a schema and against the site's reference tables before anything is written. The contributor confirms by email, the records stay invisible to the public while pending, and nothing is published until an editor approves it, record by record.

I tried a smaller, cheaper model for this job first. It expanded names incorrectly and got dates wrong. In a genealogy, a plausible wrong date is worse than a missing one, so the parser uses the more capable model at temperature zero and I accept the cost. I had thought of the model tier as a budget setting. Here it turned out to be a correctness setting.

Depending on someone else's API also meant deciding what happens when it is slow. With the client library's default timeout and retries, a single stuck request could occupy a worker for about half an hour. The call is now limited to thirty seconds and one retry, and a failed parse gives the contributor back their daily allowance, since the failure was not theirs.

## A bug in the review queue

A submission can contain musicians, relationships and other kinds of record, so the review queue refers to each one by a type and an id. The first version of the review screen matched on the id alone, which meant a musician and a relationship that happened to share a number were treated as the same thing. The fix was to stop asking the browser to reassemble the data: the server now resolves each reference and sends a response in which every record states its own type.

## Where it stands

The site is live and anyone can use it. It is also unfinished. It is designed for a desktop browser and has no touch layout yet. Search matches parts of names but does not forgive typos. Institutions appear within lineages but do not have pages of their own. It runs as a single container, with the API serving the built front end, which is as much infrastructure as it currently needs.
