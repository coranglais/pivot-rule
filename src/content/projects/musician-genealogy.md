---
title: Musician Genealogy Project
summary: A community-built map of who studied with whom among musicians, drawn as a lineage tree you can walk. Every teaching relationship is worth recording, not only the famous ones.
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
logo:
  light: ../../assets/projects/mgp-logo-light.svg
  dark: ../../assets/projects/mgp-logo-dark.svg
---

I am a multi-instrumentalist whose primary instrument is the oboe.  I rehearse and perform regularly in the New York City community ensemble circuit. Oboists have a reputation for being a persnickety bunch with a particular interest in pedagogical lineage: the urge to ask an oboist one hasn't met before "Who was your teacher?" is strong.  In the American school of oboe playing, how many generations one is removed from Marcel Tabuteau is not an unusual curiosity to have (not unlike the Erdős number in mathematics).  A blog post by oboist Danny Cruz once effectively proposed having a database that tracked that lineage.

Independent researcher Robert Craig gifted the piano world a wonderful passion project that tracks these same kinds of lineages in the classical piano world. With these two influences and the rise of AI-assisted coding, it was almost embarrassingly obvious to me that there ought to be a modern website to track "who taught my teacher, and who taught them", across all instruments that have this tradition.  In particular, I wanted to add a way to visualize a lineage instead of looking it up in a table: a tree one can walk, with teachers above and students below.

The project's motto is "Every teacher matters. Every lineage counts." I treat it as a design constraint more than a slogan. A genealogy of musicians drifts easily toward a hall of fame, where the lines worth drawing are the ones that pass through famous players and famous conservatories. Most teaching does not happen there. So the project records a teaching relationship regardless of who is in it. It is non-commercial, it needs no account to browse, and anyone can contribute. That last commitment shaped most of the design.

## A graph drawn as a tree

A lineage looks like a tree on screen, but it is not one. Musicians have several teachers, so the data is a directed graph, and the tree on a musician's page is a view of that graph centered on one person. It grows in both directions and loads further generations only as you expand them. Open Elaine Douvas's page and her students fan out beneath her, with their own students below.

Historical records are rarely tidy, and I tried not to pretend otherwise. A relationship belongs to a teacher, a student and an institution together, so studying with the same person in two places is two facts, not one. Dates are stored as text, because what survives is often only a year. Musicians can carry alternate names, which covers transliterations and maiden names, and search ignores diacritics so that a name can be found by someone who does not know how to type it.

## In their own words

A structured form is the naive way to collect lineage data, so the site has one. It is also a good way to lose the contributors I most wanted: people who know exactly who they studied with, and where, and have no interest in learning my schema. So a contributor can instead describe their musical education in plain language, and a language model turns that description into candidate records.

I treat the model's output the way I would treat any input from a stranger. The model is given no database context, the contributor's text is marked as untrusted before it is sent, and what comes back is checked against a schema and against the site's reference tables before anything is written. The contributor confirms by email. The records stay invisible to the public while pending, and nothing is published until an editor approves it, record by record.

I tried a smaller, cheaper model for this job. It expanded names incorrectly and got dates wrong. In a genealogy, a plausible wrong date is worse than a missing one, so the parser uses the more capable model and I accept the cost. I had thought of the model tier as a budget setting. Here it turned out to be a correctness setting.

## Where it stands

The site is live and anyone can use it. It launched with a seed of oboe data gathered from online sources, but is built for any instrument.  There have been some ad hoc additions, as I have only soft-launched it.  It includes a few cellists and the piano lineage of a dear friend that runs back to Beethoven(!). It is also unfinished. It is designed for a desktop browser, and search does not yet forgive typos. Fuzzy matching is on the roadmap. Searching across languages presents its own challenges, too: Rachmaninoff, Rachmaninov and Рахманинов are all the same person, after all.
