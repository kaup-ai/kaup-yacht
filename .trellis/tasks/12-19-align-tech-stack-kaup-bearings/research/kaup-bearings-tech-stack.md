# kaup-bearings tech stack and product IA research (2026-12-19)

## Scope decision

User selected **B** on 2026-12-19: align both the technology stack and product information architecture / content with kaup-bearings, while preserving kaup-yacht's existing business capabilities and maritime visual direction.

## Target package and scripts (verified from C:\workspace\kaup\kaup-bearings\package.json)

- name: `kaup-bearings`, version `0.1.0`, private `true`, license `UNLICENSED`, type `module`
- packageManager: `pnpm@10.28.2`
- scripts: `dev` (nuxt dev), `build` (nuxt build), `preview` (nuxt preview), `postinstall` (nuxt prepare), `test` (node --test tests/*.test.ts), `typecheck` (nuxt typecheck), `lint` (eslint .), `format` (prettier --write .), `format:check` (prettier --check .)
- dependencies: `@iconify-json/lucide ^1.2.150`, `@nuxt/content ^3.16.2`, `@nuxt/ui ^4.12.0`, `@nuxtjs/i18n ^10.0.0`, `nuxt ^4.6.3`, `tailwindcss ^4.3.3`
- devDependencies: `@nuxt/eslint ^1.17.0`, `@types/node ^26.6.6`, `better-sqlite3 ^13.0.3`, `eslint ^10.14.0`, `prettier ^3.9.10`, `typescript ^6.0.3`, `vue-tsc ^3.3.14`

## Target configuration patterns

- `nuxt.config.ts`: compatibilityDate `2026-06-30`; devtools enabled; modules `@nuxt/ui`, `@nuxt/content`, `@nuxtjs/i18n`, `@nuxt/eslint`; `ui.fonts: false`; global CSS `~/assets/css/main.css`; `runtimeConfig.public.siteUrl`; i18n default `en`, `prefix_except_default`, locales `en`/`zh`, langDir `locales`, browser detection off; `routeRules: { '/api/**': { cors: false } }`; TypeScript `strict: true`, `typeCheck: false`; Nitro prerender `crawlLinks: false`; app head viewport/theme-color/favicon.
- `content.config.ts`: Nuxt Content `defineCollection` with Zod schema for bilingual knowledge pages.
- `eslint.config.mjs`: wraps generated `.nuxt/eslint.config.mjs` and disables `vue/multi-word-component-names`.
- `tsconfig.json` extends `./.nuxt/tsconfig.json`.
- `.env.example`: `NUXT_PUBLIC_SITE_URL` (domain to be confirmed).
- `.gitignore` excludes `node_modules`, Nuxt/Nitro outputs, `.env`, logs, coverage, caches, editor files, secrets.

## Target directory boundaries

```text
app/
  app.config.ts, app.vue
  assets/css/main.css
  components/ (AppHeader, AppFooter, AppLogo, AuthPanel, cards, locale switcher, section head)
  composables/ (useBrowserStore, useDemoSession, useMarketplace, useLocalized, use*Seo)
  layouts/default.vue
  pages/ (file routes incl. category, products/[slug], suppliers/[slug], knowledge/[slug], news/[slug], exhibitions/[slug], auth/{buyer,supplier}, workspace pages)
shared/
  types/catalog.ts
  utils/ (catalog.ts, seo.ts, workspace.ts)
  data/ (taxonomy.ts, products.ts, suppliers.ts, knowledge.ts, editorial.ts)
server/routes/ (robots.txt.ts, sitemap.xml.ts)
i18n/locales/ (en.json, zh.json)
content/knowledge/ (.en.md / .zh.md)
public/images/ (runtime WebP media)
tests/*.test.ts
docs/, design-system/
```

- `shared/` must stay framework-free and is consumed via `#shared/...` from app and Nitro.
- `useBrowserStore.ts` is the only localStorage adapter and returns `StoreResult<T>` with error codes `unavailable | invalid | quota`; reads/writes gated by `import.meta.client`.
- Browser-dependent init runs in `onMounted` inside composables; SSR renders safe empty/logged-out states.
- Pure filter/sort/RFQ status validation lives in `shared/utils/catalog.ts`; permissions in `shared/utils/workspace.ts`; SEO path helpers in `shared/utils/seo.ts`.
- SEO composable sets title, html lang, canonical, reciprocal hreflang, x-default, robots, OG/Twitter, optional JSON-LD; URL base from `runtimeConfig.public.siteUrl`.
- `server/routes/robots.txt.ts` and `sitemap.xml.ts` use `useRuntimeConfig(event)` and shared path helpers.
- Tests use Node built-in runner directly on `shared/*.ts` modules and read `i18n/locales/*.json` + `public` assets.

## Target test inventory

- `tests/catalog.test.ts`, `content.test.ts`, `data-contract.test.ts`, `assets.test.ts`, `locale.test.ts`, `seo.test.ts`, `workspace.test.ts`.

## Product IA inventory (verified from kaup-bearings source)

- **Home** (`app/pages/index.vue`): hero with model/dimension search, platform fact strip, category directory, featured products, application scenarios, supplier network, knowledge/editorial content, RFQ CTA band.
- **Categories** (`app/pages/bearings/[category].vue`): 8 primary category landing pages, server-rendered with H1, category introduction, subcategories, selection guidance, applications, FAQ, product/supplier/knowledge entry points.
- **Catalog and product detail**: `/products` and `/products/[slug]` with URL filters, empty/reset state, specifications, supplier card, related products.
- **Suppliers** (`app/pages/suppliers/index.vue`, `suppliers/[slug].vue`; `shared/data/suppliers.ts` has 12 records): directory with search/category filter; profiles show business type, primary capabilities, processes, quality systems, inspection, precision capability, export markets, lead time, products and related suppliers. Every record carries `demo: true` and Demo labels.
- **Knowledge** (`app/pages/knowledge/index.vue`, `knowledge/[slug].vue`; `shared/data/knowledge.ts` + `content/knowledge/*.en.md / *.zh.md`): 7 bilingual topics; each topic has `order`, localized title/description, `categorySlug`; Markdown body in English and Chinese; Zod schema in `content.config.ts` validates frontmatter (`title`, `description`, `language`, `translationKey`, `order`, `categorySlug`).
- **News and exhibitions** (`shared/data/editorial.ts`): 4 demo news entries and 4 demo exhibition entries; each has `slug`, localized title/summary, date, optional localized location, image, `demo: true`. Pages: `/news`, `/news/[slug]`, `/exhibitions`, `/exhibitions/[slug]`; content clearly labelled demo.
- **Applications** (`shared/data/editorial.ts`): 7 application scenarios with slug, localized name, Lucide icon name and image.

## kaup-bearings indexing policy (from design.md and tests)

- Indexable: `/`, `/bearings/:category`, `/knowledge`, `/knowledge/:slug`.
- `noindex, follow`: `/products`, `/products/:slug`, `/suppliers`, `/suppliers/:slug`, `/news`, `/news/:slug`, `/exhibitions`, `/exhibitions/:slug`, `/rfq`, `/my-rfq`, `/inbox`, `/publish`, `/supplier`, `/company`, `/auth/*`.
- `sitemap.xml` includes only home, category pages, knowledge index and knowledge topics in English and Chinese (`shared/utils/seo.ts` `buildSitemapPaths`).
- Tests (`tests/seo.test.ts`) explicitly assert sitemap excludes `products|suppliers|news|auth|rfq|inbox`.
- Every demo commercial/detail page displays Demo labels; no fabricated live availability or certified claims.

## Current kaup-yacht inventory (verified 2026-12-19)

- 11 HTML entries: `index.html`, `products.html`, `product.html`, `company.html`, `rfq.html`, `publish.html`, `supplier.html`, `supplier-auth.html`, `buyer-auth.html`, `my-rfq.html`, `inbox.html`.
- 15 classic JS files under `js/`; shared style `assets/styles.css` (~41 KB); no `package.json` or build config.
- Data: 4 categories, 13 subcategories, 17 category fields; 57 products (45 boat brochure entries, 4 equipment, 4 coatings, 4 services); 305 WebP runtime files (~22.2 MB) under `assets/media/`.
- Suppliers (8):
  - Brochure brands: `oceanwalker` (3), `haifa` (12), `gospel` (19), `poseidon` (11); `verified` is `null`, limited facts only.
  - Demo suppliers: `s1` Hailan Boat Manufacturing / 海岚船艇制造有限公司, `s2` Voyager Boat Equipment / 远航船艇装备有限公司, `s3` Bluebay Boat Technology / 蓝湾船艇技术有限公司, `s4` SeaGuard Boat Services / 海固船艇服务有限公司; 3 products each, `verified: true`, demo trade data and demo certificate numbers.
- Bilingual UI dictionary: `js/i18n.js` with 326 key pairs (zh/en).
- localStorage keys currently used: `marine_lang`, `current_user`, `accounts`, `supplier_profile`, `draft_products`, `rfq_drafts`.
- Baseline tests: `node --test tests/*.test.cjs` — 48 passed, 0 failed (2026-12-19).
- Current docs capture content invariants: `docs/yacht-content-update.md`, `docs/gospel-poseidon-content-update.md`, `docs/prd3-verification.md`, `docs/my-rfq-verification.md`, `docs/role-rfq-verification.md`.

## Environment/tooling findings

- Node `v26.15.1` and npm `11.21.3` installed; Python `3.14.11` installed for Trellis scripts.
- `pnpm` is not currently installed and `corepack` was not found on PATH; implementation must install/enable `pnpm@10.28.2`.
- kaup-bearings currently has no `node_modules` or `.nuxt` on disk; install is required for local verification after scaffolding.

## Planning implications

- Migration is complex (framework change + 11 existing pages + new IA modules + 57 products + 305 images + state/i18n/SEO/content), so `prd.md`, `design.md` and `implement.md` are required before `task.py start`.
- Preserve kaup-yacht product scope and visual identity while adding kaup-bearings-aligned IA surfaces.
- Phased migration: scaffold/config -> shared types/data/assets -> app shell/i18n/components -> public discovery pages (home, categories, products, suppliers, knowledge, news, exhibitions) -> auth/workspace/RFQ workflows -> SEO/server routes -> test migration/quality gate -> legacy cleanup/docs/license.
- Keep data and logic migration testable via Node tests before wiring UI; compare against the 48-test baseline and content invariants.

