# Tech stack analysis

源站的具体框架未通过可信证据确认，不作推断。本项目选用 Next.js 16 App Router、React 19、TypeScript、Tailwind CSS 4、Lucide；后端采用 Python 3.12、FastAPI、Pydantic。

生产目标栈为 PostgreSQL、Redis、Celery Worker/Beat 和对象存储；当前仓库只实现无外部凭据也可运行的 Mock API。Provider 通过统一适配器接 DeepSeek 与火山方舟豆包，搜索增强独立接入且不混入正式模型引用统计。
