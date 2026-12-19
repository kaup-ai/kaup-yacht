# 实施计划：kaup-yacht 技术栈与产品 IA 对齐 kaup-bearings

> 状态：立项阶段（Trellis `planning`）。在用户批准最终方案并运行 `task.py start` 之前，不修改产品代码。
> 分支：`feat/align-kaup-bearings-stack` → `main`；跟踪：7 个 GitHub Issues + 1 个 Draft PR。

## Prerequisites

- [ ] 遵守全项目强制规则 `.trellis/spec/guides/github-project-tracking.md`（立项阶段用 `gh` 创建 Issues 与 Draft PR）。
- [ ] 用户批准最终立项方案。
- [ ] 运行 Trellis 启动命令：`python ./.trellis/scripts/task.py start .trellis/tasks/12-19-align-tech-stack-kaup-bearings`。
- [x] 确认 GitHub Issues #2–#8 与 Draft PR #9 已创建并关联；PR 目标分支为 `main`。
- [ ] 确认 Node `v26.15.1` 与 `pnpm@10.28.2` 可用。

## Phase 0: 工程基座与工具链对齐

对应 Issue：#2 工具链与 Nuxt 4 基座。

- [ ] 安装并锁定 pnpm：使用 npm/corepack 或官方方式启用 `pnpm@10.28.2`，验证 `pnpm --version`。
- [ ] 创建 `package.json`：字段、依赖版本区间、脚本与 kaup-bearings 对齐；`name: kaup-yacht`、`private: true`、`license: UNLICENSED`、`type: module`。
- [ ] 创建 `nuxt.config.ts`、`tsconfig.json`、`content.config.ts`、`eslint.config.mjs`、`.prettierrc.json`、`.prettierignore`、`.env.example`、`.gitignore`。
- [ ] 添加专有 `LICENSE`（Dalian Kaup Technology Co., Ltd. Proprietary License）与 README 初稿。
- [ ] 创建最小 `app/app.vue`、`app/app.config.ts`、`app/layouts/default.vue`、`app/assets/css/main.css`，执行依赖安装。
- [ ] 运行初次安装与最小构建验证，记录 Nuxt 4 / Nuxt UI 4 / Tailwind 4 / Node 26 / pnpm 10 兼容性结果。

验证命令：

```bash
pnpm --version
pnpm install
pnpm postinstall
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

风险文件/回滚点：`package.json`、`pnpm-lock.yaml`、`nuxt.config.ts`、`.nuxt`。若版本组合不兼容，先锁定 kaup-bearings 的版本区间并记录偏差，不影响后续数据工作。

## Phase 1: 领域模型、数据、图片资产与纯逻辑迁移

对应 Issue：#3 领域数据与 shared 层。

- [ ] 定义 `shared/types/catalog.ts`：类目/参数模板、产品/整船、供应商、认证/合规、RFQ、草稿、账户/资料、知识、编辑内容、SEO 与筛选类型。
- [ ] 从现有 `mock/categories.json` 迁移 4 个类目、13 个子类、17 个字段到 `shared/data/taxonomy.ts`，并补充类目落地内容（slug、number、summary、introduction、selectionNotes、applications、faq、image）。
- [ ] 从 `mock/products.json` / `mock/yacht-products.json` 迁移 57 件产品到 `shared/data/products.ts`，保留全部双语文本、参数、合规、认证、供应商快照、`specs`、`media` 与 `updated_at`；生成/校验稳定的 `slug` 与 `supplierSlug`。
- [ ] 创建 `shared/data/suppliers.ts`（8 条）：`s1`–`s4` 为明确 Demo 档案；`oceanwalker`、`haifa`、`gospel`、`poseidon` 只含画册/现有数据可证实信息，`verified: null`，不虚构字段。
- [ ] 创建 `shared/data/knowledge.ts`（7 个主题元数据）与 `shared/data/editorial.ts`（4 条 Demo 资讯、4 个 Demo 展会、海事应用场景）。
- [ ] 迁移运行时图片：将 `assets/media/` 下 305 张 WebP 原样移动到 `public/images/` 对应目录，更新数据路径；新增 `public/favicon.svg` 与 `public/og-kaup-yacht.webp`。
- [ ] 实现 `shared/utils/catalog.ts`：搜索匹配与相关度、AND/OR 与数值区间筛选、价格/更新时间/相关度排序（询价型置后）、页码归一、相关产品、涂装合规校验、证书记录处理。
- [ ] 实现 `shared/utils/inquiries.ts`：RFQ 校验、状态机 `submitted → viewed → replied`、回复与附件校验、买家隔离与筛选排序。
- [ ] 实现 `shared/utils/accounts.ts` 与 `shared/utils/workspace.ts`：注册/资料校验、权限、`safeReturn`、资料版本解析、角色/审核状态辅助。
- [ ] 实现 `shared/utils/seo.ts`：`sitePath`、`absoluteUrl`、`buildSitemapPaths` 与索引策略常量（默认域名 `https://kaupyacht.com`）。
- [ ] 迁移/扩展核心测试到 TypeScript：`catalog.test.ts`、`inquiries.test.ts`、`accounts.test.ts`、`storage.test.ts`、`data-contract.test.ts`、`assets.test.ts`，先保证纯逻辑与数据零回归（原 48 项契约语义保留）。

