# CompetitorAnalysis Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/competitor-analysis.tsx`
- Route: `/competitors`
- Interaction model: view tabs + metric sorting

## DOM Structure
- Tabs: brand view, prompt view.
- Share-of-voice summary and competitor ranking.
- Comparison table for mention, citation, positive sentiment and share of voice.
- Gap cards listing prompts/topics where competitors lead.

## Target Styles
- Current brand is blue; competitors use cyan, violet and amber.
- Horizontal comparison bars, 8px radius, percentage label outside bar.

## States & Behaviors
- Switch between brand and prompt perspectives.
- Sort table by each metric.
- “生成优化任务” creates a local confirmation state only.

## Source Evidence
- Case navigation has competitor analysis group.
- Update log confirms brand and prompt views, prompt associations and independent monitor switches.

## Assets
- No copied assets.

