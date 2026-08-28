# 知域 GEO 产品需求文档

> 版本：0.1｜日期：2026-08-27｜状态：方案基线  
> “知域 GEO”为工作名称。本文借鉴麦豆 GEO 的业务信息架构，但不复制其品牌、文案、素材或未公开算法。

## 1. 产品定义

知域 GEO 是面向中国大陆企业与 GEO 服务商的多客户工作台。它持续向已配置的生成式 AI 平台提交品牌相关问题，保存回答与引用证据，计算透明、可复算的可见度指标，再把差距转化为内容和网站优化任务。

产品不是单纯的“大模型聊天记录器”，也不是传统 SEO 排名工具。它管理的是以下闭环：

1. 建立客户、品牌与官网语境。
2. 建立用户真实会问的提示词资产。
3. 按固定条件调用 DeepSeek、豆包等 Provider。
4. 保存模型、时间、参数、答案和引用 URL。
5. 提取品牌提及、出现位置、情感和引用信号。
6. 以公开公式生成可见度评分，并能回到原始证据。
7. 对比竞品，识别提示词、主题和引用来源差距。
8. 基于差距生成内容任务、网页改进建议和 Schema 草案。
9. 内容发布后再次运行相同提示词，验证变化。

## 2. 目标与非目标

### 2.1 第一版目标

- 在一个工作区管理多个客户、品牌和项目。
- 正式支持 DeepSeek、豆包官方 API。
- 普通用户在前端选择管理员已启用的模型；密钥只存在服务端。
- 默认由平台承担调用费用，并实施每日限额、并发控制、缓存和预算熔断。
- 所有指标可以解释、复算并追溯到答案证据。
- 支持品牌、提示词、可见度、答案、竞品、内容、引用和网页诊断的完整演示流程。
- 在没有 API Key 时以固定 Mock 数据完整运行。

### 2.2 非目标

- 第一版不自动登录或批量操作消费者网页端。
- 第一版不自动把文章发布到第三方媒体。
- 第一版不实现支付、订阅和计费结算。
- 第一版不声称官方 API 回答与消费者网页端结果完全相同。
- 第一版不使用不透明的机器学习模型生成综合评分。
- 不复刻案例站视觉、Logo、专有素材和未公开实现。

## 3. 用户与权限

### 3.1 角色

| 角色 | 主要目标 | 关键权限 |
| --- | --- | --- |
| 平台管理员 | 保障系统、模型和预算可用 | Provider、密钥、全局预算、熔断、审计日志 |
| 工作区管理员 | 管理服务团队和客户 | 客户、成员、品牌、项目、导出和行业评分模板 |
| 分析师 | 运行监测、解释数据 | 提示词、监测、答案、竞品、建议和报告 |
| 内容运营 | 把差距转化为内容 | 内容 Brief、草稿、媒体建议和发布状态 |
| 只读客户 | 查看本客户结果 | 仪表盘、证据、报告；不可修改模型与任务 |

### 3.2 多租户层级

```text
Workspace
└── Client
    └── Project / Brand
        ├── Prompt assets
        ├── Competitors
        ├── Monitor schedules and runs
        ├── Answer evidence and citations
        ├── Scores and recommendations
        └── Content and site optimization tasks
```

任何查询和写入都必须携带工作区边界。正式实现使用数据库行级条件和服务层授权，不能只依赖前端隐藏。

## 4. 核心对象与字段

### 4.1 工作区 Workspace

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | UUID | 主键 |
| `name` | string | 工作区名称 |
| `owner_user_id` | UUID | 所有者 |
| `timezone` | IANA timezone | 默认 `Asia/Shanghai` |
| `monthly_budget_cny` | decimal | 月度模型预算 |
| `budget_used_cny` | decimal | 当月已使用 |
| `circuit_breaker_enabled` | boolean | 是否启用预算熔断 |

### 4.2 客户 Client

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | UUID | 主键 |
| `workspace_id` | UUID | 租户边界 |
| `name` | string | 客户名称 |
| `industry_template_id` | UUID? | 行业评分模板 |
| `status` | enum | active / archived |

### 4.3 品牌 Brand

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | UUID | 主键 |
| `client_id` | UUID | 所属客户 |
| `name` | string | 标准品牌名 |
| `aliases` | string[] | 中文、英文、产品简称 |
| `domain` | hostname | 官网域名 |
| `industry` | string | 所属行业 |
| `description` | text | 产品、服务与定位 |
| `official_domains` | hostname[] | 可识别为官方引用的域名 |
| `status` | enum | active / paused / pending |

### 4.4 提示词 Prompt

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | UUID | 主键 |
| `brand_id` | UUID | 所属品牌 |
| `text` | text | 实际提交给模型的问题 |
| `tags` | string[] | 品牌词、行业词、场景词等 |
| `intent` | enum | awareness / comparison / purchase / support |
| `locale` | string | 默认 `zh-CN` |
| `status` | enum | active / paused / pending |
| `monitor_enabled` | boolean | 是否进入周期任务 |
| `version` | integer | 文本变更后递增，保证历史可解释 |

