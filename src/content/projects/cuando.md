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
logo:
  light: ../../assets/projects/cuando-icon-purple-v2.png
---

Cuando is Spanish for "when", the principal question the app answers. Create a log for anything that recurs (a rehearsal, a workout, a dose of medication) and one tap records that it just happened. Each log shows a running count and the time of the last event, with a history behind it and an agenda across all your logs.  Forgot to add it?  Tap to add, then edit the date and time.

Cuando is designed to record activities, not influence behavior. It deliberately omits streaks, reminders and other motivational features. Cuando is not, and never will be, nagware.

I first wrote a version of this app about a decade ago, for Windows and Windows Phone via UWP and XAML, but never published it.  Sadly, Windows Phone went the way of the dodo before I had a chance. In 2026 I started again from an empty repository, this time using Flutter. It runs on Android, but has not yet been released.

Coming back to it, I saw an opportunity for meeting a need that the original never had in mind: use as an organizational aid, a way to keep hold of recurring activities without coping with a messy, overwhelming calendar. It does not replace a calendar, but instead is a useful supplement, by allowing zooming in on specific activities' schedules with a couple of taps.

## Six languages

I grew up multilingual and am a former linguist, so building localization into Cuando from day one came naturally to me.  The interface is available in English, Spanish, French, Catalan, Russian and Czech. I speak four of those languages, with varying levels of conviction, and have been casually learning the other two.  Supporting them also raises the stakes for an unglamorous part of the code: text that is not plain ASCII has to survive every trip into and out of the app.

## Local first

Your activity records live in a single database file on the device. There is no backend. You can export your records or sign in to Google to back them up to and restore them from your own Google Drive with a few taps. Android also provides its own separate system-level backup mechanism.

Every row has an identifier generated on the device and a modification time, and deletes are soft. Those choices keep cross-device sync possible later. No sync exists today.

Diagnostic reporting is a separate matter from your records. Crash reports are on by default and can be switched off. When they are on, they are stripped before they leave, with no breadcrumbs, no session tracking, and a placeholder in place of the user. Error messages are truncated, which limits what a message can carry without guaranteeing that it carries nothing.

## The import that produced valid nonsense

One bug story is worth telling, because a bug there was indeed despite every check passing.

In the spirit of users owning their own data, I felt it was crucial to allow JSON import and export of Cuando data. At first, re-importing a JSON export read the chosen file through a convenience method that, on Android, decoded UTF-8 bytes as Latin-1. Emoji came out as mojibake. The trouble is that the wreckage was still well-formed JSON, so validation passed, the import committed, and the damaged text was then copied faithfully into a backup.

The response was a rule instead of a patch to one call: decode strictly as UTF-8 at every byte boundary, and refuse malformed input. The rule does not depend on anyone remembering it. A test scans the source and fails the suite if a banned decoding call appears, and the round-trip tests now run against a corpus of awkward Unicode. Text damaged before the fix is not repaired.

## Where it stands

Cuando is pre-release. It works on Android. In fact, I've been "dogfooding" it for months. Google Drive backups are triggered manually, and there is no cross-device sync. Preparing for release led me on what turned out to be an ultimately substantial side quest, a release pipeline called [Shipnotes](/projects/shipnotes/), which took on a life of its own and has its own page here.
