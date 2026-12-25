# KAUP YACHT 御海行

面向海外采购方的中英文船艇独立站。本地版本围绕选型、比较、技术阅读和免登录询价组织内容，保留商品品牌与型号，隐藏供应商目录和公司档案。

## 技术栈

- Nuxt 4 + Vue 3 + TypeScript（strict）
- Nuxt UI 4 + Tailwind CSS 4 + Lucide 图标
- Nuxt Content 3 + Nuxt I18n 10
- Nitro SSR + pnpm 10.28.2
- Node.js 内置测试运行器（`node --test`）
- ESLint、Prettier、vue-tsc

## 环境要求

- Node.js 26.x
- pnpm 10.28.2（见 `package.json` 的 `packageManager`）

## 本地开发

```bash
pnpm install
pnpm dev
```

打开 <http://localhost:3000>。

## 质量命令

```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm format:check
pnpm build
pnpm preview
```

需要自动格式化时执行 `pnpm format`。

## 买家预览与维护

运行 `pnpm build` 后，可用下列方式在本机测试。收件目录应为站点目录外的私有目录。

```bash
HOST=127.0.0.1 PORT=4174 \
NUXT_PUBLIC_SITE_URL=http://127.0.0.1:4174 \
NUXT_PUBLIC_PREVIEW_ONLY=true NUXT_PUBLIC_INQUIRY_MODE=local \
KAUP_LOCAL_INBOX="$HOME/.kaup-yacht-preview/inbox" \
node .output/server/index.mjs
```

- 选船清单按浏览器标签页保存型号、数量和长度单位。最多选 6 款，从指南加入多款时保留原有数量，位置不足时不做部分添加。
- 询盘联系人与编辑中的文字只保存在当前应用会话。刷新会清空未提交的草稿。提交到本机后，`/api/inquiries` 校验型号和数量，写入独立文件并返回编号。没有配置本地收件目录时，提交应提示不可用。此流程不会发邮件，附件只记录元数据。
- 可从型号、清单、筛选、文章、计算工具、新闻或展会进入询价。按类别切换时保留自填内容，网址不携带公司、邮箱或计算输入。旧链接中的供应商筛选参数会被移除。
- 验收时从中英文首页分别进入型号页、分类、文章和展会，复查 320 / 390 / 768 / 1180 px 的布局、键盘操作、图片切换、语言切换、日历下载、询盘回执和无效型号。

## 页面与路由

英文使用根路径，中文使用 `/zh` 前缀。下表描述具备公开收录条件时的候选范围。实际预览始终禁止收录。

| 路由                             | 买家用途                           | 候选收录范围               |
| -------------------------------- | ---------------------------------- | -------------------------- |
| `/`、`/about`                    | 选船入口、采购服务与资料说明       | 首页与关于页               |
| `/categories/[category]`         | 船艇、配件、涂装、服务             | 4 个类目页                 |
| `/products`                      | 双语检索、按船型与参数筛选、比较   | 无筛选的目录首页和有效分页 |
| `/products/[slug]`               | 看图、核对参数、确认选型问题、询价 | 仅已核对型号               |
| `/knowledge`                     | 采购指南、计算与询盘模板           | 索引和 18 篇双语指南       |
| `/news`                          | 有来源的行业消息与采购解读         | 索引和 4 篇双语解读        |
| `/exhibitions`                   | 展期、场馆、主办方链接、日历下载   | 索引和 4 场展会详情        |
| `/rfq`、`/shortlist`、`/privacy` | 询盘、选船清单、隐私说明           | 不收录                     |

`/suppliers` 及其详情页已退出公开路由。旧版账户和工作台入口返回对应语言的首页。

## 数据与内容边界

- 当前原始目录含 55 条记录。买家目录展示 43 条船艇记录，其中 32 条具体型号、11 条系列。12 条演示商品不参与展示、搜索和询价。配件、涂装和服务通过类别接受需求。
- `shared/data/products.ts`、`shared/data/suppliers.ts` 保留原始资料。`inventory.ts` 在构建时投影允许公开的商品字段，`server/utils/parseQuote.ts` 在服务端由已校验的型号解析资料来源。前端不展示企业档案、价格、起订量或未经确认的认证。
- `buyerCategories.ts` 统一标签、检索、相似船型与询价分类。更新资料后同时复核 `modelNotes.ts`、`buyingNotes.ts`、`gallery.ts`、`review.ts` 及有具体数值的文章。未经审核的新增型号不自动加入索引。
- `public/images` 保留 274 张 WebP 原图。249 张为船艇图片。Oceanwalker 53 和 X62 首图相同，暂以其他原图展示，两张待核对文件均保留。用 `node scripts/prepare-media.mjs --check` 核对尺寸与响应式资源。
- 指南保存在 `content/knowledge`，每个主题各一份中英文正文。`shared/data/knowledge.ts` 和 `reader.ts` 定义索引、封面、关联船型和询盘模板。资讯和展会使用 `editorial.ts` 与 `shows.ts`，分别核验原始发布日期和场馆本地日期。展会收录不代表参展。