### 4.5 Provider 与模型配置

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `provider_id` | enum | deepseek / doubao |
| `enabled` | boolean | 管理员是否启用 |
| `default_model` | string | 当前正式模型 ID |
| `credential_ref` | string | KMS/Secrets Manager 引用，不存明文 |
| `daily_limit` | integer | 每日最多请求数 |
| `used_today` | integer | 今日已使用 |
| `source_mode` | enum | official_api / experimental_web |
| `timeout_seconds` | integer | 单请求超时 |
| `max_retries` | integer | 可重试错误上限 |

### 4.6 监测计划与运行

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `schedule.id` | UUID | 计划 ID |
| `schedule.cadence` | cron / interval | 计划频率 |
| `schedule.prompt_scope` | UUID[] | 纳入的提示词 |
| `schedule.provider_scope` | enum[] | 纳入的平台 |
| `run.id` | UUID | 一次批次运行 |
| `run.status` | enum | queued / running / completed / partial / failed |
| `run.requested_at` | datetime | 请求时间 |
| `run.started_at` | datetime? | 开始时间 |
| `run.completed_at` | datetime? | 完成时间 |
| `run.cost_cny` | decimal | 本次估算/实付成本 |
| `run.failure_summary` | json | 失败分类和数量 |

### 4.7 答案证据 Answer Evidence

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `run_id` | UUID | 所属运行 |
| `prompt_id` / `prompt_version` | UUID / int | 问题及版本 |
| `provider` / `model` | string | 平台与模型 |
| `source_mode` | enum | 正式 API 或实验网页采样 |
| `request_fingerprint` | string | 可复现实验条件的哈希 |
| `answer_text` | text | 原始答案 |
| `citations` | Citation[] | 标题、URL、域名、位置 |
| `brand_mentioned` | boolean | 是否提及品牌或别名 |
| `first_position_mentioned` | boolean | 是否在定义的优先区域出现 |
| `sentiment` | enum | positive / neutral / negative |
| `extractor_version` | string | 解析器版本 |
| `captured_at` | datetime | 采集时间 |

原始证据默认保存 180 天，聚合指标长期保存。证据删除后，历史指标必须显示“原始证据已过保留期”。

## 5. 页面与功能

### 5.1 工作台 `/`

- 当前客户与品牌上下文。
- 综合可见度、活跃提示词、调用量、待处理建议。
- 可点击的闭环进度：建档、提示词、监测、证据、内容、回测。
- 月度预算、Provider 用量和熔断状态。

### 5.2 品牌管理 `/brands`

- 品牌列表、状态、提示词数、竞品数、最近更新时间。
- 创建品牌三步向导：基本信息 → 分析语境与别名 → 初始化确认。
- 暂停品牌时停止新任务，不删除历史数据。
- 正式实现需要域名归一化、别名冲突检测和官网所有权提示；不强制在 MVP 验证域名所有权。

### 5.3 提示词库 `/prompts`

- 搜索、状态、标签和意图筛选。
- 批量导入、暂停、打标签、立即检测。
- AI 拓展：以种子词生成候选问题，但需用户确认后才纳入监测。
- 每次修改文本产生新版本，历史答案保留原版本。

### 5.4 AI 可见度 `/visibility`

- Provider 与时间范围筛选。
- 综合评分及五个分项指标。
- 趋势、情感分布、主题、高频引用域名。
- 展开公式查看权重、样本量、分子/分母与证据入口。
- 正式 API 和实验网页采样不得合并为一个数值。

### 5.5 答案证据 `/answers`

- 按提示词、Provider、模型、情感、是否提及和日期筛选。
- 展开完整答案、引用 URL 和抓取元数据。
- 显示本记录对哪些评分分子/分母产生贡献。
- 支持未来的 JSON/CSV/PDF 导出；MVP 只保留接口契约。

### 5.6 竞品分析 `/competitors`

- 品牌视角：提及率、引用率、积极情感率、声量份额。
- 提示词视角：哪些问题被竞品占据，哪些主题本品牌缺席。
- 竞品监测开关独立，不占用已暂停竞品的任务预算。
- 差距可以转换为提示词或内容任务。

### 5.7 内容工作台 `/content`

- 选择品牌语境、目标提示词和答案证据。
- 选择通用、专业、营销、问答、案例或指南风格。
- 站内生成 Brief 与草稿，而不是仅跳转到外部 AI。
- 每份草稿保存 `target_prompt_ids` 与 `evidence_ids`，防止建议失去来源。
- 自动发布不在第一版；保留 `publication_targets` 与状态字段。

### 5.8 文章引用 `/citations`

