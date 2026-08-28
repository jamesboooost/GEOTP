import { Activity, ArrowRight, Bot, CircleCheckBig, Eye, FileSearch, Sparkles, Tags } from "lucide-react";
import Link from "next/link";

import { MetricCard, PageHeader, StatusPill, Surface } from "@/components/sites/maidouai-com-0fe87c91/shared/surface";
import { prompts, visibilitySnapshot, workspace } from "@/lib/mock-data";

const workflow = [
  { title: "品牌建档", detail: "完善品牌、官网与行业语境", href: "/brands", icon: CircleCheckBig, status: "已完成" },
  { title: "提示词资产", detail: `${prompts.length} 条提示词正在管理`, href: "/prompts", icon: Tags, status: "持续维护" },
  { title: "AI 自动监测", detail: "DeepSeek 与豆包运行正常", href: "/visibility", icon: Bot, status: "今日已运行" },
  { title: "证据与诊断", detail: "答案、引用和评分均可追溯", href: "/answers", icon: FileSearch, status: "2 条新证据" },
  { title: "内容优化", detail: "将差距转化为内容任务", href: "/content", icon: Sparkles, status: "2 个草稿" },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader eyebrow="Workspace overview" title="早上好，开始今天的 GEO 优化" description="把品牌在生成式搜索中的表现拆成可追溯的数据、证据与行动。当前演示数据来自固定 Mock，不会产生真实模型费用。" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="综合可见度" value={`${visibilitySnapshot.score}`} delta="较上周期 +3.2" icon={Eye} />
        <MetricCard label="活跃提示词" value={`${prompts.filter((item) => item.status === "active").length}`} delta="总计 42 条资产" icon={Tags} tone="cyan" />
        <MetricCard label="今日模型调用" value="828" delta="预算使用率 35%" icon={Bot} tone="violet" />
        <MetricCard label="待处理建议" value="7" delta="其中 2 项高优先级" icon={Activity} tone="amber" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.45fr_0.8fr]">
        <Surface className="overflow-hidden">
          <div className="flex items-center justify-between border-b px-5 py-4">
            <div>
              <h2 className="font-semibold">GEO 优化闭环</h2>
              <p className="mt-1 text-xs text-muted-foreground">每一步都有输入、证据与可验证结果</p>
            </div>
            <StatusPill tone="success">运行正常</StatusPill>
          </div>
          <div className="divide-y">
            {workflow.map((item, index) => {
              const Icon = item.icon;
              return (
                <Link className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-slate-50" href={item.href} key={item.title}>
                  <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600"><Icon className="size-4" /></div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2"><span className="text-xs font-semibold text-muted-foreground">0{index + 1}</span><h3 className="text-sm font-semibold">{item.title}</h3></div>
                    <p className="mt-1 truncate text-xs text-muted-foreground">{item.detail}</p>
                  </div>
                  <span className="hidden text-xs text-muted-foreground sm:block">{item.status}</span>
                  <ArrowRight className="size-4 text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-blue-600" />
                </Link>
              );
            })}
          </div>
        </Surface>

        <Surface className="p-5">
          <div className="flex items-center justify-between"><h2 className="font-semibold">调用预算</h2><span className="text-xs text-muted-foreground">本月</span></div>
          <div className="mt-6 flex items-end justify-between"><div><p className="text-3xl font-semibold">¥{workspace.budgetUsedCny}</p><p className="mt-1 text-xs text-muted-foreground">预算 ¥{workspace.monthlyBudgetCny}</p></div><span className="text-sm font-medium text-blue-600">36.6%</span></div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100"><div className="h-full w-[36.6%] rounded-full bg-gradient-to-r from-blue-600 to-cyan-400" /></div>
          <div className="mt-6 space-y-3 border-t pt-5 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">DeepSeek</span><span className="font-medium">436 次</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">豆包</span><span className="font-medium">392 次</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">预算熔断</span><StatusPill tone="success">已启用</StatusPill></div>
          </div>
        </Surface>
      </div>
    </>
  );
}
