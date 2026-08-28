# SiteAudit Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/site-audit.tsx`
- Route: `/site-audit`
- Interaction model: URL form + simulated task progress + report tabs

## DOM Structure
- URL input and run button.
- Initial educational panel.
- Running progress state.
- Result header with score.
- Tabs: content, schema, authority, crawlability.
- Issue cards with severity, evidence and recommendation.
- Generated JSON-LD preview.

## Target Styles
- Hero includes subtle grid background.
- Score ring 112px; issue cards left severity border.
- Code preview dark background, monospace text.

## States & Behaviors
- Validate `http/https` URL.
- Run transitions idle → running → complete using local state.
- Issue filtering and copy-schema affordance work locally.

## Source Evidence
- `/content-visibility-detector.html`: URL input and “开始检测”.
- Case navigation includes Schema generator; detailed schema fields were not accessible and are marked inferred.

## Assets
- No copied assets.

