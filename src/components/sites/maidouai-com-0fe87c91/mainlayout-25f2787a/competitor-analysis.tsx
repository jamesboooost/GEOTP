"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  BadgeCheck,
  BarChart3,
  BellRing,
  CircleGauge,
  Lightbulb,
  Link2,
  MessageCircleMore,
  Radar,
  Sparkles,
  Swords,
  Target,
  TrendingUp,
} from "lucide-react";

import { MetricCard, PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { competitors, prompts } from "@/lib/mock-data";
import type { CompetitorMetric } from "@/types/geo";

type ViewMode = "brand" | "prompt";
type MetricKey = Exclude<keyof CompetitorMetric, "brand">;

const metricLabels: Record<MetricKey, string> = {
  mentionRate: "品牌提及率",
  citationRate: "引用率",
  positiveRate: "积极情感率",
  shareOfVoice: "声量份额",
};

const brandColors: Record<string, string> = {
  "知域 GEO": "#2563eb",
  "星图智能": "#06b6d4",
  "问界数据": "#8b5cf6",
  "声量引擎": "#f59e0b",
};

const promptComparisons = [
  { promptId: "p1", winner: "星图智能", current: 29, competitor: 38, citationGap: -8 },
  { promptId: "p2", winner: "知域 GEO", current: 41, competitor: 31, citationGap: 7 },
  { promptId: "p3", winner: "问界数据", current: 22, competitor: 36, citationGap: -11 },
  { promptId: "p4", winner: "知域 GEO", current: 35, competitor: 27, citationGap: 5 },
];

const gaps = [
  { title: "工具选型榜单", detail: "星图智能在 6 条高购买意图提示词中领先，且第三方引用更多。", value: "差 9pp", priority: "高", tone: "warning" as const },
  { title: "GEO 与 SEO 对比", detail: "问界数据覆盖了概念、方法和案例三种内容形态。", value: "缺 3 篇", priority: "高", tone: "warning" as const },
  { title: "官网技术可信度", detail: "竞品的结构化数据与作者实体信号更完整。", value: "差 7pp", priority: "中", tone: "info" as const },
];

function ComparisonBar({ value, color }: { value: number; color: string }) {
  return (
    <svg aria-label={`${value}%`} className="h-2.5 w-28" role="img" viewBox="0 0 112 10">
      <rect fill="#eef2f7" height="10" rx="5" width="112" />
      <rect fill={color} height="10" rx="5" width={Math.max(3, value * 1.12)} />
    </svg>
  );
}

export function CompetitorAnalysis() {
  const [view, setView] = useState<ViewMode>("brand");
  const [sortMetric, setSortMetric] = useState<MetricKey>("shareOfVoice");
  const [monitored, setMonitored] = useState<Record<string, boolean>>({ "知域 GEO": true, "星图智能": true, "问界数据": true, "声量引擎": false });
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const sortedCompetitors = useMemo(() => [...competitors].sort((a, b) => b[sortMetric] - a[sortMetric]), [sortMetric]);
  const currentBrand = competitors.find((item) => item.brand === "知域 GEO") ?? competitors[0];
  const leader = sortedCompetitors[0];

  function createTask(title: string) {
    setConfirmation(`已在本地创建优化任务：${title}`);
    window.setTimeout(() => setConfirmation(null), 4000);
  }

  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="Competitive intelligence"
        title="竞品表现分析"
        description="在品牌与提示词两个视角下，对比声量、提及、引用与情感表现，把落后项转化为可执行的优化任务。"
        actions={
          <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-slate-950 px-4 text-sm font-medium text-white transition hover:bg-blue-700" onClick={() => createTask("本期竞品差距优化计划")} type="button"><Sparkles className="size-4" />生成优化任务</button>
        }
      />

      {confirmation ? (
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status"><BadgeCheck className="size-4" />{confirmation}<span className="ml-auto text-xs font-normal text-emerald-600">未同步到外部系统</span></div>
      ) : null}

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex w-fit rounded-xl border bg-white p-1">
          <button className={view === "brand" ? "rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white" : "rounded-lg px-4 py-2 text-xs font-semibold text-slate-500 transition hover:text-slate-900"} onClick={() => setView("brand")} type="button">品牌视角</button>
          <button className={view === "prompt" ? "rounded-lg bg-slate-950 px-4 py-2 text-xs font-semibold text-white" : "rounded-lg px-4 py-2 text-xs font-semibold text-slate-500 transition hover:text-slate-900"} onClick={() => setView("prompt")} type="button">提示词视角</button>
        </div>
        <label className="flex items-center gap-2 text-xs text-muted-foreground">排序指标
          <select className="h-9 rounded-xl border bg-white px-3 font-medium text-slate-700 outline-none focus:border-blue-400" onChange={(event) => setSortMetric(event.target.value as MetricKey)} value={sortMetric}>
            {Object.entries(metricLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard delta="较上周期 +3.2" icon={CircleGauge} label="当前品牌综合声量" value={`${currentBrand.shareOfVoice}%`} />
        <MetricCard delta={`${leader.brand} 当前领先`} icon={TrendingUp} label="赛道最高声量" tone="cyan" value={`${leader.shareOfVoice}%`} />
        <MetricCard delta="4 个品牌 · 42 条提示词" icon={Radar} label="监测覆盖" tone="violet" value="168" />
        <MetricCard delta="2 项高优先级" icon={Target} label="识别内容差距" tone="amber" value="3" />
      </div>

      {view === "brand" ? (
        <>
          <div className="mt-6 grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
            <Surface className="overflow-hidden">
              <div className="flex items-center justify-between border-b px-5 py-4"><div><h2 className="font-semibold">声量排名</h2><p className="mt-1 text-xs text-muted-foreground">按{metricLabels[sortMetric]}排序</p></div><BarChart3 className="size-5 text-blue-600" /></div>
              <div className="divide-y">
                {sortedCompetitors.map((item, index) => (
                  <div className={item.brand === "知域 GEO" ? "bg-blue-50/55 px-5 py-4" : "px-5 py-4"} key={item.brand}>
                    <div className="flex items-center gap-3">
                      <span className={index === 0 ? "grid size-7 place-items-center rounded-lg bg-slate-950 text-xs font-semibold text-white" : "grid size-7 place-items-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-500"}>0{index + 1}</span>
                      <div className="min-w-0 flex-1"><div className="flex items-center gap-2"><span className="truncate text-sm font-semibold">{item.brand}</span>{item.brand === "知域 GEO" ? <StatusPill tone="info">当前品牌</StatusPill> : null}</div><div className="mt-2"><ComparisonBar color={brandColors[item.brand]} value={item[sortMetric]} /></div></div>
                      <span className="text-xl font-semibold tracking-tight">{item[sortMetric]}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </Surface>

            <Surface className="overflow-hidden">
              <div className="flex items-center justify-between border-b px-5 py-4"><div><h2 className="font-semibold">品牌指标对比</h2><p className="mt-1 text-xs text-muted-foreground">每项指标均来自同一批次提示词样本</p></div><StatusPill tone="success">口径一致</StatusPill></div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-xs">
                  <thead className="bg-slate-50 text-[11px] font-semibold tracking-wide text-slate-500 uppercase"><tr><th className="px-5 py-3">品牌</th><th className="px-4 py-3">提及率</th><th className="px-4 py-3">引用率</th><th className="px-4 py-3">积极率</th><th className="px-4 py-3">声量份额</th><th className="px-4 py-3">独立监测</th></tr></thead>
                  <tbody className="divide-y">
                    {sortedCompetitors.map((item) => (
                      <tr className={item.brand === "知域 GEO" ? "bg-blue-50/40" : "transition hover:bg-slate-50"} key={item.brand}>
                        <td className="px-5 py-4"><div className="flex items-center gap-2"><svg aria-hidden="true" className="size-2.5 shrink-0" viewBox="0 0 10 10"><circle cx="5" cy="5" fill={brandColors[item.brand]} r="5" /></svg><span className="font-semibold text-slate-900">{item.brand}</span></div></td>
                        <td className="px-4 py-4"><div className="flex items-center gap-2"><ComparisonBar color={brandColors[item.brand]} value={item.mentionRate} /><span>{item.mentionRate}%</span></div></td>
                        <td className="px-4 py-4 font-medium">{item.citationRate}%</td><td className="px-4 py-4 font-medium">{item.positiveRate}%</td><td className="px-4 py-4 font-semibold text-slate-900">{item.shareOfVoice}%</td>
                        <td className="px-4 py-4"><button aria-pressed={monitored[item.brand]} className={monitored[item.brand] ? "relative h-6 w-11 rounded-full bg-blue-600 transition" : "relative h-6 w-11 rounded-full bg-slate-200 transition"} onClick={() => setMonitored((current) => ({ ...current, [item.brand]: !current[item.brand] }))} type="button"><span className={monitored[item.brand] ? "absolute left-6 top-1 size-4 rounded-full bg-white shadow transition" : "absolute left-1 top-1 size-4 rounded-full bg-white shadow transition"} /><span className="sr-only">{monitored[item.brand] ? "关闭" : "开启"}{item.brand}独立监测</span></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Surface>
          </div>

          <Surface className="mt-6 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4"><div><h2 className="font-semibold">四维表现概览</h2><p className="mt-1 text-xs text-muted-foreground">横向长度代表各指标百分比，颜色用于区分品牌</p></div><Swords className="size-5 text-violet-600" /></div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {(Object.keys(metricLabels) as MetricKey[]).map((metric) => (
                <div key={metric}><p className="mb-3 text-xs font-semibold text-slate-600">{metricLabels[metric]}</p><div className="space-y-3">{competitors.map((item) => <div className="flex items-center gap-2" key={item.brand}><span className="w-16 truncate text-[11px] text-muted-foreground">{item.brand}</span><ComparisonBar color={brandColors[item.brand]} value={item[metric]} /><span className="w-8 text-right text-[11px] font-semibold">{item[metric]}</span></div>)}</div></div>
              ))}
            </div>
          </Surface>
        </>
      ) : (
        <Surface className="mt-6 overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-4"><div><h2 className="font-semibold">提示词竞争版图</h2><p className="mt-1 text-xs text-muted-foreground">按提示词查看当前品牌与最强竞品的关联及声量差</p></div><StatusPill tone="info">{prompts.length} 条核心提示词</StatusPill></div>
          <div className="divide-y">
            {promptComparisons.map((comparison) => {
              const prompt = prompts.find((item) => item.id === comparison.promptId);
              const currentWins = comparison.winner === "知域 GEO";
              return (
                <div className="grid gap-4 px-5 py-5 transition hover:bg-slate-50/70 lg:grid-cols-[minmax(220px,1.2fr)_minmax(280px,1fr)_160px_auto] lg:items-center" key={comparison.promptId}>
                  <div><p className="text-sm font-semibold leading-6 text-slate-900">{prompt?.text}</p><div className="mt-2 flex flex-wrap gap-1.5">{prompt?.tags.map((tag) => <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600" key={tag}>{tag}</span>)}</div></div>
                  <div className="space-y-2"><div className="flex items-center gap-2 text-[11px]"><span className="w-16 text-muted-foreground">知域 GEO</span><ComparisonBar color="#2563eb" value={comparison.current} /><span className="font-semibold">{comparison.current}%</span></div><div className="flex items-center gap-2 text-[11px]"><span className="w-16 truncate text-muted-foreground">最强竞品</span><ComparisonBar color={currentWins ? "#06b6d4" : brandColors[comparison.winner]} value={comparison.competitor} /><span className="font-semibold">{comparison.competitor}%</span></div></div>
                  <div><p className="text-[11px] text-muted-foreground">领先品牌</p><p className={currentWins ? "mt-1 text-sm font-semibold text-blue-600" : "mt-1 text-sm font-semibold text-violet-600"}>{comparison.winner}</p><p className={comparison.citationGap >= 0 ? "mt-1 text-[11px] text-emerald-600" : "mt-1 text-[11px] text-rose-600"}>引用差 {comparison.citationGap > 0 ? "+" : ""}{comparison.citationGap}pp</p></div>
                  <button className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border bg-white px-3 text-xs font-semibold text-slate-700 transition hover:border-blue-200 hover:text-blue-600" onClick={() => createTask(`优化提示词「${prompt?.text ?? comparison.promptId}」`)} type="button">创建任务<ArrowRight className="size-3.5" /></button>
                </div>
              );
            })}
          </div>
        </Surface>
      )}

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {gaps.map((gap, index) => {
          const icons = [Lightbulb, MessageCircleMore, Link2];
          const Icon = icons[index];
          return (
            <Surface className="group p-5 transition hover:-translate-y-0.5 hover:shadow-lg" key={gap.title}>
              <div className="flex items-start justify-between"><span className="grid size-10 place-items-center rounded-xl bg-amber-50 text-amber-600"><Icon className="size-4" /></span><StatusPill tone={gap.tone}>{gap.priority}优先级</StatusPill></div>
              <h2 className="mt-4 text-sm font-semibold">{gap.title}</h2><p className="mt-2 min-h-10 text-xs leading-5 text-muted-foreground">{gap.detail}</p>
              <div className="mt-4 flex items-center justify-between border-t pt-4"><span className="text-xs font-semibold text-rose-600">{gap.value}</span><button className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600" onClick={() => createTask(gap.title)} type="button">生成任务<ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" /></button></div>
            </Surface>
          );
        })}
      </div>

      <Surface className="mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3"><BellRing className="mt-0.5 size-5 shrink-0 text-blue-600" /><div><h2 className="text-sm font-semibold">竞品独立监测</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">独立开关仅影响竞品专属采集任务，不会从历史对比中删除该品牌。</p></div></div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground"><Activity className="size-4 text-emerald-600" />{Object.values(monitored).filter(Boolean).length} 个品牌运行中</div>
      </Surface>
    </div>
  );
}
