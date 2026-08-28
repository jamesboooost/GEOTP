# 知域 GEO

一套面向中国市场的 GEO（生成式引擎优化）工作台原型。它参考案例站的信息架构，重新设计了品牌、文案和视觉；当前可用固定 Mock 数据完整演示「配置品牌 → 管理提示词 → 多模型监测 → 查看原始答案证据 → 竞品分析 → 内容生成 → 引用回测 → 网页诊断」闭环。

## 交付内容

- Next.js 16 / React 19 / TypeScript 前端，含 10 个响应式页面
- Python 3.12 / FastAPI 合同优先 Mock API
- DeepSeek + 豆包模型配置与预算保护方案
- 产品文档、技术方案、API 字段文档和案例站审计记录
- Docker Compose 本地启动配置

## 快速开始

前端：

```bash
npm ci
npm run dev
```

访问 `http://localhost:3000`。

API：

```bash
cd apps/api
python -m pip install -e ".[test]"
python -m uvicorn app.main:app --reload
```

API 文档位于 `http://localhost:8000/docs`。密钥配置参见 `apps/api/.env.example`，不要把真实密钥提交到仓库。

整套 Mock 服务也可运行：

```bash
docker compose up --build
```

## 页面

| 路由 | 用途 |
| --- | --- |
| `/` | 工作台与业务闭环 |
| `/visibility` | 可见度评分、趋势、主题与优化建议 |
| `/answers` | 原始答案、引用和计分证据 |
| `/competitors` | 品牌与提示词维度竞品比较 |
| `/brands` | 品牌、官网、别名和监测状态 |
| `/prompts` | 提示词标签、状态与批量操作 |
| `/content` | 基于提示词和证据的内容生成流程 |
| `/citations` | 文章被引情况与来源域分析 |
| `/site-audit` | URL 级 GEO 诊断 |
| `/settings/models` | 模型、密钥状态、限额和来源模式 |

## 验证命令

```bash
npm run check
cd apps/api && python -m pytest -q
```

## 文档索引

- [产品需求文档](docs/PRODUCT_SPEC.md)
- [技术方案设计](docs/TECHNICAL_DESIGN.md)
- [API 与字段合同](docs/API_CONTRACTS.md)
- [案例站审计与验证边界](docs/SITE_AUDIT.md)

## 当前边界

前端交互和 FastAPI 返回均为可重复的 Mock 实现；DeepSeek、豆包、搜索增强、定时任务、数据库与队列是已设计但尚未接入生产凭据的适配层。正式上线前必须重新核验模型名、价格、配额和平台条款。
