# Home Depot — Design System & Events Page

A production front-end built from the **Home Depot — Design System** Figma file:
a small, typed React component library bound to design tokens, plus a pixel-close
recreation of the **Events — Desktop** page (DIY Workshops & Events).

- **Stack:** Vite + React + TypeScript (strict, no `any`)
- **Styling:** plain CSS with CSS-variable design tokens (no Tailwind)
- **Tokens:** CSS variable names mirror Figma's WEB code syntax 1:1
  (`--color-primary-default`, `--space-lg`, `--radius-md`, …)

> **Source of truth:** [Home Depot — Design System › Events Page](https://www.figma.com/design/2BX7J2KGWBFoHFUao8g4SN?node-id=18-3)
> (fileKey `2BX7J2KGWBFoHFUao8g4SN`, frame `18:3`). Token values are pulled from
> the Figma variables; component CSS references the tokens, so a future re-sync
> only touches [`src/styles/tokens.css`](src/styles/tokens.css).

---

## Getting started

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check (tsc -b, strict) + production build to dist/
npm run preview  # preview the production build locally
npm run lint     # oxlint
```

Requires Node 20+.

---

## Project structure

```
src/
  styles/
    tokens.css          Design tokens (CSS variables) + text-style helpers
  components/           One component per file, each with co-located CSS
    Icons.tsx           Inline SVG set: search, cart, user, menu, location,
                        chevron-down, star, calendar, clock
    Button.tsx          variant: primary | secondary · state · block
    Badge.tsx           status: sale | new | instock | neutral
    FilterChip.tsx      selected toggle pill (aria-pressed)
    Input.tsx           labeled text field (label ↔ input association)
    SearchBar.tsx       field + orange search button (role="search")
    ProductCard.tsx     image · badges · star rating · title · price · CTA
    EventCard.tsx       image · category/price badges · date & location · CTA
    Header.tsx          HD logo · SearchBar · Account + Cart
    Footer.tsx          4 link columns + orange brand bar
    *.figma.tsx         Code Connect mappings (scaffold only — see below)
    index.ts            Barrel export for the library
  data/
    events.ts           Sample workshop data + category filters
  pages/
    EventsPage.tsx      The shipped "Events — Desktop" frame
  App.tsx               Renders <EventsPage />
  index.css             Reset + base styles (imports tokens)
```

The shipped page composes: **Header → Hero (orange-tint band) → Upcoming
workshops (filter chips + 3-column grid of 6 EventCards) → orange CTA band →
Footer**, constrained to a `1280px` content width. The filter chips are
interactive and filter the grid by category.

---

## Design tokens ↔ Figma mapping

Tokens live in [`src/styles/tokens.css`](src/styles/tokens.css). Every component
references them via `var(--token)` — there are no hard-coded colors, spacings,
or radii in component CSS.

### Color

| CSS variable                | Value     | Figma role          |
| --------------------------- | --------- | ------------------- |
| `--color-primary-default`   | `#F96302` | Primary / Default   |
| `--color-primary-hover`     | `#E25602` | Primary / Hover     |
| `--color-primary-pressed`   | `#C24A02` | Primary / Pressed   |
| `--color-primary-subtle`    | `#FFF1E8` | Primary / Subtle    |
| `--color-bg-page`           | `#F7F7F7` | Background / Page    |
| `--color-bg-surface`        | `#FFFFFF` | Background / Surface |
| `--color-border-default`    | `#E0E0E0` | Border / Default    |
| `--color-border-strong`     | `#CCCCCC` | Border / Strong     |
| `--color-text-primary`      | `#1A1A1A` | Text / Primary      |
| `--color-text-secondary`    | `#767676` | Text / Secondary    |
| `--color-text-on-primary`   | `#FFFFFF` | Text / On Primary   |
| `--color-success-bg`        | `#E3F4E8` | Success / Bg        |
| `--color-success-text`      | `#1B5E20` | Success / Text      |
| `--color-sale-bg`           | `#FDE7E7` | Sale / Bg           |
| `--color-sale-text`         | `#C62828` | Sale / Text         |
| `--color-rating-star`       | `#F5A623` | Rating / Star       |
| `--color-disabled-bg`       | `#EFEFEF` | Disabled / Bg       |
| `--color-disabled-text`     | `#999999` | Disabled / Text     |

### Spacing

| Variable      | Value | | Variable      | Value |
| ------------- | ----- |-| ------------- | ----- |
| `--space-xs`  | 4px   | | `--space-xl`  | 24px  |
| `--space-sm`  | 8px   | | `--space-2xl` | 32px  |
| `--space-md`  | 12px  | | `--space-3xl` | 48px  |
| `--space-lg`  | 16px  | | `--space-4xl` | 64px  |

### Radius

| Variable        | Value |
| --------------- | ----- |
| `--radius-sm`   | 2px   |
| `--radius-md`   | 4px   |
| `--radius-lg`   | 8px   |
| `--radius-full` | 999px |

### Typography

Font: **Inter** (loaded from Google Fonts in `index.html`), with
`"Helvetica Neue"`/Arial fallbacks. Each Figma text style is exposed as
`--font-size-*` / `--line-height-*` / `--font-weight-*` tokens plus a `.text-*`
helper class. (The Events hero title "Events" is a page-specific one-off at
Inter Bold 90px.)

| Style   | Size / Line / Weight | Helper          |
| ------- | -------------------- | --------------- |
| Display | 40 / 46 / 700        | `.text-display` |
| Title   | 24 / 30 / 600        | `.text-title`   |
| Heading | 18 / 24 / 600        | `.text-heading` |
| Price   | 20 / 24 / 700        | `.text-price`   |
| Body    | 14 / 20 / 400        | `.text-body`    |
| Label   | 14 / 16 / 600        | `.text-label`   |
| Caption | 12 / 16 / 400        | `.text-caption` |

---

## Code Connect (scaffold only — do **not** publish yet)

[Figma Code Connect](https://www.figma.com/code-connect-docs/) mappings are
scaffolded but **not published**. Publishing requires a **Dev/Full seat on an
Org/Enterprise Figma plan**; this workspace is on Professional, so
`npx figma connect publish` will fail until the plan is upgraded.

- Config: [`figma.config.json`](figma.config.json) (react parser)
- Mappings: `src/components/{Button,Badge,FilterChip,EventCard}.figma.tsx`
- `@figma/code-connect` is installed as a dev dependency.
- The Code Connect files are excluded from the app build (`tsconfig.app.json`).

The Button, FilterChip, and EventCard mappings point at their **instance
node-ids on the Events Page** (`18:41`, `19:38`, `19:51`); Badge has no
standalone instance there. Before publishing:

1. Upgrade to an Org/Enterprise plan and assign a Dev/Full seat.
2. Run `get_metadata` on the **Components** page and repoint each
   `figma.connect()` URL to the component-master node (and confirm property names).
3. Publish:
   ```bash
   npx figma connect publish
   ```

---

## Deployment (GitHub Pages)

A workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
builds the Vite app and deploys `dist/` to GitHub Pages on every push to `main`.
It sets `VITE_BASE=/home-depot-design-system/` so assets resolve under the
project subpath. Enable it under **Settings → Pages → Source: GitHub Actions**.

---

## Accessibility notes

- Inputs are associated with `<label>` elements; the search field has a visually
  hidden label and the form uses `role="search"`.
- Icon-only controls expose `aria-label`s; decorative icons are `aria-hidden`.
- Buttons use real `<button>` elements; filter chips set `aria-pressed`.
- Decorative card images are hidden from assistive tech; meta rows label their
  date/location icons, and `ProductCard` star ratings expose an accessible name.
