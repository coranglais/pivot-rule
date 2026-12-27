---
title: Shipnotes
summary: A command-line tool that automates Flutter release preparation, including multilingual release notes generated from Git history, with human review by default.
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

Preparing a release is a run of small chores. Check the repository, work out the next version, turn the commits since the last release into notes a user would understand, then commit, tag, push and build. [Cuando](/projects/cuando/), my Android app, has an interface in six languages, so those notes have to be written six times, each within the Play Store's character limit. Shipnotes does all of it in one run. I built it for Cuando first, with other independent Flutter developers in mind.

## One uncertain step in a predictable pipeline

Almost everything Shipnotes does is ordinary, repeatable code: checks, version arithmetic, Git, the build. Each step records its inputs and its result, so a run that stops partway resumes at the first step that still has work to do.

One step is different. A language model drafts the release notes from the commit list, in every configured language. Its output varies from run to run and cannot be assumed correct, so I kept the task narrow and put controls around it.

- Google Play limits release notes to 500 characters per language. Rather than relying on the language model to respect that limit, Shipnotes enforces it programmatically.
- If a language comes back too long, the tool requests shorter notes for that language, with at most two retries. Any remaining violations are reported.
- Then it pauses. I read the notes, edit them if I need to, and confirm before anything is committed, tagged or pushed.

The pause can be skipped for an unattended run. The length check is not skipped with it: it runs again on the files as they stand on disk, and going over the limit takes a separate, explicit flag.

A dry run rehearses the release without modifying the project's version or Git history. It does call the model, so the notes are real, but it writes them to a preview folder, leaves the version file alone, and skips the commit, tag, push and build.

## Where it stands

Shipnotes is public under the MIT license. Its tests run offline and include one that drives the whole pipeline against a throwaway repository. It has not yet been used for a production release of an app: against Cuando it has only been run as a dry run. It produces the build, and uploading that build to the Play Console is still done by hand.

Shipnotes is a particularly satisfying project for me because it makes good engineering habits pay dividends. Like a second infusion of good tea, a well-maintained Git history has more to give. The same record of work that serves developers becomes the raw material for communicating with users.