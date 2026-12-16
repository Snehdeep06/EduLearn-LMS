# EduLearn LMS UI/UX audit and implementation roadmap

## Scope

This is a frontend-only review of the existing Vite/React application. Existing routes are `/login`, `/register`, `/`, `/courses`, `/assignments`, `/certificates`, `/schedule`, and `/settings`. Navigation and screen behavior are implemented in `frontend/src/App.jsx`; each existing workspace screen lives in `frontend/src/pages/` and shares `App.css` plus `index.css`.

The repository does not currently define instructor/admin dashboards, course-detail or lesson routes, a distinct profile route, real authentication, notification data, or a backend. Those are documented as wireframes only; this contribution does not invent new role data, change the route contract, or add backend behavior.

## Findings

| Priority | Finding | UX impact | Resolution |
| --- | --- | --- | --- |
| P0 | A fixed sidebar constrained narrow screens and lacked a keyboard-friendly mobile interaction. | Navigation was difficult on tablet/mobile and for keyboard users. | Responsive drawer, active-route state, focus transfer/return, Escape handling, focus loop, and a visible close control. |
| P0 | Several numbers and learner details were hard-coded without explaining their demo status. | Preview content could be mistaken for real account activity or verified credentials. | A persistent preview/sample-data notice; derived course/assignment counts; blank profile fields; no verification claim; text-download disclaimer. |
| P1 | Course discovery had no search and course actions could imply a detail/lesson destination that does not exist. | Learners had to scan the full list and could reach a dead-end. | Local title/instructor/subject search, result-empty state, and honest inline preview feedback for unavailable lessons. Existing URLs remain unchanged. |
| P1 | Due dates and static assignment labels could drift out of date. | A pending label could contradict a past deadline. | Pending/overdue state is derived from the due date; submitting changes only the current preview state. |
| P1 | Certificate actions and profile/notification controls did not clearly communicate preview-only behavior. | Learners could mistake a text export, preference toggle, or save action for a persisted or verified operation. | Plain-text record export, unavailable-verification indicator, explicit preview copy, and inline status feedback. |
| P1 | Page headers, content density, spacing, and responsive behavior varied between screens. | Slower scanning and an inconsistent product feel. | Shared page-header, stat, card, control, and spacing patterns; responsive desktop/tablet/mobile rules. |
| P1 | Focus visibility, form labels, landmarks, progress semantics, and reduced-motion support were inconsistent. | Keyboard and assistive-technology users had less context and control. | Semantic labels/landmarks, named icon controls, progressbar values, skip link, visible focus, reduced motion, and labeled mobile navigation. |
| P2 | No API-backed loading or request-error state exists. | Adding fabricated spinners/errors would misrepresent behavior. | Documented reusable state patterns; current UI uses honest empty and validation states only. Add loading/retry states only with a real async source. |

## Roadmap

### Completed in this contribution

1. Establish the audit, page inventory, design tokens, user flows, screen wireframes, component standards, and responsive guidance in `docs/ui-ux/`.
2. Refresh the shared shell, route labels, sample-data notice, mobile navigation, notification empty state, light/dark tokens, and accessibility behavior.
3. Improve the existing dashboard, course listing/search, assignments, certificates, study schedule, settings, login, and registration pages without removing their existing URLs.
4. Validate desktop/tablet/mobile rendering, interactive paths, lint, and production build before the feature-branch contribution.

### Future, intentionally not implemented here

- Build instructor/admin interfaces only after role permissions, source data, and intended routes are specified.
- Build course-detail and lesson experiences only after trusted curriculum, media, progress, and navigation data are available.
- Connect profile/authentication, notifications, persistence, and certificate verification only through the product's approved backend/integrations.
- Add API loading, retry, and server-error states alongside those real data operations. Do not fabricate network behavior for static preview records.

## Acceptance criteria

- All existing routes continue to resolve, and unknown workspace routes return to the dashboard.
- The dashboard and course-list summaries are derived from the records shown rather than unrelated hand-entered totals.
- The workspace makes sample data and non-persistence visible; no screen claims that sample credentials have been verified.
- Mobile navigation is operable by mouse, touch, and keyboard and is hidden from focus when closed.
- Search provides a useful no-results state; forms and state changes provide accessible feedback.
- Light/dark themes, reduced-motion preferences, and narrow layouts are supported without a new backend or third-party service.
