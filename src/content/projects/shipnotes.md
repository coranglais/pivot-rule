---
title: Shipnotes
summary: A command-line tool that prepares a Flutter app release in one run, drafting Play Store release notes in several languages and stopping for my review before anything irreversible.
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

I recognized that routine while preparing releases of [Cuando](/projects/cuando/), my Android app, which is still pre-release. Shipnotes is the tool I designed to do it in one run. I built it for Cuando first and for the general case of an independent developer shipping a Flutter app. It is a local command-line program with no server and no telemetry.

## One run, one pause

The tool runs an ordered list of steps and stops at the first failure. Each step records a digest of its inputs, so a run that is interrupted can be resumed: steps whose inputs have not changed are skipped. If I abort, it lists the uncommitted files and prints the commands to put things back.

Almost all of it is ordinary deterministic code: version arithmetic, Git, the build. Exactly one step uses a language model, and its job is narrow. It drafts the release notes from the commit list, in each configured language. Then the tool stops. I read the drafts, edit them if needed, and confirm. That pause is the only place it waits for a person, and it sits before anything irreversible happens.

## Making the dry run safe

A dry run that changes things is worse than no dry run. An audit before the first release found that the version step wrote the new version to the project file even in a dry run, so a later real run could bump it twice or produce a tag that did not match its contents.

The fix was to split the step in two. The version is computed early and written late, immediately before the commit. Dry runs also stopped recording state, so a rehearsal cannot convince a real run that work has already been done.

## Who owns the character limit

The Play Store caps the length of release notes, and a model asked for a short text in several languages can overshoot in one of them. I made the limit the property of the Play Store formatter, not of global configuration, because it is the store's rule and another destination would have its own.

A language that comes back too long gets a small, fixed number of targeted retries. After that the tool stops trying and hands it to me with a warning. The limit is checked again after my edits, from the files on disk, and the flag that skips the confirmation prompt does not skip that check.

## How it was built

I wrote the design and the task plan. Claude Code implemented against them one task at a time, with my sign-off on each, and I reviewed the results. The method is described more fully on the [House Rules](/projects/house-rules/) page.

Preparing for the first real run also turned up a fault no test had caught: the tool wrote release tags in one form and looked for the previous one in another, so every release after the first would have summarized the project's entire history without an error. It now has a regression test.

## Where it stands

Shipnotes has tagged releases and an offline test suite that drives the whole pipeline against a throwaway repository. It has not yet been used for an actual app release. Against a real app it has only been run as a dry run, and the last step, uploading to the Play Console, is still done by hand.
