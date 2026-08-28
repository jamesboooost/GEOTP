# ContentWorkspace Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/content-workspace.tsx`
- Route: `/content`
- Interaction model: four-step client wizard

## DOM Structure
- Steps: evidence/context, target prompts, article style, generated draft.
- Brand summary, evidence checklist, prompt selector.
- Style cards: general, professional, marketing, Q&A, case study, guide.
- Generated brief and article preview with copy/save actions.

## Target Styles
- Active step blue, complete emerald, inactive slate.
- Style cards use icon, title and description; selected card has blue ring.
- Preview uses readable 720px text column.

## States & Behaviors
- Next/back transitions between steps without navigation.
- Generate uses deterministic Mock content after a short progress state.
- Evidence IDs remain attached to the draft and visible in a provenance panel.

## Source Evidence
- `/article-create.html`: brand fields, target prompts, ten style options, prompt preview, copy and external AI links.
- Our implementation generates content in-app per confirmed product decision.

## Assets
- No source platform logos copied.

