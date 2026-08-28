# ModelSettings Specification

## Overview
- Target: `src/components/sites/maidouai-com-0fe87c91/mainlayout-25f2787a/model-settings.tsx`
- Route: `/settings/models`
- Interaction model: admin configuration controls

## DOM Structure
- Security notice: keys remain server-side.
- Provider cards for DeepSeek and 豆包.
- Enabled switch, model selector, credential status, daily limit and usage.
- Global budget panel and circuit-breaker status.
- Experimental web sampling policy card.

## Target Styles
- Provider cards white with 16px radius.
- Credential configured status emerald; missing status rose.
- Warning/security notices amber/blue with icon.

## States & Behaviors
- Toggles and selectors update local state.
- No API key input is exposed to ordinary user view.
- Test-connection action is simulated and clearly labeled Demo.

## Source Evidence
- Model admin screen is an original requirement, not copied from the case product.

## Assets
- Text/provider initials only; no third-party logos.