验证命令：

```bash
pnpm test
pnpm typecheck
```

风险文件/回滚点：`shared/data/*.ts`、`public/images/`、`shared/utils/*.ts`。先用测试锁定 4 类目/13 子类/57 产品/8 供应商/305 图片与画册事实，再进入 UI；旧 `mock/` 与 `assets/media/` 此时保留作对照，不删除。

## Phase 2: 应用壳层、设计系统、双语、SEO 基础与兼容重定向

对应 Issue：#4 应用壳层与 SEO 基础。

- [ ] 实现 `app/app.vue`（`UApp` + `NuxtLayout` + `NuxtPage`）与 `app/layouts/default.vue`。
- [ ] 在 `app/assets/css/main.css` 中导入 Tailwind CSS 4 与 Nuxt UI，迁移海事视觉令牌与基础样式（按钮、卡片、表单、badge、container、focus、reduced motion）。
- [ ] 实现核心组件：`AppHeader`、`AppFooter`、`AppLogo`、`LocaleSwitcher`、`SectionHead`、`ProductCard`、`SupplierCard`、`CategoryCard`、`EditorialGrid`、`DemoBadge`、`AuthPanel`、`GalleryViewer`、`StatusNotice` 等。
- [ ] 迁移 `js/i18n.js` 的 326 组文案到 `i18n/locales/en.json` 与 `zh.json`，并按新 IA 增补类目/供应商/知识/资讯/展会/SEO 文案；确保中英键完全一致。
- [ ] 实现 `app/composables/useLocalized.ts` 与 `app/composables/useYachtSeo.ts`（默认站点 `https://kaupyacht.com`，canonical/hreflang/OG/Twitter/robots/JSON-LD）。
- [ ] 实现 `server/routes/robots.txt.ts` 与 `server/routes/sitemap.xml.ts`；sitemap 仅包含首页、4 个类目、知识索引与 7 个知识详情（中英）。
- [ ] 实现 `server/middleware/legacy-redirects.ts`，覆盖旧 `*.html` 链接、`product.html?id=`、`lang=zh` 与查询参数保留。
- [ ] 实现 `tests/locale.test.ts`、`tests/seo.test.ts` 与基础组件/i18n 验证。

