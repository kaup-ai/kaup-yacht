# kaup-yacht invariants to preserve during migration

Sources: existing `tests/*.test.cjs` (48 passing on 2026-12-19), `docs/yacht-content-update.md`, `docs/gospel-poseidon-content-update.md`, `docs/prd3-verification.md`, `docs/my-rfq-verification.md`, `docs/role-rfq-verification.md`.

## Catalog and data invariants

- 4 categories: `boats`, `equipment`, `coatings`, `services`; 13 subcategories total (boats 4, equipment 3, coatings 3, services 3); 17 category fields (boats 5, equipment 3, coatings 6, services 3).
- 57 products: `boats` 45, and 4 each for `equipment`, `coatings`, `services`; every category/subcategory field label has zh + en; every referenced media file exists.
- 305 runtime WebP files under current `assets/media/`; moving to `public/images/` must preserve file bytes/count.
- 326 UI i18n pairs in `js/i18n.js`, each with non-empty zh and en strings.
- Product ids are stable identifiers; old `product.html?id=<id>` links must resolve to `/products/<id>` or a recorded redirect.

## Boat and brochure truthfulness anchors

- All 45 boats: `trade` undefined, `certifications: []`, `supplier.verified: null`, `parameters.specs.length >= 2`, every `media` entry is a yacht gallery WebP. Boats are quote-only; do not invent prices/MOQ/lead times/Incoterms/certificates.
- Missing source facts must remain `null` (not demo values): examples verified by existing tests include:
  - `ow-53`: `parameters.speed === null`
  - `haifa-dz1600-45`: `parameters.power === null`
  - `poseidon-customs`: `parameters.length === null`
  - `gospel-house-boat`: `parameters.length === null` and `parameters.speed === null`
- Gallery completeness: existing `tests/static.test.cjs` contains exact expected gallery counts for all 45 boats (e.g. `ow-s60` 54 images, `ow-x62` 16, `ow-53` 16, `haifa` variants 3 each, `gospel` models 2–12, `poseidon` lines 2–5); preserve all counts and unique file paths.
- Source copy anchors:
  - `ow-s60` English description has 5 paragraphs and includes “Crafted to perfection” and “unrivaled comfort and sophistication”; Chinese includes “动力双体游艇”, “主卧舱”, “沙龙区”.
  - `ow-x62` English includes “nothing short of extraordinary” and “effortlessly glides through the waters”; Chinese includes “非同凡响”, “操控表现”.
  - `ow-53` English includes “ensures an unforgettable experience”; Chinese includes “尽兴而归” and “单台功率 440 马力”.
  - All `haifa` boats include “All-Round Pioneer” (en) and “近海作业的全能先锋” (zh).
  - `gospel-easy-craft-625` includes “multi-purpose aluminum fishing boat” (en) and “6.25 m” (zh).
  - `gospel-center-cabin-1100` includes “hull length exceeds the printed overall length” (en); preserve the source anomaly rather than silently correcting it.
  - `poseidon-customs` Chinese includes “不使用演示值”.
- Gospel 19 products and Poseidon 11 products: `parameters.material === "Aluminum"`, `parameters.power === null`, `trade` undefined; supplier product counts are 19 and 11 respectively.
- Value anchors: `gospel-easy-craft-750` length 7.7; `gospel-catamaran-880` length 8.8; `gospel-center-cabin-1100` length 11; `poseidon-border-patrol` speed 60.
- 8 supplier ids: `oceanwalker` (3), `haifa` (12), `gospel` (19), `poseidon` (11) are brochure brands with `verified: null`; `s1`–`s4` are demo suppliers with `verified: true` and 3 demo products each.

## Filtering, sorting, pagination and validation invariants

