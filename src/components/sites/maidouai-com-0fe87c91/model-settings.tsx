"use client";

import { useState } from "react";
import { Activity, Bot, CheckCircle2, FlaskConical, Gauge, KeyRound, Play, ShieldCheck, TriangleAlert, WalletCards } from "lucide-react";

import { PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { providerConfigs as initialProviders, workspace } from "@/lib/mock-data";
import type { AiProviderId, ProviderConfig } from "@/types/geo";

const modelOptions: Record<AiProviderId, string[]> = {
  deepseek: ["deepseek-chat", "deepseek-reasoner"],
  doubao: ["doubao-seed-1-6", "doubao-seed-1-6-thinking"],
};

type TestState = "idle" | "testing" | "success";

export function ModelSettings() {
  const [providers, setProviders] = useState<ProviderConfig[]>(initialProviders);
  const [monthlyBudget, setMonthlyBudget] = useState(workspace.monthlyBudgetCny);
  const [breakerEnabled, setBreakerEnabled] = useState(true);
  const [threshold, setThreshold] = useState(90);
  const [webSampling, setWebSampling] = useState(false);
  const [tests, setTests] = useState<Record<AiProviderId, TestState>>({ deepseek: "idle", doubao: "idle" });

  function updateProvider(id: AiProviderId, patch: Partial<ProviderConfig>) {
    setProviders((current) => current.map((provider) => provider.id === id ? { ...provider, ...patch } : provider));
  }

  function testConnection(id: AiProviderId) {
    setTests((current) => ({ ...current, [id]: "testing" }));
    window.setTimeout(() => setTests((current) => ({ ...current, [id]: "success" })), 700);
  }

  return (
    <>
      <PageHeader eyebrow="Admin settings" title="模型与预算" description="由系统管理员集中启用模型、设置调用额度和预算保护策略；普通成员只选择已开放的模型。" />

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 text-blue-900">
        <ShieldCheck className="mt-0.5 size-5 shrink-0 text-blue-600" />
        <div><p className="text-sm font-semibold">密钥始终保存在服务端</p><p className="mt-1 text-xs leading-5 text-blue-700">此页面不会显示或回传 API Key 明文。凭证由部署环境加密管理，普通用户仅能看到配置状态。</p></div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        {providers.map((provider) => {
          const usedPercent = Math.round((provider.usedToday / provider.dailyLimit) * 100);
          const testState = tests[provider.id];
          return (
            <Surface className="overflow-hidden" key={provider.id}>
              <div className="flex items-start justify-between gap-4 border-b p-5">
                <div className="flex min-w-0 items-center gap-3"><div className={`grid size-11 shrink-0 place-items-center rounded-2xl ${provider.id === "deepseek" ? "bg-sky-50 text-sky-700" : "bg-violet-50 text-violet-700"}`}><Bot className="size-5" /></div><div><div className="flex flex-wrap items-center gap-2"><h2 className="font-semibold text-slate-950">{provider.name}</h2><StatusPill tone="success"><CheckCircle2 className="mr-1 size-3" />凭证已配置</StatusPill></div><p className="mt-1 text-xs text-slate-500">官方 API · 生产监测数据源</p></div></div>
                <button aria-label={`${provider.enabled ? "停用" : "启用"}${provider.name}`} className={`relative h-7 w-12 shrink-0 rounded-full transition ${provider.enabled ? "bg-blue-600" : "bg-slate-200"}`} onClick={() => updateProvider(provider.id, { enabled: !provider.enabled })} type="button"><span className={`absolute top-1 size-5 rounded-full bg-white shadow-sm transition-all ${provider.enabled ? "left-6" : "left-1"}`} /></button>
              </div>
              <div className="space-y-5 p-5">
                <div className="grid gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-xs font-medium text-slate-600">默认模型</span><select className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100" onChange={(event) => updateProvider(provider.id, { defaultModel: event.target.value })} value={provider.defaultModel}>{modelOptions[provider.id].map((model) => <option key={model} value={model}>{model}</option>)}</select></label><label><span className="mb-2 block text-xs font-medium text-slate-600">每日调用上限</span><div className="relative"><input className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 pr-10 text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100" min={100} onChange={(event) => updateProvider(provider.id, { dailyLimit: Number(event.target.value) || 100 })} step={100} type="number" value={provider.dailyLimit} /><span className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-slate-400">次</span></div></label></div>
                <div><div className="flex items-end justify-between"><div><p className="text-xs font-medium text-slate-600">今日用量</p><p className="mt-1 text-xl font-semibold text-slate-950">{provider.usedToday}<span className="ml-1 text-xs font-normal text-slate-400">/ {provider.dailyLimit} 次</span></p></div><span className="text-xs font-semibold text-blue-600">{usedPercent}%</span></div><progress aria-label={`${provider.name} 今日调用用量`} className="mt-3 h-2 w-full overflow-hidden rounded-full accent-blue-600" max={100} value={Math.min(100, usedPercent)} /></div>
                <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-2 text-xs text-slate-500"><KeyRound className="size-4" />凭证由服务端安全托管</div><button className="inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60" disabled={testState === "testing"} onClick={() => testConnection(provider.id)} type="button">{testState === "success" ? <CheckCircle2 className="size-4 text-emerald-600" /> : <Play className="size-4" />}{testState === "testing" ? "测试中…" : testState === "success" ? "连接正常（Demo）" : "测试连接（Demo）"}</button></div>
              </div>
            </Surface>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <Surface className="p-5 sm:p-6">
          <div className="flex items-start gap-3"><div className="grid size-10 place-items-center rounded-2xl bg-amber-50 text-amber-700"><WalletCards className="size-5" /></div><div><h2 className="font-semibold text-slate-950">全局预算与熔断</h2><p className="mt-1 text-xs leading-5 text-slate-500">平台统一承担调用费用，达到阈值后自动停止新任务，保护月度预算。</p></div></div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2"><label><span className="mb-2 block text-xs font-medium text-slate-600">月度预算</span><div className="relative"><span className="absolute top-1/2 left-3 -translate-y-1/2 text-sm text-slate-400">¥</span><input className="h-10 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-7 text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100" min={100} onChange={(event) => setMonthlyBudget(Number(event.target.value) || 100)} step={100} type="number" value={monthlyBudget} /></div></label><label><span className="mb-2 block text-xs font-medium text-slate-600">熔断阈值</span><select className="h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-blue-500 focus:ring-3 focus:ring-blue-100" onChange={(event) => setThreshold(Number(event.target.value))} value={threshold}><option value={80}>预算的 80%</option><option value={90}>预算的 90%</option><option value={100}>预算的 100%</option></select></label></div>
          <div className="mt-5 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4"><div className="flex items-start gap-3"><Gauge className="mt-0.5 size-5 shrink-0 text-blue-600" /><div><p className="text-sm font-semibold text-slate-900">启用预算熔断</p><p className="mt-1 text-xs leading-5 text-slate-500">预计费用达到 ¥{Math.round(monthlyBudget * threshold / 100)} 时停止新调用。</p></div></div><button aria-label="切换预算熔断" className={`relative h-7 w-12 shrink-0 rounded-full transition ${breakerEnabled ? "bg-blue-600" : "bg-slate-200"}`} onClick={() => setBreakerEnabled((value) => !value)} type="button"><span className={`absolute top-1 size-5 rounded-full bg-white shadow-sm transition-all ${breakerEnabled ? "left-6" : "left-1"}`} /></button></div>
          <div className="mt-5"><div className="flex justify-between text-xs"><span className="text-slate-500">本月已使用 ¥{workspace.budgetUsedCny}</span><span className="font-semibold text-slate-700">{Math.round(workspace.budgetUsedCny / monthlyBudget * 100)}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[37%] rounded-full bg-amber-400" /></div></div>
        </Surface>

        <Surface className="p-5 sm:p-6">
          <div className="flex items-start gap-3"><div className="grid size-10 place-items-center rounded-2xl bg-violet-50 text-violet-700"><FlaskConical className="size-5" /></div><div><div className="flex items-center gap-2"><h2 className="font-semibold text-slate-950">网页端实验采样</h2><StatusPill tone="warning">实验性</StatusPill></div><p className="mt-1 text-xs leading-5 text-slate-500">用于抽样对照消费者网页端体验，不参与正式评分计算。</p></div></div>
          <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 p-4"><div><p className="text-sm font-semibold text-slate-900">允许实验采样</p><p className="mt-1 text-xs text-slate-500">默认关闭，仅管理员可开启。</p></div><button aria-label="切换网页端实验采样" className={`relative h-7 w-12 shrink-0 rounded-full transition ${webSampling ? "bg-violet-600" : "bg-slate-200"}`} onClick={() => setWebSampling((value) => !value)} type="button"><span className={`absolute top-1 size-5 rounded-full bg-white shadow-sm transition-all ${webSampling ? "left-6" : "left-1"}`} /></button></div>
          <div className="mt-4 space-y-3 text-xs text-slate-600"><div className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" /><span>正式指标仅使用官方 API 结果，可稳定复现与追溯。</span></div><div className="flex items-start gap-2"><TriangleAlert className="mt-0.5 size-4 shrink-0 text-amber-600" /><span>实验数据单独标记和存储，不与生产监测样本混算。</span></div><div className="flex items-start gap-2"><Activity className="mt-0.5 size-4 shrink-0 text-blue-600" /><span>所有采样任务记录时间、来源和执行状态。</span></div></div>
        </Surface>
      </div>
    </>
  );
}
