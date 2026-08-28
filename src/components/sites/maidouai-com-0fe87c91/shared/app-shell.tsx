"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BarChart3,
  BookOpenCheck,
  Bot,
  BriefcaseBusiness,
  ChevronDown,
  CircleGauge,
  FileText,
  Globe2,
  Menu,
  MessageSquareText,
  PanelLeftClose,
  SearchCheck,
  Settings2,
  Sparkles,
  Tags,
  UsersRound,
  X,
} from "lucide-react";

import { cn } from "@/lib/utils";

const navGroups = [
  {
    label: "总览",
    items: [{ href: "/", label: "工作台", icon: CircleGauge }],
  },
  {
    label: "品牌监测",
    items: [
      { href: "/visibility", label: "AI 可见度", icon: BarChart3 },
      { href: "/answers", label: "答案证据", icon: MessageSquareText },
      { href: "/competitors", label: "竞品分析", icon: UsersRound },
    ],
  },
  {
    label: "监测资产",
    items: [
      { href: "/brands", label: "品牌管理", icon: BriefcaseBusiness },
      { href: "/prompts", label: "提示词库", icon: Tags },
    ],
  },
  {
    label: "优化闭环",
    items: [
      { href: "/content", label: "内容工作台", icon: Sparkles },
      { href: "/citations", label: "文章引用", icon: BookOpenCheck },
      { href: "/site-audit", label: "网页诊断", icon: SearchCheck },
    ],
  },
  {
    label: "系统",
    items: [{ href: "/settings/models", label: "模型配置", icon: Settings2 }],
  },
];

function BrandMark() {
  return (
    <div className="flex items-center gap-3">
      <div className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-400 text-white shadow-lg shadow-blue-500/20">
        <Globe2 className="size-5" />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-base font-semibold tracking-tight">知域 GEO</span>
          <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">BETA</span>
        </div>
        <p className="text-xs text-muted-foreground">生成式搜索工作台</p>
      </div>
    </div>
  );
}

function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col border-r border-sidebar-border bg-sidebar/95 backdrop-blur-xl">
      <div className="flex h-20 items-center border-b border-sidebar-border px-5">
        <BrandMark />
      </div>

      <div className="mx-3 mt-4 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">知域 GEO</p>
            <p className="truncate text-xs text-muted-foreground">zhiyu.example.com</p>
          </div>
          <ChevronDown className="size-4 shrink-0 text-muted-foreground" />
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500" />
          监测正常 · 2 个模型
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div className="mb-5" key={group.label}>
            <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-[0.16em] text-muted-foreground uppercase">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    className={cn(
                      "group flex h-10 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-blue-600 text-white shadow-sm shadow-blue-500/20"
                        : "text-slate-600 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                    )}
                    href={item.href}
                    key={item.href}
                    onClick={onNavigate}
                  >
                    <Icon className="size-[18px]" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-2xl bg-slate-950 p-4 text-white">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Bot className="size-4 text-cyan-300" />
            今日调用
          </div>
          <div className="mt-2 flex items-end justify-between">
            <span className="text-xl font-semibold">828</span>
            <span className="text-xs text-slate-400">/ 2,400</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[35%] rounded-full bg-gradient-to-r from-blue-400 to-cyan-300" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 lg:block">
        <Sidebar />
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="关闭导航遮罩"
            className="absolute inset-0 bg-slate-950/35 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
            type="button"
          />
          <aside className="relative h-full w-[min(88vw,320px)] shadow-2xl">
            <button
              aria-label="关闭菜单"
              className="absolute top-5 right-4 z-10 grid size-9 place-items-center rounded-xl bg-white text-slate-600 shadow-sm"
              onClick={() => setMobileOpen(false)}
              type="button"
            >
              <X className="size-4" />
            </button>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      ) : null}

      <div className="min-w-0 lg:col-start-2">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-background/88 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              aria-label="打开菜单"
              className="grid size-9 place-items-center rounded-xl border bg-card text-muted-foreground lg:hidden"
              onClick={() => setMobileOpen(true)}
              type="button"
            >
              <Menu className="size-4" />
            </button>
            <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
              <PanelLeftClose className="size-4" />
              <span>客户：示范企业</span>
              <span className="text-border">/</span>
              <span className="font-medium text-foreground">知域 GEO</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden rounded-xl border bg-card px-3 py-2 text-xs text-muted-foreground md:block">数据更新：今天 09:40</div>
            <button className="grid size-9 place-items-center rounded-xl border bg-card text-muted-foreground" type="button">
              <FileText className="size-4" />
            </button>
            <button className="flex h-9 items-center gap-2 rounded-xl border bg-card px-2.5 text-sm" type="button">
              <span className="grid size-6 place-items-center rounded-lg bg-slate-900 text-[10px] font-bold text-white">ZY</span>
              <span className="hidden sm:inline">管理员</span>
            </button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
