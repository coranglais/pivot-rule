---
title: Cuando
summary: An Android app for logging when things happen. One tap records a timestamped event for anything recurring, from rehearsals to medication. It revives an app I wrote a decade ago and never published, and it is not yet released.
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

Cuando is Spanish for "when", which is the only question the app answers. You create a log for anything that recurs (a rehearsal, a workout, a dose of medication) and one tap records that it just happened. Each log shows a running count and the time of the last event. Around that sit a history screen with notes and editable timestamps, an agenda across all logs, search, tags, and an interface in six languages. There are no streaks and no reminders, on purpose. It keeps a record and leaves the coaching to someone else.

I first wrote this app about a decade ago for Windows and never published it. In 2026 I started over from an empty repository, this time in Flutter. It runs on Android only so far, and it has not been released.

## A small app holding data it cannot regenerate

The architecture is modest: a single SQLite file on the device, accessed through Drift, with Riverpod for state and no backend at all. Every row has a client-generated identifier and a modification time, and deletes are soft. Those choices keep sync possible later. No sync exists today.

Your data stays on the device unless you sign in to Google and back it up to your own Drive, which is a manual action. You can also export to JSON and import it again. Import validates the whole file before it touches the database, refuses files from a newer schema, and replaces the data in one transaction. Crash reporting is on by default and can be switched off. When it is on, reports are stripped before they leave: no breadcrumbs, no session tracking, a placeholder in place of the user, and truncated exception messages. Truncation reduces what a message can carry. It does not guarantee the message is empty.

The screens were never the hard part. A person's history is the one thing the app cannot recreate, and the bugs worth describing all lived in the code that moves that history around. Each one passed every check I had.

## The restore that never finished

Restoring from Drive showed a spinner indefinitely. The cause turned out to be two libraries each behaving as designed. Riverpod pauses subscriptions that belong to a screen covered by another opaque screen. Drift, asked to close the database, waits until its listeners have been notified. During a restore, the screens underneath were covered and their subscriptions paused, so the close waited on listeners that were not going to hear anything until the restore was over.

The fix closes the underlying executor instead of the database and puts time limits on the close, the verification and the download. The part I care more about is the regression test, which holds a paused subscription open across a restore, so the interaction is reproduced instead of merely remembered.

## The import that produced valid nonsense

JSON import read the chosen file through a convenience method that, on Android, decoded UTF-8 bytes as Latin-1. Emoji came out as mojibake. The trouble is that the wreckage was still well-formed JSON, so validation passed, the import committed, and the damaged text was then copied faithfully into a Drive backup.

The response was a rule instead of a patch to one call: decode strictly as UTF-8 at every byte boundary and refuse malformed input. The rule is enforced by a test that scans the source and fails the suite if a banned decoding call appears, and the round-trip tests now run against a corpus of awkward Unicode. One honest gap remains. Text damaged before the fix is not repaired, and I have not built a repair.

## The backup that backed up nothing

Android's own Auto Backup was configured too. Its rules named a database path that never existed, so for months it carried the settings and none of the user's data. The build was green, lint was green, the backup ran, and the restore reported success. I found out when an accidental uninstall gave me back an empty app.

The corrected configuration names the real file and marks the app as holding data worth keeping on uninstall. As I write this, that fix has not been merged, and I have not yet watched an on-device restore succeed with it. Given how this bug hid, I am not calling it done until I have.

## Where it stands

Cuando works today, on Android. Backup is manual, there is no sync, and nothing runs the test suite automatically yet, so the rules above are enforced only when the tests are run. What I took from the project is a habit more than a feature: a green check tells you the check passed, and for anything that guards someone's data the only convincing evidence is the round trip itself. Preparing its releases also led me to build [Shipnotes](/projects/shipnotes/), which has its own page.
