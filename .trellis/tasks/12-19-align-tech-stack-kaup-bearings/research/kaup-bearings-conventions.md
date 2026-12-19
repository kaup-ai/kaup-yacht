# kaup-bearings engineering conventions to mirror

Source: kaup-bearings `.trellis/spec/frontend/*.md`, `.trellis/tasks/11-05-kaup-bearings-platform/design.md`, and verified source files (2026-12-19).

## Directory and layer boundaries

- `shared/` owns cross-layer domain types, fixtures and pure functions; it must not import Vue, Nuxt composables, browser APIs or Nitro APIs.
- Nuxt app and Nitro code import `shared/` through `#shared/...`.
- `app/` owns layout, navigation, pages, Nuxt UI/Tailwind components, composables and locale-aware links.
- `server/routes/` owns Nitro endpoints such as `robots.txt` and `sitemap.xml`.
- `i18n/locales/` owns English and Chinese message catalogues.
- `content/knowledge/` owns bilingual Nuxt Content Markdown; frontmatter is validated by Zod in `content.config.ts`.
- `public/images/` owns runtime WebP imagery; docs and prompt records stay under `docs/`.
- `tests/` owns Node contract and integration tests.

## Vue and component conventions

- Use `<script setup lang="ts">`, a semantic template, then `<style scoped>`.
- Shared components accept strongly typed props using shared domain types.
- Global design tokens and shared primitives live in `app/assets/css/main.css`; component-specific styles stay scoped.
- Use Nuxt UI and local Lucide icons; never use emoji as control/structural icons.
- Use CSS grid with `minmax(0, 1fr)` for dense catalog layouts; avoid fixed desktop widths.
- Verify 375, 768 and 1440 viewport widths (this project also checks 1280).
- Every form control has a visible associated label; icon-only controls have an accessible name.
- Primary workflow controls reach 44px; status must include text (not color alone); respect `prefers-reduced-motion`.
- Commercial demo content displays a Demo label and must not be presented as live stock, verified certification or a firm quotation.

## Composable conventions

- Name composables `useXxx`; return refs, readonly errors and explicit functions.
- Register browser-only work in `onMounted(load)`; SSR must render a safe logged-out or empty state and must not access `window`.
- Keep filtering, status transitions, permission checks, validation and SEO path logic in `shared/utils` so they are testable with Node and reusable.
- Call the project SEO composable once per public page with title, description, path and index policy; do not duplicate canonical/hreflang markup manually.

## State and persistence conventions

- Catalog filters are URL state: survive reloads through query parameters and render consistently on the server.
- Browser demo state lives in versioned `localStorage` keys and only through `app/composables/useBrowserStore.ts`.
- The adapter returns a discriminated result:

```ts
type StoreResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: 'unavailable' | 'invalid' | 'quota' }
```

- Never report success when `ok` is false; leave corrupt records intact and show an error/retry path.
- Cross-tab synchronization listens to `storage` events and cleans up listeners.
- Public catalog and technical content are typed fixtures rendered by Nitro; there is no production API or database in the prototype.

## TypeScript conventions

- Strict mode is enabled.
- Avoid `any`; use `unknown` plus guards for external/browser payloads.
- Use discriminated result types for recoverable storage failures.
- Validate product/category/supplier/knowledge references and image paths in tests.
- Do not define parallel payload interfaces in pages/components; reuse shared contracts.
- Shared utilities use pure functions; do not mutate stored records when rendering/filtering.

## SEO conventions

- Canonical base comes from `runtimeConfig.public.siteUrl`; this project defaults to `https://kaupyacht.com` and also supports `NUXT_PUBLIC_SITE_URL`.
- Each localized page outputs canonical, reciprocal `hreflang` (en, zh-CN, x-default), Open Graph, Twitter, robots and applicable JSON-LD.
- Public indexable pages must contain initial server HTML with H1, copy, specifications/internal links; do not rely on client-only rendering for indexable content.
- Demo commercial/news/exhibition/private pages use `noindex, follow` and stay out of the sitemap.
- Sitemap and robots are Nitro server routes derived from shared path helpers and route data.

## Quality and forbidden patterns

- Required commands (after implementation): `pnpm test`, `pnpm typecheck`, `pnpm lint`, `pnpm build`; this project also runs `pnpm format:check` and `pnpm preview` verification.
- Test coverage must include catalog filtering/search/sorting, RFQ validation and status monotonicity, account/role/permission rules, locale key parity, canonical/sitemap contracts, data references/counts and image existence, bilingual content presence.
- Browser checks: 375/768/1280/1440 widths, no horizontal overflow, above-fold images load, keyboard order and visible focus, buyer RFQ → supplier inbox/reply → buyer status loop, supplier profile/draft/publish checks.
- Forbidden: client-only rendering of indexable public content; unlabeled controls or emoji structural icons; direct `localStorage` access outside the browser-store adapter; presenting fictional commercial data as real; fabricating brochure supplier facts.

