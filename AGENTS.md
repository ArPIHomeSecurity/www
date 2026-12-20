# AGENTS.md

## Project

This repository is the Angular public website for the ArPI Home Security System. It is served
from `src/` and uses Angular Material, SCSS, ngx-translate, Angular Router, and static
prerendering.

- Run `npm start` and open `http://localhost:4300/` (the port is configured in
  `angular.json`).
- Application components are declared in `src/app/app.module.ts`; this is not currently a
  standalone-component application.
- The home page is assembled by `src/app/home/main/main.component.html`.
- Public assets belong in `src/assets/`.
- Do not edit generated output in `dist/` or `dist-prod/`.

## UI direction

Use Angular Material as much as possible and keep custom styling minimal.

1. Use the appropriate Material component before introducing custom HTML and CSS. Prefer
   `mat-card`, `mat-toolbar`, `mat-button` variants, `mat-icon`, `mat-menu`, `mat-sidenav`,
   `mat-tabs`, `mat-list`, `mat-dialog`, and Material form fields.
2. Use Material layout, density, spacing, typography, state, focus, and interaction behavior.
   Do not recreate buttons, cards, menus, tabs, inputs, or dialogs with decorative markup.
3. Keep component SCSS limited to page-specific layout, responsive ordering, media sizing, and
   behavior that Material and the existing utility classes cannot express.
4. Reuse existing global primitives before adding new classes:
   - `src/styles.scss`: theme, section spacing/headings, tinted cards, and title icons
   - `src/grids.css`: container, responsive 12-column grid, `h-100`, `w-100`,
     `img-fluid`, and existing text utilities
   - `src/app/home/features/features.scss`: shared feature-section behavior
5. Add an ordinary global utility only when it is reused across components. Otherwise keep a
   narrowly scoped rule in the affected component SCSS.
6. Do not add a UI library or replace the existing grid/Material approach for a local change.
   Import a new Angular Material module in `src/app/app.module.ts` when a component needs it.

When a visual task is complete, check both desktop and mobile widths. Verify keyboard focus,
text wrapping, image aspect ratios, and that no content overlaps the sticky toolbar.

## Color and theme

Use the established ArPI indigo-orange Material palette:

- Primary: Angular Material M2 indigo, default `500`
- Accent: Angular Material M2 orange, default `A400`
- Warn: Angular Material M2 red

The light theme and the shared backgrounds are defined in `src/styles.scss`. Use Material
`color` inputs such as `primary`, `accent`, and `warn`, plus
`var(--arpi-indigo-background)` and `var(--arpi-orange-background)`, instead of inventing new
brand colors or copying palette hex values into component styles.

Do not introduce blue/cyan, green, purple, or other unrelated section themes. A custom literal
color is acceptable only for a non-brand functional requirement (for example, black modal
backdrops or transparent image overlays) and should normally reuse an existing global rule.

## Templates

- Keep visible copy in `src/assets/i18n/en.json` and `src/assets/i18n/hu.json`; do not place
  user-facing English or Hungarian strings directly in templates.
- Update both translation files whenever copy or translation keys change.
- Preserve semantic headings: one page-level `h1`, followed by section `h2` and subsection
  `h3` headings.
- Use `mat-card-header`/`mat-card-title`, `mat-card-content`, and `mat-card-actions` rather
  than reproducing card structure with plain containers.
- Use Material button directives on real anchors or buttons. Do not use clickable `div` or
  `span` elements.
- Prefer Angular Router (`routerLink` and `fragment`) for internal application navigation.
  Use anchors for fragments within the currently rendered home page where that matches the
  existing implementation.
- For new-tab external links, include `target="_blank"` and `rel="noopener noreferrer"`.
  Give the link an accessible label that communicates the destination context and new-tab
  behavior.
- Prefer Material Symbols for UI icons. Set
  `fontSet="material-symbols-outlined"` and mark decorative icons `aria-hidden="true"`.
  Preserve Font Awesome icons where an established brand icon is needed.
- Add meaningful `alt` text to informative images. Use `alt=""` for decorative images and
  lazy-load below-the-fold images when appropriate.

## Accessibility and behavior

- Preserve visible focus indicators and do not remove outlines unless an equivalent
  high-contrast focus treatment replaces them.
- Use real controls, labels, and ARIA only when semantic HTML/Material does not already
  provide the interaction.
- Test translated long labels, especially in toolbars, cards, buttons, and mobile navigation.
- Preserve mobile and desktop navigation when editing shared header or footer behavior.
- Keep fragment IDs stable because navigation, cards, and tests link to them.
- Keep SSR/prerender behavior safe: do not access browser-only globals at module load time.

## Tests and validation

Use the smallest relevant checks while developing, then run the project-level checks for
shared UI or theme changes:

```bash
npm test
npm run lint
npm run format:check
npm run build
```

For production or prerendering-sensitive changes, also run:

```bash
npm run build:prod
```

Tests use Vitest through the Angular test builder. Existing component tests are colocated as
`*.component.spec.ts`. Add focused tests for changed navigation, translated labels, accessible
behavior, or conditional rendering rather than testing Material internals.

Format source with Prettier using `npm run format`. Do not reformat unrelated files.

## Change discipline

- Preserve existing user changes and avoid broad visual rewrites.
- Do not use generated `dist/` files as references for source edits.
- When changing a shared style or component shell, inspect all affected routes and both layout
  modes before finishing.
- Remove custom SCSS that becomes redundant after adopting Material or an existing utility.
  Do not remove custom behavior styles unless the underlying requirement is still covered.