- Filters: AND across category, subcategory, certifications/query/parameter fields; OR within the same enum field; numeric ranges inclusive; missing/empty values fail active numeric ranges; unknown category returns 0 results; invalid range returns 0.
- Technical keywords match parameter values and bilingual product text; relevance prioritizes title matches over description-only matches.
- Sorting: `price` ascending uses `trade.price_min`; quote-only products sort after priced products; `updated` descending; `relevance` by title/body score. Sorting must not mutate inputs.
- Page number normalization: `pageNumber("1.5")`, `pageNumber("Infinity")`, `pageNumber("-1")` all return 1.
- Product validation: zh/en title and description are required; `coatings` additionally requires compliance keys `afs`, `voc`, `msds`, `un_number`, `hazard_class`, `transport` (draft may be incomplete and structurally valid; submitted coatings items must pass).
- Certificate records keep the previous filename when no new file is chosen; a replacement file name takes precedence.

## Inquiry and buyer-tracking invariants

- RFQ status machine: `submitted → viewed → replied`; viewing a replied inquiry never downgrades it; blank replies are rejected; replies persist trimmed message, attachments and timestamp.
- Buyer “我的询盘” selects records only where `buyer.id` matches the current logged-in buyer id; guest, supplier, and empty buyer id cannot read buyer records; legacy records missing `buyer.id` are excluded from buyer list but remain available to supplier inbox.
- Buyer list status filter and ascending date sort work without rewriting shared records; viewing buyer details does not call `viewRfq` or mutate storage; optional legacy fields (e.g. `target_country`) are accepted.
- Malformed/corrupt inquiry records (invalid buyer, quantity, status, attachments, reply) must be rejected before rendering and must never be overwritten; damaged storage returns explicit error, not empty/success.
- New inquiries may omit `target_country` and `expected_delivery`; taxonomy (`category_id`, `subcategory_id`) and product context are retained. Changing category in RFQ cancels product association to avoid conflict.

## Account, registration, profile and role invariants

- Roles: buyer can buy (procurement) but not sell; supplier can sell but not buy; guest/买家/供应商 page-level guards preserve login redirect + safe return behavior. Keep current role/verification display semantics; do not introduce a new hard block that contradicts current behavior unless specified.
- Supplier registration validates company fields, contact, position, phone, email, country, password confirmation, main categories, terms and supplier terms; buyer registration validates name/company/email/country/password/confirm/terms.
- Email/website formats validated; website must use http/https; profile write requires company, country, contact, email.
- Supplier profiles: current supplier never receives another company profile; supplier cannot write another supplier profile; editing company never deletes `password_hash`; malformed profiles cannot be silently overwritten; profile write failure rolls back linked account update.
- Profile revisions: draft edit restores unless reusable company profile was updated (`profile_revision` / `created_at` comparison); submitting profile syncs account and profile with rollback on failure.
- `safeReturn` only accepts local html page paths with optional query; never external URLs/protocols; query merging must not create a second `?`.
- Validation UX: scroll first invalid field into view and focus it; checkbox-group validation marks every option without crashing.

## Storage and failure invariants

- Old `localStorage` keys: `marine_lang`, `current_user`, `accounts`, `supplier_profile`, `draft_products`, `rfq_drafts`.
- Malformed JSON, wrong-shape records, unavailable storage and quota failures must be observable; writes must fail loudly and never report success.
- Blocked browser storage must not crash startup; corrupt stored records must not be overwritten by empty defaults.
- New site should use versioned `ky_*_v1` keys with one-time validated migration; old keys stay intact for rollback.
- Cross-tab synchronization and language switch should preserve current data/context where applicable.

## Legacy page and route mapping

- `index.html` → `/`; `products.html` → `/products`; `product.html?id=X` → `/products/X`; `company.html` → `/company`; `rfq.html` → `/rfq`; `publish.html` → `/publish`; `supplier.html` → `/supplier`; `buyer-auth.html` → `/auth/buyer`; `supplier-auth.html` → `/auth/supplier`; `my-rfq.html` → `/my-rfq`; `inbox.html` → `/inbox`.
- Preserve query parameters that carry filter, sort, page, product, tab, and return context; do not carry old `lang` into new query strings (map to `/zh` prefix when `lang=zh`).

