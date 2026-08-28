# 知域 GEO 项目交接文档

交付日期：2026-08-28  
项目状态：可运行的 Mock-first 产品原型  
代码目录：压缩包根目录

## 1. 交付目标

本项目参考已登录案例站的信息架构，重新设计一套自有品牌的 GEO（生成式引擎优化）工作台。交付范围包括：

1. 完整产品需求文档；
2. 技术架构与实现方案；
3. 可运行的 Next.js 前端和 FastAPI Mock API；
4. API/字段合同、源站审计记录与验证边界；
5. DeepSeek、豆包、搜索增强和自动监测的生产接入设计。

项目不是案例站源码或品牌资产的复制品。保留的是经过验证的业务层级、任务顺序和通用字段关系；品牌、Logo、文案、视觉和代码均重新实现。

## 2. 方案讨论记录

以下是讨论阶段的原始选择，便于后续追溯：

```text
Q1 C，Q2 D，Q3 E，Q4 B，Q5 B，Q6 B，Q7 B，Q8 默认技术路线（Python + FastAPI），Q9 接受
Q10 B，Q11 接受，Q12 C，Q13 A，Q14 C，Q15 A，Q16 C，Q17 A，Q18 D
Q19 B（A + 豆包），Q20 B（系统允许前端配置模型），Q21 C，Q22 C，Q23 D，Q24 B
Q25 A，Q26 B，Q27 C，Q28 B，Q29 A，Q30 B，Q31 B，Q32 C
```

讨论收敛后的实际产品决策：

| 主题 | 最终决定 |
| --- | --- |
| 产品定位 | 面向中国市场的端到端 GEO 工作区，不只是数据看板 |
| 首版范围 | 核心业务页面，覆盖监测、分析、内容生成、引用回测与网页优化 |
| 交付深度 | 前端 + 字段合同 + Mock Adapter + FastAPI 骨架；不伪造已接通的生产能力 |
| 技术路线 | Next.js 16 / React 19 / TypeScript；Python 3.12 / FastAPI |
| 租户层级 | Workspace → Client → Project/Brand → Prompts/Runs |
| 首批模型 | DeepSeek + 豆包，管理员可在前端配置模型标识和限额 |
| 密钥策略 | 密钥仅服务端保存；前端只显示配置状态，绝不回显明文 |
| 数据来源 | 官方 API 作为正式统计；网页采样只可进入隔离实验区 |
| 搜索增强 | 可接博查等搜索 API，用于研究和候选引用，不冒充模型原生引用 |
| 自动监测 | 定时计划拆分为 Prompt × Provider 任务，Celery Worker 执行，单 Beat 调度 |
| 预算保护 | 日调用上限、月预算、预估成本、熔断、退避和用量账本 |
| 评分原则 | 公式透明，展示权重、样本量、来源和公式版本 |
| 默认评分 | 提及率 30% + 优先位置 20% + 官网引用 20% + 积极情感 15% + 平台覆盖 15% |
| 证据留存 | 原始答案证据默认 180 天，聚合指标长期保存；生产环境应可配置 |
| 视觉与版权 | 保留案例信息架构的参考价值，但使用“知域 GEO”原创 UI、品牌和文案 |
| 交付基线 | 当前版本作为 IA/交互原型基线，以 Git 提交保存，后续继续演进 |

## 3. 当前实现

### 前端路由

| 路由 | 页面 |
| --- | --- |
| `/` | 工作台、核心指标、业务闭环和预算 |
| `/visibility` | AI 可见度、透明评分、趋势、情感、主题、引用域与建议 |
| `/answers` | 原始答案证据、来源、引用、计分贡献和 JSON 导出 |
| `/competitors` | 品牌与提示词维度的竞品比较 |
| `/brands` | 品牌资料、官网、状态和提示词数量 |
| `/prompts` | 提示词、标签、状态、搜索与批量操作 |
| `/content` | 品牌信息、目标提示词、风格与证据驱动内容生成 |
| `/citations` | 文章引用表现、来源域和回测信息 |
| `/site-audit` | URL 级 GEO 诊断入口与问题示例 |
| `/settings/models` | DeepSeek/豆包模型、密钥状态、来源模式和限额 |

