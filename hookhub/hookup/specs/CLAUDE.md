# HookUp - Product Specification

## Project Overview

**HookUp** is a community-driven static gallery for discovering, browsing, and finding open-source Claude Code hooks. It serves as a centralized directory where developers can find pre-built hooks to enhance their Claude Code workflows.

### Vision
To be the go-to place for Claude Code users to find hook implementations — a browsable, searchable gallery of community-built hooks, each backed by an open-source GitHub repository.

### Target Audience
- Claude Code users looking for ready-to-use hooks
- Developers wanting to share their hook implementations
- Teams seeking standardized Claude Code workflows
- Newcomers learning what Claude Code hooks can do

---

## MVP Scope

### In Scope
- **Display-only gallery** — browse and view existing hooks
- **Responsive grid layout** — 3-col desktop, 2-col tablet, 1-col mobile
- **Featured hooks section** — curated hooks shown first
- **Search bar** — UI present, filtering logic deferred post-MVP
- **GitHub link per hook** — every card links to its source repo
- **Category badges** — color-coded hook categorization

### Out of Scope (MVP)
- User authentication or accounts
- Hook submission forms
- Filtering / sorting logic
- Hook detail pages
- Live GitHub API stats (use cached data in JSON)
- Dark mode manual toggle (OS preference only)
- Comments, ratings, or discussions
- Direct install features

---

## Data Model

All hook data lives in `src/data/hooks.json`. No backend required.

```typescript
interface Hook {
  id: string;
  name: string;
  category: HookCategory;     // enum key, e.g. "MONITORING"
  description: string;        // max 200 chars
  githubUrl: string;
  author: string;
  stars?: number;             // cached, not live
  language: string;           // e.g. "Python", "TypeScript"
  hookTypes: HookType[];      // enum keys, e.g. ["PRE_TOOL_USE"]
  lastUpdated?: string;
  featured?: boolean;
}

enum HookCategory {
  MONITORING   = "Monitoring & Observability",
  SECURITY     = "Security & Validation",
  WORKFLOW     = "Workflow Automation",
  TESTING      = "Testing & Quality",
  INTEGRATION  = "External Integration",
  UTILITY      = "Utilities & Helpers",
  LEARNING     = "Learning & Examples",
  TEAM         = "Team Collaboration"
}

enum HookType {
  PRE_TOOL_USE        = "PreToolUse",
  POST_TOOL_USE       = "PostToolUse",
  USER_PROMPT_SUBMIT  = "UserPromptSubmit",
  NOTIFICATION        = "Notification",
  STOP                = "Stop",
  SUBAGENT_STOP       = "SubagentStop",
  SUBAGENT_START      = "SubagentStart",
  SUBAGENT_STREAM     = "SubagentStream"
}
```

> **Note**: `hooks.json` stores enum **key** strings (`"MONITORING"`, `"PRE_TOOL_USE"`), not the display values. Keep category badge style lookups consistent with this choice.

---

## Main Page Layout

```
┌─────────────────────────────────────────┐
│  Hero                                   │
│  Badge · H1 · Description · CTA · Stats │
├─────────────────────────────────────────┤
│  Sticky Header                          │
│  Logo  [Search bar]          GitHub ↗   │
├─────────────────────────────────────────┤
│  ★ Featured Hooks                       │
│  [Card] [Card] [Card]                   │
├─────────────────────────────────────────┤
│  All Hooks                              │
│  [Card] [Card] [Card]                   │
│  [Card] [Card] [Card]                   │
│  ...                                    │
├─────────────────────────────────────────┤
│  Footer                                 │
└─────────────────────────────────────────┘
```

### Hero
- Badge: "Open Source Claude Code Hooks"
- H1: "Discover & Use Claude Code Hooks"
- Description: one-sentence value prop
- Primary CTA: "Browse Hooks"
- Stats row: hook count · contributors · languages

### Hook Card
Each card shows:
- Hook name (prominent)
- Category badge (color-coded by enum key)
- Description (2-line clamp)
- Language dot + label
- HookType tags
- Author
- Star count
- "View on GitHub" link with hover arrow

---

## Tech Stack

```
Framework:  Next.js 16 (App Router)
Language:   TypeScript
Styling:    Tailwind CSS 4
Runtime:    React 19
```

---

## Design System

- **Colors**: CSS custom properties in `app/globals.css` — use `var(--accent)`, `var(--background)`, `var(--foreground)`, `var(--border)`, `var(--slate-light)`
- **Fonts**: Poppins (`--font-poppins`) for headings/UI · Lora (`--font-lora`) for body — load via `next/font/google` in `layout.tsx`
- **Dark mode**: OS-preference only via `@media (prefers-color-scheme: dark)` — no toggle
- **Animations**: Define custom keyframes in `globals.css` (fade-in, slide-up, float, stagger delays). Do not rely on Tailwind built-in `animate-*` for hero animations.
- **No inline styles** for colors — always use a CSS variable or Tailwind class

---

## Component Conventions

- `const` arrow functions for all components
- Event handlers prefixed with `handle` (e.g. `handleClick`, `handleKeyDown`)
- Prefer early returns to reduce nesting
- Interactive elements: `tabIndex={0}`, `aria-label`, `onKeyDown` alongside `onClick`

---

## Key Files

```
src/
├── data/
│   └── hooks.json          # Single source of truth for all hook entries
├── types/
│   └── hook.ts             # Hook interface, HookCategory enum, HookType enum
├── app/
│   ├── globals.css         # CSS variables, dark mode, animation keyframes
│   ├── layout.tsx          # Font setup, global metadata
│   └── page.tsx            # Home page: hero + header + grids + footer
└── components/
    ├── Hero.tsx            # Landing hero section
    ├── Header.tsx          # Sticky header with logo + search
    ├── HookCard.tsx        # Individual hook card
    └── Footer.tsx          # Site footer
```

---

## Implementation Phases

### Phase 1 — MVP (current)
- Static JSON data source
- Responsive grid with featured + all hooks sections
- Hero, header, hook cards, footer
- Search bar UI (no filtering)
- Deploy to Vercel

### Phase 2 — Search & Filter
- Live search filtering by name / description
- Category filter (multi-select)
- Sort options (stars, recent, alphabetical)

### Phase 3 — Community
- Hook submission form
- GitHub API live star counts
- Hook detail pages
- User accounts and ratings

---

## MVP Success Criteria

- [ ] At least 10 curated hooks displayed
- [ ] Grid is responsive (desktop / tablet / mobile)
- [ ] All GitHub links functional
- [ ] Page loads under 2 seconds
- [ ] Deployed and publicly accessible
