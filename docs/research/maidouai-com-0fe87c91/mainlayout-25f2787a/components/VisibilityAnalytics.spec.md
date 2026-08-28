# VisibilityAnalytics Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/visibility-analytics.tsx`
- Route: `/visibility`
- Interaction model: platform filter + expandable methodology

## DOM Structure
- Header with time range and export actions.
- Platform chips: all, DeepSeek, 豆包.
- Score hero with composite score, delta, sample size and formula entry.
- Five metric cards.
- SVG trend chart, sentiment distribution, themes and citation domains.
- Improvement recommendations.

## Target Styles
- Hero uses dark navy gradient and cyan/blue highlights.
- Metric grid responsive 5→2→1 columns.
- Chart uses inline SVG with exact viewBox; no chart dependency.

## States & Behaviors
- Platform chips update visible label and sample count.
- Formula panel expands to show weight, numerator, denominator and evidence link.
- Source modes `official_api` and `experimental_web` remain visually distinct.

## Source Evidence
- `/brand-overview.html`: score, score trend, mention rate, first-position exposure, official citation, sentiment, topic cloud, authority domains and recommendations.

## Assets
- No copied assets; SVG data visualization only.

