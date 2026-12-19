# kaup-yacht 技术栈与产品信息架构对齐 - 技术设计

## Architecture

采用单一 Nuxt 4 应用：

```text
Browser / crawler
  → Nitro SSR（公开首页、类目、知识、产品、供应商、资讯、展会）
  → Vue 3 + Nuxt UI + Tailwind CSS 4 交互层
  → shared/ 纯 TypeScript 领域数据与纯函数
  → useBrowserStore 浏览器存储适配层（localStorage）
```

- 公开发现页与知识内容由 Nitro SSR 输出可索引 HTML；私有工作台（My RFQ、Inbox、Publish、Supplier、Company、Auth）在 SSR 输出安全空态，在客户端通过 `onMounted` 加载浏览器状态，统一 `noindex, follow`。
- 站点 canonical 基础域名为 `https://kaupyacht.com`，通过 `runtimeConfig.public.siteUrl` 暴露并以 `NUXT_PUBLIC_SITE_URL` 覆盖。
- 不引入真实后端、数据库或生产鉴权；演示数据与浏览器状态边界不变。

## Directory layout

```text
kaup-yacht/
  app/
    app.config.ts
    app.vue
    assets/css/main.css
    components/
      AppHeader.vue, AppFooter.vue, AppLogo.vue, LocaleSwitcher.vue
      SectionHead.vue, ProductCard.vue, SupplierCard.vue, CategoryCard.vue
      EditorialGrid.vue, DemoBadge.vue, AuthPanel.vue, GalleryViewer.vue
    composables/
      useBrowserStore.ts, useLocalized.ts, useYachtSeo.ts
      useDemoSession.ts, useMarketplace.ts, useCatalogFilters.ts
    layouts/default.vue
    pages/
      index.vue
      categories/[category].vue
      products/index.vue, products/[slug].vue
      suppliers/index.vue, suppliers/[slug].vue
      knowledge/index.vue, knowledge/[slug].vue
      news/index.vue, news/[slug].vue
      exhibitions/index.vue, exhibitions/[slug].vue
      auth/buyer.vue, auth/supplier.vue
      company.vue, publish.vue, supplier.vue
      rfq.vue, my-rfq.vue, inbox.vue
  shared/
    types/catalog.ts
    data/taxonomy.ts, products.ts, suppliers.ts, knowledge.ts, editorial.ts
    utils/catalog.ts, inquiries.ts, accounts.ts, seo.ts, workspace.ts
  server/
    middleware/legacy-redirects.ts
    routes/robots.txt.ts, sitemap.xml.ts
  i18n/locales/en.json, zh.json
  content/knowledge/*.en.md, *.zh.md
  public/
    favicon.svg, og-kaup-yacht.webp
    images/products/, images/yachts/, images/categories/, images/scenes/
  tests/*.test.ts
  design-system/kaup-yacht/MASTER.md
  docs/（现有文档 + 新验证记录）
  nuxt.config.ts, content.config.ts, tsconfig.json, eslint.config.mjs
  package.json, pnpm-lock.yaml, .env.example, .gitignore, LICENSE, README.md
```

旧 `*.html`、`js/`、`mock/` 与 `assets/` 运行时文件在 Phase 6 等价验证通过后删除；原图片先迁移到 `public/images/`，不重新编码，保证 305 张图片内容与数量不变。

## Toolchain and configuration

### Dependencies and scripts

`package.json` 与 kaup-bearings 对齐：

- `dependencies`：`@iconify-json/lucide ^1.2.150`、`@nuxt/content ^3.16.2`、`@nuxt/ui ^4.12.0`、`@nuxtjs/i18n ^10.0.0`、`nuxt ^4.6.3`、`tailwindcss ^4.3.3`。
- `devDependencies`：`@nuxt/eslint ^1.17.0`、`@types/node ^26.6.6`、`better-sqlite3 ^13.0.3`、`eslint ^10.14.0`、`prettier ^3.9.10`、`typescript ^6.0.3`、`vue-tsc ^3.3.14`。
- `name` 为 `kaup-yacht`，`version` `0.1.0`，`private: true`，`license: "UNLICENSED"`，`type: "module"`，`packageManager: "pnpm@10.28.2"`。
- 脚本：`dev`、`build`、`preview`、`postinstall`（`nuxt prepare`）、`test`（`node --test tests/*.test.ts`）、`typecheck`（`nuxt typecheck`）、`lint`（`eslint .`）、`format`、`format:check`。

