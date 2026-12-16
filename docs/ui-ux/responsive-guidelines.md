# EduLearn LMS responsive guidelines

## Breakpoint behavior

| Width | Layout behavior |
| --- | --- |
| Above 1050px | Persistent 252px sidebar, full workspace gutters, three-column summary groups, desktop card density. |
| 761–1050px | Narrower 226px sidebar and reduced page gutters; summary cards use two columns. |
| 521–760px | Sidebar becomes an off-canvas, focus-managed drawer; header, course list, and certificate grid become mobile-friendly; no hover-only interaction. |
| 320–520px | Compact shell and page gutters, stacked welcome/form areas, full-width form action, smaller card padding, wrapped assignment/schedule actions. |

These are CSS layout breakpoints, not device assumptions. Verify the range around each transition as well as a narrow phone and a wide desktop.

## Layout rules

- Mobile-first: essential content remains available with a 320px minimum viewport and without horizontal scrolling.
- Use a single content column for course and certificate lists on narrow screens; keep progress and status adjacent to their titles.
- Summary cards collapse to two columns and preserve readable labels; do not truncate key metric meaning.
- Search, forms, and primary actions span the available width on narrow screens.
- Keep touch controls at least 40px; ensure overlay close and menu targets have clear hit areas.
- Use `min-width: 0`, wrapping, and intrinsic sizing to prevent long titles from pushing controls offscreen.

## Input and navigation behavior

- The mobile navigation drawer has a visible backdrop and close affordance; keyboard focus is moved into it, cycled, and returned on dismissal.
- The mobile trigger exposes `aria-expanded` and `aria-controls` and remains visible at all times while the drawer is closed.
- Forms stack vertically at phone widths. Labels remain visible above controls; errors/statuses wrap without clipping.
- Do not rely on hover, pointer, or color alone to reveal a control or status.

## Theme, motion, and testing

- Light and dark color tokens follow the user's system preference; keep the same hierarchy and tokenized contrast in both themes.
- Respect reduced-motion preference by removing nonessential transitions.
- Check at 1280×800, 768×900, 639×638, and 375×812, in light/dark mode; inspect the app around 760px and 520px breakpoint transitions.
- Verify keyboard flow, search empty results, forms, and status updates in addition to static screenshots.
