# 将 kaup-yacht 技术栈与产品信息架构对齐 kaup-bearings

## Goal

将 kaup-yacht 从原生静态多页 HTML/CSS/JavaScript 原型迁移为与 kaup-bearings 同构的 Nuxt 4 工程，并同步对齐其产品信息架构与双语内容：独立类目落地页、供应商目录与详情、知识/技术中心、演示资讯、演示展会及 SEO 体系。迁移必须保留 kaup-yacht 现有 11 个入口的业务能力、57 件产品、305 张运行时图片、画册事实边界与海事视觉方向。

## Background

### 现状基线

- 现有入口：`index.html`、`products.html`、`product.html`、`company.html`、`rfq.html`、`publish.html`、`supplier.html`、`supplier-auth.html`、`buyer-auth.html`、`my-rfq.html`、`inbox.html`。
- 运行方式：经典 `script` 加载 `mock/data.js`（由 `categories.json`、`products.json`、`yacht-products.json` 生成），`js/` 下 15 个脚本承载页面、账户、存储与 i18n，`assets/styles.css` 约 41 KB；无 `package.json`、无构建/类型检查/lint。
- 数据：4 个一级类目（`boats`、`equipment`、`coatings`、`services`）、13 个子类、17 个类目参数字段；57 件产品（45 艘整船 + 配件/涂装/服务各 4 件）；305 张 WebP（约 22.2 MB）；326 组中英 UI 文案。
- 供应商：8 个记录。`oceanwalker`（3 件）、`haifa`（12 件）、`gospel`（19 件）、`poseidon`（11 件）为画册来源，`verified` 为 `null`、仅可展示画册可证实事实；`s1` 海岚船艇制造、`s2` 远航船艇装备、`s3` 蓝湾船艇技术、`s4` 海固船艇服务各 3 件演示产品，`verified` 为 `true` 且明确为演示数据。
- 持久化：`marine_lang`、`current_user`、`accounts`、`supplier_profile`、`draft_products`、`rfq_drafts` 直接存于 `localStorage`；存储不可用、损坏记录与配额失败必须显式报错。
- 测试基线：2026-12-19 运行 `node --test tests/*.test.cjs`，48 项全部通过。
- 画册真实性约束见 `docs/yacht-content-update.md`、`docs/gospel-poseidon-content-update.md` 及现有测试 `tests/static.test.cjs`。

### 目标参照与已确认决策

- **范围 B（已确认）**：技术栈与产品信息架构/内容一起对齐 kaup-bearings；保留 kaup-yacht 现有业务流程、海事视觉与画册事实。
- **Canonical 域名（已确认）**：`https://kaupyacht.com`，并支持 `NUXT_PUBLIC_SITE_URL` 覆盖。
- **目标技术栈**：Nuxt `^4.6.3`、Vue 3、TypeScript `^6.0.3`（strict）、Nuxt UI `^4.12.0`、Tailwind CSS `^4.3.3`、`@nuxt/content ^3.16.2`、`@nuxtjs/i18n ^10.0.0`、Nitro SSR、`pnpm@10.28.2`、Node 内置测试运行器（`node --test tests/*.test.ts`）、ESLint/Prettier/vue-tsc。
- **目录与架构参照**：`app/`、`shared/`、`server/routes/`、`public/`、`i18n/locales/`、`content/`、`tests/`；`shared/` 为纯 TypeScript 领域层，通过 `#shared/...` 被 app 与 Nitro 引用；`useBrowserStore` 为唯一 `localStorage` 适配层并返回 `StoreResult<T>`。
- **目标产品 IA**：首页搜索与目录、独立类目落地页、产品目录/详情、供应商目录/详情、知识/技术中心（Nuxt Content）、演示资讯、演示展会、应用场景、角色工作台；索引策略、SEO 元数据与 Nitro `robots.txt` / `sitemap.xml` 与 kaup-bearings 对齐。
- **GitHub 立项同步（已确认）**：实施分支 `feat/align-kaup-bearings-stack`；用 `gh` 创建 7 个实施 Issues 和 1 个 Draft PR，PR 关联全部 Issues，并在期间持续推进 PR。
- 环境现状：Node `v26.15.1` 与 npm `11.21.3` 已安装；GitHub CLI `gh` 已登录且有仓库权限；`pnpm` 尚未安装。

