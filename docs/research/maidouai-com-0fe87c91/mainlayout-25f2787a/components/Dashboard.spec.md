# Dashboard Specification

## Overview
- Target: `src/app/(workspace)/page.tsx`
- Interaction model: click-driven workflow links

## DOM Structure
- Page header, four metric cards, GEO workflow list, monthly budget card.

## Target Styles
- Metric cards white, 16px radius, subtle shadow.
- Workflow rows min-height 72px with hover background and arrow translation.
- Budget card includes dark model-usage visualization.

## States & Behaviors
- Every workflow row links to its destination route.
- Metrics use fixed Mock data and visibly describe the Mock state.

## Source Evidence
- Case dashboard exposes both “品牌 AI 可见度监测流程” and “GEO 优化全流程”.
- Target consolidates these into one actionable closed loop.

## Responsive Behavior
- Metrics 4→2→1 columns; workflow and budget 2→1 columns.