若安装时 Nuxt 4 / Nuxt UI 4 / Tailwind 4 组合存在 API 或 peer 兼容问题，优先锁定 kaup-bearings 当前使用的版本区间并在 PR 中记录偏差，不擅自降级框架。

### Nuxt config

`nuxt.config.ts` 对齐 kaup-bearings：

- `compatibilityDate: '2026-06-30'`、`devtools: { enabled: true }`。
- `modules: ['@nuxt/ui', '@nuxt/content', '@nuxtjs/i18n', '@nuxt/eslint']`、`ui: { fonts: false }`。
- `css: ['~/assets/css/main.css']`。
- `runtimeConfig.public.siteUrl: 'https://kaupyacht.com'`。
- `i18n`：`defaultLocale: 'en'`、`strategy: 'prefix_except_default'`、`locales` 为 `en` / `zh`（`en-US` / `zh-CN`）、`langDir: 'locales'`、`detectBrowserLanguage: false`。
- `routeRules: { '/api/**': { cors: false } }`。
- `typescript: { strict: true, typeCheck: false }`（类型检查由 `pnpm typecheck` 显式执行）。
- `nitro: { prerender: { crawlLinks: false } }`。
- `app.head`：`htmlAttrs.lang`、`viewport`、`theme-color`、`/favicon.svg`。

### Content, lint and formatting

- `content.config.ts` 定义 `knowledge` collection（`type: 'page'`、`source: 'knowledge/**/*.md'`），Zod schema：`title`、`description`、`language`（`en | zh`）、`translationKey`、`order`、`categorySlug`。
- `eslint.config.mjs` 包装 `./.nuxt/eslint.config.mjs` 并关闭 `vue/multi-word-component-names`。
- 新增 `.prettierrc.json`（`singleQuote: true`、`semi: false`、`trailingComma: "all"`、`printWidth: 100`）与 `.prettierignore`（忽略 `.nuxt`、`.output`、`node_modules`、`pnpm-lock.yaml`、`public/images`、`docs/screenshots` 等），使 `pnpm format:check` 可稳定执行。
- `.env.example` 写 `NUXT_PUBLIC_SITE_URL=https://kaupyacht.com`；`.gitignore` 对齐 kaup-bearings 并保留现有忽略项。
- `LICENSE` 使用与 kaup-bearings 相同的 Dalian Kaup Technology Co., Ltd. Proprietary License。

## Routing and information architecture

| 新路由（英文 / 中文） | 来源 | 渲染与索引 |
| --- | --- | --- |
| `/`、`/zh` | `index.html` | SSR，可索引 |
| `/categories/[category]`、`/zh/categories/[category]` | 新增（4 类） | SSR，可索引 |
| `/products`、`/zh/products` | `products.html` | SSR + 客户端筛选/分页，`noindex, follow` |
| `/products/[slug]`、`/zh/products/[slug]` | `product.html?id=...` | SSR，`noindex, follow` |
| `/suppliers`、`/zh/suppliers` | 新增 | SSR + 客户端筛选，`noindex, follow` |
| `/suppliers/[slug]`、`/zh/suppliers/[slug]` | 新增（8 个） | SSR，`noindex, follow` |
| `/knowledge`、`/zh/knowledge` | 新增 | SSR，可索引 |
| `/knowledge/[slug]`、`/zh/knowledge/[slug]` | 新增（7 个） | SSR，可索引 |
| `/news`、`/news/[slug]`（及 `/zh/...`） | 新增演示内容（4 条） | SSR，`noindex, follow` |
| `/exhibitions`、`/exhibitions/[slug]`（及 `/zh/...`） | 新增演示内容（4 条） | SSR，`noindex, follow` |
| `/auth/buyer`、`/auth/supplier`（及 `/zh/...`） | `buyer-auth.html` / `supplier-auth.html` | 私有，`noindex, follow` |
| `/company` | `company.html` | 私有，`noindex, follow` |
| `/publish` | `publish.html` | 私有，`noindex, follow` |
| `/supplier` | `supplier.html` | 私有，`noindex, follow` |
| `/rfq` | `rfq.html` | 私有，`noindex, follow` |
| `/my-rfq` | `my-rfq.html` | 私有，`noindex, follow` |
| `/inbox` | `inbox.html` | 私有，`noindex, follow` |
| `/robots.txt`、`/sitemap.xml` | 新增 Nitro 路由 | 文本 / XML |