## 历史演示版浏览器存储与兼容（当前买家预览不使用）

所有浏览器状态通过 `app/composables/useBrowserStore.ts` 访问，读写返回明确的 `StoreResult<T>` 错误（`unavailable`、`invalid`、`quota`），失败时不会显示虚假成功。

版本化键：

| 键                       | 用途                       |
| ------------------------ | -------------------------- |
| `ky_session_v1`          | 当前演示登录身份           |
| `ky_accounts_v1`         | 已注册的演示账号           |
| `ky_supplier_profile_v1` | 供应商企业资料             |
| `ky_drafts_v1`           | 供应商草稿与已发布商品     |
| `ky_rfqs_v1`             | 买家询盘、供应商回复与状态 |

首次加载时会校验并迁移旧键（`current_user`、`accounts`、`supplier_profile`、`draft_products`、`rfq_drafts`）到对应 `ky_*_v1` 键；旧键保留用于回退，损坏数据不会被覆盖。

## SEO 与索引

- 本地预览默认 `NUXT_PUBLIC_PREVIEW_ONLY=true`，输出 noindex 和禁止抓取规则，站点地图为空。独立测试公开配置时仅用回环地址启动服务。
- 每个候选页面输出独立 title、description、canonical、双向 hreflang、分享卡片和相应 JSON-LD。两种语言共 114 个候选 URL，其中每种语言有 17 个具体型号。其他 26 条记录仍可选船、查看和询价。
- 指南 RSS 使用 `/feed.xml`，新闻 RSS 使用 `/news.xml`，中文路径带 `/zh`。展会下载文件使用场馆所在地日期，结束日期按 iCalendar 规范取展会结束后的第一天。

## 部署边界

Vercel 生产构建使用 `https://kaupyachtcom.vercel.app` 作为站点地址，预览构建禁止收录。Vercel 默认仅允许复制或下载询盘草稿。真实询盘使用服务端的 `NUXT_INQUIRY_ENDPOINT` 和 `NUXT_INQUIRY_TOKEN`，同时要求 `NUXT_PUBLIC_INQUIRY_MODE=relay` 和关闭预览保护。接收端需持久化询盘并回传相同编号及确认标志。不要把令牌写入仓库或前端环境变量。请先在授权环境验证实际收件和失败重试。

## 许可

源码与内容归 Dalian Kaup Technology Co., Ltd. 专有，详见 [LICENSE](LICENSE)。项目为私有包（`private: true`、`license: UNLICENSED`）。

## Trellis 与 GitHub 工作流

本项目由 Trellis 管理。所有 Trellis 任务在立项阶段必须通过 GitHub CLI（`gh`）创建追踪 Issues 与关联 Draft PR，规则见 [AGENTS.md](AGENTS.md) 与 [.trellis/spec/guides/github-project-tracking.md](.trellis/spec/guides/github-project-tracking.md)。

当前技术栈对齐任务位于 `.trellis/tasks/12-19-align-tech-stack-kaup-bearings/`，跟踪 PR 为 #9。设计规范见 [design-system/kaup-yacht/MASTER.md](design-system/kaup-yacht/MASTER.md)，验证记录见 [docs/verification.md](docs/verification.md)。

## 远程商品资料与图片核对

1. 每次更新前先获取远程最新分支，记录提交号，核对上次验收版本以来的全部变更，包括新增目录、原始画册、表格、压缩包、图片和删除项。保留本地工作，禁止用旧目录整体覆盖远程内容。
2. 分站建立来源清单，逐条记录原文件、页码或行号、厂家、型号、配置、商品 ID 和图片顺序。逐项核对新增、变更、重复、待确认及下架项。不同站点即使 ID 相同也不能混用。型号相近、同图或文件名相似均不足以合并商品。
3. 原图、封面、细节图和画册对应关系逐张保留。优化图片时另存衍生文件，禁止覆盖原件。来源不明、图片缺失、资料冲突或未说明的删除先列入待核对清单，保留原记录，不自行补图、猜参数或发布未经确认的内容。示例不得作为真实商品来源。
4. 验收时从原始资料逐项对照商品清单，再核对全部目录分页、双语详情、主图及图库顺序和图片可读性。分别统计商品数、图片引用次数及独立文件数。所有未匹配记录和未归属图片均需列明，不得仅凭总数相等认定完整。
