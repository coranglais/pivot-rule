---
title: Cuando
summary: A one-tap Android app for logging when things happen, with an interface in six languages. It revives an app I wrote a decade ago and never published. It is pre-release.
order: 2
status: Pre-release. Android only so far.
tech:
  - Flutter
  - Riverpod
  - Drift
  - SQLite
  - Google Drive
links:
  - label: cuandoapp.com
    href: https://cuandoapp.com/
provisional: true
---

Cuando is Spanish for "when", which is the only question the app answers. You create a log for anything that recurs (a rehearsal, a workout, a dose of medication) and one tap records that it just happened. Each log shows a running count and the time of the last event, with a history behind it and an agenda across all your logs.

There are no streaks and no reminders, on purpose. Cuando keeps a record and leaves the coaching to someone else.

I first wrote this app about a decade ago, for Windows, and never published it. In 2026 I started again from an empty repository, this time in Flutter. It runs on Android, and it has not been released.

Coming back to it, I am also trying it for something the original never had in mind: as an organizational aid, a way to keep hold of recurring activities without adding them to a calendar that is already a mess. That is an experiment with the new app, not the reason the first one existed.

## Six languages

The interface is available in English, Spanish, French, Catalan, Russian and Czech. Languages are a long-standing interest of mine, and I did not want an app with a Spanish name to speak only English.

Supporting them also raises the stakes for an unglamorous part of the code. Text that is not plain ASCII has to survive every trip into and out of the app.

## Local first

Your activity records live in a single database file on the device. There is no backend. They leave the device only if you choose to export them, or sign in to Google and back them up to your own Drive, which is a manual action.

Every row has an identifier generated on the device and a modification time, and deletes are soft. Those choices keep sync possible later. No sync exists today.

Diagnostic reporting is a separate matter from your records. Crash reports are on by default and can be switched off. When they are on, they are stripped before they leave, with no breadcrumbs, no session tracking and a placeholder in place of the user. Error messages are truncated, which limits what a message can carry without guaranteeing that it carries nothing.

## The import that produced valid nonsense

One bug is worth telling, because every check passed.

Importing a JSON export read the chosen file through a convenience method that, on Android, decoded UTF-8 bytes as Latin-1. Emoji came out as mojibake. The trouble is that the wreckage was still well-formed JSON, so validation passed, the import committed, and the damaged text was then copied faithfully into a backup.

The response was a rule instead of a patch to one call: decode strictly as UTF-8 at every byte boundary, and refuse malformed input. The rule does not depend on anyone remembering it. A test scans the source and fails the suite if a banned decoding call appears, and the round-trip tests now run against a corpus of awkward Unicode. Text damaged before the fix is not repaired.

## Where it stands

Cuando is pre-release. It works on Android, backup is manual and there is no sync. Preparing its releases also led me to build [Shipnotes](/projects/shipnotes/), which has its own page.