- 所有页面通过 `useLocalePath()` 生成语言感知链接；语言切换保留当前路径与查询参数。
- 产品 slug 使用既有 `id`（如 `ow-s60`、`gospel-easy-craft-625`、`p05`），新增 `slug` 字段与 `id` 一致，保证旧 `product.html?id=` 可直接映射。
- 供应商 slug：画册品牌使用 `oceanwalker`、`haifa`、`gospel`、`poseidon`；演示供应商使用描述性 slug（如 `hailan-boat`、`voyager-equipment`、`bluebay-technology`、`seaguard-services`），产品上保留 `supplier.id` 并增加 `supplierSlug` 映射。
- 无效类目/产品/供应商/知识/内容 slug 通过 `createError({ statusCode: 404 })` 返回 404；空搜索结果展示可见空状态与重置入口。

### Legacy redirects

新增 `server/middleware/legacy-redirects.ts` 处理旧 `*.html` 链接，使用 302 临时重定向以降低原型切换阶段缓存风险，并在上线阶段再决定是否改为 301：

| 旧路径 | 新路径 |
| --- | --- |
| `/index.html` | `/` |
| `/products.html?…` | `/products?…` |
| `/product.html?id=X` | `/products/X`（无 id 时到 `/products`） |
| `/company.html` | `/company` |
| `/rfq.html?…` | `/rfq?…` |
| `/publish.html` | `/publish` |
| `/supplier.html` | `/supplier` |
| `/buyer-auth.html?…` | `/auth/buyer?…` |
| `/supplier-auth.html?…` | `/auth/supplier?…` |
| `/my-rfq.html` | `/my-rfq` |
| `/inbox.html` | `/inbox` |

保留除 `lang` 外的查询参数；若旧 URL 带 `lang=zh`，目标路径加 `/zh` 前缀。中间件仅匹配 `.html` 路径，不影响新站点路由与静态资源。

## Domain model and data

### Existing records (preserved semantics)

- `Product`：保留现有字段语义——`id`、`slug`、`category_id`、`subcategory_id`、`i18n`（`zh/en` 的 `title/description`）、`media`、`parameters`、`certifications`、`compliance`、`supplier` 快照、可选 `trade`、`updated_at`、`status`。整船 `trade` 为 `undefined`、`certifications: []`、`supplier.verified: null`，`parameters.specs` 保留双语键值与原始描述文本；配件/涂装/服务保留演示 `trade`、证书编号与涂装 `compliance` 字段。
- `Category`：保留现有 `id`、`name`、`description`、`subcategories`、`fields`，新增类目落地内容：`slug`、`number`、`summary`、`introduction`、`selectionNotes`、`applications`、`faq`、`image`。
- `Inquiry/RFQ`：保留 `id`、`product_id?`、`category_id`、`subcategory_id`、`buyer`（含 `id`、`company`、`country` 等）、`quantity`、`expected_delivery?`、`incoterms?`、`message`、`attachments`、`status`、`created_at`、`reply?`、旧记录可选 `target_country?`；附件只保存 `{ name, type?, size }` 元数据占位。
- `DraftProduct`：保留现有供应商草稿字段、`supplier_id`、`supplier` 快照、`profile_revision?`、`status`（`draft | published`）与合规校验契约。
- `Account / SupplierProfile`：保留买家/供应商字段、`verification_status`（`pending | verified | rejected`）、`profile_revision`、`main_categories`、`photos`、`certifications`、`intro`、`password_hash` 与 `supplier_id` 绑定关系。

