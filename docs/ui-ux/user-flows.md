# EduLearn LMS user flows

These flows describe the current frontend preview. Local state changes reset when the page reloads; no flow below implies authentication, server persistence, or a real credential issuance.

## Sign in

```text
/login → enter a syntactically valid email and password → browser validation → continue to workspace preview → / (Dashboard)
```

The route is a frontend preview only. Credentials are not sent to a service and no session is created. The password visibility toggle is keyboard accessible.

## Registration

```text
/register → enter name, valid email, and password (8+ characters) → browser validation → submit → inline “not connected” status
```

No account is created. A link returns to `/login`.

## Student workspace navigation

```text
Dashboard ↔ My Courses ↔ Assignments ↔ Certificates ↔ Study Schedule ↔ Settings
```

Desktop uses the persistent sidebar. At narrow widths, the menu button opens a modal navigation drawer; Escape, close/backdrop, or a route selection closes it and returns focus to the trigger. Unknown workspace paths return to Dashboard. The header notification control opens an honest “not available in this preview” state.

## Dashboard and course discovery

```text
/ → inspect derived course summary → Continue learning / All courses → /courses
/courses → search title, instructor, or subject → matching preview records or no-results message
matching course → Continue learning → inline notice that lesson content is not connected
```

The current product has no course-detail or lesson route, so a course CTA does not pretend to open one. The link label describes the actual destination.

## Assignments

```text
/assignments → review sample records → status is derived from due date / submitted state
pending record → mark submitted in preview → inline status (current page only)
```

An item with a past due date is displayed as overdue unless its status is submitted. There is no upload service, gradebook, or server submission.

## Study schedule

```text
/schedule → add subject/day/time → new session appears in current view
session → toggle completed/pending OR delete → local status and derived totals update
```

All controls operate in component state; refresh resets the preview. Empty schedule copy guides the learner to add the first session.

## Certificates

```text
/certificates → search course title or record ID → sample record / no-results state
sample record → Download details (.txt) → a text file explicitly marked as unverified preview data
```

There is no certificate validation or issuance service. The screen and file do not claim proof of completion.

## Settings

```text
/settings → edit blank profile fields or toggle preview preference → save → status explains changes are not persisted
```

No real account details or passwords are displayed. Authentication and notification delivery are not connected.

## Designed for future role flows, not current routes

Instructor and admin flows are represented in `wireframes.md` only. They must not be enabled until source data, permissions, and routes are provided. Course details, lesson playback, user profile management, notification feeds, network loading/retry, and verification likewise need product/backend decisions before they can be truthful interactive flows.
