---
title: Shipnotes
summary: A command-line tool that prepares a Flutter app release in one run, including release notes in every language the app supports, with a human review before anything irreversible.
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

Shipnotes sits where three long-standing interests of mine meet: automating repetitive, error-prone work, languages and software localization, and designing automated processes that can be trusted.

Preparing a release is a run of small chores. Check the repository, work out the next version, turn the commits since the last release into notes a user would understand, then commit, tag, push and build. [Cuando](/projects/cuando/), my Android app, has an interface in six languages, so those notes have to be written six times, each within the Play Store's character limit. Shipnotes does all of it in one run. I built it for Cuando first, with other independent Flutter developers in mind.

## One uncertain step in a predictable pipeline

Almost everything Shipnotes does is ordinary, repeatable code: checks, version arithmetic, Git, the build. Each step records its inputs and its result, so a run that stops partway resumes at the first step that still has work to do.

One step is different. A language model drafts the release notes from the commit list, in every configured language. Its output varies from run to run and cannot be assumed correct, so I kept the task narrow and put controls around it.

- The character limit belongs to the Play Store formatter and is checked in code, not left to the prompt.
- If a language comes back too long, the tool asks again, up to twice, for shorter versions of only the languages that are over. Then it stops retrying and reports which ones still are.
- Then it pauses. I read the notes, edit them if I need to, and confirm before anything is committed, tagged or pushed.

The pause can be skipped for an unattended run. The length check is not skipped with it: it runs again on the files as they stand on disk, and going over the limit takes a separate, explicit flag.

A dry run rehearses the release without changing the project. It does call the model, so the notes are real, but it writes them to a preview folder, leaves the version file alone, and skips the commit, tag, push and build.

## Where it stands

Shipnotes is public under the MIT license. Its tests run offline and include one that drives the whole pipeline against a throwaway repository. It has not yet been used for a production release of an app: against Cuando it has only been run as a dry run. It produces the build, and uploading that build to the Play Console is still done by hand.

I designed the tool and wrote its plan, and Claude Code implemented it under my review, in the way the [House Rules](/projects/house-rules/) page describes.
