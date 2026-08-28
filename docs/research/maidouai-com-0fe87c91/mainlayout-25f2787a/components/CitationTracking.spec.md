# CitationTracking Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/citation-tracking.tsx`
- Route: `/citations`
- Interaction model: filters + report rows

## DOM Structure
- KPI cards: tracked articles, cited articles, citations, citing prompts.
- Filters: article, provider, date.
- Article table: URL/title, status, platform coverage, citation count, last seen.
- Detail panel: cited by prompt, answer evidence and source URL.

## Target Styles
- URL/domain in monospace muted line; cited status emerald.
- Table min-width 900px with mobile horizontal scroll.

## States & Behaviors
- Filters work locally.
- Clicking article toggles detail panel.
- Export button is visibly Mock and downloads nothing.

## Source Evidence
- Case update log confirms DeepSeek、豆包、千问、元宝、文心 platform dimensions and cited-prompt details.

## Assets
- No copied assets.

