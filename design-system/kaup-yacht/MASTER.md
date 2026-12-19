# KAUP YACHT Design System

## Brand direction

KAUP YACHT 御海行 is a cross-border B2B marine sourcing prototype. The interface combines a professional maritime trading portal with structured technical specifications, traceable brochure data and explicit demo boundaries.

## Core tokens

| Token               | Value                             | Usage                                                  |
| ------------------- | --------------------------------- | ------------------------------------------------------ |
| `--ky-navy`         | `#102c40`                         | Primary header, footer, headings and dark surfaces     |
| `--ky-ink`          | `#163449`                         | Body text and high-emphasis copy                       |
| `--ky-muted`        | `#647783`                         | Secondary text and metadata                            |
| `--ky-ocean`        | `#087d83`                         | Links, active navigation, focus and compliance accents |
| `--ky-orange`       | `#c95019`                         | Primary procurement actions and section markers        |
| `--ky-orange-light` | `#f7e4d8`                         | Demo and procurement badges                            |
| `--ky-bg`           | `#f4f6f7`                         | Page background                                        |
| `--ky-line`         | `#dce4e7`                         | Borders and dividers                                   |
| `--ky-danger`       | `#b42b2b`                         | Validation and destructive states                      |
| `--ky-radius`       | `8px`                             | Standard card and control radius                       |
| `--ky-shadow-soft`  | `0 14px 36px rgb(16 44 64 / 11%)` | Floating panels and menus                              |

Legacy aliases (`--navy`, `--ink`, `--muted`, `--ocean`, `--orange`, `--bg`, `--line`, `--danger`) remain mapped in `app/assets/css/main.css` for visual continuity.

## Typography and layout

- Base font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif`.
- Content container: maximum width `1280px`, horizontal padding `36px` (reduced on narrower viewports).
- Section rhythm: standard `.section` padding `45px 0`; new IA sections use `.ia-section` with `46px 0` and `.ia-section-muted` for alternating background bands.
- Page headers: dark maritime gradient (`.ia-page-head`) across full width with an eyebrow, H1, summary and action row.
- Grids: `.product-grid` for catalog cards; `.ia-grid-2/3/4` for IA card grids; `.category-grid` for the four primary categories. All dense grids use `minmax(0, 1fr)` to prevent overflow.

## Nuxt UI and Tailwind integration

- `app/app.vue` wraps the application in `<UApp>`.
- `app/app.config.ts` configures Nuxt UI primary `teal` and neutral `slate`.
- `app/assets/css/main.css` imports Tailwind CSS 4 and `@nuxt/ui` before design tokens and global primitives.
- Icons use local Lucide collection (`i-lucide-*`) via `<UIcon>`; no emoji is used as a structural icon.
- Component-specific adjustments stay in scoped styles where practical; shared primitives remain global.

## Component rules

- `AppHeader`: utility bar with global tagline and locale switcher; brand, global search and role-aware primary action; wrapping primary navigation with category menu and account menu.
- `AppFooter`: brand statement, demo boundary notice, category/resource/support link groups and copyright.
- `ProductCard`: image, category label, certifications, bilingual title, supplier, price/quote status, MOQ summary and RFQ link.
- `SupplierCard`: image, source/demo badge, verification/demo state, description, primary categories and profile link.
- `CategoryCard`: numbered category card with category image, name, description and link to category landing page.
- `KnowledgeCard`: order, category, localized title/description and guide link.
- `EditorialGrid`: demo editorial/exhibition cards with date, optional location, image, Demo badge and detail link.
- `AuthPanel`: shared buyer/supplier sign-in and registration experience with role-aware fields, validation and demo account fill.
- `DemoBadge`: explicit Demo or Brochure source marker; never used to imply real certification or live commercial availability.

## Interaction and accessibility

- All form controls have visible associated labels; icon-only controls use accessible names.
- Primary controls maintain a minimum 46px height; focus outlines use the ocean token.
- Error states combine color with text messages and `aria-invalid`; validation moves focus to the first invalid control.
- Tables use `<th scope="row">` for row labels; status values include text labels.
- Responsive layouts are verified at 375, 768, 1280 and 1440 widths with no horizontal overflow.
- `prefers-reduced-motion` disables non-essential card/transform transitions.

## Truthfulness and content labels

- Brochure-sourced boats display quote-only commercial terms and missing facts as not provided; no demo prices, MOQ, lead time or certification are invented.
- Brochure supplier profiles use the "Brochure source / Pending manufacturer confirmation" labels and never display a verified badge.
- Demo suppliers, demo products, demo news and demo exhibitions display explicit Demo labels.
- The MSDS link is a sample placeholder (`/files/msds-sample.txt`), not a real safety document.