### New IA entities

- `Supplier`（`shared/data/suppliers.ts`，8 条）：`slug`、`sourceId`、`name: LocalizedText`、`country?`、`city?`、`description?`、`businessType?`、`primaryCategories`、`processes`、`qualitySystems`、`inspection`、`precisionCapability?`、`markets`、`leadTime?`、`verified: boolean | null`、`demo: boolean`、`source: 'brochure' | 'demo'`、`image`。
  - `s1`–`s4`：`demo: true`、`verified: true`（界面始终带 Demo 徽章），资料从现有演示产品与类目能力整理，不引入外部真实商业声明。
  - `oceanwalker`、`haifa`、`gospel`、`poseidon`：`demo: true`（目录整体为原型展示）、`verified: null`、`source: 'brochure'`；只填画册/现有数据可证实字段，未知字段省略或 `null`，界面显示“画册来源/待厂家确认/未提供”，不显示“已验证供应商”徽章。
- `KnowledgeTopic`（`shared/data/knowledge.ts`）：`slug`、`order`、`title: LocalizedText`、`description: LocalizedText`、`categorySlug`；正文存于 `content/knowledge/<slug>.en.md` 与 `<slug>.zh.md`，frontmatter 通过 Zod schema 校验。
- `EditorialEntry`（`shared/data/editorial.ts`）：`slug`、`title: LocalizedText`、`summary: LocalizedText`、`date`、`location?: LocalizedText`、`image`、`demo: true`；`news` 与 `exhibitions` 各至少 4 条。
- `ApplicationScenario`（`shared/data/editorial.ts`）：`slug`、`name: LocalizedText`、`icon`（`i-lucide-*`）、`image`、`description?: LocalizedText`；建议覆盖游艇/摩托艇、近海渔船、公务/巡逻艇、客运/旅游、钓鱼/游钓、码头养护等 6 个场景，复用现有图片资产。

### Knowledge topics (scope B)

首版规划 7 个双语主题（最终 slug 在实现时保持稳定）：

1. `boat-selection-parameters`：整船选型参数怎么读（长度、船宽、吃水、材质、动力、航速与配置差异）。
2. `hull-material-frp-aluminum`：玻璃钢与铝合金船体的适用场景与核对重点。
3. `propulsion-outboard-inboard`：舷外机、舷内外机与挂机配置的核对方法。
4. `equipment-compatibility`：配件/设备与船型、品牌、型号和规格的适配核对。
5. `coatings-afs-voc-compliance`：船用涂料 AFS、VOC、MSDS、UN 编号、危险等级与运输限制。
6. `rfq-export-delivery-checklist`：跨境船艇采购 RFQ、贸易术语、交期与验收信息清单。
7. `brochure-missing-specs`：画册缺失参数为何保持空值、如何向厂家核实与记录。

内容必须专业、客观、可核实；不编造法规结论或具体认证事实；通用采购建议与演示内容需在语气上区分。

### Editorial demo content

- 4 条演示资讯：围绕船艇选型、出口交付、养护与采购核对等主题，使用 `demo: true` 与 UI Demo 标签，日期/标题/摘要均为演示内容。
- 4 个演示展会：使用虚构活动名、演示日期与地点（或采用明确标注 Demo 的行业活动占位），不宣称是真实主办方或真实排期。
- 对应页面在标题区展示 Demo 标识；详情页 `noindex, follow`。

### Images and media mapping

现有 `assets/media/` 下 305 张 WebP 原样迁移到 `public/images/`，不改变二进制内容：

