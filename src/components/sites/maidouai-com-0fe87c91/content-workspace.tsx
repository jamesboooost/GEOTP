"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpenText,
  Check,
  CheckCircle2,
  Clipboard,
  FileText,
  Layers3,
  LoaderCircle,
  MessageSquareQuote,
  Save,
  Sparkles,
  Target,
} from "lucide-react";

import { PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { answers, brands, prompts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { ContentBrief } from "@/types/geo";

const steps = [
  { title: "证据与背景", icon: Layers3 },
  { title: "目标提示词", icon: Target },
  { title: "文章风格", icon: BookOpenText },
  { title: "生成草稿", icon: Sparkles },
] as const;

const styleOptions: Array<{ id: ContentBrief["style"]; title: string; description: string }> = [
  { id: "general", title: "通用文章", description: "清晰、平衡，适合知识型内容" },
  { id: "professional", title: "专业分析", description: "数据密度高，强调方法与证据" },
  { id: "marketing", title: "营销内容", description: "突出价值主张与转化路径" },
  { id: "qa", title: "问答解析", description: "围绕用户问题逐层作答" },
  { id: "case-study", title: "案例研究", description: "以背景、行动与结果展开" },
  { id: "guide", title: "实操指南", description: "步骤明确，适合建立权威引用" },
];

const evidenceChecklist = [
  { id: "evidence", label: "答案证据已关联", detail: `${answers.length} 条可追溯快照` },
  { id: "citations", label: "引用来源已核验", detail: `${answers.flatMap((item) => item.citations).length} 个来源 URL` },
  { id: "brand", label: "品牌语境已确认", detail: brands[0].industry },
] as const;

const draftBody = `生成式搜索正在改变用户发现品牌的方式。企业不再只需要关注网页排名，还需要理解品牌是否进入 AI 回答、以什么位置出现，以及答案引用了哪些来源。

一套可验证的 GEO 监测体系，应从真实用户问题出发。团队先建立提示词资产，再按固定周期调用已配置模型，保存回答全文、模型版本、抓取时间和引用链接。这样，每一个可见度分数都能回到原始证据，而不是停留在无法解释的单一数字。

在评估结果时，建议同时观察品牌提及率、优先位置曝光率、官网引用率、情感倾向和跨平台覆盖率。对于未被引用的关键问题，应比较现有高频来源的内容结构，补充清晰定义、独有数据、作者与组织信息，以及机器可读的结构化数据。

最后，把优化建议转化为具体内容任务，并在发布后重新运行相同提示词。只有当监测、诊断、创作与回测使用同一套证据链，GEO 才能成为持续改进的工作流。`;

export function ContentWorkspace() {
  const [step, setStep] = useState(0);
  const [selectedPromptIds, setSelectedPromptIds] = useState<string[]>([prompts[1].id, prompts[2].id]);
  const [selectedStyle, setSelectedStyle] = useState<ContentBrief["style"]>("guide");
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);

  const selectedPrompts = useMemo(
    () => prompts.filter((prompt) => selectedPromptIds.includes(prompt.id)),
    [selectedPromptIds],
  );

  function togglePrompt(promptId: string) {
    setSelectedPromptIds((current) =>
      current.includes(promptId) ? current.filter((id) => id !== promptId) : [...current, promptId],
    );
  }

  function generateDraft() {
    setGenerating(true);
    window.setTimeout(() => {
      setGenerating(false);
      setStep(3);
    }, 900);
  }

  async function copyDraft() {
    await navigator.clipboard.writeText(draftBody);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <>
      <PageHeader
        eyebrow="Content workflow"
        title="内容工作台"
        description="从真实答案证据中提炼内容机会，生成可回测、可追溯的 GEO 文章草稿。当前生成流程与结果均为固定 Mock。"
        actions={<StatusPill tone="info">Mock 生成器</StatusPill>}
      />

      <Surface className="mb-6 overflow-hidden p-3 sm:p-4">
        <ol className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;
            const complete = index < step;
            const active = index === step;
            return (
              <li key={item.title}>
                <button
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition-colors",
                    active && "border-blue-200 bg-blue-50 text-blue-700",
                    complete && "border-emerald-200 bg-emerald-50 text-emerald-700",
                    !active && !complete && "border-transparent bg-slate-50 text-slate-400",
                  )}
                  onClick={() => index <= step && setStep(index)}
                  type="button"
                >
                  <span className={cn("grid size-8 shrink-0 place-items-center rounded-lg bg-white shadow-sm", complete && "bg-emerald-600 text-white", active && "text-blue-600")}>
                    {complete ? <Check className="size-4" /> : <Icon className="size-4" />}
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold tracking-wide uppercase">步骤 {index + 1}</span>
                    <span className="mt-0.5 block text-sm font-semibold">{item.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </Surface>

      {step === 0 ? (
        <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <Surface className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-[0.14em] text-blue-600 uppercase">品牌上下文</p>
                <h2 className="mt-2 text-xl font-semibold">{brands[0].name}</h2>
              </div>
              <StatusPill tone="success">资料完整</StatusPill>
            </div>
            <p className="mt-5 text-sm leading-7 text-slate-600">{brands[0].description}</p>
            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs text-muted-foreground">官网域名</dt><dd className="mt-1 font-mono text-sm font-medium">{brands[0].domain}</dd></div>
              <div className="rounded-xl bg-slate-50 p-4"><dt className="text-xs text-muted-foreground">行业语境</dt><dd className="mt-1 text-sm font-medium">{brands[0].industry}</dd></div>
            </dl>
          </Surface>
          <Surface className="p-5 sm:p-6">
            <h2 className="font-semibold">生成前证据检查</h2>
            <p className="mt-1 text-xs text-muted-foreground">草稿中的结论将保留证据编号，便于后续复核。</p>
            <div className="mt-5 space-y-3">
              {evidenceChecklist.map((item) => (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/60 p-3" key={item.id}>
                  <CheckCircle2 className="size-5 shrink-0 text-emerald-600" />
                  <div><p className="text-sm font-medium text-slate-800">{item.label}</p><p className="text-xs text-slate-500">{item.detail}</p></div>
                </div>
              ))}
            </div>
          </Surface>
        </div>
      ) : null}

      {step === 1 ? (
        <Surface className="overflow-hidden">
          <div className="border-b px-5 py-4"><h2 className="font-semibold">选择目标提示词</h2><p className="mt-1 text-xs text-muted-foreground">至少选择一个希望通过新内容改善表现的问题。</p></div>
          <div className="divide-y">
            {prompts.map((prompt) => {
              const selected = selectedPromptIds.includes(prompt.id);
              return (
                <button className="flex w-full items-start gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-50" key={prompt.id} onClick={() => togglePrompt(prompt.id)} type="button">
                  <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-md border", selected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300 bg-white")}>{selected ? <Check className="size-3.5" /> : null}</span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-medium text-slate-800">{prompt.text}</span><span className="mt-2 flex flex-wrap gap-1.5">{prompt.tags.map((tag) => <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] text-slate-500" key={tag}>{tag}</span>)}</span></span>
                  <span className="hidden text-right sm:block"><span className="block text-sm font-semibold">{prompt.latestMentionRate}%</span><span className="text-[11px] text-muted-foreground">当前提及率</span></span>
                </button>
              );
            })}
          </div>
        </Surface>
      ) : null}

      {step === 2 ? (
        <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
          <Surface className="p-5 sm:p-6">
            <h2 className="font-semibold">选择文章风格</h2>
            <p className="mt-1 text-xs text-muted-foreground">风格会影响结构、语气和行动建议的呈现方式。</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {styleOptions.map((style) => (
                <button className={cn("rounded-2xl border bg-white p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-md", selectedStyle === style.id ? "border-blue-500 ring-2 ring-blue-100" : "border-slate-200")} key={style.id} onClick={() => setSelectedStyle(style.id)} type="button">
                  <div className="flex items-center justify-between"><FileText className={cn("size-5", selectedStyle === style.id ? "text-blue-600" : "text-slate-400")} />{selectedStyle === style.id ? <CheckCircle2 className="size-4 text-blue-600" /> : null}</div>
                  <p className="mt-4 text-sm font-semibold">{style.title}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{style.description}</p>
                </button>
              ))}
            </div>
          </Surface>
          <Surface className="p-5 sm:p-6">
            <p className="text-xs font-semibold tracking-[0.14em] text-blue-600 uppercase">生成简报</p>
            <h2 className="mt-2 text-lg font-semibold">企业 GEO 监测指标完整指南</h2>
            <div className="mt-5 space-y-4 text-sm">
              <div><p className="text-xs text-muted-foreground">目标提示词</p><p className="mt-1 font-medium">{selectedPrompts.length} 条</p></div>
              <div><p className="text-xs text-muted-foreground">文章风格</p><p className="mt-1 font-medium">{styleOptions.find((style) => style.id === selectedStyle)?.title}</p></div>
              <div><p className="text-xs text-muted-foreground">证据来源</p><div className="mt-2 flex flex-wrap gap-2">{answers.map((answer) => <span className="rounded-lg bg-slate-100 px-2 py-1 font-mono text-xs" key={answer.id}>{answer.id}</span>)}</div></div>
            </div>
            <button className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60" disabled={generating || selectedPromptIds.length === 0} onClick={generateDraft} type="button">
              {generating ? <><LoaderCircle className="size-4 animate-spin" />正在整理证据…</> : <><Sparkles className="size-4" />生成 Mock 草稿</>}
            </button>
          </Surface>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_280px]">
          <Surface className="p-5 sm:p-8">
            <article className="mx-auto max-w-[720px]">
              <div className="border-b pb-6">
                <div className="flex flex-wrap items-center gap-2"><StatusPill tone="success">草稿已生成</StatusPill><span className="text-xs text-muted-foreground">约 820 字 · Mock</span></div>
                <h2 className="mt-4 text-2xl font-semibold leading-tight text-slate-950 sm:text-3xl">企业 GEO 监测指标完整指南</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">如何用可追溯证据建立从监测、诊断到内容回测的生成式搜索优化体系。</p>
              </div>
              <div className="space-y-5 py-7 text-[15px] leading-8 text-slate-700">
                {draftBody.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="border-t pt-5"><p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Provenance</p><div className="mt-2 flex flex-wrap gap-2">{answers.map((answer) => <span className="rounded-lg bg-blue-50 px-2.5 py-1.5 font-mono text-xs text-blue-700" key={answer.id}>{answer.id} · {answer.runId}</span>)}</div></div>
            </article>
          </Surface>
          <div className="space-y-4">
            <Surface className="p-4"><h3 className="text-sm font-semibold">草稿操作</h3><div className="mt-4 space-y-2"><button className="flex h-10 w-full items-center justify-center gap-2 rounded-xl border bg-white text-sm font-medium hover:bg-slate-50" onClick={copyDraft} type="button"><Clipboard className="size-4" />{copied ? "已复制" : "复制全文"}</button><button className="flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-sm font-medium text-white hover:bg-blue-700" onClick={() => setSaved(true)} type="button"><Save className="size-4" />{saved ? "已保存草稿" : "保存草稿"}</button></div></Surface>
            <Surface className="p-4"><div className="flex items-center gap-2"><MessageSquareQuote className="size-4 text-blue-600" /><h3 className="text-sm font-semibold">目标问题</h3></div><div className="mt-3 space-y-2">{selectedPrompts.map((prompt) => <p className="rounded-xl bg-slate-50 p-3 text-xs leading-5 text-slate-600" key={prompt.id}>{prompt.text}</p>)}</div></Surface>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex items-center justify-between">
        <button className="inline-flex h-10 items-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40" disabled={step === 0 || generating} onClick={() => setStep((current) => Math.max(0, current - 1))} type="button"><ArrowLeft className="size-4" />上一步</button>
        {step < 2 ? <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40" disabled={step === 1 && selectedPromptIds.length === 0} onClick={() => setStep((current) => Math.min(3, current + 1))} type="button">下一步<ArrowRight className="size-4" /></button> : null}
      </div>
    </>
  );
}