### FastAPI Mock 接口

- `GET /health`
- `GET /api/v1/providers`
- `GET /api/v1/brands`
- `GET /api/v1/prompts`
- `GET /api/v1/visibility/summary`
- `GET /api/v1/answers`
- `POST /api/v1/monitor-runs`
- `POST /api/v1/content/generate`
- `POST /api/v1/site-audits`

API 启动后，完整 OpenAPI 页面位于 `http://localhost:8000/docs`。

## 4. 在新电脑上运行

### 环境要求

- Windows 10/11；macOS/Linux 也可按等价命令运行
- Node.js 24.x
- Python 3.12 或更新兼容版本
- npm
- Docker Desktop 可选，不是本地 Mock 运行的必需项

### Windows 快速安装

解压后双击 `setup-windows.cmd`，或在 PowerShell 中运行：

```powershell
cd <解压目录>
.\setup-windows.cmd
```

安装完成后，分别启动：

```powershell
.\start-web.cmd
.\start-api.cmd
```

两个脚本应在两个终端窗口中运行。访问：

- 前端：`http://localhost:3000`
- API 文档：`http://localhost:8000/docs`

### 手动命令

```powershell
npm ci
npm run dev
```

另开终端：

```powershell
cd apps\api
python -m pip install -e ".[test]"
python -m uvicorn app.main:app --reload
```

### Docker

安装 Docker Desktop 后可运行：

```powershell
docker compose up --build
```

当前 Compose 可启动 Web 和 Mock API，并为 PostgreSQL/Redis 预留 `production-deps` profile。Celery 任务代码尚未实现，所以没有伪装成可启动服务。

## 5. 配置说明

前端环境变量模板：`.env.example`。  
API 环境变量模板：`apps/api/.env.example`。

真实密钥只允许写入本地 `apps/api/.env` 或生产密钥管理系统，禁止提交到 Git 或通过浏览器回显。模型 ID、价格、并发、配额与平台条款会变化，正式接入前必须重新核验。

## 6. 文档索引

- `README.md`：项目入口和快速启动
- `docs/PRODUCT_SPEC.md`：产品需求、对象、字段、页面、评分和路线图
- `docs/TECHNICAL_DESIGN.md`：总体架构、Provider、自动监测、数据模型、安全和部署
- `docs/API_CONTRACTS.md`：接口、字段、枚举和待实现合同
- `docs/SITE_AUDIT.md`：案例站审计、直接验证内容和推断边界
- `docs/research/maidouai-com-0fe87c91/mainlayout-25f2787a/`：页面拓扑、行为和组件规格

## 7. 已验证结果

- `npm run check` 通过：ESLint、TypeScript、Next.js 生产构建全部成功。
- 10 个前端路由本地 HTTP 检查全部返回 200。
- FastAPI 测试 3/3 通过。
- `/health`、评分接口和 `/openapi.json` 均返回 200。
- 当前前端与 API 使用确定性 Mock 数据，不需要第三方密钥即可演示。

## 8. 后续开发优先级

1. PostgreSQL 多租户表、Alembic 迁移与 Repository 层；
2. 加密 Provider 配置和管理员权限；
3. DeepSeek/火山方舟正式 Adapter 与契约测试；
4. Celery Worker/Beat、幂等、重试、预算熔断和用量账本；
5. 答案信号抽取、引用归一化和评分快照；
6. 前端由 Mock 数据切换到 API，并增加运行进度；
7. 合规评审、SSRF 防护、审计日志、备份和可观测性。

## 9. 已知边界

- 案例站部分付费页面无法完整检查；相关字段已标记为推断或待验证。
- 源站截图在审计会话中不可用，未声称像素级复刻。
- Schema 生成器内部规则、媒体推荐算法与平台消费者网页自动化均未验证。
- 压缩包不包含 `node_modules`、Python 虚拟环境、构建缓存或任何真实 API 密钥；必须在目标电脑首次安装依赖。