- `assets/media/yachts/*.webp` → `public/images/yachts/*.webp`（整船画廊）
- `assets/media/p01.webp`…`p16.webp` → `public/images/products/p01.webp`…`p16.webp`（非整船产品图片）
- `assets/media/{boats,equipment,coatings,services}{,-detail}.webp` → `public/images/categories/`
- `assets/media/hero.webp` → `public/images/scenes/hero.webp`
- 数据中的 `media`、类目 `image`、供应商/编辑内容图片路径同步改为 `/images/...`。
- 新增 `public/favicon.svg`（由现有品牌图形抽取）与 `public/og-kaup-yacht.webp`（1200×630 社交分享图，基于现有游艇视觉，不复制 kaup-bearings 图片）。

## Application state and browser persistence

### Adapter contract

`app/composables/useBrowserStore.ts` 是唯一允许访问 `localStorage` 的模块，导出：

```ts
export type StoreError = 'unavailable' | 'invalid' | 'quota'
export type StoreResult<T> =
  | { ok: true; value: T }
  | { ok: false; error: StoreError }
```

- 所有读写在 `import.meta.client` 下执行；SSR 返回安全默认值或 `{ ok: false, error: 'unavailable' }`（写入时）。
- 读取损坏的 JSON 返回 `invalid`；配额/权限异常返回 `quota` / `unavailable`；调用方不得把失败当成功。
- 版本化键：`ky_session_v1`、`ky_accounts_v1`、`ky_supplier_profile_v1`、`ky_drafts_v1`、`ky_rfqs_v1`。
- composable 使用 Nuxt `useState` 共享状态，在 `onMounted` 中加载；监听 `window` 的 `storage` 事件同步跨标签页变化，并在 `onBeforeUnmount` 清理监听器。

### Legacy migration

在读取新键不存在时，按以下映射只执行一次校验迁移，保留旧键不删除；新键写入成功后后续读取不再触碰旧键：

| 旧键 | 新键 | 说明 |
| --- | --- | --- |
| `current_user` | `ky_session_v1` | 校验对象字段，保留买家/供应商与审核状态 |
| `accounts` | `ky_accounts_v1` | 校验账户数组与角色 |
| `supplier_profile` | `ky_supplier_profile_v1` | 校验资料字段与版本号 |
| `draft_products` | `ky_drafts_v1` | 校验并保留草稿/已发布结构 |
| `rfq_drafts` | `ky_rfqs_v1` | 校验询盘记录、附件结构与回复 |
| `marine_lang` | 不迁移 | 新站采用路径式 `/zh/`，旧键保留但不驱动路由 |

- 校验逻辑放入 `shared/utils` 纯函数，返回 `StoreResult` 或明确错误；损坏旧数据不被覆盖，界面展示存储错误与重试。
- `localStorage` 迁移与记录验证需有单元测试（幂等、损坏数据、配额/不可用、旧记录缺 `buyer.id`）。

### Existing behavior contracts to preserve

- **角色权限**：`permissions(user)` 与页面守卫保持当前语义——买家不显示/不可使用供应商发布、商品管理、公司编辑、收件箱；供应商不发起买家采购，但可公开浏览；未登录访问私有页引导登录并保留 `return` 目标（只允许站内安全路径）。供应商注册为 `pending`，可查看状态并通过“模拟审核通过”变为 `verified`；保留当前不额外硬封锁发布/回复的行为，仅展示状态与入口限制。
- **账户与资料**：注册字段校验、密码确认、协议勾选、供应商主营类目必选、邮箱/网址校验、密码摘要（SHA-256，仅演示）、资料编辑/取消/保存、主营类目/资质/图片预览、`profile_revision` 优先规则、账户与资料同步写入失败时回滚、资料归属隔离、损坏资料阻止覆盖。
- **发布与草稿**：基本信息 → 供应商信息 → 技术参数/合规 → 认证 → 贸易信息的逻辑；类目模板与字段；图片仅本地预览与文件名占位；草稿恢复（除非企业资料版本更新）；草稿归属当前供应商；涂装必填 `afs`、`voc`、`msds`、`un_number`、`hazard_class`、`transport`，缺失时阻止提交并在对应字段提示。
- **RFQ / 收件箱 / 我的询盘**：商品上下文预填、类目/子类联动、切换类目取消冲突的 `product_id`；提交校验与附件占位；供应商收件箱未读计数、状态/时间筛选与排序、标记已读、非空回复、附件占位；状态单调 `submitted → viewed → replied`，查看已回复询盘不降级；买家“我的询盘”仅显示 `buyer.id` 等于当前买家 id 的记录，排除无 `buyer.id` 的旧记录，查看不修改原始存储；存储失败不覆盖数据并提供重试。

