# 知域 GEO 技术方案设计

> 版本：0.1｜目标：Mock-first，可平滑接入真实 Provider  
> 文档中的模型 ID、价格与限流属于易变配置。上线前必须重新读取官方文档，不得硬编码为永久事实。

## 1. 设计原则

1. **证据优先**：先保存回答和引用，再计算指标。
2. **正式与实验隔离**：官方 API 与消费者网页采样使用不同数据集、任务队列和指标。
3. **可复算**：评分输入、权重、解析器版本和样本量全部持久化。
4. **Mock-first**：没有第三方密钥时，所有核心流程仍可演示和测试。
5. **Provider 可替换**：业务层只依赖统一 Adapter，不依赖厂商 SDK 对象。
6. **预算是系统约束**：限额、缓存、并发、熔断先于模型调用。
7. **租户边界在服务端**：每个仓储查询包含 `workspace_id`。

## 2. 总体架构

```text
Browser
  │
  ▼
Next.js 16 / React 19
  │ HTTPS / JSON
  ▼
FastAPI / Pydantic
  ├── Auth & workspace policy
  ├── Brand / Prompt / Evidence API
  ├── Scoring & recommendation service
  ├── Content & Site-audit API
  └── Provider configuration API
          │
          ├── PostgreSQL + object storage
          ├── Redis: queue/cache/rate counters
          └── Celery workers
                 ├── DeepSeek adapter
                 ├── Doubao Ark adapter
                 ├── optional Bocha Search adapter
                 └── parsers / scoring / reports
```

### 2.1 单仓库

```text
src/                       Next.js 前端
apps/api/app/              FastAPI 应用与 Provider 契约
apps/api/tests/            后端契约测试
docs/                      产品、技术、接口与案例审计
public/sites/...           经允许保存的自有静态资产
docker-compose.yml         本地与单机部署
```

当前模板仍以 Next.js 为仓库根，FastAPI 位于 `apps/api`。如果后端规模扩大，可在不改变 API 契约的情况下拆成独立部署单元。

## 3. 前端

### 3.1 选型

- Next.js 16 App Router、React 19、TypeScript strict。
- Tailwind CSS v4 与少量共享 Surface 组件。
- Lucide 图标；不复制案例站 FontAwesome、Logo 和平台素材。
- 默认 Server Component；只有筛选、抽屉、向导、切换和表单状态使用 Client Component。

### 3.2 路由

- `(workspace)/layout.tsx` 保存侧边栏与顶部栏状态。
- 业务页面使用清晰语义路由，不沿用案例站 `.html + iframe` 架构。
- API 基础地址由服务端环境配置，浏览器只接收公开的 `NEXT_PUBLIC_API_BASE_URL`。

### 3.3 状态策略

- MVP：页面内 `useState` + 固定 Mock 数据。
- 接入后端后：建议 TanStack Query 管理服务端缓存；是否引入尚未实现。
- 客户/品牌上下文进入 URL 或受控上下文，不把权限边界只存入 localStorage。

## 4. FastAPI 服务

### 4.1 进程职责

