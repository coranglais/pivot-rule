---
title: Shipnotes
summary: A command-line tool that prepares a Flutter app release in one run. It drafts Play Store release notes in several languages from the commits, waits for my review, then commits, tags, pushes and builds. I wrote it to stop doing that by hand.
order: 3
status: Public, MIT licensed. Not yet used for a production release.
tech:
  - Dart
  - Git
  - Anthropic API
links:
  - label: Repository
    href: https://github.com/coranglais/shipnotes
provisional: true
---

Releasing a Flutter app to the Play Store is a string of small chores. Check that the repository is in a fit state. Work out the next version. Read back through the commits since the last release and turn them into notes a user would understand. Write those notes again for every language in the store listing, each under the store's character limit. Commit, tag, push, build. None of it is difficult, and all of it comes round again at the next release.

Shipnotes came out of my own release work. I built it first for [Cuando](/projects/cuando/), my Android app, which is still pre-release, and I designed it for the general case of an independent developer shipping a Flutter app to the Play Store. It is a local, one-shot command-line tool. It has no server and no telemetry.

## One run, one pause

The tool runs an ordered list of steps and stops at the first failure. Within the preflight step, though, every check runs and all the problems are reported together.

Each step records a digest of its inputs, so a re-run skips whatever has not changed. If I abort, the tool lists the uncommitted files and prints the commands to put things back.

There is exactly one place where it waits for a person, and it sits before anything irreversible happens.

## Where the LLM is, and where it is not

Only one step uses a language model: drafting the release notes from the commit list, in each configured language. It is a plain HTTPS request to the Anthropic API with a plain-text prompt template. What gets sent is the app's name, description and audience, and the commits. Then the tool stops and I read the drafts, edit them if needed, and confirm.

Everything else is ordinary deterministic code: version arithmetic, Git, the build.

## What needed care

### A bug that would have produced no error

The step that writes the release tag included the build number, in the form `v1.2.3+4`. The step that looks up the previous release only recognized the bare form, `v1.2.3`. The first release would have worked, since there is no previous tag to find. Every release after it would have failed to find one, quietly fallen back to the whole history, and summarized every commit the project had ever had. No error, no warning, only release notes that were confidently about the wrong thing.

The tests did not catch it, and the reason is instructive. The integration test performed a single release, and the unit tests seeded their repositories with bare tags. The mismatch turned up during preparation for the first real run against Cuando, before the tool had touched a real release. The fix came with a regression test that walks a ladder of tags in the form the tool actually writes.

### Making the dry run safe

A dry run that changes things is worse than no dry run. An audit before the first release found that the version step wrote the new version to the project file even in a dry run, so a later real run could bump it twice or produce a tag that did not match its contents.

The fix was to split the step in two. The version is computed early and written late, immediately before the commit. Dry runs also stopped recording state, so a rehearsal cannot convince a real run that work has already been done.

### Who owns the character limit

The Play Store caps the length of release notes, and a model asked for a short text in several languages can overshoot in one of them. The limit belongs to the Play Store formatter, not to global configuration. A language that comes back too long gets a small, fixed number of targeted retries. After that the tool stops trying and hands it to me with a warning. The limit is checked again after my edits, from the files on disk, and the flag that skips the confirmation prompt does not skip that check.

## How it was built

I wrote the design and the task plan. Claude Code implemented against them one task at a time, with my sign-off on each, and I reviewed the results. The decisions described above are the kind I keep for myself. The method is described more fully on the [House Rules](/projects/house-rules/) page.

## What exists today

Shipnotes has tagged releases and a test suite that runs offline, on Linux and Windows, with the model mocked. The integration test drives the whole pipeline against a throwaway repository with a local remote and a faked build.

That is also the limit of what I can claim. Shipnotes has not yet been used for a production release. Against a real app it has only been run as a dry run, so the commit, tag, push and build steps have been exercised by tests alone. The final step, uploading to the Play Console, is a stub: it prints the path to the built bundle and I upload it by hand. And because the tests mock the model, they say nothing about how good the generated notes are. That verdict waits on real releases.

It is installed by cloning the repository and running it with Dart. Each extension point (model provider, commit source, version source, output format) has exactly one implementation, and there is no plugin system. Widening it can wait until the first version has seen real use.