## Requirements

### R1 工程与工具链对齐

- 建立与 kaup-bearings 同构的 `package.json`（`name: kaup-yacht`、`private: true`、`license: UNLICENSED`、`type: module`、`packageManager: pnpm@10.28.2`）、`pnpm-lock.yaml`、`nuxt.config.ts`、`tsconfig.json`、`content.config.ts`、`eslint.config.mjs`、`.env.example`、`.gitignore` 与 Prettier 配置。
- 依赖版本区间与脚本对齐 kaup-bearings：`dev`、`build`、`preview`、`postinstall`、`test`、`typecheck`、`lint`、`format`、`format:check`；任何兼容性偏差须在设计中记录。
- 安装并锁定 `pnpm@10.28.2`；新增与 kaup-bearings 一致的专有 `LICENSE`（Dalian Kaup Technology Co., Ltd. Proprietary License）。

### R2 目录结构与架构边界对齐

- 迁移到 `app/`（`assets/css`、`components`、`composables`、`layouts`、`pages`）、`shared/`（`data`、`types`、`utils`）、`server/routes/`、`public/images/`、`i18n/locales/`、`content/knowledge/`、`tests/`、`design-system/kaup-yacht/`。
- `shared/` 禁止依赖 Vue、Nuxt、浏览器或 Nitro；`localStorage` 仅允许在 `useBrowserStore` 适配层内访问；浏览器初始化放在 `onMounted` 的 composable 中。
- 旧静态 HTML/JS/mock 运行时入口在功能等价验证通过后移除，避免双实现并存。

### R3 领域模型、数据与资产迁移

- 在 `shared/` 建立严格类型与纯函数：类目/参数模板、产品/整船、供应商、认证/合规、RFQ、草稿、账户与资料、知识主题、编辑内容、SEO 路径。
- 完整保留 4 个类目、13 个子类、57 件产品、8 个供应商、305 张运行时 WebP 与全部双语/画册事实；图片移入 `public/images/` 并更新路径。
- 整船继续为询价型：无价格/MOQ/交期/贸易术语/证书、`verified: null`、缺失值为 `null`；Gospel/Poseidon 画册事实与缺失值不得补造。
- 保持现有筛选/排序/分页、存储与角色权限契约：跨字段 AND、同字段 OR、数值区间含端点、询价型价格排序置后、技术关键词可检索；具体契约见 `research/kaup-yacht-invariants.md`。

### R4 产品信息架构与内容对齐（范围 B）

- **首页**：保留海事视觉，按 kaup-bearings 结构组织 Hero/搜索、平台事实、4 大类入口、精选产品、应用场景、供应商网络、知识中心、演示资讯/展会与 RFQ CTA。
- **类目落地页**：`/categories/[category]` 覆盖 `boats`、`equipment`、`coatings`、`services`，服务端渲染且可索引，包含类目综述、子类、选型要点、应用、FAQ、代表产品、供应商与知识链接。
- **产品**：`/products` 目录（URL 恢复筛选/排序/分页、空状态与重置）与 `/products/[slug]` 详情（画廊、参数、认证演示弹层、贸易/合规信息、供应商卡、相关产品与询盘入口）。
- **供应商**：`/suppliers` 目录（搜索与类目筛选）与 `/suppliers/[slug]` 详情，覆盖全部 8 个供应商；`s1`–`s4` 为明确标注的演示档案；画册品牌只展示已知事实，未知字段显示“未提供/按配置询价确认”，不得虚构认证/联系方式/MOQ/交期或添加“已验证”徽章。
- **知识/技术中心**：使用 Nuxt Content 建立至少 7 个中英双语主题（建议覆盖整船参数解读、船体材质、动力推进、配件适配、涂装合规、RFQ 与贸易交付、画册缺失参数与核实），由 `content.config.ts` 的 Zod schema 校验；提供 `/knowledge` 与 `/knowledge/[slug]`，并从类目与产品页关联。
- **演示资讯与展会**：各至少 4 条中英双语演示内容，带 `demo: true` 与 Demo 标签；提供列表与详情页，不冒充真实新闻或真实活动。
- **应用场景与导航**：首页/类目页提供海事应用场景入口；页头、页脚、搜索、类目菜单与角色工作台入口覆盖全部 IA，移动端可访问。

