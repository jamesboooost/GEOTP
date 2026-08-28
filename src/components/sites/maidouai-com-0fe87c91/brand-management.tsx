"use client";

import { useMemo, useState } from "react";
import { Building2, Check, ChevronLeft, ChevronRight, Globe2, PauseCircle, Plus, Radio, Search, X } from "lucide-react";

import { MetricCard, PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { brands as initialBrands } from "@/lib/mock-data";
import type { Brand, MonitorStatus } from "@/types/geo";

type BrandDraft = {
  name: string;
  domain: string;
  industry: string;
  description: string;
  aliases: string;
  status: Exclude<MonitorStatus, "pending">;
};

const emptyDraft: BrandDraft = {
  name: "",
  domain: "",
  industry: "",
  description: "",
  aliases: "",
  status: "active",
};

const inputClass = "h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-100";

export function BrandManagement() {
  const [brands, setBrands] = useState<Brand[]>(initialBrands);
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [draft, setDraft] = useState<BrandDraft>(emptyDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const visibleBrands = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return brands;
    return brands.filter((brand) => [brand.name, brand.domain, brand.industry].some((value) => value.toLowerCase().includes(normalized)));
  }, [brands, query]);

  const activeCount = brands.filter((brand) => brand.status === "active").length;
  const totalPrompts = brands.reduce((total, brand) => total + brand.promptCount, 0);

  function openWizard() {
    setDraft(emptyDraft);
    setErrors({});
    setStep(1);
    setModalOpen(true);
  }

  function closeWizard() {
    setModalOpen(false);
    setErrors({});
  }

  function updateDraft<Key extends keyof BrandDraft>(key: Key, value: BrandDraft[Key]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  }

  function validateStep() {
    const nextErrors: Record<string, string> = {};
    if (step === 1) {
      if (!draft.name.trim()) nextErrors.name = "请输入品牌名称";
      if (!draft.domain.trim()) nextErrors.domain = "请输入官方网站域名";
      if (!draft.industry.trim()) nextErrors.industry = "请输入所属行业";
    }
    if (step === 2 && !draft.description.trim()) nextErrors.description = "请用一句话描述品牌业务";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function advance() {
    if (!validateStep()) return;
    setStep((current) => Math.min(3, current + 1));
  }

  function createBrand() {
    const created: Brand = {
      id: `brand-local-${Date.now()}`,
      clientId: "client-demo",
      name: draft.name.trim(),
      domain: draft.domain.trim().replace(/^https?:\/\//, "").replace(/\/$/, ""),
      industry: draft.industry.trim(),
      description: draft.description.trim(),
      status: draft.status,
      promptCount: 0,
      competitorCount: 0,
      updatedAt: "刚刚",
    };
    setBrands((current) => [created, ...current]);
    closeWizard();
  }

  function toggleStatus(id: string) {
    setBrands((current) => current.map((brand) => brand.id === id ? { ...brand, status: brand.status === "active" ? "paused" : "active", updatedAt: "刚刚" } : brand));
  }

  return (
    <>
      <PageHeader
        eyebrow="Brand workspace"
        title="品牌管理"
        description="为每个客户建立清晰的品牌档案，统一管理官网、行业语境、别名和监测状态。"
        actions={
          <button className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700" onClick={openWizard} type="button">
            <Plus className="size-4" />新建品牌
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="品牌总数" value={`${brands.length}`} delta="当前工作区" icon={Building2} />
        <MetricCard label="监测中" value={`${activeCount}`} delta={`${brands.length - activeCount} 个已暂停`} icon={Radio} tone="cyan" />
        <MetricCard label="提示词资产" value={`${totalPrompts}`} delta="跨品牌统一统计" icon={Globe2} tone="violet" />
      </div>

      <Surface className="mt-6 overflow-hidden">
        <div className="flex flex-col gap-4 border-b px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="font-semibold text-slate-950">品牌列表</h2>
            <p className="mt-1 text-xs text-muted-foreground">共 {visibleBrands.length} 个结果</p>
          </div>
          <label className="relative block w-full sm:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" />
            <input className={`${inputClass} pl-9`} onChange={(event) => setQuery(event.target.value)} placeholder="搜索品牌、域名或行业" value={query} />
          </label>
        </div>

        {visibleBrands.length === 0 ? (
          <div className="grid min-h-64 place-items-center p-8 text-center">
            <div><Building2 className="mx-auto size-8 text-slate-300" /><h3 className="mt-3 text-sm font-semibold">没有匹配的品牌</h3><p className="mt-1 text-sm text-muted-foreground">换一个搜索词，或创建新的品牌档案。</p></div>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-slate-50/80 text-xs font-medium text-slate-500"><tr><th className="px-5 py-3">品牌</th><th className="px-4 py-3">行业</th><th className="px-4 py-3">资产</th><th className="px-4 py-3">状态</th><th className="px-4 py-3">最近更新</th><th className="px-5 py-3 text-right">操作</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {visibleBrands.map((brand) => (
                    <tr className="transition hover:bg-slate-50/70" key={brand.id}>
                      <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 font-semibold text-blue-700">{brand.name.slice(0, 1)}</div><div><p className="font-semibold text-slate-900">{brand.name}</p><p className="mt-0.5 text-xs text-muted-foreground">{brand.domain}</p></div></div></td>
                      <td className="px-4 py-4 text-slate-600">{brand.industry}</td>
                      <td className="px-4 py-4 text-slate-600">{brand.promptCount} 提示词 · {brand.competitorCount} 竞品</td>
                      <td className="px-4 py-4"><StatusPill tone={brand.status === "active" ? "success" : "neutral"}>{brand.status === "active" ? "监测中" : "已暂停"}</StatusPill></td>
                      <td className="px-4 py-4 text-xs text-slate-500">{brand.updatedAt}</td>
                      <td className="px-5 py-4 text-right"><button className="rounded-lg px-3 py-2 text-xs font-medium text-blue-600 hover:bg-blue-50" onClick={() => toggleStatus(brand.id)} type="button">{brand.status === "active" ? "暂停监测" : "恢复监测"}</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="divide-y md:hidden">
              {visibleBrands.map((brand) => (
                <article className="p-4" key={brand.id}>
                  <div className="flex items-start justify-between gap-3"><div className="flex min-w-0 gap-3"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-blue-50 font-semibold text-blue-700">{brand.name.slice(0, 1)}</div><div className="min-w-0"><h3 className="truncate text-sm font-semibold">{brand.name}</h3><p className="mt-0.5 truncate text-xs text-muted-foreground">{brand.domain}</p></div></div><StatusPill tone={brand.status === "active" ? "success" : "neutral"}>{brand.status === "active" ? "监测中" : "已暂停"}</StatusPill></div>
                  <p className="mt-4 text-sm text-slate-600">{brand.industry}</p><p className="mt-2 text-xs text-muted-foreground">{brand.promptCount} 提示词 · {brand.competitorCount} 竞品 · {brand.updatedAt}</p>
                  <button className="mt-4 h-9 w-full rounded-xl border border-slate-200 text-xs font-medium text-slate-700" onClick={() => toggleStatus(brand.id)} type="button">{brand.status === "active" ? "暂停监测" : "恢复监测"}</button>
                </article>
              ))}
            </div>
          </>
        )}
      </Surface>

      {modalOpen ? (
        <div aria-modal="true" className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-6" role="dialog">
          <div className="max-h-[94vh] w-full overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:max-w-2xl sm:rounded-2xl">
            <div className="flex items-start justify-between border-b px-5 py-4 sm:px-6"><div><p className="text-xs font-semibold tracking-[0.16em] text-blue-600 uppercase">New brand</p><h2 className="mt-1 text-xl font-semibold">新建品牌</h2><p className="mt-1 text-xs text-muted-foreground">三步完成品牌基础设置</p></div><button aria-label="关闭" className="grid size-9 place-items-center rounded-xl text-slate-500 hover:bg-slate-100" onClick={closeWizard} type="button"><X className="size-5" /></button></div>
            <div className="px-5 pt-5 sm:px-6">
              <div className="flex items-center">
                {["基础信息", "品牌语境", "监测设置"].map((label, index) => {
                  const number = index + 1;
                  const completed = number < step;
                  const active = number === step;
                  return <div className="flex flex-1 items-center last:flex-none" key={label}><div className="flex flex-col items-center gap-1.5"><div className={`grid size-8 place-items-center rounded-full text-xs font-semibold ${completed ? "bg-emerald-500 text-white" : active ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}>{completed ? <Check className="size-4" /> : number}</div><span className={`whitespace-nowrap text-[11px] ${active ? "font-semibold text-blue-700" : "text-slate-500"}`}>{label}</span></div>{number < 3 ? <div className={`mx-2 mb-5 h-px flex-1 ${completed ? "bg-emerald-300" : "bg-slate-200"}`} /> : null}</div>;
                })}
              </div>
            </div>
            <div className="min-h-72 px-5 py-6 sm:px-6">
              {step === 1 ? <div className="grid gap-4 sm:grid-cols-2"><Field label="品牌名称" error={errors.name}><input className={inputClass} onChange={(event) => updateDraft("name", event.target.value)} placeholder="例如：知域 GEO" value={draft.name} /></Field><Field label="官方网站域名" error={errors.domain}><input className={inputClass} onChange={(event) => updateDraft("domain", event.target.value)} placeholder="example.com" value={draft.domain} /></Field><div className="sm:col-span-2"><Field label="所属行业" error={errors.industry}><input className={inputClass} onChange={(event) => updateDraft("industry", event.target.value)} placeholder="例如：企业软件 / GEO 服务" value={draft.industry} /></Field></div></div> : null}
              {step === 2 ? <div className="space-y-4"><Field label="品牌描述" error={errors.description}><textarea className="min-h-28 w-full resize-none rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-3 focus:ring-blue-100" onChange={(event) => updateDraft("description", event.target.value)} placeholder="介绍主要产品、目标客户和核心价值" value={draft.description} /></Field><Field label="品牌别名"><input className={inputClass} onChange={(event) => updateDraft("aliases", event.target.value)} placeholder="多个别名请用逗号分隔" value={draft.aliases} /></Field><p className="rounded-xl bg-blue-50 px-3 py-2.5 text-xs leading-5 text-blue-700">别名会参与 AI 回答中的品牌提及识别，例如中文名、英文名和常用缩写。</p></div> : null}
              {step === 3 ? <div className="space-y-3"><p className="text-sm font-medium text-slate-800">初始监测状态</p>{([{ value: "active", title: "立即开始监测", detail: "品牌创建后进入监测队列，适合已准备好提示词的项目。", icon: Radio }, { value: "paused", title: "暂不监测", detail: "先完善提示词和竞品设置，准备好后再手动开启。", icon: PauseCircle }] as const).map((option) => { const Icon = option.icon; const selected = draft.status === option.value; return <button className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition ${selected ? "border-blue-500 bg-blue-50/60 ring-2 ring-blue-100" : "border-slate-200 hover:bg-slate-50"}`} key={option.value} onClick={() => updateDraft("status", option.value)} type="button"><div className={`grid size-9 shrink-0 place-items-center rounded-xl ${selected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-500"}`}><Icon className="size-4" /></div><div><p className="text-sm font-semibold text-slate-900">{option.title}</p><p className="mt-1 text-xs leading-5 text-slate-500">{option.detail}</p></div></button>; })}<div className="rounded-2xl border border-slate-200 p-4"><p className="text-xs font-medium text-slate-500">创建摘要</p><p className="mt-2 font-semibold">{draft.name}</p><p className="mt-1 text-sm text-slate-500">{draft.domain} · {draft.industry}</p>{draft.aliases ? <p className="mt-2 text-xs text-slate-500">别名：{draft.aliases}</p> : null}</div></div> : null}
            </div>
            <div className="flex items-center justify-between border-t px-5 py-4 sm:px-6"><button className="inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium text-slate-600 hover:bg-slate-100 disabled:opacity-40" disabled={step === 1} onClick={() => setStep((current) => Math.max(1, current - 1))} type="button"><ChevronLeft className="size-4" />上一步</button>{step < 3 ? <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700" onClick={advance} type="button">下一步<ChevronRight className="size-4" /></button> : <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white hover:bg-blue-700" onClick={createBrand} type="button"><Check className="size-4" />创建品牌</button>}</div>
          </div>
        </div>
      ) : null}
    </>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-2 block text-sm font-medium text-slate-700">{label}</span>{children}{error ? <span className="mt-1.5 block text-xs text-rose-600">{error}</span> : null}</label>;
}
