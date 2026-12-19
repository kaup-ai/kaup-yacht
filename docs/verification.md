# Nuxt 迁移验收记录

验收日期：2026-12-19。

本次验收覆盖 kaup-yacht 从旧静态原型迁移到 Nuxt 4 技术栈后的工程门禁、真实浏览器功能闭环、响应式布局、无障碍、SSR/SEO、旧 URL 重定向与旧浏览器存储迁移。

验收环境：Windows、Node.js v26.15.1、pnpm 10.28.2、Nuxt 4.7.1、Nitro 2.14.0、Vite 8.4.4、Vue 3.5.48；浏览器为本机无头 Chrome 159，预览地址 http://127.0.0.1:3000。

## 迁移范围与数据边界

- 技术栈已对齐 kaup-bearings：Nuxt 4、Vue 3、TypeScript strict、Nuxt UI 4、Tailwind CSS 4、Nuxt Content、Nuxt I18n、Nitro、ESLint、Prettier、vue-tsc、pnpm 10.28.2。
- 领域数据保留 4 个类目、13 个子类、17 个参数字段、57 件产品（45 件整艇及 12 件演示产品）、8 家供应商、305 张 WebP 图片、1 个 MSDS 演示文件。
- 305 张旧 WebP 迁移到 public/images 后完成 SHA256 对照，内容差异数为 0；旧运行时文件已移除，旧 URL 由服务端 302 重定向承接。
- 双语内容保留 326 组既有文案并新增信息架构文案，中英文键完全一致；知识中心包含 7 个主题（14 个中英文 Markdown 文件），另有 4 条演示资讯、4 场演示展会与 6 个海事应用场景。
- 画册未提供的参数保持缺失；供应商认证不虚构为已核验；演示产品、供应商、资讯与展会保持明确标识。

## 自动化质量门禁

| 命令 | 结果 | 证据 |
| --- | --- | --- |
| pnpm install --frozen-lockfile | 通过 | Lockfile 最新，安装及 Nuxt prepare 成功 |
| pnpm test | 通过 | 71 项通过，0 失败 |
| pnpm typecheck | 通过 | vue-tsc 与 Nuxt 类型检查无错误 |
| pnpm lint | 通过 | ESLint 0 error、0 warning |
| pnpm format:check | 通过 | Prettier 检查全部匹配 |
| pnpm build | 通过 | Nitro 生产构建完成；Nuxt Content 处理 2 个集合、14 个文件 |

单元与契约测试覆盖：目录筛选/排序/分页、画册数据契约、305 张图片与引用存在性、涂装六项合规、账号与供应商资料、RFQ 状态机、买家隔离、版本化浏览器存储及旧键迁移、损坏数据保护、旧 URL 映射、双语键一致性、SEO 与 sitemap 策略、知识内容配对。

## 真实浏览器功能验收

使用 Chromium DevTools Protocol 驱动真实无头 Chrome，在持久化 localStorage 环境中完成 15 项连续闭环，全部通过：

1. 首页完成 hydration，4 个类目、6 件精选产品、6 个应用场景、4 家供应商、3 篇知识内容和编辑内容卡片正确渲染。
2. 商品目录筛选条件同步到 URL，重置后恢复默认排序并清空参数条件。
3. Oceanwalker S60 详情画廊识别 54 张缩略图，切换后图片计数与主图同步。
4. 涂装详情页合规提示保留：p09 完整显示无警告，p12 缺项显示警告。
5. 买家演示账号可登录并写入买家会话。
6. 从 S60 上下文提交 RFQ，商品、类目、子类、买家 id、数量和状态正确持久化。
7. 我的询盘显示 Sent 状态，打开详情为只读且不会改写存储。
8. 供应商演示账号可登录。
9. 供应商公司资料可模拟审核通过、编辑城市并保存。
10. 收件箱打开询盘后状态转为 viewed，提交非空回复后转为 replied。
11. 刷新后询盘状态与回复内容保持不变。
12. 买家重新登录后可看到供应商回复与 Replied 状态。
13. 供应商发布页校验空表单，保存草稿并提交发布后进入供应商工作台，商品归属与类目正确。
14. 缺少 AFS、VOC、MSDS、UN、危险等级或运输限制的涂装商品被拦截，不能新增发布记录。
15. 旧键 current_user、accounts、draft_products、rfq_drafts、marine_lang 可迁移到 ky_*_v1，旧键保持原样且不重复迁移。

整个功能测试期间浏览器运行时异常为 0。

## 响应式与图片验收

