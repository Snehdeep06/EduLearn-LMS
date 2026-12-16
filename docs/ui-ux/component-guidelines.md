# EduLearn LMS component guidelines

## Shared page structure

- Use the application shell's single `h1`; each route begins with a concise page header and `h2`.
- Group related content in named `section` elements with `aria-labelledby` headings.
- Use `header`, `nav`, `main`, and article semantics where they describe the actual content.
- Keep information order stable: title and context → summary/action → primary task → secondary detail.

## Navigation and actions

- Use `NavLink` for the existing client-side routes so active navigation and browser history remain correct.
- Use links for destinations and buttons for in-place changes. Do not use alerts for normal preview feedback.
- Icon-only controls require a concise accessible name, `aria-expanded`/`aria-controls` for disclosure, and a visible focus ring.
- An unavailable destination must not be described as an actual page transition.

## Forms

- Every control has a persistent, programmatically associated label and useful autocomplete/type/required attributes.
- Keep validation beside its field; use `role="alert"` for an actionable error and `role="status"` for a completed local state change.
- Preview forms explain when values are not saved. Never imply sign-in, account creation, upload, or settings persistence without a real service.
- Placeholders supplement labels; they do not replace them.

## Data and status

- Derive summary values from the records shown. Derive assignment overdue state from due dates.
- Make sample content unmistakably sample content in the shared workspace shell.
- Do not use color alone for pending/submitted/overdue; pair icon and visible text.
- Certificate records are not verified; a downloaded `.txt` file states that it is not a credential.

## Cards and content

- Course/assignment/schedule cards prioritize the content label, title, supporting details, state, and next action.
- Avoid decorative metrics, redundant cards, or nested card chrome.
- Use a true empty state after filtering/removal; never display a fabricated loading or error state for a static list.
- Keep interactive targets at least 40px, preferably 44px for primary mobile actions.

## Icons and motion

- Use the installed `lucide-react` icon set consistently at 16–20px.
- Hide decorative icons from assistive technology; keep status meaning in text.
- Motion is limited to small navigation/hover transitions and respects `prefers-reduced-motion`.

## Mobile navigation

- Keep the menu trigger's expanded state synchronized with the drawer.
- Focus enters the drawer on open, cycles among its links with Tab, and returns to the trigger when dismissed or after navigation.
- Escape and a named close/backdrop action dismiss the drawer; a closed drawer is not keyboard- or screen-reader-focusable.