### R5 现有业务工作流等价

- 迁移并保持全部现有流程：买家/供应商登录与注册、角色权限与账户菜单、公司资料展示/编辑/取消/保存与“模拟审核通过”、供应商发布（双语字段、类目模板、图片预览、规格增删、认证、贸易信息、供应商快照、草稿恢复与涂装合规校验）、供应商我的商品、买家询盘（商品/通用上下文、类目/子类联动、可选交期、附件占位）、供应商收件箱（筛选/排序、标记已读、回复与附件占位）、买家“我的询盘”（按 `buyer.id` 严格隔离、排除无 `buyer.id` 旧记录、状态筛选/排序、只读查看）。
- 保持现有角色与审核语义（买家不可使用供应商工作台、供应商不可发起买家采购、未登录引导登录；供应商审核状态展示与模拟审核通过），不新增与现有行为冲突的额外限制。
- 保持存储失败、损坏数据、配额失败、部分写入回滚、资料版本优先、草稿归属隔离、询盘状态单调 `submitted → viewed → replied`、跨标签页同步等边界行为；任何写入失败不得显示成功。
- 兼容旧 `*.html` 链接（Nitro 服务端重定向并保留查询参数/语言）与旧 `localStorage` 数据（在 `useBrowserStore` 内一次性校验迁移到版本化键，原键保留，损坏数据不覆盖）。

### R6 国际化、SSR 与 SEO

- 使用 `@nuxtjs/i18n`：英文根路径、中文 `/zh/` 前缀、`prefix_except_default`、`detectBrowserLanguage: false`；迁移全部 326 组 UI 文案到 `i18n/locales/en.json` 与 `zh.json`，新增文案保持中英键一致且无空值。
- 公开页面通过 Nitro SSR 输出初始 HTML（包含标题、H1、正文与内链）；产品、类目、供应商、知识、内容均使用稳定英文 slug；非法 slug 返回 404。
- 统一 SEO composable 使用 `https://kaupyacht.com`（可由 `NUXT_PUBLIC_SITE_URL` 覆盖），输出 title、description、canonical、reciprocal `hreflang`（en / zh-CN / x-default）、Open Graph、Twitter、robots 与适用 JSON-LD。
- 插入 `server/routes/robots.txt.ts` 与 `server/routes/sitemap.xml.ts`。索引策略：`/`、`/categories/:category`、`/knowledge`、`/knowledge/:slug` 可索引并进入 sitemap；其余页面（产品、供应商、资讯、展会、RFQ、My RFQ、Inbox、Publish、Supplier、Company、Auth）为 `noindex, follow` 且不进入 sitemap。

### R7 视觉、响应式与可访问性

- 保留 kaup-yacht 海事视觉：深海军蓝、海洋青、采购橙、浅灰背景、现有排版密度与品牌元素；使用 Nuxt UI + Tailwind CSS 4 实现，不照搬 kaup-bearings 视觉。
- 375 / 768 / 1280 / 1440 宽度无横向溢出；表单控件有可见 label、图标按钮有可访问名称、键盘焦点清晰、触控目标 ≥44px、尊重 `prefers-reduced-motion`；结构图标使用 Lucide，不使用 emoji。

### R8 测试与质量门禁

- 将现有 48 项 CJS 测试迁移/扩展为 TypeScript 测试（Node 内置测试运行器），并新增 locale 键一致性与非空、SEO/sitemap/indexability、资源存在性、内容 frontmatter 完整性、供应商真实性、旧数据迁移幂等测试。
- 交付前通过 `pnpm test`、`pnpm typecheck`、`pnpm lint`、`pnpm format:check`、`pnpm build`，并在 `pnpm preview` 中完成关键买家/供应商闭环、SSR HTML 与响应式验收。

### R9 文档、许可与 GitHub 立项同步

