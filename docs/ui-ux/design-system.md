# EduLearn LMS design system

## Design direction

A calm, practical learning workspace: clear information hierarchy, restrained blue identity, generous whitespace, and compact functional cards. The visual language is deliberately product-focused rather than editorial or decorative. Icons come from the project's Lucide set; no emoji, glass effects, or ornamental gradients are used.

## Color tokens

The application uses five semantic color roles per color scheme. Components consume the tokens rather than defining one-off colors.

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--brand` | `#183B66` | `#F5F7FA` | Primary text, primary actions, active emphasis |
| `--accent` | `#4C7FC1` | `#80A6D5` | Progress, links, focus emphasis |
| `--canvas` | `#F5F7FA` | `#10233C` | App/page background |
| `--surface` | `#FFFFFF` | `#18304D` | Cards, header, inputs, panels |
| `--muted` | `#64748B` | `#C0CADA` | Secondary text and supporting detail |

`--text-primary`, `--text-secondary`, `--line`, `--brand-soft`, `--focus-ring`, `--sidebar-background`, and `--sidebar-foreground` are semantic derivatives of those five roles. The dark values follow `prefers-color-scheme`; the native control scheme follows the same preference.

## Typography

- Use the platform system sans-serif stack. No remote font request or extra font package is required.
- Body text: 15px minimum with 1.5 line height; secondary labels remain readable at 13px or larger.
- Page title: approximately 19px in the shell; page section titles are 20–24px; card titles are 15–18px.
- Use medium/bold weights to establish hierarchy. Avoid all-caps body copy; the small eyebrow is the only uppercase label.
- Keep line lengths moderate and use text wrapping rather than clipping essential titles.

## Layout and spacing

- Use flexbox for the shell, card rows, and action groups; reserve CSS grid for stat groups and course cards.
- Base spacing follows a 4px rhythm: 4, 8, 12, 16, 20, 24, 32, and 40px.
- Workspace content is centered and capped at 1440px; card and page padding reduce at narrower breakpoints.
- Cards use 8–12px rounding and a light token-derived border. Avoid a shadow on every surface; elevation is reserved for menus and overlays.
- Common controls are at least 40px high; primary actions are at least 44px high.

## Interaction states

- Links and buttons have clear hover and active states, visible `:focus-visible` rings, and short transitions.
- Honor `prefers-reduced-motion`; do not rely on animation to communicate meaning.
- Disabled or unavailable behavior is labeled honestly. Preview-only actions say that data is not saved or a destination is unavailable.
- Use live status text for successful local preview changes and an empty state for zero results.

## Accessibility

- Preserve one page-level heading, meaningful section headings, semantic `header`/`nav`/`main`/`section` elements, and a skip link.
- Every input has a persistent label; icon-only controls have an accessible name; decorative icons use `aria-hidden`.
- Progress uses `role="progressbar"` with a programmatic name and numeric value.
- Mobile navigation announces expanded state and traps/returns focus while open.
- Status is communicated with text and iconography, not color alone.

## Theme implementation

Tokens live in `frontend/src/index.css`. Shared component and page styles live in `frontend/src/App.css`. Keep future visual changes in these token/component layers so the existing routes stay consistent.