验证命令：

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
```

风险文件/回滚点：`app/assets/css/main.css`、`app/components/AppHeader.vue`、`i18n/locales/*.json`、`nuxt.config.ts`。若样式迁移引起布局回归，以现有 `assets/styles.css` 为唯一视觉参照逐块迁移。

## Phase 3: 公共产品信息架构与发现页面

对应 Issue：#5 公共产品 IA（首页、类目、产品、供应商、应用、Demo 资讯/展会）。

- [ ] `app/pages/index.vue`：Hero/搜索、平台事实、4 大类入口、精选产品、应用场景、供应商网络、知识中心、Demo 资讯/展会、RFQ CTA；接入统一 SEO。
- [ ] `app/pages/categories/[category].vue`：4 个类目落地页，SSR，H1/综述/子类/选型要点/应用/FAQ/代表产品/供应商/知识链接；非法类目 404。
- [ ] `app/pages/products/index.vue`：目录、动态类目参数、认证多选、数值区间、关键词、排序、分页、URL 同步、空状态与重置；使用 `shared/utils/catalog.ts`。
- [ ] `app/pages/products/[slug].vue`：面包屑、双语标题/描述、画廊与缩略图、参数表/`specs`、认证演示弹层、贸易/合规信息、供应商卡、相关产品、询盘入口；非法 slug 404。
- [ ] `app/pages/suppliers/index.vue`：搜索与类目筛选、8 个供应商卡片、来源/Demo 标识与空状态。
- [ ] `app/pages/suppliers/[slug].vue`：供应商能力/工艺/质量/检测/市场/产品/相关供应商；画册品牌显示未提供/待核实，不显示虚假已验证徽章。
- [ ] `app/pages/news/*` 与 `app/pages/exhibitions/*`：Demo 列表与详情、双语、`demo: true` 标签、`noindex, follow`。
- [ ] 将应用场景接入首页与类目页，使用 Lucide 图标与现有图片，检查所有链接。
- [ ] 校验索引策略：首页/类目/知识可索引；产品/供应商/资讯/展会等 `noindex, follow`。

验证命令：

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

风险文件/回滚点：`app/pages/categories/**`、`app/pages/products/**`、`app/pages/suppliers/**`、`app/pages/index.vue`。公共 IA 页面可分批提交；若某个新页面视觉/数据有问题，保持 `shared/` 与路由基础不变并回退该页。

## Phase 4: 知识/技术中心（Nuxt Content）

对应 Issue：#6 双语知识中心。

- [ ] 按 `design.md` 规划 7 个双语主题，创建 `content/knowledge/<slug>.en.md` 与 `<slug>.zh.md`（共 14 个文件）。
- [ ] frontmatter 满足 `content.config.ts` Zod schema（`title`、`description`、`language`、`translationKey`、`order`、`categorySlug`），内容专业、可核实、不编造法规/认证事实。
- [ ] 实现 `app/pages/knowledge/index.vue` 与 `app/pages/knowledge/[slug].vue`：按 order 展示、正文渲染、相关主题、RFQ CTA、统一 SEO 与 JSON-LD（TechArticle + BreadcrumbList）。
- [ ] 在类目页、产品页和相关位置增加知识文章入口。
- [ ] 实现 `tests/content.test.ts`（双语成对、frontmatter 一致性、Demo 旗帜与数量）。

验证命令：

```bash
pnpm test
pnpm typecheck
pnpm build
```

风险文件/回滚点：`content/knowledge/**`、`content.config.ts`、`app/pages/knowledge/**`。内容为独立集合，若渲染异常可回退知识页面而保持公共目录可用。

## Phase 5: 买家/供应商工作流与浏览器存储

对应 Issue：#7 业务工作流迁移。

- [ ] 实现 `app/composables/useBrowserStore.ts`：`StoreResult`、客户端守卫、`unavailable/invalid/quota`、旧键 `ky_*_v1` 迁移（校验、幂等、旧键保留、损坏不覆盖）。
- [ ] 实现 `app/composables/useDemoSession.ts`：演示账号、登录/注册、当前用户、供应商资料与审核状态、跨标签页 `storage` 同步、权限计算。
- [ ] 实现 `app/composables/useMarketplace.ts`：产品/草稿/询盘状态、保存草稿、提交/回复/已读状态机、供应商快照合并、失败回滚与错误状态。
- [ ] 实现 `app/composables/useCatalogFilters.ts`：URL 查询条件、动态类目参数、排序/分页同步与重置。
- [ ] 实现 `app/pages/auth/buyer.vue` 与 `app/pages/auth/supplier.vue`：登录/注册 Tab、字段校验、协议、演示填充、`return` 安全跳转、角色切换。
- [ ] 实现 `app/pages/company.vue`：展示/编辑/取消/保存、主营类目、资质增删、图片预览、模拟审核通过、版本同步与错误反馈。
- [ ] 实现 `app/pages/publish.vue`：基本信息 → 供应商信息 → 类目模板/合规 → 认证 → 贸易信息、图片占位预览、草稿恢复/保存、涂装必填校验与提交。
- [ ] 实现 `app/pages/supplier.vue`：供应商工作台/我的商品与草稿，保留归属隔离与角色守卫。
- [ ] 实现 `app/pages/rfq.vue`：商品/通用询盘、类目/子类联动、商品切换取消冲突、字段校验、附件占位、提交与存储失败提示。
- [ ] 实现 `app/pages/inbox.vue`：未读计数、状态/时间筛选排序、详情、标记已读、非空回复、附件占位、状态不降级。
- [ ] 实现 `app/pages/my-rfq.vue`：买家严格隔离、排除无 `buyer.id` 旧记录、状态筛选/时间排序、只读详情、存储错误/重试、跨标签页同步。
- [ ] 补齐/迁移 `accounts.test.ts`、`inquiries.test.ts`、`storage.test.ts` 的边界断言与组件接入验证。

验证命令：

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

风险文件/回滚点：`app/composables/useBrowserStore.ts`、`useDemoSession.ts`、`useMarketplace.ts`、`shared/utils/accounts.ts`、`shared/utils/inquiries.ts`、所有工作台页面。任何存储/状态机行为先由纯函数测试锁定，再接线 UI；保留旧键确保可回退。

## Phase 6: 质量门禁、验证、文档与旧代码清理

对应 Issue：#8 质量门禁、文档与清理。

- [ ] 完成全部 TS 测试迁移与新增测试（catalog/inquiries/accounts/storage/data-contract/assets/content/locale/seo）；补充必要的 Nuxt/路由/SSR 契约测试。
- [ ] 运行完整质量命令并修复全部错误：`pnpm test`、`pnpm typecheck`、`pnpm lint`、`pnpm format:check`、`pnpm build`。
- [ ] 启动 `pnpm preview`，按 `design.md` 验证矩阵检查 375/768/1280/1440 视口、公开发现流程、买家闭环、供应商闭环与旧 URL 重定向。
- [ ] 用 `curl` 验证 SSR HTML（首页/类目/知识 H1、正文、内链）、canonical、hreflang、robots、`/robots.txt`、`/sitemap.xml`、`noindex, follow` 与 `https://kaupyacht.com`。
- [ ] 模拟/测试 localStorage 不可用、损坏 JSON、配额失败与旧键迁移场景；确认无虚假成功提示、不覆盖损坏数据。
- [ ] 删除旧静态运行时文件：`*.html`（保留新 Nuxt 页面）、`js/`、`mock/`、`assets/styles.css` 与已迁移的 `assets/media/`（确认 305 张图片已全部在 `public/images/`）。
- [ ] 更新 `README.md`（运行、质量命令、演示账号、数据/真实边界、内容、SEO、部署交接）、`design-system/kaup-yacht/MASTER.md` 与 `docs/verification.md`（记录实际验证证据与限制）。
- [ ] 确认没有密钥、绝对本机路径、构建缓存或无关文件被提交。
- [ ] 更新 Draft PR 说明与验证证据，关联剩余 Issues，准备转为 Ready for review。

验证命令：

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm preview
```

风险文件/回滚点：删除旧文件是最后一步，删除前确认 `pnpm build` 与 `pnpm preview` 全流程通过；若清理后发现遗漏，可从 Git 历史恢复旧文件，不回滚已完成的新架构。

## Final Acceptance Checklist

- [ ] 与 kaup-bearings 同构的 Nuxt 4 / TS / Nuxt UI / Tailwind 4 / Nuxt Content / Nuxt I18n / Nitro 工程与脚本全部可执行。
- [ ] 4 类目、13 子类、57 产品、8 供应商、305 张图片、326 组既有文案及全部画册事实无丢失。
- [ ] 首页、4 个类目页、产品目录/详情、供应商目录/详情（8 个）、7 个双语知识主题、各 4 条 Demo 资讯/展会全部可用并正确互链。
- [ ] 原有买家/供应商/发布/询盘/收件箱/我的询盘行为、权限、存储异常与旧数据兼容契约全部通过。
- [ ] 中文 `/zh/` 与英文根路由、canonical/hreflang/OG/JSON-LD/robots/sitemap/indexability 全部验证通过。
- [ ] 375/768/1280/1440 无横向溢出；键盘/焦点/label/reduced motion 验证通过。
- [ ] README、LICENSE、design-system、验证记录齐全；旧静态代码已清理；Draft PR 已更新证据并关联全部 Issues。

