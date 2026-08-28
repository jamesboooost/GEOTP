# BrandManagement Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/brand-management.tsx`
- Route: `/brands`
- Interaction model: click + form wizard
- Source evidence: `/brand-add.html` exposes three steps: domain, analysis/prompts, initialization.

## DOM Structure
- Page header with primary “新建品牌” action.
- Brand summary cards/table.
- Client-side modal containing three-step form.
- Fields: brand name, domain, industry, description, aliases, monitoring status.

## Target Styles
- Card: white, 1px slate border, 16px radius, subtle shadow.
- Input: 40px height, 12px radius, visible blue focus ring.
- Wizard step: 32px circle; active blue, complete emerald, pending slate.

## States & Behaviors
- Empty, active, paused, modal open, form step 1–3, validation disabled.
- Creating a brand is Mock-only and adds a temporary client-side row.
- Mobile: cards replace dense table; modal becomes full-width sheet.

## Source Content
- “添加新品牌”“完成以下三个步骤，添加品牌并获取品牌分析”
- Brand name required; domain optional in case site. Our product additionally captures industry and description.

## Assets
- No source brand assets copied. Use Lucide icons and initials avatar.

