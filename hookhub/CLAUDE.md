# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

HookHub is a static Next.js 15.4.6 (App Router) gallery for discovering community-built Claude Code hooks. The MVP has no backend — all hook data lives in a JSON file and the page is fully static.

## Essential Commands

```bash
npm run dev         # Start development server on http://localhost:3000
npm run build       # Create production build
npm run lint        # Run ESLint
```

## Architecture

### Data Flow
All hook data is in `src/data/hooks.json`. The `page.tsx` imports it directly, casts it to `Hook[]`, and splits on the `featured` boolean — featured hooks render first in a separate section, the rest follow. There is no API, database, or server action.

**To add or update a hook**: edit `src/data/hooks.json`. All fields are typed in `src/types/hook.ts`. Both `category` and `hookTypes` fields store the enum **key** strings, not the display values — use `"MONITORING"` (not `"Monitoring & Observability"`) and `"PRE_TOOL_USE"` (not `"PreToolUse"`).

> **Known gotcha**: `HookCard`'s `categoryStyles` lookup is keyed by enum *values* (`HookCategory.MONITORING` = `"Monitoring & Observability"`), while `hooks.json` stores enum *keys* (`"MONITORING"`). This means category badge colors silently fall back to the default slate style. To fix, either update `categoryStyles` keys to use enum key strings, or change `hooks.json` to use the full display values.

### Hero Component System
Multiple hero variants live in `src/components/heros/`. The currently active hero is `HeroTerminal` — to switch, change the import in `page.tsx`. All variants must conform to the specification in `specs/hero.spec.md` (content hierarchy, responsive behavior, color palette, animation classes). When creating a new variant, read that spec first.

### Design System
- **CSS custom properties** (not Tailwind config) define the color tokens in `src/app/globals.css`. Use `var(--accent)` (`#d97757`), `var(--background)`, `var(--foreground)`, `var(--border)`, `var(--slate-light)`, etc.
- **Dark mode** is OS-preference-only via `@media (prefers-color-scheme: dark)` — there is no manual toggle.
- **Fonts**: Poppins (`--font-poppins`) for headings/UI, Lora (`--font-lora`) for body text. Both loaded via `next/font/google` in `layout.tsx`.
- **Animations**: All custom animation keyframes and utility classes (`animate-float`, `animate-spin-slow`, `stagger-1` through `stagger-6`, etc.) are defined in `globals.css`. Do not use Tailwind's built-in `animate-*` variants for hero animations — use these custom classes.

### Component Conventions
- Styling uses Tailwind utility classes together with `var(--*)` CSS custom properties for theme tokens. Never use inline `style=` for colors — always reach for a CSS variable or Tailwind class.
- Use `const` arrow functions for components and handlers, not `function` declarations. Event handlers must be prefixed with `handle` (e.g. `handleClick`, `handleKeyDown`).
- Prefer early returns to reduce nesting.
- Interactive elements need accessibility attributes: `tabIndex={0}`, `aria-label`, `onKeyDown` alongside `onClick`.
- `HookCard` uses `HookCategory` enum values as keys to a `categoryStyles` lookup for color-coded badges.
- The search bar in the sticky header is currently UI-only (no filtering logic implemented).

## Key Files

- `src/data/hooks.json` — single source of truth for all hook entries
- `src/types/hook.ts` — `Hook` interface, `HookCategory` enum, `HookType` enum
- `src/app/globals.css` — CSS variables, dark mode overrides, all custom animation classes
- `src/app/layout.tsx` — font setup, global metadata
- `src/app/page.tsx` — home page: splits hooks by `featured`, composes hero + header + grid + footer
- `specs/hero.spec.md` — canonical design spec for hero component variants
- `memory/spec/CLAUDE.md` — full product spec (MVP scope, future phases, data model)
- `memory/frontend/CLAUD.MD` — front-end coding style guidelines

## Testing Strategy

- No test framework is set up.
- Use Playwright MCP for UI testing; save screenshots in `memory/screenshots/`.