- 跟踪已登记文章 URL 是否被 AI 回答引用。
- 按文章、平台和日期筛选。
- 显示引用文章的提示词、答案证据和最近出现时间。
- 对 URL 归一化，去除常见追踪参数但保留原始 URL。

### 5.9 网页诊断 `/site-audit`

- 输入 `http/https` URL 创建异步诊断任务。
- 内容：主题清晰度、问答覆盖、实体一致性、可抽取结构。
- Schema：Organization、WebSite、Article、FAQPage 等候选及 JSON-LD 草案。
- 权威性：作者、组织、引用与证据声明。
- 可抓取性：robots、状态码、canonical、渲染与正文可见性。
- Schema 详情为方案设计，案例站内部规则未验证。

### 5.10 模型配置 `/settings/models`

- 仅管理员访问。
- 启停 DeepSeek、豆包，选择正式模型。
- 显示密钥“已配置/缺失”，绝不返回明文。
- 配置每日限额、并发、超时与熔断。
- 实验性网页采样单独开关并明确风险。

## 6. 评分体系

### 6.1 默认公式

```text
综合可见度 =
  品牌提及率 × 30%
  + 优先位置曝光率 × 20%
  + 官网引用率 × 20%
  + 积极情感率 × 15%
  + 平台覆盖率 × 15%
```

五个输入先归一化为 0–100。默认权重合计必须等于 1。行业模板可以调整权重，但每个历史快照必须保存当时的模板版本。

### 6.2 指标定义

| 指标 | 分子 | 分母 | 规则 |
| --- | --- | --- | --- |
| 品牌提及率 | 提及标准品牌名或已配置别名的有效答案 | 有效答案 | 大小写、全半角和别名归一化 |
| 优先位置曝光率 | 在首段或首个推荐项出现的提及答案 | 提及品牌的答案 | “首段”解析规则需要版本化 |
| 官网引用率 | 含官方域名引用的有效答案 | 有效答案 | 子域名按品牌配置决定是否归并 |
| 积极情感率 | 积极答案 | 提及品牌且可判断情感的答案 | 中性与无法判断不算积极 |
| 平台覆盖率 | 成功完成的 Provider | 计划中的 Provider | 部分失败不会伪装为 100% |

### 6.3 数据质量

- 样本量小于 20 时显示低置信提示。
- Provider 失败、内容过滤和超时不进入有效答案分母，但进入运行质量指标。
- 同一请求指纹命中缓存时保存缓存来源，不重复收费。
- 实验网页采样结果单独计算，不能与正式 API 分数相加。

## 7. 自动监测与成本控制

### 7.1 运行流程

```text
Celery Beat
→ 创建计划批次
→ 展开 Brand × Prompt × Provider 任务
→ 幂等与预算检查
→ Provider 队列执行
→ 保存原始答案/引用
→ 解析和归一化
→ 计算快照
→ 生成差距与建议
→ 通知/报告
```

### 7.2 默认策略

- Mock 环境：立即运行，无外部调用。
- 正式环境：管理员配置频率；建议默认每 3 天一次，允许手动运行新增提示词。
- 单工作区每日调用限额和平台级并发限制必须同时生效。
- 相同品牌、提示词版本、Provider、模型和参数在短窗口内可复用缓存。
- 月度预算达到 80% 告警，100% 熔断，管理员可审计后恢复。

## 8. 成功指标

- 任务成功率 ≥ 98%，部分失败可定位到 Provider 与提示词。
- 100% 综合分能展开到公式和样本量。
- 100% 答案记录包含 Provider、模型、时间和来源模式。
- 用户从差距卡创建内容任务不超过三次点击。
- 核心页面移动端无阻断性布局问题。
- 无密钥的本地环境可以完成全流程演示。

## 9. 版本规划

### MVP

- 全部核心页面、Mock API、DeepSeek/豆包 Adapter 契约。
- 透明评分与答案证据。
- 内容生成与网页诊断 Mock 流程。
- Docker Compose 单机部署设计。

### V1

- PostgreSQL、Redis、Celery、真实 Provider 接入。
- 工作区成员、角色、审计日志。
- PDF/CSV 导出与通知。

### V1.5

- 搜索增强、文章引用回测、行业模板。
- 经批准的实验网页采样。

### Later

- Kimi、千问、元宝、文心等 Provider。
- 自动发布连接器和多区域高可用。

## 10. 验收标准

- 产品代码包含十个可导航路由及共享外壳。
- 品牌创建、提示词筛选、平台筛选、证据展开、竞品切换、内容向导、网页诊断和模型开关均可操作。
- OpenAPI 中包含品牌、提示词、Provider、可见度、答案、监测运行、内容生成和网页诊断契约。
- 前后端 Mock 的综合评分一致且可由分项权重复算。
- 产品文档对“案例确认”“方案设计”“未验证”有清晰区分。

