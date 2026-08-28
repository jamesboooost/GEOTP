"use client";

import { useMemo, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  BadgeCheck,
  BookOpenCheck,
  Bot,
  ChevronDown,
  CircleGauge,
  Eye,
  FileCheck2,
  Info,
  Layers3,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { MetricCard, PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { trendData, visibilitySnapshot } from "@/lib/mock-data";
import type { AiProviderId, VisibilityMetric } from "@/types/geo";

type PlatformFilter = AiProviderId | "all";

const platformOptions: { id: PlatformFilter; label: string; sample: number; score: number; delta: number }[] = [
  { id: "all", label: "全部平台", sample: 141, score: visibilitySnapshot.score, delta: 3.2 },
  { id: "deepseek", label: "DeepSeek", sample: 72, score: 65, delta: 4.1 },
  { id: "doubao", label: "豆包", sample: 69, score: 58, delta: 2.3 },
];

const metricIcons = [Eye, ArrowUpRight, FileCheck2, MessageSquareQuote, Layers3];
const metricTones = ["blue", "cyan", "violet", "amber", "blue"] as const;

const themes = [
  { label: "监测指标", count: 32, tone: "bg-blue-100 text-blue-700" },
  { label: "工具选型", count: 27, tone: "bg-cyan-100 text-cyan-700" },
  { label: "内容优化", count: 21, tone: "bg-violet-100 text-violet-700" },
  { label: "引用来源", count: 16, tone: "bg-amber-100 text-amber-700" },
  { label: "SEO 对比", count: 12, tone: "bg-slate-100 text-slate-700" },
];

const domains = [
  { domain: "zhiyu.example.com", count: 26, official: true, widthClass: "w-full" },
  { domain: "example.org", count: 18, official: false, widthClass: "w-[69%]" },
  { domain: "tech-media.cn", count: 13, official: false, widthClass: "w-1/2" },
  { domain: "baike.example", count: 9, official: false, widthClass: "w-[35%]" },
];

const recommendations = [
  { title: "补齐高意图选型内容", detail: "“GEO 工具选型”主题有 9 条提示词未获得首段曝光。", impact: "+6.8", icon: Sparkles },
  { title: "强化官网方法论引用", detail: "为核心指标页补充可独立引用的数据定义与样例。", impact: "+4.2", icon: BookOpenCheck },
  { title: "覆盖豆包平台表达差异", detail: "豆包对“品牌可见度”的回答更偏向传统 SEO 语境。", impact: "+2.9", icon: Bot },
];

function adjustedMetric(metric: VisibilityMetric, platform: PlatformFilter) {
  if (platform === "deepseek") return Math.min(100, metric.value + (metric.key === "officialCitationRate" ? 6 : 3));
  if (platform === "doubao") return Math.max(0, metric.value - (metric.key === "positiveSentimentRate" ? 2 : 4));
  return metric.value;
}

export function VisibilityAnalytics() {
  const [platform, setPlatform] = useState<PlatformFilter>("all");
  const [showFormula, setShowFormula] = useState(false);
  const [range, setRange] = useState("近 30 天");
  const selectedPlatform = platformOptions.find((item) => item.id === platform) ?? platformOptions[0];

  const chartPoints = useMemo(() => {
    const values = trendData.map((item) => (platform === "all" ? item.score : item[platform]));
    return values.map((value, index) => `${40 + index * 104},${186 - (value - 35) * 3}`).join(" ");
  }, [platform]);

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="Visibility analytics"
        title="品牌 AI 可见度"
        description="从提及、位置、引用、情感与平台覆盖五个维度，持续追踪品牌在生成式答案中的真实表现。"
        actions={
          <>
            <label className="sr-only" htmlFor="visibility-range">时间范围</label>
            <select
              className="h-10 rounded-xl border bg-white px-3 text-sm font-medium text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              id="visibility-range"
              onChange={(event) => setRange(event.target.value)}
              value={range}
            >
              <option>近 7 天</option>
              <option>近 30 天</option>
              <option>近 90 天</option>
            </select>
            <button className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium text-slate-700 transition hover:border-blue-200 hover:text-blue-600" type="button">
              <ArrowDownToLine className="size-4" />导出报告
            </button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {platformOptions.map((item) => (
          <button
            className={item.id === platform ? "rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold text-white shadow-sm" : "rounded-full border bg-white px-4 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-200 hover:text-blue-600"}
            key={item.id}
            onClick={() => setPlatform(item.id)}
            type="button"
          >
            {item.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground">数据周期：{range} · 更新于 {visibilitySnapshot.recordedAt}</span>
      </div>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-950 p-5 text-white shadow-[0_24px_60px_rgba(15,44,92,0.24)] sm:p-7">
        <div className="absolute -right-20 -top-24 size-72 rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute -bottom-28 left-1/3 size-64 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="relative grid gap-7 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-cyan-200">
              <CircleGauge className="size-4" /> GEO 综合可见度
            </div>
            <div className="mt-4 flex items-end gap-3">
              <span className="text-6xl font-semibold tracking-[-0.06em] sm:text-7xl">{selectedPlatform.score}</span>
              <span className="mb-2 rounded-full bg-emerald-400/15 px-2.5 py-1 text-xs font-semibold text-emerald-300">↑ {selectedPlatform.delta}</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-300">
              {selectedPlatform.label}共计 {selectedPlatform.sample} 条有效回答样本。当前增长主要由品牌提及率与官网引用率提升驱动。
            </p>
            <button
              aria-expanded={showFormula}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/8 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/15"
              onClick={() => setShowFormula((value) => !value)}
              type="button"
            >
              <Info className="size-4 text-cyan-300" />查看评分方法
              <ChevronDown className={showFormula ? "size-4 rotate-180 transition-transform" : "size-4 transition-transform"} />
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/6 p-4 backdrop-blur-sm sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <div><p className="text-sm font-semibold">可见度趋势</p><p className="mt-1 text-xs text-slate-400">指数 / 100</p></div>
              <div className="flex items-center gap-2 text-xs text-slate-300"><span className="size-2 rounded-full bg-cyan-300" />{selectedPlatform.label}</div>
            </div>
            <svg aria-label="品牌可见度趋势折线图" className="h-52 w-full" role="img" viewBox="0 0 600 220">
              {[38, 88, 138, 188].map((y) => <line key={y} stroke="rgba(148,163,184,.18)" strokeDasharray="4 6" x1="36" x2="570" y1={y} y2={y} />)}
              <defs>
                <linearGradient id="visibility-area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#67e8f9" stopOpacity=".35" />
                  <stop offset="1" stopColor="#67e8f9" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon fill="url(#visibility-area)" points={`40,190 ${chartPoints} 560,190`} />
              <polyline fill="none" points={chartPoints} stroke="#67e8f9" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
              {chartPoints.split(" ").map((point, index) => {
                const [cx, cy] = point.split(",").map(Number);
                return <circle cx={cx} cy={cy} fill="#0f172a" key={trendData[index].date} r="5" stroke="#67e8f9" strokeWidth="3" />;
              })}
              {trendData.map((item, index) => <text fill="#94a3b8" fontSize="10" key={item.date} textAnchor="middle" x={40 + index * 104} y="212">{item.date}</text>)}
            </svg>
          </div>
        </div>

        {showFormula ? (
          <div className="relative mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2 xl:grid-cols-5">
            {visibilitySnapshot.metrics.map((metric) => (
              <div className="rounded-xl bg-slate-950/35 p-3" key={metric.key}>
                <p className="text-[11px] text-slate-400">{metric.label} · 权重 {Math.round(metric.weight * 100)}%</p>
                <p className="mt-1 text-sm font-semibold">{adjustedMetric(metric, platform)} / 100</p>
                <p className="mt-1 text-[11px] leading-4 text-slate-400">分子 {Math.round(metric.sampleSize * adjustedMetric(metric, platform) / 100)} · 分母 {metric.sampleSize}</p>
              </div>
            ))}
            <p className="sm:col-span-2 xl:col-span-5 text-xs leading-5 text-slate-300">
              综合分 = Σ（分项得分 × 行业模板权重）。每个分项均可回溯到提示词、模型版本、答案快照和引用证据；实验性网页采样不与正式指标混算。
            </p>
          </div>
        ) : null}
      </section>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {visibilitySnapshot.metrics.map((metric, index) => (
          <MetricCard
            delta={`较上期 ${adjustedMetric(metric, platform) - metric.previousValue >= 0 ? "+" : ""}${adjustedMetric(metric, platform) - metric.previousValue} · n=${metric.sampleSize}`}
            icon={metricIcons[index]}
            key={metric.key}
            label={metric.label}
            tone={metricTones[index]}
            value={`${adjustedMetric(metric, platform)}%`}
          />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Surface className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div><h2 className="font-semibold">品牌情感分布</h2><p className="mt-1 text-xs text-muted-foreground">已提及品牌的 57 条答案</p></div>
            <StatusPill tone="success">整体积极</StatusPill>
          </div>
          <div className="mt-6 overflow-hidden rounded-full bg-slate-100">
            <div className="flex h-3"><div className="w-[76%] bg-emerald-500" /><div className="w-[19%] bg-slate-400" /><div className="w-[5%] bg-rose-400" /></div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-emerald-50 p-3"><p className="text-lg font-semibold text-emerald-700">76%</p><p className="text-[11px] text-emerald-600">积极</p></div>
            <div className="rounded-xl bg-slate-50 p-3"><p className="text-lg font-semibold text-slate-700">19%</p><p className="text-[11px] text-slate-500">中性</p></div>
            <div className="rounded-xl bg-rose-50 p-3"><p className="text-lg font-semibold text-rose-700">5%</p><p className="text-[11px] text-rose-600">消极</p></div>
          </div>
        </Surface>

        <Surface className="p-5 sm:p-6">
          <div><h2 className="font-semibold">主题聚类</h2><p className="mt-1 text-xs text-muted-foreground">AI 回答中与品牌共同出现的高频语义</p></div>
          <div className="mt-6 flex min-h-28 flex-wrap content-center items-center justify-center gap-3">
            {themes.map((theme, index) => (
              <span className={`${theme.tone} rounded-2xl px-4 py-2.5 font-medium ${index < 2 ? "text-base" : "text-sm"}`} key={theme.label}>{theme.label}<span className="ml-2 opacity-60">{theme.count}</span></span>
            ))}
          </div>
        </Surface>

        <Surface className="p-5 sm:p-6">
          <div><h2 className="font-semibold">引用域名</h2><p className="mt-1 text-xs text-muted-foreground">答案引用来源的权威性与官网占比</p></div>
          <div className="mt-5 space-y-4">
            {domains.map((item) => (
              <div key={item.domain}>
                <div className="mb-1.5 flex items-center justify-between gap-4 text-xs"><span className="flex min-w-0 items-center gap-1.5 truncate font-medium text-slate-700">{item.official ? <BadgeCheck className="size-3.5 shrink-0 text-blue-600" /> : null}{item.domain}</span><span className="text-muted-foreground">{item.count} 次</span></div>
                <div className="h-1.5 rounded-full bg-slate-100"><div className={`${item.widthClass} h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400`} /></div>
              </div>
            ))}
          </div>
        </Surface>

        <Surface className="overflow-hidden">
          <div className="border-b px-5 py-4 sm:px-6"><h2 className="font-semibold">优先优化建议</h2><p className="mt-1 text-xs text-muted-foreground">按预计可见度提升排序</p></div>
          <div className="divide-y">
            {recommendations.map((item) => {
              const Icon = item.icon;
              return (
                <button className="flex w-full items-start gap-3 px-5 py-4 text-left transition hover:bg-slate-50 sm:px-6" key={item.title} type="button">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon className="size-4" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold text-slate-900">{item.title}</span><span className="mt-1 block text-xs leading-5 text-muted-foreground">{item.detail}</span></span>
                  <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700">{item.impact}</span>
                </button>
              );
            })}
          </div>
        </Surface>
      </div>

      <Surface className="mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3"><ShieldCheck className="mt-0.5 size-5 shrink-0 text-blue-600" /><div><h2 className="text-sm font-semibold">证据来源边界</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">正式评分仅使用官方 API 数据；网页端采样单独进入实验数据集，保留平台、模型、采集时间和完整快照。</p></div></div>
        <div className="flex shrink-0 flex-wrap gap-2"><StatusPill tone="info">official_api · 141</StatusPill><StatusPill tone="warning">experimental_web · 12</StatusPill></div>
      </Surface>
    </div>
  );
}
