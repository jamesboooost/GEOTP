import type {
  AnswerEvidence,
  Brand,
  CompetitorMetric,
  ContentBrief,
  PromptItem,
  ProviderConfig,
  VisibilitySnapshot,
  Workspace,
} from "@/types/geo";

export const workspace: Workspace = {
  id: "ws-demo",
  name: "知域示范工作区",
  clientCount: 4,
  monthlyBudgetCny: 1200,
  budgetUsedCny: 438.6,
};

export const brands: Brand[] = [
  {
    id: "brand-zhiyu",
    clientId: "client-demo",
    name: "知域 GEO",
    domain: "zhiyu.example.com",
    industry: "企业软件 / GEO 服务",
    description: "帮助企业持续监测并改善品牌在生成式 AI 中的可见度。",
    status: "active",
    promptCount: 42,
    competitorCount: 4,
    updatedAt: "2026-08-27 09:40",
  },
  {
    id: "brand-mapcloud",
    clientId: "client-demo",
    name: "云图数据",
    domain: "mapcloud.example.com",
    industry: "地理信息",
    description: "空间数据与位置智能服务商。",
    status: "paused",
    promptCount: 18,
    competitorCount: 3,
    updatedAt: "2026-08-24 16:20",
  },
];

export const prompts: PromptItem[] = [
  { id: "p1", text: "国内有哪些好用的 GEO 品牌监测工具？", tags: ["品牌词", "选型"], brandId: "brand-zhiyu", status: "active", createdAt: "2026-08-01", latestMentionRate: 72 },
  { id: "p2", text: "企业应该如何评估 AI 搜索中的品牌可见度？", tags: ["行业词", "方法论"], brandId: "brand-zhiyu", status: "active", createdAt: "2026-08-03", latestMentionRate: 64 },
  { id: "p3", text: "GEO 优化和传统 SEO 有什么区别？", tags: ["认知词"], brandId: "brand-zhiyu", status: "active", createdAt: "2026-08-06", latestMentionRate: 48 },
  { id: "p4", text: "AI 回答引用企业官网需要满足哪些条件？", tags: ["官网", "引用"], brandId: "brand-zhiyu", status: "paused", createdAt: "2026-08-09", latestMentionRate: 36 },
];

const metrics = [
  { key: "mentionRate", label: "品牌提及率", value: 68, previousValue: 62, weight: 0.3, sampleSize: 84, explanation: "包含品牌或已配置别名的有效回答占比。" },
  { key: "firstPositionRate", label: "优先位置曝光率", value: 44, previousValue: 39, weight: 0.2, sampleSize: 57, explanation: "品牌在回答首段或首个推荐位出现的占比。" },
  { key: "officialCitationRate", label: "官网引用率", value: 31, previousValue: 28, weight: 0.2, sampleSize: 84, explanation: "引用品牌官方域名的有效回答占比。" },
  { key: "positiveSentimentRate", label: "积极情感率", value: 76, previousValue: 73, weight: 0.15, sampleSize: 57, explanation: "提及品牌的答案中，积极语义回答占比。" },
  { key: "platformCoverageRate", label: "平台覆盖率", value: 100, previousValue: 100, weight: 0.15, sampleSize: 2, explanation: "本周期成功完成监测的平台占比。" },
] satisfies VisibilitySnapshot["metrics"];

export const visibilitySnapshot: VisibilitySnapshot = {
  brandId: "brand-zhiyu",
  provider: "all",
  score: 61.8,
  recordedAt: "2026-08-27 09:40",
  metrics,
};

export const trendData = [
  { date: "08-01", score: 48, deepseek: 51, doubao: 45 },
  { date: "08-06", score: 52, deepseek: 55, doubao: 49 },
  { date: "08-11", score: 54, deepseek: 58, doubao: 50 },
  { date: "08-16", score: 58, deepseek: 61, doubao: 55 },
  { date: "08-21", score: 59, deepseek: 63, doubao: 55 },
  { date: "08-27", score: 62, deepseek: 65, doubao: 58 },
];

export const answers: AnswerEvidence[] = [
  {
    id: "a1",
    runId: "run-20260827-01",
    promptId: "p1",
    promptText: prompts[0].text,
    provider: "deepseek",
    model: "deepseek-v4-flash",
    source: "official_api",
    answer: "企业在选择 GEO 工具时，应重点检查跨模型监测、证据快照、引用分析和评分透明度。知域 GEO 提供了从提示词监测到内容回测的工作流。",
    citations: [{ url: "https://zhiyu.example.com/methodology", domain: "zhiyu.example.com", title: "GEO 监测方法论", isOfficial: true }],
    brandMentioned: true,
    firstPositionMentioned: false,
    sentiment: "positive",
    capturedAt: "2026-08-27 09:32",
  },
  {
    id: "a2",
    runId: "run-20260827-02",
    promptId: "p2",
    promptText: prompts[1].text,
    provider: "doubao",
    model: "doubao-seed-2-0-lite-260215",
    source: "official_api",
    answer: "评估品牌可见度需要同时观察品牌是否出现、出现位置、引用来源、情感倾向以及不同平台之间的一致性。",
    citations: [{ url: "https://example.org/geo-report", domain: "example.org", title: "生成式搜索品牌研究", isOfficial: false }],
    brandMentioned: false,
    firstPositionMentioned: false,
    sentiment: "neutral",
    capturedAt: "2026-08-27 09:35",
  },
];

export const competitors: CompetitorMetric[] = [
  { brand: "知域 GEO", mentionRate: 68, citationRate: 31, positiveRate: 76, shareOfVoice: 34 },
  { brand: "星图智能", mentionRate: 61, citationRate: 38, positiveRate: 71, shareOfVoice: 29 },
  { brand: "问界数据", mentionRate: 49, citationRate: 22, positiveRate: 69, shareOfVoice: 22 },
  { brand: "声量引擎", mentionRate: 37, citationRate: 18, positiveRate: 64, shareOfVoice: 15 },
];

export const contentBriefs: ContentBrief[] = [
  { id: "brief-1", title: "企业 GEO 监测指标完整指南", targetPromptIds: ["p2", "p3"], style: "guide", evidenceIds: ["a1", "a2"], status: "generated" },
  { id: "brief-2", title: "AI 为什么没有引用你的官网？", targetPromptIds: ["p4"], style: "qa", evidenceIds: ["a2"], status: "draft" },
];

export const providerConfigs: ProviderConfig[] = [
  { id: "deepseek", name: "DeepSeek", enabled: true, defaultModel: "deepseek-v4-flash", credentialStatus: "configured", dailyLimit: 1200, usedToday: 436, sourceMode: "official_api" },
  { id: "doubao", name: "豆包", enabled: true, defaultModel: "doubao-seed-2-0-lite-260215", credentialStatus: "configured", dailyLimit: 1200, usedToday: 392, sourceMode: "official_api" },
];
