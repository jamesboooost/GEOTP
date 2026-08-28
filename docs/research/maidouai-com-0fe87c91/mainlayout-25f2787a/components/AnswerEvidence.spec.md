# AnswerEvidence Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/answer-evidence.tsx`
- Route: `/answers`
- Interaction model: filters + expandable evidence drawer

## DOM Structure
- Filters for query, provider, sentiment, mention state, date.
- Evidence table/cards showing prompt, provider/model, mention badges, citations and capture time.
- Expandable answer body with citation links and evidence provenance.

## Target Styles
- Dense evidence rows on desktop; stacked cards on mobile.
- Official API badge blue; experimental web badge amber.
- Positive emerald, neutral slate, negative rose.

## States & Behaviors
- Filter results locally.
- Clicking a row expands answer and citation details.
- “查看评分贡献” reveals which metric numerator/denominator the record affects.

## Source Evidence
- Case route `/answer-list.html` exists but free account shows a permission state.
- Product update log confirms platform/date/prompt filtering and answer export.

## Assets
- No copied assets.