- 更新 `README.md`（运行、质量命令、演示账号、数据边界、内容模型、SEO、部署边界），新增专有 `LICENSE`、`design-system/kaup-yacht/MASTER.md` 与验证记录文档。
- 立项时已用 `gh` 在 `kaup-ai/kaup-yacht` 创建 7 个实施 Issues（#2–#8）与 Draft PR #9（分支 `feat/align-kaup-bearings-stack`，目标 `main`），PR 已关联全部 Issues；实现完成后更新 PR 说明与验证证据并转为 Ready for review。
- 上述 GitHub 立项同步规则已升级为全项目强制规则，写入 `AGENTS.md` 与 `.trellis/spec/guides/github-project-tracking.md`，适用于本仓库后续所有 Trellis 任务。
- 不直接向 `main` 推送实现提交；不部署上线、不改 DNS。

## Technical Notes

- 目标依赖版本区间与脚本以 `kaup-bearings/package.json` 为准；新增 Prettier 配置以固定代码风格并保证 `format:check` 可执行。
- 旧域模型字段（如 `category_id`、`subcategory_id`、`i18n`、`trade`、`compliance`）在迁移后保留语义以保护数据与旧记录契约；新的 IA 实体（供应商档案、知识主题、编辑内容、SEO）采用 kaup-bearings 风格的类型与命名，由纯函数完成适配。
- `localStorage` 新键建议为 `ky_session_v1`、`ky_accounts_v1`、`ky_supplier_profile_v1`、`ky_drafts_v1`、`ky_rfqs_v1`；旧键迁移在读取新键缺失时执行，校验失败返回错误且不覆盖。
- 旧 `*.html` 路由建议使用 Nitro 服务端中间件以临时重定向（302）过渡，保留查询参数并识别 `lang=zh`；上线终态是否改为 301 可在部署阶段决定。
- 公开页与私有页的渲染/索引策略见 `design.md`；实施顺序、验证命令与回滚点见 `implement.md`。

## Out of Scope

- 不部署上线、不修改 DNS 或生产托管。
- 不实现真实认证、支付、数据库、真实文件上传/下载、邮件通知或供应商人工审核后台。
- 不复制 kaup-bearings 的轴承行业品牌、文案、数据或视觉。
- 不把演示资讯、演示展会、演示供应商能力或虚构价格/认证表述为真实商业事实；不为画册缺失参数补造数值。
- 不发布无来源依据的新真实船型、证书或联系方式。

## Acceptance Criteria

- [ ] 仓库具备与 kaup-bearings 同构的 Nuxt 4 + TypeScript + Nuxt UI + Tailwind CSS 4 + Nuxt Content + Nuxt I18n + Nitro 工程结构、配置、脚本与 pnpm 锁文件，`pnpm test` / `typecheck` / `lint` / `format:check` / `build` 全部通过。
- [ ] 现有 11 个入口的业务能力在迁移后全部可用，原 48 项行为契约在 TS 测试体系下继续成立。
- [ ] 4 个类目、13 个子类、57 件产品、8 个供应商、305 张图片、326 组文案及全部画册事实无丢失；整船询价与缺失值规则保持。
- [ ] 4 个类目落地页、供应商目录/详情（8 个档案、真实性与 Demo 标识正确）、至少 7 个双语知识主题、各至少 4 条双语演示资讯与展会均可访问并正确互链。
- [ ] 首页、类目页、知识页 SSR 初始 HTML 含 H1/正文/内链；canonical、hreflang、Open Graph、JSON-LD、`robots.txt`、`sitemap.xml` 使用 `https://kaupyacht.com`；索引/`noindex` 与 sitemap 包含关系符合 R6。
- [ ] 关键买家/供应商闭环、草稿恢复、资料版本、存储失败/损坏数据/配额错误、旧路由重定向与旧 localStorage 迁移通过自动化或预览验证。
- [ ] 375 / 768 / 1280 / 1440 无横向溢出，表单/键盘/焦点/减弱动效检查通过。
- [ ] README、LICENSE、design-system、验证记录齐全；旧静态 HTML/JS/mock 运行时已移除；7 个 GitHub Issues 与 Draft PR 已创建并关联，PR 已更新验证证据。
- [ ] 仓库不包含真实密钥、运行时数据库或个人机器绝对路径。

