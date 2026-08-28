# PromptLibrary Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/prompt-library.tsx`
- Route: `/prompts`
- Interaction model: search, filter, tabs, selection, toggles

## DOM Structure
- Header actions: import, AI expand, add prompt.
- KPI strip: total, active, paused, average mention rate.
- Tabs: prompt list, recommendation, tag management.
- Toolbar: keyword search, tag/status filters, batch actions.
- Table: checkbox, prompt, tags, provider coverage, mention rate, status, updated time, actions.

## Target Styles
- Toolbar controls 38–40px high; chips 28px; table rows min-height 64px.
- Active row/toggle uses blue; paused uses slate; recommendation heat uses amber.

## States & Behaviors
- Search and filters work on local Mock data.
- Select-all and individual selection update batch count.
- Monitor switch updates local state; AI expand generates three recommended examples.
- Mobile: toolbar stacks and table scrolls horizontally.

## Source Evidence
- `/prompt-list.html`: search, quota, add, analyze new prompts, select all, tags, related brand, monitor status, created time.
- `/prompt-recommend.html`: keyword search, AI expansion, quota and upgrade state.

## Assets
- No copied assets.

