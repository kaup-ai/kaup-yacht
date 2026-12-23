# KAUP YACHT 御海行

面向摩托艇、游艇、钓鱼艇、游钓艇及配件、涂料与售后服务采购的跨境 B2B 前端原型。项目已迁移到与 `kaup-bearings` 对齐的 Nuxt 4 工程栈，同时保留原有游艇业务能力、画册事实边界与海事视觉方向。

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

## 演示账号

| 角色   | 邮箱                      | 密码       |
| ------ | ------------------------- | ---------- |
| 买家   | `buyer@kaupyacht.demo`    | `Demo123!` |
| 供应商 | `supplier@kaupyacht.demo` | `Demo123!` |

演示账号只解锁浏览器本地演示状态，不是生产认证。

## 演示流程

1. 以买家账号登录，打开任意产品详情页并提交 RFQ。
2. 打开「我的询盘」查看刚提交的记录、状态筛选和详情。
3. 退出后以供应商账号登录，在「询盘收件箱」打开询盘（自动标记为已读）并保存回复。
4. 重新以买家账号登录，在「我的询盘」查看供应商回复与已回复状态。
5. 以供应商账号进入「企业资料」编辑并保存资料，可点击「模拟审核通过」体验状态变化。
6. 进入「发布供应」选择类目、填写双语字段、保存草稿或提交商品；草稿和已发布商品可在「我的商品」继续编辑。

## 页面与路由

英文路由位于根路径，中文路由位于 `/zh/` 前缀下。

| 路由                                                             | 说明                                                                    | 索引策略          |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------- |
| `/`、`/zh`                                                       | 首页：搜索、类目、精选产品、应用场景、供应商、知识、演示资讯/展会与 RFQ | `index, follow`   |
| `/categories/[category]`                                         | 4 个类目落地页（`boats`、`equipment`、`coatings`、`services`）          | `index, follow`   |
| `/products`                                                      | 产品目录：URL 同步筛选、排序、分页                                      | `noindex, follow` |
| `/products/[slug]`                                               | 产品详情：画廊、参数、合规、认证弹层、供应商、相关产品与询盘入口        | `noindex, follow` |
| `/suppliers`、`/suppliers/[slug]`                                | 8 个供应商的目录与能力档案                                              | `noindex, follow` |
| `/knowledge`、`/knowledge/[slug]`                                | 7 个双语知识/技术主题（Nuxt Content）                                   | `index, follow`   |
| `/news`、`/news/[slug]`                                          | 4 条演示资讯                                                            | `noindex, follow` |
| `/exhibitions`、`/exhibitions/[slug]`                            | 4 个演示展会                                                            | `noindex, follow` |
| `/auth/buyer`、`/auth/supplier`                                  | 买家/供应商登录与注册                                                   | `noindex, follow` |
| `/company`、`/publish`、`/supplier`、`/rfq`、`/my-rfq`、`/inbox` | 私有演示工作流                                                          | `noindex, follow` |

旧静态 `*.html` 路由由 Nitro 中间件以 302 重定向到对应新路径，保留查询参数并将 `lang=zh` 映射为 `/zh` 前缀。

## 数据与内容边界

- 目录包含 4 个一级类目、16 个子类、17 个类目参数字段与 55 件产品：43 艘整船，以及配件/设备、涂装/养护、售前/售后服务各 4 件。
- 运行时图片共 274 张 WebP，位于 `public/images/`。
- 供应商档案共 9 个：`oceanwalker`、`haifa`、`poseidon`、`grandsea`、`xigang` 为画册来源品牌，`s1`–`s4` 为明确标注的演示供应商。
- 画册整船保持询价型：不显示价格、MOQ、交期、贸易术语或证书；`verified` 保持 `null`；未在画册中提供的参数保持空值，不以演示值补齐。
- 知识中心内容位于 `content/knowledge/`，共 7 个中英双语主题；演示资讯与展会位于 `shared/data/editorial.ts`，均带 `demo: true` 与界面 Demo 标签。
- 演示数据与业务逻辑位于 `shared/data/`、`shared/types/`、`shared/utils/`；Nuxt 页面与组件位于 `app/`。
- 真实认证、支付、数据库、邮件发送、文件上传/下载与生产审核后台不在当前范围内。附件只记录文件名、类型与大小；上传只做本地预览或文件名占位。

## 浏览器存储与兼容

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

- Canonical 基础域名为 `https://kaupyacht.com`，可通过 `NUXT_PUBLIC_SITE_URL` 覆盖。
- 每页输出 title、description、canonical、reciprocal `hreflang`（en / zh-CN / x-default）、Open Graph、Twitter、robots 与适用 JSON-LD。
- `/robots.txt` 与 `/sitemap.xml` 由 Nitro 服务端路由生成；sitemap 仅包含首页、4 个类目页、知识索引与 7 个知识主题（中英共 26 个 URL）。
- 产品、供应商、演示资讯/展会与私有工作台页面均为 `noindex, follow`，且不进入 sitemap。

## 部署边界

- `pnpm build` 生成 Nitro Node 服务端产物，可使用 `pnpm preview` 本地预览。
- 本仓库不执行线上部署、不修改 DNS 或托管配置；生产使用 `NUXT_PUBLIC_SITE_URL` 指定正式域名。
- 上线前需接入真实身份认证、持久化数据库、文件存储、邮件通知与内容审核流程。

## 许可

源码与内容归 Dalian Kaup Technology Co., Ltd. 专有，详见 [LICENSE](LICENSE)。项目为私有包（`private: true`、`license: UNLICENSED`）。

## Trellis 与 GitHub 工作流

本项目由 Trellis 管理。所有 Trellis 任务在立项阶段必须通过 GitHub CLI（`gh`）创建追踪 Issues 与关联 Draft PR，规则见 [AGENTS.md](AGENTS.md) 与 [.trellis/spec/guides/github-project-tracking.md](.trellis/spec/guides/github-project-tracking.md)。

当前技术栈对齐任务位于 `.trellis/tasks/12-19-align-tech-stack-kaup-bearings/`，跟踪 PR 为 #9。设计规范见 [design-system/kaup-yacht/MASTER.md](design-system/kaup-yacht/MASTER.md)，验证记录见 [docs/verification.md](docs/verification.md)。