## Internationalization

- 所有 UI 文案使用 `@nuxtjs/i18n`；数据双语文本使用 `LocalizedText = { en: string; zh: string }` 与 `useLocalized().tr()`。
- 迁移 `js/i18n.js` 的 326 组词条到 `i18n/locales/en.json` 与 `zh.json`，按 `nav`、`common`、`home`、`catalog`、`product`、`suppliers`、`workspace`、`knowledge`、`news`、`exhibitions`、`seo` 等命名空间组织；新增文案同步补齐中英文。
- 英文为默认语言且位于根路径；中文位于 `/zh/`；LocaleSwitcher 通过 `switchLocalePath` 或等价逻辑保留当前 route 参数与查询条件；页面 `html lang` 与 `og:locale` 按语言输出。
- 测试递归展平两个 locale 文件，断言键集合一致、所有值为非空字符串、品牌键正确。

## SEO and indexing

### useYachtSeo

`app/composables/useYachtSeo.ts` 接受 `{ title, description, path, index?, image?, type?, jsonLd? }`，与 kaup-bearings 的 SEO composable 同构：

- `siteUrl = runtimeConfig.public.siteUrl || 'https://kaupyacht.com'`（去掉末尾 `/`）。
- `canonical` 指向当前语言路径；`alternate` 输出 `en`、`zh-CN`、`x-default`（英文）。
- 输出 `description`、`robots`（可索引：`index, follow, max-snippet:-1, max-image-preview:large`；否则 `noindex, follow, max-image-preview:large`）、`og:type`、`og:site_name`（`KAUP YACHT`）、`og:title/description/url/image`、`twitter:card/title/description/image` 与可选 JSON-LD。
- JSON-LD：首页 `Organization + WebSite`；类目页 `CollectionPage + BreadcrumbList`；知识详情 `TechArticle + BreadcrumbList`；演示商业详情页不输出 `Product/Offer` 或暗示真实可售的结构化声明。

### Indexability and sitemap

- 可索引：`/`、`/categories/{boats|equipment|coatings|services}`、`/knowledge`、`/knowledge/{slug}`（英文及 `/zh` 对应路径）。
- 不可索引（`noindex, follow`）：`/products`、`/products/:slug`、`/suppliers`、`/suppliers/:slug`、`/news`、`/news/:slug`、`/exhibitions`、`/exhibitions/:slug`、`/rfq`、`/my-rfq`、`/inbox`、`/publish`、`/supplier`、`/company`、`/auth/*`。
- `shared/utils/seo.ts` 提供 `sitePath(locale, path)`、`absoluteUrl(siteUrl, locale, path)`、`buildSitemapPaths(categorySlugs, knowledgeSlugs)`；sitemap 只包含英文与 `/zh` 的首页、4 个类目页、知识索引与 7 个知识详情页。
- `server/routes/robots.txt.ts` 返回允许抓取、`Disallow: /api/` 与 `Sitemap: https://kaupyacht.com/sitemap.xml`；`server/routes/sitemap.xml.ts` 使用 `buildSitemapPaths` 输出 XML 并转义。
- 浏览器/SSR 验证：`curl` 获取类目与知识页初始 HTML，确认包含 H1、类目正文与内链；确认私有页与产品/供应商/资讯/展会页 robots 为 `noindex, follow`。

## UI, design system and accessibility

