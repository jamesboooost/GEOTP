"use client";

import { useMemo, useState } from "react";
import {
  BookOpenCheck,
  CalendarDays,
  ExternalLink,
  FileDown,
  Filter,
  Link2,
  MessageSquareQuote,
  Quote,
} from "lucide-react";

import { MetricCard, PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { cn } from "@/lib/utils";
import type { AiProviderId } from "@/types/geo";

type CitationStatus = "cited" | "untracked";
type DateRange = "7d" | "30d" | "90d";

interface CitationRecord {
  id: string;
  title: string;
  url: string;
  domain: string;
  status: CitationStatus;
  providers: AiProviderId[];
  citationCount: number;
  citingPromptCount: number;
  lastSeen: string;
  observedDaysAgo: number;
  evidence: Array<{
    provider: AiProviderId;
    prompt: string;
    excerpt: string;
    sourceUrl: string;
    capturedAt: string;
  }>;
}

const records: CitationRecord[] = [
  {
    id: "article-1",
    title: "GEO 监测方法论：从提及到引用",
    url: "https://zhiyu.example.com/methodology",
    domain: "zhiyu.example.com",
    status: "cited",
    providers: ["deepseek", "doubao"],
    citationCount: 18,
    citingPromptCount: 7,
    lastSeen: "今天 09:32",
    observedDaysAgo: 0,
    evidence: [
      { provider: "deepseek", prompt: "国内有哪些好用的 GEO 品牌监测工具？", excerpt: "企业选择 GEO 工具时，应重点检查跨模型监测、证据快照、引用分析和评分透明度。", sourceUrl: "https://zhiyu.example.com/methodology", capturedAt: "2026-08-27 09:32" },
      { provider: "doubao", prompt: "企业应该如何评估 AI 搜索中的品牌可见度？", excerpt: "建议从提及、位置、引用、情感与平台覆盖五个维度建立可复算的指标体系。", sourceUrl: "https://zhiyu.example.com/methodology", capturedAt: "2026-08-26 16:18" },
    ],
  },
  {
    id: "article-2",
    title: "AI 为什么没有引用你的官网？",
    url: "https://zhiyu.example.com/official-citation-guide",
    domain: "zhiyu.example.com",
    status: "cited",
    providers: ["deepseek"],
    citationCount: 9,
    citingPromptCount: 4,
    lastSeen: "昨天 18:04",
    observedDaysAgo: 1,
    evidence: [
      { provider: "deepseek", prompt: "AI 回答引用企业官网需要满足哪些条件？", excerpt: "官网需要提供清晰的信息层级、稳定可抓取的正文与可验证的组织主体信息。", sourceUrl: "https://zhiyu.example.com/official-citation-guide", capturedAt: "2026-08-26 18:04" },
    ],
  },
  {
    id: "article-3",
    title: "GEO 与 SEO 的协同策略",
    url: "https://zhiyu.example.com/geo-seo-playbook",
    domain: "zhiyu.example.com",
    status: "untracked",
    providers: [],
    citationCount: 0,
    citingPromptCount: 0,
    lastSeen: "尚未发现",
    observedDaysAgo: 3,
    evidence: [],
  },
  {
    id: "article-4",
    title: "2026 企业 AI 可见度基准报告",
    url: "https://research.zhiyu.example.com/benchmark-2026",
    domain: "research.zhiyu.example.com",
    status: "cited",
    providers: ["doubao"],
    citationCount: 6,
    citingPromptCount: 3,
    lastSeen: "8 月 18 日",
    observedDaysAgo: 9,
    evidence: [
      { provider: "doubao", prompt: "GEO 优化和传统 SEO 有什么区别？", excerpt: "一项企业 AI 可见度基准研究显示，具备独有数据和明确出处的内容更容易进入答案引用。", sourceUrl: "https://research.zhiyu.example.com/benchmark-2026", capturedAt: "2026-08-18 11:42" },
    ],
  },
];

const providerLabels: Record<AiProviderId, string> = { deepseek: "DeepSeek", doubao: "豆包" };

export function CitationTracking() {
  const [articleFilter, setArticleFilter] = useState("all");
  const [providerFilter, setProviderFilter] = useState<AiProviderId | "all">("all");
  const [dateRange, setDateRange] = useState<DateRange>("30d");
  const [selectedId, setSelectedId] = useState<string | null>(records[0].id);

  const maxDays = dateRange === "7d" ? 7 : dateRange === "30d" ? 30 : 90;
  const filteredRecords = useMemo(
    () => records.filter((record) =>
      (articleFilter === "all" || record.id === articleFilter)
      && (providerFilter === "all" || record.providers.includes(providerFilter))
      && record.observedDaysAgo <= maxDays,
    ),
    [articleFilter, maxDays, providerFilter],
  );
  const selectedRecord = records.find((record) => record.id === selectedId) ?? null;

  return (
    <>
      <PageHeader
        eyebrow="Citation intelligence"
        title="文章引用追踪"
        description="按文章、模型与时间查看官网内容是否进入 AI 答案，保留提示词、回答片段和来源 URL 作为引用证据。"
        actions={<button className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium text-slate-600 opacity-70" title="演示状态：不会生成下载文件" type="button"><FileDown className="size-4" />导出报告（Mock）</button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="追踪文章" value="12" delta="4 篇纳入当前报告" icon={BookOpenCheck} />
        <MetricCard label="已被引用" value="8" delta="引用覆盖率 66.7%" icon={Link2} tone="cyan" />
        <MetricCard label="累计引用" value="33" delta="近 30 天 +12" icon={Quote} tone="violet" />
        <MetricCard label="引用提示词" value="14" delta="覆盖 2 个模型" icon={MessageSquareQuote} tone="amber" />
      </div>

      <Surface className="mt-6 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700"><Filter className="size-4 text-blue-600" />筛选报告</div>
          <div className="grid flex-1 gap-3 sm:grid-cols-3">
            <label className="sr-only" htmlFor="article-filter">文章</label>
            <select className="h-10 min-w-0 rounded-xl border bg-white px-3 text-sm outline-none focus:border-blue-400" id="article-filter" onChange={(event) => setArticleFilter(event.target.value)} value={articleFilter}><option value="all">全部文章</option>{records.map((record) => <option key={record.id} value={record.id}>{record.title}</option>)}</select>
            <label className="sr-only" htmlFor="provider-filter">模型平台</label>
            <select className="h-10 rounded-xl border bg-white px-3 text-sm outline-none focus:border-blue-400" id="provider-filter" onChange={(event) => setProviderFilter(event.target.value as AiProviderId | "all")} value={providerFilter}><option value="all">全部模型</option><option value="deepseek">DeepSeek</option><option value="doubao">豆包</option></select>
            <label className="sr-only" htmlFor="date-filter">日期范围</label>
            <select className="h-10 rounded-xl border bg-white px-3 text-sm outline-none focus:border-blue-400" id="date-filter" onChange={(event) => setDateRange(event.target.value as DateRange)} value={dateRange}><option value="7d">近 7 天</option><option value="30d">近 30 天</option><option value="90d">近 90 天</option></select>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground"><CalendarDays className="size-4" />最后更新：今天 09:40</div>
        </div>
      </Surface>

      <Surface className="mt-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] text-left">
            <thead className="border-b bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase"><tr><th className="px-5 py-3">文章 / URL</th><th className="px-4 py-3">状态</th><th className="px-4 py-3">平台覆盖</th><th className="px-4 py-3 text-right">引用次数</th><th className="px-4 py-3 text-right">引用提示词</th><th className="px-5 py-3 text-right">最近发现</th></tr></thead>
            <tbody className="divide-y">
              {filteredRecords.map((record) => {
                const selected = selectedId === record.id;
                return (
                  <tr className={cn("cursor-pointer transition-colors hover:bg-slate-50", selected && "bg-blue-50/60")} key={record.id} onClick={() => setSelectedId(selected ? null : record.id)}>
                    <td className="px-5 py-4"><p className="text-sm font-semibold text-slate-800">{record.title}</p><p className="mt-1 font-mono text-xs text-slate-500">{record.domain}</p></td>
                    <td className="px-4 py-4">{record.status === "cited" ? <StatusPill tone="success">已引用</StatusPill> : <StatusPill tone="neutral">待发现</StatusPill>}</td>
                    <td className="px-4 py-4"><div className="flex gap-1.5">{record.providers.length > 0 ? record.providers.map((provider) => <span className="rounded-lg border bg-white px-2 py-1 text-xs" key={provider}>{providerLabels[provider]}</span>) : <span className="text-xs text-slate-400">—</span>}</div></td>
                    <td className="px-4 py-4 text-right text-sm font-semibold">{record.citationCount}</td>
                    <td className="px-4 py-4 text-right text-sm font-semibold">{record.citingPromptCount}</td>
                    <td className="px-5 py-4 text-right text-xs text-slate-500">{record.lastSeen}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredRecords.length === 0 ? <div className="px-5 py-12 text-center text-sm text-muted-foreground">当前筛选条件下没有引用记录。</div> : null}
      </Surface>

      {selectedRecord ? (
        <Surface className="mt-6 overflow-hidden">
          <div className="flex flex-col justify-between gap-3 border-b px-5 py-4 sm:flex-row sm:items-center"><div><p className="text-xs font-semibold tracking-[0.14em] text-blue-600 uppercase">引用证据详情</p><h2 className="mt-1 font-semibold">{selectedRecord.title}</h2></div><span className="font-mono text-xs text-slate-500">{selectedRecord.id}</span></div>
          {selectedRecord.evidence.length > 0 ? <div className="divide-y">{selectedRecord.evidence.map((item) => <div className="grid gap-4 p-5 lg:grid-cols-[180px_minmax(0,1fr)]" key={`${item.provider}-${item.prompt}`}><div><StatusPill tone="success">{providerLabels[item.provider]} 已引用</StatusPill><p className="mt-3 text-xs text-muted-foreground">采集时间</p><p className="mt-1 text-xs font-medium">{item.capturedAt}</p></div><div><p className="text-xs font-semibold text-slate-500">引用该文章的提示词</p><p className="mt-1 text-sm font-medium text-slate-800">{item.prompt}</p><blockquote className="mt-4 border-l-2 border-blue-500 bg-blue-50/60 px-4 py-3 text-sm leading-6 text-slate-600">“{item.excerpt}”</blockquote><a className="mt-3 inline-flex items-center gap-1.5 break-all font-mono text-xs text-blue-600 hover:underline" href={item.sourceUrl} rel="noreferrer" target="_blank">{item.sourceUrl}<ExternalLink className="size-3" /></a></div></div>)}</div> : <div className="p-8 text-center text-sm text-muted-foreground">尚未找到这篇文章的引用证据。</div>}
        </Surface>
      ) : null}

      <Surface className="mt-6 p-5">
        <div className="flex items-start gap-3"><div className="grid size-9 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><CheckLogIcon /></div><div><h2 className="text-sm font-semibold">维度更新日志</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">报告已同时记录“引用平台”和“引用提示词”两个维度；同一文章在不同模型、不同问题下的引用不会合并为单条不可追溯数据。</p><p className="mt-2 text-xs font-medium text-emerald-700">2026-08-27 · 数据契约已确认</p></div></div>
      </Surface>
    </>
  );
}

function CheckLogIcon() {
  return <BookOpenCheck className="size-4" />;
}
