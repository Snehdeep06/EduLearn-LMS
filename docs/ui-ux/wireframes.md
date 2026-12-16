# EduLearn LMS page-wise wireframes

These text wireframes cover every requested major screen. “Current UI” screens map to existing routes. “Wireframe only” screens are deliberately not added as routes because the current repository has no trusted data, role permissions, or backend for them.

## 1. Login — current: `/login`

```text
[EduLearn mark]
Welcome to EduLearn                  [Preview-only explanation]
[Email address                              ]
[Password                         show/hide]
[Continue to workspace preview]
[Register]                       [No auth connected]
```

## 2. Registration — current: `/register`

```text
[EduLearn mark]
Create your account                    [Preview note]
[Full name] [Email address]
[Password, min 8 characters]
[Preview registration]
[Inline result: no account created]  [Login]
```

## 3. Student dashboard — current: `/`

```text
[App header: mobile menu | route title | notifications | generic account link]
[Persistent sample-data / no-persistence disclosure]
[Welcome and one primary course-list action]
[Derived summary: courses shown | in progress | average progress]
[Course list: title / instructor / progress / next-topic sample / course-list link]
```

## 4. Course listing / My Courses — current: `/courses`

```text
[Page title and preview copy]
[Search: title, instructor, subject]
[Derived result count | in-progress count | average progress]
[Course card: subject / title / instructor / duration / lesson count / progress]
[Continue-learning action → honest unavailable-lesson feedback]
[Empty state when no records match]
```

## 5. Course details — wireframe only; no current route

```text
[Back to course list] [Course title] [Preview/enrollment state]
[Course summary] [Instructor] [Duration / lesson count]
[Progress, only when backed by a real enrollment]
[Curriculum outline: section → lesson rows → duration/status]
[Continue lesson action]
```

Do not fabricate syllabus, enrollment, progress, or instructor biography to populate this screen.

## 6. Learning / lesson interface — wireframe only; no current route

```text
[Course title] [Back to curriculum]
[Lesson navigation] [Lesson content or video player]
[Caption/transcript and accessible playback controls]
[Previous lesson] [Mark complete / next lesson]
```

A future player needs accessible captions/transcript and real media/progress sources. No mock video state is shipped.

## 7. Instructor dashboard — wireframe only; role/route absent

```text
[Instructor navigation] [Course selector]
[Assigned courses: source-backed roster and activity only]
[Course list: title / active learners / next action]
[Recent submissions: learner / assignment / submitted time / review action]
[Empty and loading states tied to real permissions/data]
```

No learner identities, enrollment counts, or fake grading data are included.

## 8. Admin dashboard — wireframe only; role/route absent

```text
[Admin navigation] [Accessible page title]
[Source-backed system overview, if authorized]
[User/course management tables with filters and pagination]
[Audit-friendly action confirmations and permission errors]
```

Do not reveal administrator-only information to a student route. No privileged actions are implemented here.

## 9. Assignments — current: `/assignments`

```text
[Title and due-date explanation]
[Pending | submitted | overdue counts derived from records/dates]
[Assignment rows: title / course / due date / marks / textual state]
[Preview submission action, only for pending records]
[Inline result; no upload or server claim]
```

## 10. Study schedule — current: `/schedule`

```text
[Title]
[Derived total / completed / remaining sessions]
[Add session: subject | day | time | Add]
[Weekly list: day / subject / time / completion toggle / delete]
[Helpful empty state]
```

## 11. Certificates — current: `/certificates`

```text
[Title plus clear unverified-preview warning]
[Sample record count | verification unavailable]
[Search by title or record ID]
[Sample record cards: course / instructor / shown date / record ID]
[Download details as explicitly unverified text]
```

## 12. User profile — wireframe only as a separate screen; current profile fields are in Settings

```text
[Profile heading and account identity from authenticated session]
[Name / email / avatar]
[Account update state and validation]
```

The current Settings screen intentionally has blank fields and no invented identity.

## 13. Settings — current: `/settings`

```text
[Title]
[Profile information: blank name / email fields / Save]
[Preference toggle with preview-only helper text]
[Authentication status: not connected]
[Inline save feedback; no password mutation]
```

## 14. Sidebar and navigation — current: shared application shell

```text
[EduLearn] [Dashboard] [My Courses] [Assignments]
           [Certificates] [Study Schedule] [Settings]
           [Sign-in preview]
```

The sidebar stays visible above 760px; at 761–1050px it uses a compact rail. At 760px and below, a named modal drawer provides focus management, a close action, and an overlay.

## 15. Notifications — current: header empty state; feed wireframe only

```text
[Notifications heading]
[No notifications available in this preview]
```

A future real feed should include unread/read state, timestamps, keyboard operation, and a meaningful empty state.

## 16. Shared empty, loading, and error states

```text
Empty: concise explanation + next useful action
Loading: reserved skeletons that preserve the final layout (only while a real request is pending)
Error: plain-language cause + retry action (only when a retryable request exists)
```

The current frontend has no asynchronous data layer, so it implements real empty/search and form-validation feedback but does not invent network loading or server-error states.