对 375、768、1280、1440 四个视口分别执行 34 个页面/状态检查，共 136 项，全部通过；每个视口均为 0 横向溢出、0 图片加载失败、0 浏览器异常。

每个视口覆盖：

- 公开页面：首页、中文首页、4 个类目、商品目录、S60 详情、p09 详情、供应商目录与详情、知识列表与详情、资讯列表与详情、展会列表与详情、中英文登录/注册页，以及中文类目/产品/知识页面。
- 买家状态：带产品上下文的 RFQ、我的询盘列表与询盘详情。
- 供应商状态：发布页、我的商品、收件箱列表与详情、公司资料页，以及供应商登录后的首页、中文首页和 S60 详情。
- 图片：先纵向滚动整页，再横向滚动 S60 缩略图轨道，触发懒加载后检查全部图片 complete 且 naturalWidth 大于 0；S60 页面共检查 58 张图片。
- 布局：documentElement/body 的 scrollWidth 均不超过视口 innerWidth。

验收中发现并修复了 /products 的移动端分页不换行问题：375px 下 11 个分页按钮曾将 scrollWidth 撑到 486px。为 .pagination 增加 flex-wrap: wrap 后，复查 scrollWidth 恢复为 360px，四档视口全部通过。

## 无障碍与键盘验收

在 375px 与 1440px 两个视口检查 19 个页面/状态，共 38 项，全部通过：

- 每个页面恰有 1 个 h1。
- 所有可见 input、select、textarea 均有 label 或 aria-label/aria-labelledby，缺失数为 0。
- 所有可见链接、按钮、summary 均有可访问名称，缺失数为 0。
- 页面无重复 id，所有 img 均有 alt 属性（装饰图使用空 alt）。
- 模拟键盘 Tab 后焦点从 body 移至首个可交互元素，计算样式显示 3px solid focus-visible 轮廓。
- 模拟 prefers-reduced-motion: reduce 后，卡片 transitionDuration 为 0s，html scroll-behavior 为 auto。

## SSR、SEO、重定向与状态码

对最终构建预览执行 136 项 HTTP/HTML 断言，全部通过：

| 检查项 | 结果 |
| --- | --- |
| 10 个可索引路由（首页、类目、知识列表与中英文知识详情） | 200；单一 h1；canonical 以 https://kaupyacht.com 开头；robots 为 index, follow；含 en、zh-CN、x-default 三组 alternate hreflang |
| 18 个 noindex 路由（产品、供应商、Demo 资讯/展会、认证、RFQ、工作台等） | 200；单一 h1；canonical 正确；robots 为 noindex, follow |
| /products.html?category=boats&lang=zh | 302 到 /zh/products?category=boats |
| /product.html?id=ow-s60&lang=zh | 302 到 /zh/products/ow-s60 |
| /products/not-a-real-product、/knowledge/not-a-real-topic | 返回 404 |
| /robots.txt | 200；Allow /；Disallow /api/；声明 https://kaupyacht.com/sitemap.xml |
| /sitemap.xml | 200；共 26 个 URL；包含中英文类目与知识；不包含产品、供应商、资讯、展会或私有路由 |

## 验收中发现并修复的问题

- 发布页贸易字段：type=number 输入经 Vue v-model 后为 number，原 validateTradeField 只接受 string 并直接调用 trim()，浏览器提交时抛出 TypeError。修复为 String(value ?? '').trim() 后，完整发布闭环通过。
- 商品目录分页：375px 下分页按钮不换行导致整页横向溢出。修复为 .pagination 允许 flex-wrap，并纳入四视口响应式回归。

## 验证限制

- 当前账号、RFQ、草稿、供应商资料与审核状态均为前端演示实现，使用带版本号的浏览器 localStorage；没有真实后端数据库、真实认证、邮件/消息通知、文件上传、支付或履约系统。
- 响应式与无障碍由 Windows 上的无头 Chrome 自动检查完成；未覆盖 Firefox/Safari、真实手机硬件、屏幕阅读器语音朗读和人工视觉走查。
- 未执行生产部署或针对线上 https://kaupyacht.com 的发布后审计。
- Nuxt 构建会输出上游工具的提示性警告（css.devSourcemap 弃用、Nitro cache-driver 外部解析提示、Rollup 注释位置提示），但不影响构建成功与运行验收。

## 复现命令

依次执行：pnpm install --frozen-lockfile、pnpm test、pnpm typecheck、pnpm lint、pnpm format:check、pnpm build、pnpm preview --host 127.0.0.1 --port 3000。功能、响应式、无障碍与 HTTP 验收需在本机 Chrome 远程调试端口 9222 与上述预览服务运行时执行。