- 视觉令牌保留现有海事风格，映射到 `app/assets/css/main.css` 中的 `@import "tailwindcss"` / `@import "@nuxt/ui"` 之后：`--ky-navy: #102c40`、`--ky-ink: #163449`、`--ky-muted: #647783`、`--ky-ocean: #087d83`、`--ky-orange: #c95019`、`--ky-orange-light: #f7e4d8`、`--ky-bg: #f4f6f7`、`--ky-line: #dce4e7`、`--ky-white`、`--ky-danger: #b42b2b`；`app.config.ts` 配置 Nuxt UI 主色 `teal`、中性色 `slate`。
- 全局 `main.css` 承载 reset、排版、container、按钮、徽章、表单、卡片等基础原语；页面/组件专属样式放 `<style scoped>`。复用当前 `assets/styles.css` 的视觉规则，不直接照搬 kaup-bearings 轴承站样式。
- 核心组件：`AppHeader`（utility bar、品牌、全站搜索、语言切换、账户入口、类目下拉与主导航）、`AppFooter`、`AppLogo`、`LocaleSwitcher`、`SectionHead`、`ProductCard`、`SupplierCard`、`CategoryCard`、`EditorialGrid`、`DemoBadge`、`AuthPanel`、`GalleryViewer`、`StatusNotice` 等；使用 Lucide 图标（`i-lucide-*`），不用 emoji 作结构图标。
- 首页 IA：Hero + 搜索（提交到 `/products?q=`）、平台事实、4 大类入口、精选产品、应用场景、供应商网络、知识中心、Demo 资讯/展会、RFQ CTA。
- 类目页 IA：面包屑、H1、综述、子类网格、关键参数/选型要点、应用、FAQ、代表产品、相关供应商与知识。
- 供应商页 IA：搜索/类目筛选、供应商卡片（名称、来源/Demo 标识、主营、能力、产品数）、详情（能力、工艺、质量/检测、市场/交期、产品、相关供应商；缺失字段明确显示“未提供”）。
- 资讯/展会页：Demo 标签、列表卡片、详情与返回链接；不使用会误导为真实新闻/真实展会的文案。
- 可访问性：所有表单控件有可见 `label`（或可访问名称）；图片使用准确 `alt`（当前双语数据生成对应语言 alt）；状态不仅用颜色表达（含文字状态）；主要按钮/链接最小高度 44px；键盘可操作导航、弹窗与语言切换；`prefers-reduced-motion` 下关闭非必要动画；移动端导航可用。

## Security, truthfulness and failure handling

- 所有动态文本使用 Vue 插值渲染，禁止对用户输入使用 `v-html`；外链不作为可信 HTML 插入。
- 演示密码、账户、审核状态、图片与附件不上传、不用于生产鉴权；README 明确说明。
- 画册品牌、缺失参数、演示供应商、Demo 资讯/展会都保持可辨识的演示/来源标记；不得显示虚假“已验证”或捏造商务数据。
- 非法 slug 返回 404；筛选无结果有空状态与重置；本地存储失败显示错误与重试，禁写损坏键；账户/资料同步写入失败回滚；发布/回复/提交成功反馈仅在持久化成功后出现。
- 不提交真实密钥、`.env`、个人机器绝对路径或构建缓存；`.env.example` 仅包含公开站点 URL。

## Testing and verification strategy

| 测试文件 | 覆盖范围 |
| --- | --- |
| `tests/catalog.test.ts` | 筛选 AND/OR、数值区间含端点、关键词（标题/参数/中英）、排序（价格/更新时间/相关度/询价型置后）、页码归一、相关产品、涂装合规校验、证书附件替换、空结果 |
| `tests/inquiries.test.ts` | 买家严格隔离、排除无 `buyer.id` 旧记录、状态筛选/排序、只读查看不修改、状态单调、非空回复与附件校验、缺失可选字段兼容 |
| `tests/accounts.test.ts` | 注册与资料校验、邮箱/网址、条款/类目/密码确认、账户与资料绑定与回滚、资料版本优先、资料归属隔离、损坏资料拒绝、密码摘要不丢失、`safeReturn` 校验、角色权限 |
| `tests/storage.test.ts` | `StoreResult` 失败类型、JSON 损坏、配额/不可用、写入失败不显示成功、旧键到 `ky_*_v1` 迁移幂等与损坏保护 |
| `tests/data-contract.test.ts` | 4 类目、13 子类、57 产品、8 供应商、产品/类目/供应商引用、57 件计数分布、画册事实（整船询价、缺失值、Gospel/Poseidon、图片画廊数量） |
| `tests/assets.test.ts` | 305 张运行时 WebP、产品/类目/供应商/编辑内容/OG/favicon 路径存在 |
| `tests/content.test.ts` | 7 个双语知识主题成对、frontmatter 字段与语言一致、4 条资讯与 4 个展会均为 `demo: true` |
| `tests/locale.test.ts` | `en.json` 与 `zh.json` 递归键一致、无空值、品牌名正确 |
| `tests/seo.test.ts` | `sitePath` / `absoluteUrl`（`https://kaupyacht.com`）、sitemap 仅含首页/类目/知识、排除产品/供应商/资讯/展会/认证/工作台、robots 策略 |

