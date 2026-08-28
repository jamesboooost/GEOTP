"use client";

import { useMemo, useState } from "react";
import { Check, FileUp, PauseCircle, Plus, Search, Sparkles, Tags, ToggleRight, WandSparkles, X } from "lucide-react";

import { MetricCard, PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { prompts as initialPrompts } from "@/lib/mock-data";
import type { PromptItem } from "@/types/geo";

type TabId = "list" | "recommendations" | "tags";

const recommendationSeed = [
  "GEO 品牌监测工具应该关注哪些核心指标？",
  "如何提高企业官网被 AI 搜索引用的概率？",
  "哪些内容策略能提升品牌在大模型回答中的排名？",
];

const controlClass = "h-10 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100";

export function PromptLibrary() {
  const [items, setItems] = useState<PromptItem[]>(initialPrompts);
  const [tab, setTab] = useState<TabId>("list");
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [keyword, setKeyword] = useState("GEO 品牌监测");

  const allTags = useMemo(() => Array.from(new Set(items.flatMap((item) => item.tags))), [items]);
  const filtered = useMemo(() => items.filter((item) => {
    const matchesQuery = item.text.toLowerCase().includes(query.trim().toLowerCase());
    const matchesTag = tag === "all" || item.tags.includes(tag);
    const matchesStatus = status === "all" || item.status === status;
    return matchesQuery && matchesTag && matchesStatus;
  }), [items, query, status, tag]);
  const activeItems = items.filter((item) => item.status === "active");
  const averageMention = items.length ? Math.round(items.reduce((sum, item) => sum + item.latestMentionRate, 0) / items.length) : 0;
  const allVisibleSelected = filtered.length > 0 && filtered.every((item) => selected.includes(item.id));

  function togglePrompt(id: string) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, status: item.status === "active" ? "paused" : "active" } : item));
  }

  function toggleSelection(id: string) {
    setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function toggleAll() {
    setSelected((current) => allVisibleSelected ? current.filter((id) => !filtered.some((item) => item.id === id)) : Array.from(new Set([...current, ...filtered.map((item) => item.id)])));
  }

  function setSelectedStatus(nextStatus: "active" | "paused") {
    setItems((current) => current.map((item) => selected.includes(item.id) ? { ...item, status: nextStatus } : item));
    setSelected([]);
  }

  function generateRecommendations() {
    const prefix = keyword.trim() || "GEO 品牌监测";
    setRecommendations(recommendationSeed.map((text, index) => index === 0 ? `${prefix}应该关注哪些核心指标？` : text));
    setTab("recommendations");
  }

  function addRecommendation(text: string) {
    setItems((current) => [{ id: `prompt-local-${Date.now()}`, text, tags: ["AI 扩展"], brandId: "brand-zhiyu", status: "active", createdAt: "2026-08-27", latestMentionRate: 0 }, ...current]);
    setRecommendations((current) => current.filter((item) => item !== text));
  }

  function quickAdd() {
    const text = `如何持续优化 ${keyword.trim() || "品牌"} 的 AI 可见度？`;
    setItems((current) => [{ id: `prompt-local-${Date.now()}`, text, tags: ["新建"], brandId: "brand-zhiyu", status: "active", createdAt: "2026-08-27", latestMentionRate: 0 }, ...current]);
    setTab("list");
  }

  return (
    <>
      <PageHeader eyebrow="Prompt assets" title="提示词库" description="沉淀真实用户会向 AI 提出的问题，按主题、状态与模型覆盖管理持续监测资产。" actions={<><button className="inline-flex h-10 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50" onClick={() => setItems((current) => [...current, { id: `import-${Date.now()}`, text: "导入示例：企业如何选择 GEO 服务商？", tags: ["导入"], brandId: "brand-zhiyu", status: "paused", createdAt: "2026-08-27", latestMentionRate: 0 }])} type="button"><FileUp className="size-4" />导入</button><button className="inline-flex h-10 items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3 text-sm font-semibold text-blue-700 hover:bg-blue-100" onClick={generateRecommendations} type="button"><WandSparkles className="size-4" />AI 扩展</button><button className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-3 text-sm font-semibold text-white hover:bg-blue-700" onClick={quickAdd} type="button"><Plus className="size-4" />添加提示词</button></>} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="提示词总数" value={`${items.length}`} delta="当前品牌资产" icon={Tags} />
        <MetricCard label="监测中" value={`${activeItems.length}`} delta="每日进入监测队列" icon={ToggleRight} tone="cyan" />
        <MetricCard label="已暂停" value={`${items.length - activeItems.length}`} delta="不产生模型调用" icon={PauseCircle} tone="amber" />
        <MetricCard label="平均提及率" value={`${averageMention}%`} delta="基于最近监测周期" icon={Sparkles} tone="violet" />
      </div>

      <Surface className="mt-6 overflow-hidden">
        <div className="flex gap-1 overflow-x-auto border-b px-3 pt-3 sm:px-5">
          {([{ id: "list", label: "提示词列表" }, { id: "recommendations", label: "推荐词" }, { id: "tags", label: "标签管理" }] as const).map((item) => <button className={`shrink-0 border-b-2 px-4 py-3 text-sm font-medium transition ${tab === item.id ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-800"}`} key={item.id} onClick={() => setTab(item.id)} type="button">{item.label}</button>)}
        </div>

        {tab === "list" ? (
          <>
            <div className="flex flex-col gap-3 border-b bg-slate-50/50 p-4 lg:flex-row lg:items-center">
              <label className="relative min-w-0 flex-1"><Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" /><input className={`${controlClass} w-full pl-9`} onChange={(event) => setQuery(event.target.value)} placeholder="搜索提示词" value={query} /></label>
              <select aria-label="标签筛选" className={`${controlClass} w-full lg:w-40`} onChange={(event) => setTag(event.target.value)} value={tag}><option value="all">全部标签</option>{allTags.map((item) => <option key={item} value={item}>{item}</option>)}</select>
              <select aria-label="状态筛选" className={`${controlClass} w-full lg:w-36`} onChange={(event) => setStatus(event.target.value)} value={status}><option value="all">全部状态</option><option value="active">监测中</option><option value="paused">已暂停</option></select>
              {selected.length ? <div className="flex min-h-10 flex-wrap items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3"><span className="text-xs font-semibold text-blue-700">已选 {selected.length} 项</span><button className="text-xs text-blue-700 hover:underline" onClick={() => setSelectedStatus("active")} type="button">开启</button><button className="text-xs text-blue-700 hover:underline" onClick={() => setSelectedStatus("paused")} type="button">暂停</button><button aria-label="清空选择" onClick={() => setSelected([])} type="button"><X className="size-3.5 text-blue-600" /></button></div> : null}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1020px] text-left text-sm">
                <thead className="bg-white text-xs font-medium text-slate-500"><tr><th className="w-12 px-5 py-3"><button aria-label="全选当前结果" className={`grid size-5 place-items-center rounded border ${allVisibleSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 bg-white"}`} onClick={toggleAll} type="button">{allVisibleSelected ? <Check className="size-3.5" /> : null}</button></th><th className="px-3 py-3">提示词</th><th className="px-3 py-3">标签</th><th className="px-3 py-3">模型覆盖</th><th className="px-3 py-3">提及率</th><th className="px-3 py-3">状态</th><th className="px-3 py-3">更新时间</th><th className="px-5 py-3 text-right">操作</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((item) => { const checked = selected.includes(item.id); return <tr className="hover:bg-slate-50/60" key={item.id}><td className="px-5 py-4"><button aria-label={`选择${item.text}`} className={`grid size-5 place-items-center rounded border ${checked ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300"}`} onClick={() => toggleSelection(item.id)} type="button">{checked ? <Check className="size-3.5" /> : null}</button></td><td className="max-w-md px-3 py-4 font-medium text-slate-900">{item.text}</td><td className="px-3 py-4"><div className="flex flex-wrap gap-1">{item.tags.map((itemTag) => <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] text-slate-600" key={itemTag}>{itemTag}</span>)}</div></td><td className="px-3 py-4"><div className="flex items-center gap-1.5"><span className="grid size-6 place-items-center rounded-md bg-sky-50 text-[10px] font-bold text-sky-700">D</span><span className="grid size-6 place-items-center rounded-md bg-violet-50 text-[10px] font-bold text-violet-700">豆</span></div></td><td className="px-3 py-4"><span className="font-semibold text-slate-800">{item.latestMentionRate}%</span></td><td className="px-3 py-4"><StatusPill tone={item.status === "active" ? "success" : "neutral"}>{item.status === "active" ? "监测中" : "已暂停"}</StatusPill></td><td className="px-3 py-4 text-xs text-slate-500">{item.createdAt}</td><td className="px-5 py-4 text-right"><button aria-label={`${item.status === "active" ? "暂停" : "开启"}${item.text}`} className={`relative h-6 w-11 rounded-full transition ${item.status === "active" ? "bg-blue-600" : "bg-slate-200"}`} onClick={() => togglePrompt(item.id)} type="button"><span className={`absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform ${item.status === "active" ? "left-[22px]" : "left-0.5"}`} /></button></td></tr>; })}
                </tbody>
              </table>
              {filtered.length === 0 ? <div className="grid min-h-52 place-items-center text-center"><div><Search className="mx-auto size-7 text-slate-300" /><p className="mt-3 text-sm font-semibold">没有匹配的提示词</p><p className="mt-1 text-xs text-slate-500">尝试调整搜索词或筛选条件。</p></div></div> : null}
            </div>
          </>
        ) : null}

        {tab === "recommendations" ? <div className="p-4 sm:p-6"><div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4"><p className="text-sm font-semibold text-slate-900">根据核心关键词扩展问题</p><p className="mt-1 text-xs leading-5 text-slate-500">Demo 会在本地生成三条推荐，不调用真实模型。</p><div className="mt-4 flex flex-col gap-2 sm:flex-row"><input className={`${controlClass} min-w-0 flex-1`} onChange={(event) => setKeyword(event.target.value)} placeholder="输入产品、服务或行业关键词" value={keyword} /><button className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700" onClick={generateRecommendations} type="button"><WandSparkles className="size-4" />生成 3 条推荐</button></div></div><div className="mt-4 space-y-3">{recommendations.length ? recommendations.map((text) => <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 sm:flex-row sm:items-center" key={text}><div className="min-w-0 flex-1"><p className="text-sm font-medium text-slate-900">{text}</p><p className="mt-1 text-xs text-slate-500">AI 扩展 · 建议审核后加入监测</p></div><button className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl border border-blue-200 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-50" onClick={() => addRecommendation(text)} type="button"><Plus className="size-3.5" />加入提示词库</button></div>) : <div className="grid min-h-48 place-items-center text-center"><div><WandSparkles className="mx-auto size-8 text-slate-300" /><p className="mt-3 text-sm font-semibold">等待生成推荐词</p><p className="mt-1 text-xs text-slate-500">输入一个核心关键词开始扩展。</p></div></div>}</div></div> : null}

        {tab === "tags" ? <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">{allTags.map((itemTag) => { const count = items.filter((item) => item.tags.includes(itemTag)).length; return <div className="rounded-2xl border border-slate-200 p-4" key={itemTag}><div className="flex items-center justify-between"><div className="grid size-9 place-items-center rounded-xl bg-blue-50 text-blue-600"><Tags className="size-4" /></div><StatusPill tone="info">{count} 条</StatusPill></div><h3 className="mt-4 text-sm font-semibold">{itemTag}</h3><p className="mt-1 text-xs text-slate-500">用于提示词检索与批量监测策略。</p></div>; })}</div> : null}
      </Surface>
    </>
  );
}