- FastAPI 只处理请求校验、授权、查询、任务创建和结果读取。
- 短小操作可以使用 FastAPI `BackgroundTasks`；模型批次属于重任务，交给 Celery。FastAPI 官方文档也建议对重型、跨进程任务使用 Celery 等队列。[FastAPI Background Tasks](https://fastapi.tiangolo.com/tutorial/background-tasks/)
- Pydantic Settings 从环境或密钥服务读取配置，密钥永不返回给浏览器。[Pydantic Settings](https://pydantic.dev/docs/validation/latest/concepts/pydantic_settings/)

### 4.2 数据访问

- 生产：PostgreSQL + SQLAlchemy 2 AsyncSession + Alembic。
- 每个 API 请求或 Celery 任务创建自己的 Session；SQLAlchemy 官方明确说明 AsyncSession 不能在并发任务间共享。[SQLAlchemy Session Basics](https://docs.sqlalchemy.org/en/20/orm/session_basics.html)
- Redis 只存可丢失的缓存、队列和限额计数；事实数据进入 PostgreSQL。
- 大体积原始响应、导出文件和截图进入兼容 S3 的对象存储，数据库保存 URI、哈希和元数据。

## 5. Provider Adapter

### 5.1 统一接口

```python
class ProviderAdapter(Protocol):
    provider_id: ProviderId

    async def answer(self, prompt: str, model: str) -> ProviderAnswer:
        ...
```

标准返回：

- Provider 与模型 ID。
- `source_mode`。
- 原始答案文本。
- Provider 原生引用列表。
- token/用量、请求 ID、完成原因和原始响应哈希。

Adapter 不负责最终品牌识别和评分，避免不同平台产生不同算法口径。

### 5.2 DeepSeek

- 官方 OpenAI 格式 Base URL：`https://api.deepseek.com`。
- 正式调用使用 `/chat/completions` 或官方当前支持的 Responses API。
- JSON Output 必须同时在提示中要求 JSON，否则官方文档提示可能输出连续空白。
- 处理 HTTP 429、keep-alive 空行、内容过滤与资源不足完成原因。
- 当前模型、上下文、并发与价格以运行时配置为准。[DeepSeek Chat Completions](https://api-docs.deepseek.com/api/create-chat-completion/)、[Rate Limit & Isolation](https://api-docs.deepseek.com/quick_start/rate_limit/)、[Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/)

### 5.3 豆包 / 火山方舟

- 官方 Base URL 示例：`https://ark.cn-beijing.volces.com/api/v3`。
- 可使用火山方舟 SDK 或兼容客户端，正式密钥来自服务端环境。
- 方舟提供 Chat、Responses、函数调用与 Web Search 等能力；是否能稳定返回适合 GEO 统计的消费者级引用需要单独验证。
- 模型 ID 更新频繁，使用管理员配置而非代码常量。[火山方舟文档](https://www.volcengine.com/docs/82379/?lang=zh)、[Responses API 示例](https://www.volcengine.com/docs/82379/1795150)

### 5.4 搜索 API

可选的搜索增强层使用博查 Web Search API：`POST https://api.bochaai.com/v1/web-search`，支持自然语言查询、摘要和结果数量。它适合内容研究、网页诊断和引用候选发现。[博查 AI 开放平台](https://open.bochaai.com/)

重要边界：

- 搜索 API 返回的候选结果不能冒充某个 AI 平台真实引用。
- 正式可见度指标只使用 Provider 回答中实际出现的引用。
- 搜索增强仅用于推荐、研究和诊断，结果保留 `source=search_enrichment`。

## 6. 监测编排

### 6.1 任务拆分

```text
schedule_tick(schedule_id)
  → create_run
  → fan_out(prompt_version × provider × repeat)
  → budget_gate
  → provider_call
  → persist_raw
  → extract_signals
  → aggregate_snapshot
  → build_recommendations
```

每个最小任务携带：`workspace_id`、`brand_id`、`prompt_id/version`、`provider/model`、`source_mode`、请求参数版本和幂等键。

### 6.2 Celery

- Celery Beat 只负责产生周期任务，Worker 负责执行。
- 同一环境只能运行一个 Beat 调度器，否则官方文档警告会产生重复任务。[Celery Periodic Tasks](https://docs.celeryq.dev/en/stable/userguide/periodic-tasks.html)
- Provider 使用独立队列和并发设置，例如 `provider.deepseek`、`provider.doubao`。
- 只对超时、429 和明确的 5xx 重试；内容过滤、参数错误和预算拒绝不重试。
- 指数退避加随机抖动；所有任务具有最大尝试次数。

### 6.3 幂等与缓存

幂等键建议：

```text
sha256(workspace_id + brand_id + prompt_version + provider + model +
       normalized_parameters + source_mode + scheduled_window)
```

- 创建任务前在 Redis 做短期去重，在 PostgreSQL 用唯一约束兜底。
- 缓存命中仍创建 Evidence 引用，但记录 `reused_from_answer_id`。
- 原始响应哈希用于判断数据是否意外变化。

### 6.4 成本保护

1. 工作区月预算检查。
2. Provider 日限额检查。
3. 品牌/提示词是否暂停。
4. 缓存和幂等检查。
5. 队列并发限制。
6. 调用后写入实际 token 与费用。
7. 80% 告警，100% 熔断。

平台承担费用的商业决定只有在上述保护同时存在时才可上线。

## 7. 信号提取与评分

### 7.1 提取流水线

- Unicode、全半角、空白和大小写归一化。
- 品牌名与别名匹配，保留命中片段和位置。
- 解析首段/首个列表项，规则带版本号。
- URL 规范化，识别官方域名与子域名。
- 情感分类输出标签、置信度和分类器版本。
- 引用与文本证据分别保存，不能只保留最终布尔值。

### 7.2 公式

```text
score = mention_rate × 0.30
      + first_position_rate × 0.20
      + official_citation_rate × 0.20
      + positive_sentiment_rate × 0.15
      + platform_coverage_rate × 0.15
```

当前 Mock：`68×0.30 + 44×0.20 + 31×0.20 + 76×0.15 + 100×0.15 = 61.8`。

评分快照保存 `formula_version`、`template_id/version`、五个输入、样本量与生成时间。

## 8. 数据模型

核心表：

- `workspaces`, `workspace_members`, `clients`
- `brands`, `brand_aliases`, `competitors`
- `prompts`, `prompt_versions`, `prompt_tags`
- `provider_configs`, `monitor_schedules`, `monitor_runs`, `monitor_tasks`
- `answers`, `citations`, `extracted_signals`
- `score_templates`, `score_snapshots`, `metric_values`
- `recommendations`, `content_briefs`, `content_versions`
- `tracked_articles`, `article_citation_events`
- `site_audits`, `site_audit_issues`
- `usage_ledger`, `audit_logs`

关键索引：

- 所有事实表以 `(workspace_id, id)` 或工作区前缀索引。
- `answers(run_id, prompt_version_id, provider_id)`。
- `citations(normalized_url_hash)`。
- `score_snapshots(brand_id, recorded_at desc)`。
- `usage_ledger(workspace_id, occurred_at)`。

## 9. 安全与隐私

- API Key 使用云密钥服务或至少使用应用主密钥加密；数据库只存密文引用。
- 前端只得到 `credential_status`，无“显示完整密钥”接口。
- OAuth2/OIDC 与工作区角色结合；管理接口要求 admin scope。FastAPI 可通过 OAuth2 scopes 表达细粒度权限。[FastAPI OAuth2 Scopes](https://fastapi.tiangolo.com/advanced/security/oauth2-scopes/)
- 日志禁止写入 API Key、完整请求头和用户敏感信息。
- `user_id` 等厂商隔离字段使用内部不可逆 ID，不包含姓名、手机号等隐私信息。
- 对外 URL 抓取必须防 SSRF：拒绝内网、环回、元数据地址和非 HTTP(S) 协议。
- 实验网页采样上线前需要完成目标平台条款与合规评估。

## 10. 可观测性

- 指标：任务成功率、Provider 延迟、429/5xx、缓存命中、token、成本、队列深度、评分样本量。
- Trace：从 API 创建 run 到每个 Provider task 和聚合快照。
- 日志字段：`workspace_id`、`run_id`、`task_id`、`provider`、`model`、`attempt`；不记录密钥。
- 告警：队列积压、失败率、费用异常、任务长期 running、Beat 重复实例。

## 11. 部署

### 11.1 单机 Docker Compose

- 当前仓库可直接启动 `web`（Next.js）和 `api`（FastAPI + Uvicorn）的 Mock 闭环。
- `postgres` 和 `redis` 以 `production-deps` profile 预留，生产接入前必须完成 Repository、迁移与备份。
- `worker`（Celery Worker）和唯一 `beat`（Celery Beat）属于生产目标架构，任务代码尚未实现，因此没有伪装成可启动服务。
- 反向代理负责 HTTPS、压缩和请求大小限制。

### 11.2 环境

- 开发：默认 Mock，不需要第三方密钥。
- 预发布：真实 Provider 的小额账号、严格限额、脱敏测试品牌。
- 生产：云密钥服务、自动备份、对象存储和集中日志。

## 12. 验证状态

| 项目 | 状态 | 说明 |
| --- | --- | --- |
| DeepSeek Chat API、JSON Output、限流文档 | 已验证 | 官方文档可查；具体模型/价格上线前复核 |
| 豆包火山方舟 Base URL 与 Responses 示例 | 已验证 | 官方文档可查；模型 ID 上线前复核 |
| 博查 Web Search API 基础请求 | 已验证 | 官方开放平台给出接口与示例 |
| Celery Beat 单实例要求 | 已验证 | Celery 官方文档 |
| 案例站综合评分具体权重 | 未验证 | 本方案使用自有透明公式，不声称复刻 |
| 豆包/DeepSeek API 与消费者网页结果一致性 | 未验证，且不应假设 | 产品必须明确数据来源 |
| 自动化操作消费者网页端的长期稳定性与条款允许范围 | 未验证 | 只作为隔离实验，不进入正式指标 |
| 案例站 Schema 诊断内部规则 | 未验证 | 本方案根据通用结构化数据需求设计 |
