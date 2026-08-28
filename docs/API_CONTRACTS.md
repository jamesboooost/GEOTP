# 知域 GEO API 与字段合同

状态：`v0.1 Mock`。基地址：`/api/v1`。FastAPI 启动后可在 `/docs` 查看可执行 OpenAPI 文档。

## 通用约定

- JSON 字段使用 `snake_case`；时间为带时区 ISO 8601。
- `provider` 首期仅允许 `deepseek | doubao`；聚合查询额外允许 `all`。
- `source_mode` 为 `official_api | experimental_web`。实验采样与正式统计强隔离，不能混算。
- 比例字段均为 `0..100`；评分权重之和必须等于 `1`。
- 正式服务应返回统一错误对象：`code`、`message`、`request_id`、`details`。

## 读取接口

| 方法与路径 | 查询参数 | 返回 | 当前状态 |
| --- | --- | --- | --- |
| `GET /providers` | 无 | `Provider[]` | Mock 已实现 |
| `GET /brands` | 无 | `Brand[]` | Mock 已实现 |
| `GET /prompts` | `brand_id?`, `status?` | `Prompt[]` | Mock 已实现 |
| `GET /visibility/summary` | `brand_id`, `provider=all` | `Visibility` | Mock 已实现 |
| `GET /answers` | `provider?`, `mentioned?` | `AnswerEvidence[]` | Mock 已实现 |

## 写入/异步接口

### `POST /monitor-runs`

请求：

```json
{
  "brand_id": "brand-zhiyu",
  "prompt_ids": ["p1", "p2"],
  "providers": ["deepseek", "doubao"],
  "source_mode": "official_api"
}
```

返回 `202`：`id`、`status=queued`、`brand_id`、`prompt_count`、`provider_count`、`source_mode`、`created_at`。生产版由 Worker 按 `prompt × provider` 拆任务并以幂等键去重。

### `POST /content/generate`

请求字段：`brand_id`、`prompt_ids[]`、`evidence_ids[]`、`style`。`style` 允许 `general | professional | marketing | qa | case-study | guide`。返回生成内容及其证据 ID，保证内容可回溯。

### `POST /site-audits`

请求：`{"url":"https://example.com/page"}`。返回 `202` 和排队任务。生产版需进行 SSRF 防护、私网地址拦截、大小/超时限制。

## 核心字段

### Provider

`id`、`name`、`enabled`、`default_model`、`credential_status`、`daily_limit`、`used_today`、`source_mode`。API 密钥只保存在服务端密钥管理系统，前端只能读取脱敏状态。

### AnswerEvidence

`id`、`run_id`、`prompt_id`、`prompt_text`、`provider`、`model`、`source`、`answer`、`citations[]`、`brand_mentioned`、`first_position_mentioned`、`sentiment`、`captured_at`。

其中 `citations[]` 包含 `url`、`domain`、`title`、`is_official`。原始答案证据默认保留 180 天，之后只保留长期聚合指标；保留策略应按租户和法规可配置。

### Visibility

`brand_id`、`provider`、`score`、`recorded_at`、`metrics[]`。每个 Metric 包含 `key`、`label`、`value`、`previous_value`、`weight`、`sample_size`、`explanation`。

默认评分：`30% 提及率 + 20% 优先位置曝光率 + 20% 官网引用率 + 15% 积极情感率 + 15% 平台覆盖率`。前端必须同时展示权重、样本量和解释，不只展示总分。

## 待实现合同

- 品牌/提示词 CRUD、批量导入与权限校验
- 运行详情、取消、重试和进度事件
- 竞品快照、引用趋势、内容版本与发布回测
- 网页诊断结果、Schema 草稿与修复建议
- 预算预估、用量账本、告警与审计日志

这些字段在产品文档中有定义，但尚未进入当前 Mock API；接入前应先补契约测试。
