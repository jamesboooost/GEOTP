# AppShell Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/shared/app-shell.tsx`
- Interaction model: persistent navigation + mobile drawer

## DOM Structure
- 256px desktop sidebar, 64px sticky header, scrollable content.
- Brand context card, grouped navigation, model usage card.
- Mobile menu overlay and drawer.

## Computed Source Reference
- Case nav width: 256px; padding: 8px; body font: Inter/system; body background: rgb(249,250,251).
- Case menu rows: px-3, py-1.5, text-sm, rounded-lg.
- Target intentionally changes colors and visual treatment per Q23/Q29/Q30.

## States & Behaviors
- Route-based active item.
- Mobile drawer opens/closes and closes after navigation.
- Sidebar fixed on desktop; header sticky.

## Assets
- Source logo/avatar not copied. Original gradient mark and initials are used.

## Responsive Behavior
- Desktop 256px sidebar; tablet/mobile drawer; header actions progressively hide labels.