### Quality gate commands

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm preview
```

### Preview verification matrix

- 视口：375、768、1280、1440；无横向溢出，无控制台错误。
- 公开路径：首页 → 类目页 → 产品目录筛选/排序/分页 → 产品详情画廊/认证/相关产品 → 供应商目录/详情 → 知识索引/详情/互链 → Demo 资讯/展会 → RFQ 入口。
- 买家闭环：买家登录/注册 → 商品详情发起 RFQ → 提交校验 → 我的询盘查看/筛选/排序/详情（刷新保持，不降级他人记录）。
- 供应商闭环：供应商登录/注册 → 公司资料编辑/模拟审核 → 发布页类目模板/草稿恢复/涂装合规拦截 → 供应商我的商品 → 收件箱标记已读/回复 → 买家端看到回复。
- 存储异常：模拟 localStorage 不可用/损坏/配额失败时出现错误提示且不覆盖原数据。
- SEO/SSR：`curl` 检查首页、类目页、知识页的 H1/正文/内链；检查 canonical、hreflang、robots、`/robots.txt`、`/sitemap.xml`、`noindex, follow` 与旧 `*.html` 重定向。

## GitHub and Trellis tracking

- 全项目强制规则：所有 Trellis 任务在立项阶段必须使用 `gh` 创建追踪 Issues 与关联 Draft PR 后才能进入实施；规则文件为 `AGENTS.md` 与 `.trellis/spec/guides/github-project-tracking.md`。
- 实施分支：`feat/align-kaup-bearings-stack`，目标分支 `main`；Trellis 任务目录 `.trellis/tasks/12-19-align-tech-stack-kaup-bearings`。
- 立项阶段已使用 `gh` 创建 7 个实施 Issues（#2 工具链、#3 领域数据、#4 应用壳/SEO、#5 公共 IA、#6 知识中心、#7 业务工作流、#8 质量门禁/清理）并打开关联全部 Issues 的 Draft PR #9（https://github.com/kaup-ai/kaup-yacht/pull/9）。
- 每个阶段提交小而完整的 commit 到实施分支；不在 `main` 直接提交。实现完成、质量门禁通过后，将验证证据写入 PR 并请求 Review。

## Rollback and risk controls

- 分支隔离 + 分阶段提交；若构建或类型检查失败，可回退到上一阶段提交而不影响已迁移的 `shared/` 数据和测试。
- 数据迁移优先通过脚本/可审查转换生成 `shared/data/*.ts`，先跑数据契约与内容事实测试，再接线 UI；保留旧数据直到验证完成。
- 视觉迁移按页面逐步进行，保持旧 CSS 作为样式参照；每完成一批页面进行响应式检查。
- 删除旧静态入口放在 Phase 6，且仅在功能等价、测试与预览验证通过后执行。
- `localStorage` 迁移保持旧键不删除；若迁移逻辑异常，可通过清空新键并修复代码重试，不破坏旧数据。
- 版本兼容风险（Nuxt 4 / Nuxt UI 4 / Tailwind 4 / Node 26 / pnpm 10）在 Phase 0 通过安装和最小 build 验证，发现问题时记录偏差并调整配置。

