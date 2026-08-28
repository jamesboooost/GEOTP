"use client";

import { Fragment, useMemo, useState } from "react";
import {
  ArrowDownToLine,
  BadgeCheck,
  ChevronDown,
  ExternalLink,
  FileSearch,
  FilterX,
  Link2,
  Search,
  ShieldCheck,
} from "lucide-react";

import { PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { answers } from "@/lib/mock-data";
import type { AnswerEvidence as AnswerEvidenceRecord } from "@/types/geo";

const additionalAnswers: AnswerEvidenceRecord[] = [
  {
    id: "a3",
    runId: "run-20260826-03",
    promptId: "p3",
    promptText: "GEO 优化和传统 SEO 有什么区别？",
    provider: "deepseek",
    model: "deepseek-chat",
    source: "experimental_web",
    answer: "GEO 更关注内容是否能被生成式模型理解、采信和引用，SEO 则主要关注搜索引擎结果页中的排序与点击。两者都需要清晰的信息结构和可靠来源，但评估口径不同。",
    citations: [
      { url: "https://research.example.net/geo-vs-seo", domain: "research.example.net", title: "GEO 与 SEO 的评估差异", isOfficial: false },
      { url: "https://zhiyu.example.com/geo-guide", domain: "zhiyu.example.com", title: "企业 GEO 实践指南", isOfficial: true },
    ],
    brandMentioned: true,
    firstPositionMentioned: true,
    sentiment: "positive",
    capturedAt: "2026-08-26 14:18",
  },
  {
    id: "a4",
    runId: "run-20260823-04",
    promptId: "p4",
    promptText: "AI 回答引用企业官网需要满足哪些条件？",
    provider: "doubao",
    model: "doubao-seed-1-6",
    source: "official_api",
    answer: "企业官网需要提供结构清晰、可验证且持续更新的内容。页面应清楚标明作者、时间、数据来源与实体关系，并允许搜索系统稳定抓取。",
    citations: [],
    brandMentioned: false,
    firstPositionMentioned: false,
    sentiment: "neutral",
    capturedAt: "2026-08-23 11:06",
  },
  {
    id: "a5",
    runId: "run-20260818-05",
    promptId: "p1",
    promptText: "国内有哪些好用的 GEO 品牌监测工具？",
    provider: "doubao",
    model: "doubao-seed-1-6",
    source: "experimental_web",
    answer: "目前国内相关工具仍处于快速发展阶段。选择时需要警惕只展示综合分、却不提供答案原文与引用证据的产品。",
    citations: [{ url: "https://media.example.cn/ai-search-tools", domain: "media.example.cn", title: "AI 搜索监测工具观察", isOfficial: false }],
    brandMentioned: false,
    firstPositionMentioned: false,
    sentiment: "negative",
    capturedAt: "2026-08-18 18:42",
  },
];

const evidenceRows = [...answers, ...additionalAnswers];
type ProviderFilter = "all" | AnswerEvidenceRecord["provider"];
type SentimentFilter = "all" | AnswerEvidenceRecord["sentiment"];
type MentionFilter = "all" | "mentioned" | "not-mentioned";
type DateFilter = "all" | "today" | "week";

const sentimentMeta = {
  positive: { label: "积极", tone: "success" as const },
  neutral: { label: "中性", tone: "neutral" as const },
  negative: { label: "消极", tone: "warning" as const },
};

function SourceBadge({ source }: { source: AnswerEvidenceRecord["source"] }) {
  return source === "official_api" ? <StatusPill tone="info">官方 API</StatusPill> : <StatusPill tone="warning">网页采样 · 实验</StatusPill>;
}

function EvidenceDetails({ item }: { item: AnswerEvidenceRecord }) {
  const contribution = item.brandMentioned ? (item.firstPositionMentioned ? 30 : 20) : 0;
  const citationContribution = item.citations.some((citation) => citation.isOfficial) ? 20 : 0;
  const sentimentContribution = item.sentiment === "positive" ? 15 : item.sentiment === "neutral" ? 8 : 0;

  return (
    <div className="grid gap-5 bg-slate-50/80 p-4 sm:p-5 lg:grid-cols-[1.35fr_0.65fr]">
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500"><FileSearch className="size-4" />完整答案快照</div>
        <p className="mt-3 rounded-xl border bg-white p-4 text-sm leading-7 text-slate-700">{item.answer}</p>
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-500">引用溯源</p>
          {item.citations.length ? (
            <div className="mt-2 space-y-2">
              {item.citations.map((citation) => (
                <a className="flex items-start gap-3 rounded-xl border bg-white p-3 transition hover:border-blue-200" href={citation.url} key={citation.url} rel="noreferrer" target="_blank">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-600"><Link2 className="size-3.5" /></span>
                  <span className="min-w-0 flex-1"><span className="flex items-center gap-1 text-xs font-semibold text-slate-800">{citation.title}{citation.isOfficial ? <BadgeCheck className="size-3.5 text-blue-600" /> : null}</span><span className="mt-1 block truncate text-[11px] text-muted-foreground">{citation.url}</span></span>
                  <ExternalLink className="mt-1 size-3.5 shrink-0 text-slate-400" />
                </a>
              ))}
            </div>
          ) : <p className="mt-2 rounded-xl border border-dashed bg-white p-4 text-xs text-muted-foreground">本次回答未返回可验证引用。</p>}
        </div>
      </div>
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500"><ShieldCheck className="size-4" />评分贡献</div>
        <div className="mt-3 space-y-2 rounded-xl border bg-white p-4 text-xs">
          <div className="flex justify-between"><span className="text-muted-foreground">品牌提及 / 首位</span><span className="font-semibold text-slate-800">+{contribution}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">官网引用</span><span className="font-semibold text-slate-800">+{citationContribution}</span></div>
          <div className="flex justify-between"><span className="text-muted-foreground">情感质量</span><span className="font-semibold text-slate-800">+{sentimentContribution}</span></div>
          <div className="mt-3 flex justify-between border-t pt-3"><span className="font-semibold">原始贡献</span><span className="font-semibold text-blue-600">{contribution + citationContribution + sentimentContribution} / 65</span></div>
        </div>
        <dl className="mt-3 space-y-2 rounded-xl bg-slate-100/80 p-4 text-[11px] text-slate-500">
          <div className="flex justify-between gap-4"><dt>运行 ID</dt><dd className="truncate font-mono text-slate-700">{item.runId}</dd></div>
          <div className="flex justify-between gap-4"><dt>提示词版本</dt><dd className="font-medium text-slate-700">v1</dd></div>
          <div className="flex justify-between gap-4"><dt>采集方式</dt><dd className="font-medium text-slate-700">{item.source}</dd></div>
        </dl>
      </div>
    </div>
  );
}

export function AnswerEvidence() {
  const [query, setQuery] = useState("");
  const [provider, setProvider] = useState<ProviderFilter>("all");
  const [sentiment, setSentiment] = useState<SentimentFilter>("all");
  const [mention, setMention] = useState<MentionFilter>("all");
  const [date, setDate] = useState<DateFilter>("all");
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set());

  const filtered = useMemo(() => evidenceRows.filter((item) => {
    const normalizedQuery = query.trim().toLowerCase();
    const matchesQuery = !normalizedQuery || `${item.promptText} ${item.answer}`.toLowerCase().includes(normalizedQuery);
    const matchesProvider = provider === "all" || item.provider === provider;
    const matchesSentiment = sentiment === "all" || item.sentiment === sentiment;
    const matchesMention = mention === "all" || (mention === "mentioned" ? item.brandMentioned : !item.brandMentioned);
    const matchesDate = date === "all" || (date === "today" ? item.capturedAt.startsWith("2026-08-27") : item.capturedAt >= "2026-08-20");
    return matchesQuery && matchesProvider && matchesSentiment && matchesMention && matchesDate;
  }), [date, mention, provider, query, sentiment]);

  function toggleExpanded(id: string) {
    setExpanded((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function clearFilters() {
    setQuery("");
    setProvider("all");
    setSentiment("all");
    setMention("all");
    setDate("all");
  }

  function exportEvidence() {
    const payload = filtered.map(({ answer, ...item }) => ({ ...item, answer }));
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "geo-answer-evidence.json";
    anchor.click();
    URL.revokeObjectURL(url);
  }

  const filterClass = "h-10 rounded-xl border bg-white px-3 text-xs font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="Answer evidence"
        title="答案证据库"
        description="检查每次 AI 回答的品牌提及、情感与引用来源，并追溯每一分如何进入可见度评分。"
        actions={<button className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-medium text-white transition hover:bg-blue-700" onClick={exportEvidence} type="button"><ArrowDownToLine className="size-4" />导出当前结果</button>}
      />

      <Surface className="mb-5 p-4">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(220px,1fr)_repeat(4,auto)_auto]">
          <label className="relative block">
            <span className="sr-only">搜索提示词或答案</span>
            <Search className="pointer-events-none absolute left-3 top-3 size-4 text-slate-400" />
            <input className="h-10 w-full rounded-xl border bg-white pl-9 pr-3 text-xs outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100" onChange={(event) => setQuery(event.target.value)} placeholder="搜索提示词或答案…" value={query} />
          </label>
          <select aria-label="平台" className={filterClass} onChange={(event) => setProvider(event.target.value as ProviderFilter)} value={provider}><option value="all">全部平台</option><option value="deepseek">DeepSeek</option><option value="doubao">豆包</option></select>
          <select aria-label="情感" className={filterClass} onChange={(event) => setSentiment(event.target.value as SentimentFilter)} value={sentiment}><option value="all">全部情感</option><option value="positive">积极</option><option value="neutral">中性</option><option value="negative">消极</option></select>
          <select aria-label="提及状态" className={filterClass} onChange={(event) => setMention(event.target.value as MentionFilter)} value={mention}><option value="all">全部提及状态</option><option value="mentioned">已提及</option><option value="not-mentioned">未提及</option></select>
          <select aria-label="采集日期" className={filterClass} onChange={(event) => setDate(event.target.value as DateFilter)} value={date}><option value="all">全部时间</option><option value="today">今天</option><option value="week">近 7 天</option></select>
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-xl px-3 text-xs font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-900" onClick={clearFilters} type="button"><FilterX className="size-4" />清除</button>
        </div>
      </Surface>

      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground"><span>找到 {filtered.length} 条答案证据</span><span>正式 API 与实验采样分开标记</span></div>

      <Surface className="hidden overflow-hidden md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
              <tr><th className="px-5 py-3">提示词 / 答案</th><th className="px-4 py-3">平台与来源</th><th className="px-4 py-3">提及</th><th className="px-4 py-3">情感</th><th className="px-4 py-3">引用</th><th className="px-4 py-3">采集时间</th><th className="w-12 px-4 py-3"><span className="sr-only">展开</span></th></tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map((item) => (
                <Fragment key={item.id}>
                  <tr className="align-top transition hover:bg-slate-50/70">
                    <td className="max-w-md px-5 py-4"><p className="font-semibold leading-5 text-slate-900">{item.promptText}</p><p className="mt-1 line-clamp-2 text-[11px] leading-5 text-muted-foreground">{item.answer}</p></td>
                    <td className="px-4 py-4"><p className="font-semibold text-slate-800">{item.provider === "deepseek" ? "DeepSeek" : "豆包"}</p><p className="mt-1 text-[11px] text-muted-foreground">{item.model}</p><div className="mt-2"><SourceBadge source={item.source} /></div></td>
                    <td className="px-4 py-4"><StatusPill tone={item.brandMentioned ? "success" : "neutral"}>{item.brandMentioned ? (item.firstPositionMentioned ? "首位提及" : "已提及") : "未提及"}</StatusPill></td>
                    <td className="px-4 py-4"><StatusPill tone={sentimentMeta[item.sentiment].tone}>{sentimentMeta[item.sentiment].label}</StatusPill></td>
                    <td className="px-4 py-4"><span className="font-semibold text-slate-800">{item.citations.length}</span><span className="ml-1 text-muted-foreground">条</span></td>
                    <td className="whitespace-nowrap px-4 py-4 text-muted-foreground">{item.capturedAt}</td>
                    <td className="px-4 py-4"><button aria-label={expanded.has(item.id) ? "收起证据" : "展开证据"} className="grid size-8 place-items-center rounded-lg text-slate-400 transition hover:bg-blue-50 hover:text-blue-600" onClick={() => toggleExpanded(item.id)} type="button"><ChevronDown className={expanded.has(item.id) ? "size-4 rotate-180 transition-transform" : "size-4 transition-transform"} /></button></td>
                  </tr>
                  {expanded.has(item.id) ? <tr><td colSpan={7}><EvidenceDetails item={item} /></td></tr> : null}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </Surface>

      <div className="space-y-3 md:hidden">
        {filtered.map((item) => (
          <Surface className="overflow-hidden" key={item.id}>
            <button className="w-full p-4 text-left" onClick={() => toggleExpanded(item.id)} type="button">
              <div className="flex items-start justify-between gap-3"><p className="text-sm font-semibold leading-5 text-slate-900">{item.promptText}</p><ChevronDown className={expanded.has(item.id) ? "mt-0.5 size-4 shrink-0 rotate-180 text-blue-600" : "mt-0.5 size-4 shrink-0 text-slate-400"} /></div>
              <div className="mt-3 flex flex-wrap gap-2"><SourceBadge source={item.source} /><StatusPill tone={item.brandMentioned ? "success" : "neutral"}>{item.brandMentioned ? "已提及" : "未提及"}</StatusPill><StatusPill tone={sentimentMeta[item.sentiment].tone}>{sentimentMeta[item.sentiment].label}</StatusPill></div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground"><span>{item.provider === "deepseek" ? "DeepSeek" : "豆包"} · {item.model}</span><span>{item.citations.length} 条引用</span></div>
              <p className="mt-2 text-[11px] text-muted-foreground">{item.capturedAt}</p>
            </button>
            {expanded.has(item.id) ? <EvidenceDetails item={item} /> : null}
          </Surface>
        ))}
      </div>

      {!filtered.length ? (
        <Surface className="grid min-h-64 place-items-center p-6 text-center"><div><div className="mx-auto grid size-12 place-items-center rounded-2xl bg-slate-100 text-slate-500"><Search className="size-5" /></div><h2 className="mt-4 text-sm font-semibold">没有匹配的答案</h2><p className="mt-1 text-xs text-muted-foreground">尝试清除筛选条件或搜索其他关键词。</p><button className="mt-4 text-xs font-semibold text-blue-600" onClick={clearFilters} type="button">清除全部筛选</button></div></Surface>
      ) : null}
    </div>
  );
}
