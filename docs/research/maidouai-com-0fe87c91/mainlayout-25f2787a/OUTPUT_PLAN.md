# 输出计划

## 已确认的产品约束

- 目标案例：`https://www.maidouai.com/MainLayout.html` 及登录后核心业务页面。
- 复刻方式：复刻信息架构、字段、状态与操作流程，不复制品牌、Logo、专有文案或视觉资产。
- 暂定自有品牌：知域 GEO（工作名称，可替换）。
- 目标用户：中国大陆企业与 GEO 服务商。
- 第一版模型：DeepSeek、豆包；通过 Provider Adapter 扩展。
- 产品闭环：品牌建档 → 提示词 → AI 监测 → 可见度与竞品分析 → 证据快照 → 优化建议 → 内容创作 → 回测。
- 交付形态：Next.js 前端、FastAPI 后端骨架、Mock 数据与接口契约。

## 命名空间

- App root：`.`
- Site key：`maidouai-com-0fe87c91`
- Page key：`mainlayout-25f2787a`
- 研究材料：`docs/research/maidouai-com-0fe87c91/mainlayout-25f2787a/`
- 设计参考：`docs/design-references/maidouai-com-0fe87c91/mainlayout-25f2787a/`
- 页面组件：`src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/`
- 共享组件：`src/components/sites/maidouai-com-0fe87c91/shared/`
- 资产目录：`public/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/`

## 来源页面与目标路由

| 来源 | 观察到的功能 | 目标路由 |
| --- | --- | --- |
| `/MainLayout.html`、`/dashboard.html` | 工作台、周期流程、品牌切换 | `/` |
| `/brand-add.html`、品牌设置入口 | 品牌信息与初始化 | `/brands` |
| `/prompt-list.html`、`/prompt-recommend.html` | 提示词、标签、推荐、监测开关 | `/prompts` |
| `/brand-overview.html`、品牌感知/引用子页 | 综合评分、趋势、平台维度、主题和引用 | `/visibility` |
| `/answer-list.html` | AI 答案证据快照 | `/answers` |
| 竞品分析菜单组 | 品牌和提示词维度的竞品对比 | `/competitors` |
| `/article-create.html`、媒体推荐 | 基于证据的内容创作工作流 | `/content` |
| 文章引用报告入口 | 文章被各 AI 平台引用的追踪 | `/citations` |
| `/content-visibility-detector.html`、Schema 工具入口 | 网页诊断与结构化数据建议 | `/site-audit` |
| 自有产品新增 | 模型启停、密钥状态、预算保护 | `/settings/models` |

## 共享基础变更

- `src/app/layout.tsx`：中文元数据、应用字体与全局语言。
- `src/app/globals.css`：原创蓝青色设计令牌、后台布局基础样式。
- `src/app/(workspace)/layout.tsx`：共享侧边栏与顶部栏。
- `src/types/geo.ts`：品牌、提示词、运行、答案、引用、评分和模型配置契约。
- `src/lib/mock-data.ts`：固定种子演示数据。

## 路由保护

模板只有未实现的 `/` 占位页，允许替换。没有其他用户页面、研究目录或资产命名空间需要覆盖。

## 验收

- `npm run check` 全部通过。
- FastAPI 测试和 OpenAPI 生成通过。
- 所有目标路由可直接访问且共享导航正确高亮。
- 筛选、标签、分页、模型开关、内容步骤和诊断表单均有可操作 Mock 状态。
- 桌面、平板和移动端布局可用；不以案例站像素级一致为目标。

