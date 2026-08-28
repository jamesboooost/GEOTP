"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Braces,
  Check,
  CheckCircle2,
  Clipboard,
  FileSearch,
  Gauge,
  Globe2,
  Info,
  LoaderCircle,
  SearchCheck,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import { PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { cn } from "@/lib/utils";
import type { AuditIssue } from "@/types/geo";

type AuditState = "idle" | "running" | "complete";
type AuditCategory = AuditIssue["category"];
type SeverityFilter = AuditIssue["severity"] | "all";

const categories: Array<{ id: AuditCategory; label: string; icon: typeof FileSearch }> = [
  { id: "content", label: "内容质量", icon: FileSearch },
  { id: "schema", label: "结构化数据", icon: Braces },
  { id: "authority", label: "权威信号", icon: ShieldCheck },
  { id: "crawlability", label: "可抓取性", icon: Globe2 },
];

const issues: AuditIssue[] = [
  { id: "issue-1", severity: "high", category: "content", title: "核心定义缺少可直接引用的答案块", detail: "页面介绍了产品能力，但没有用简洁段落回答“什么是 GEO 监测”及适用场景。", recommendation: "在首屏后增加 60–90 字定义，并使用问题型标题与独立段落组织内容。" },
  { id: "issue-2", severity: "medium", category: "content", title: "关键结论未标注来源或更新时间", detail: "两个统计结论没有对应研究链接、样本范围和发布日期。", recommendation: "为数据结论补充来源 URL、样本量、统计周期和最后更新时间。" },
  { id: "issue-3", severity: "medium", category: "schema", title: "缺少 SoftwareApplication 结构化数据", detail: "检测到 Organization，但未发现与软件产品功能和使用场景对应的 Schema。", recommendation: "补充 SoftwareApplication，并仅填写页面中可验证的产品名称、类别和功能说明。" },
  { id: "issue-4", severity: "low", category: "schema", title: "FAQ 内容与 Schema 未建立映射", detail: "页面存在常见问题区域，当前未检测到 FAQPage JSON-LD。", recommendation: "确认问答内容保持可见且一致后，再生成 FAQPage 标记。" },
  { id: "issue-5", severity: "high", category: "authority", title: "作者和组织责任主体不清晰", detail: "文章页缺少作者简介、专业背景与编辑审核信息。", recommendation: "添加作者档案、审核人、组织归属及明确的内容更新记录。" },
  { id: "issue-6", severity: "medium", category: "crawlability", title: "正文依赖客户端渲染", detail: "首个 HTML 响应中的主要正文不完整，可能降低部分抓取器的内容发现能力。", recommendation: "将稳定正文改为服务端渲染，并验证无 JavaScript 条件下仍可读取关键内容。" },
];

const schemaPreview = `{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "知域 GEO",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web",
  "description": "生成式搜索品牌监测与内容优化工作台",
  "url": "https://zhiyu.example.com",
  "provider": {
    "@type": "Organization",
    "name": "知域科技"
  }
}`;

const severityMeta: Record<AuditIssue["severity"], { label: string; className: string; pill: "warning" | "neutral" }> = {
  high: { label: "高优先级", className: "border-l-red-500", pill: "warning" },
  medium: { label: "中优先级", className: "border-l-amber-400", pill: "warning" },
  low: { label: "低优先级", className: "border-l-blue-400", pill: "neutral" },
};

export function SiteAudit() {
  const [url, setUrl] = useState("https://zhiyu.example.com");
  const [urlError, setUrlError] = useState("");
  const [auditState, setAuditState] = useState<AuditState>("idle");
  const [progress, setProgress] = useState(0);
  const [activeCategory, setActiveCategory] = useState<AuditCategory>("content");
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");
  const [schemaCopied, setSchemaCopied] = useState(false);

  useEffect(() => {
    if (auditState !== "running") return;
    const interval = window.setInterval(() => setProgress((value) => Math.min(value + 13, 92)), 280);
    const complete = window.setTimeout(() => {
      setProgress(100);
      setAuditState("complete");
    }, 2200);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(complete);
    };
  }, [auditState]);

  const visibleIssues = useMemo(
    () => issues.filter((issue) => issue.category === activeCategory && (severityFilter === "all" || issue.severity === severityFilter)),
    [activeCategory, severityFilter],
  );

  function runAudit() {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") throw new Error("unsupported protocol");
      setUrlError("");
      setProgress(6);
      setAuditState("running");
    } catch {
      setUrlError("请输入以 http:// 或 https:// 开头的有效网址");
    }
  }

  async function copySchema() {
    await navigator.clipboard.writeText(schemaPreview);
    setSchemaCopied(true);
    window.setTimeout(() => setSchemaCopied(false), 1600);
  }

  return (
    <>
      <PageHeader eyebrow="Site diagnostics" title="网页 GEO 诊断" description="检查页面内容、结构化数据、权威信号与可抓取性，并把问题转化为可执行的优化建议。检测结果为模拟数据。" />

      <Surface className="geo-grid relative overflow-hidden p-5 sm:p-8">
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/90 to-blue-50/75" />
        <div className="relative max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/90 px-3 py-1.5 text-xs font-medium text-blue-700"><Sparkles className="size-3.5" />AI 可见性基础检查</div>
          <h2 className="mt-4 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">输入需要诊断的公开网页</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">系统将模拟抓取页面，并检查生成式搜索引擎理解、引用和验证内容时所需的关键信号。</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="audit-url">网页 URL</label>
            <div className="flex h-12 min-w-0 flex-1 items-center gap-3 rounded-xl border bg-white px-4 shadow-sm focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100"><Globe2 className="size-4 shrink-0 text-slate-400" /><input className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" id="audit-url" onChange={(event) => setUrl(event.target.value)} placeholder="https://example.com/page" type="url" value={url} /></div>
            <button className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 disabled:cursor-wait disabled:opacity-70" disabled={auditState === "running"} onClick={runAudit} type="button">{auditState === "running" ? <><LoaderCircle className="size-4 animate-spin" />检测中</> : <><SearchCheck className="size-4" />开始检测</>}</button>
          </div>
          {urlError ? <p className="mt-2 text-xs font-medium text-red-600">{urlError}</p> : null}
          {auditState === "running" ? <div className="mt-5"><div className="flex justify-between text-xs text-slate-500"><span>正在检查页面信号与 Schema…</span><span>{progress}%</span></div><div className="mt-2 h-2 overflow-hidden rounded-full bg-blue-100"><div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-[width] duration-300" style={{ width: `${progress}%` }} /></div></div> : null}
        </div>
      </Surface>

      {auditState === "idle" ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => { const Icon = category.icon; return <Surface className="p-5" key={category.id}><div className="grid size-10 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon className="size-5" /></div><h3 className="mt-4 text-sm font-semibold">{category.label}</h3><p className="mt-2 text-xs leading-5 text-muted-foreground">{category.id === "content" ? "定义、答案块、主题完整度与引用友好性。" : category.id === "schema" ? "JSON-LD 类型、字段一致性与可验证程度。" : category.id === "authority" ? "作者、组织、来源与内容维护记录。" : "服务端正文、robots、状态码与页面可访问性。"}</p></Surface>; })}
        </div>
      ) : null}

      {auditState === "running" ? (
        <Surface className="mt-6 grid min-h-64 place-items-center p-8 text-center"><div><div className="mx-auto grid size-14 place-items-center rounded-2xl bg-blue-50 text-blue-600"><LoaderCircle className="size-6 animate-spin" /></div><h2 className="mt-4 font-semibold">正在生成模拟诊断报告</h2><p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">依次检查正文语义、结构化数据、主体权威信号与抓取可用性。</p></div></Surface>
      ) : null}

      {auditState === "complete" ? (
        <div className="mt-6 space-y-6">
          <div className="grid gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">
            <Surface className="grid place-items-center p-6 text-center">
              <div className="grid size-28 place-items-center rounded-full" style={{ background: "conic-gradient(#2563eb 0 72%, #e2e8f0 72% 100%)" }}><div className="grid size-[92px] place-items-center rounded-full bg-white"><div><p className="text-3xl font-semibold tracking-tight text-slate-950">72</p><p className="text-[11px] text-slate-500">综合得分</p></div></div></div>
              <StatusPill tone="warning">6 项待优化</StatusPill>
              <p className="text-xs leading-5 text-muted-foreground">页面基础良好，内容证据和权威信号仍有明显提升空间。</p>
            </Surface>
            <Surface className="overflow-hidden">
              <div className="flex flex-wrap items-center gap-2 border-b p-3">
                {categories.map((category) => { const Icon = category.icon; const count = issues.filter((issue) => issue.category === category.id).length; return <button className={cn("inline-flex h-10 items-center gap-2 rounded-xl px-3 text-sm font-medium transition-colors", activeCategory === category.id ? "bg-blue-600 text-white" : "text-slate-500 hover:bg-slate-100")} key={category.id} onClick={() => setActiveCategory(category.id)} type="button"><Icon className="size-4" />{category.label}<span className={cn("rounded-md px-1.5 py-0.5 text-[10px]", activeCategory === category.id ? "bg-white/15" : "bg-slate-100")}>{count}</span></button>; })}
              </div>
              <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"><div><h2 className="font-semibold">{categories.find((item) => item.id === activeCategory)?.label}问题</h2><p className="mt-1 text-xs text-muted-foreground">每项均包含检测证据和建议的修复动作。</p></div><select className="h-9 rounded-xl border bg-white px-3 text-xs outline-none" onChange={(event) => setSeverityFilter(event.target.value as SeverityFilter)} value={severityFilter}><option value="all">全部优先级</option><option value="high">高优先级</option><option value="medium">中优先级</option><option value="low">低优先级</option></select></div>
            </Surface>
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_420px]">
            <div className="space-y-3">
              {visibleIssues.map((issue) => { const meta = severityMeta[issue.severity]; return <Surface className={cn("border-l-4 p-5", meta.className)} key={issue.id}><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start"><div className="flex items-start gap-3"><AlertTriangle className={cn("mt-0.5 size-5 shrink-0", issue.severity === "high" ? "text-red-500" : issue.severity === "medium" ? "text-amber-500" : "text-blue-500")} /><div><h3 className="text-sm font-semibold text-slate-900">{issue.title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{issue.detail}</p></div></div><StatusPill tone={meta.pill}>{meta.label}</StatusPill></div><div className="mt-4 rounded-xl bg-slate-50 p-4"><p className="flex items-center gap-2 text-xs font-semibold text-slate-700"><CheckCircle2 className="size-4 text-emerald-600" />优化建议</p><p className="mt-1.5 text-xs leading-5 text-slate-600">{issue.recommendation}</p></div></Surface>; })}
              {visibleIssues.length === 0 ? <Surface className="grid min-h-40 place-items-center p-6 text-center"><div><CheckCircle2 className="mx-auto size-7 text-emerald-500" /><p className="mt-3 text-sm font-medium">当前筛选条件下没有问题</p></div></Surface> : null}
            </div>

            <Surface className="h-fit overflow-hidden bg-slate-950 text-slate-200">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3"><div className="flex items-center gap-2"><Braces className="size-4 text-cyan-300" /><span className="text-sm font-semibold">推荐 JSON-LD</span></div><button className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-white/15" onClick={copySchema} type="button">{schemaCopied ? <Check className="size-3.5" /> : <Clipboard className="size-3.5" />}{schemaCopied ? "已复制" : "复制"}</button></div>
              <div className="border-b border-white/10 bg-amber-400/10 px-4 py-3 text-xs leading-5 text-amber-200"><span className="font-semibold">推断建议：</span>案例页面未提供完整 Schema 规则；以下结构依据页面可见字段生成，发布前需人工验证。</div>
              <pre className="max-h-[560px] overflow-auto p-5 font-mono text-xs leading-6 text-cyan-50"><code>{schemaPreview}</code></pre>
            </Surface>
          </div>

          <Surface className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"><div className="flex items-start gap-3"><div className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Info className="size-4" /></div><div><h2 className="text-sm font-semibold">关于本次结果</h2><p className="mt-1 text-xs leading-5 text-muted-foreground">当前为前端模拟检测，不会向目标站点发起抓取。正式实现需要后端抓取器、HTML 解析器和 Schema 校验器。</p></div></div><button className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border bg-white px-4 text-sm font-medium hover:bg-slate-50" onClick={runAudit} type="button"><Gauge className="size-4" />重新检测</button></Surface>
        </div>
      ) : null}
    </>
  );
}
