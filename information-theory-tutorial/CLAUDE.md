# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start dev server at http://localhost:5173
npm run build    # TypeScript check (tsc -b) + Vite production build
npm run lint     # ESLint
npm run preview  # Preview production build locally
```

No test framework is configured.

## Architecture

Single-page scroll app — React 19 + TypeScript + Vite + Framer Motion + Tailwind CSS v4 (via `@tailwindcss/postcss`).

No router. Chapters are DOM sections with IDs (`#chapter-1` through `#chapter-7`). `ChapterNav` sidebar tracks scroll position and highlights the active chapter.

### Key Directories

- `components/chapters/` — Self-contained chapter components (`Chapter1-Surprise.tsx` through `Chapter7-Channels.tsx`)
- `components/interactive/` — Reusable widgets (CoinFlipper, DistributionBuilder, SurpriseMeter, EntropyCalculator, etc.)
- `components/layout/` — ChapterNav, Section/InteractiveSection, Callout/KeyInsight/Quote, ScrollProgress, Heading, Paragraph
- `components/visualizations/` — AnimatedBar, FlowingBits, FormulaHighlight, ProbabilityArea, ProgressRing (includes Gauge)
- `utils/` — entropy.ts (info theory math), huffman.ts (Huffman encoding), distributions.ts (distributions + reference data)
- `hooks/` — useInteractiveValue, useDistribution, useHistory, useScrollProgress, useInView, useScrollToChapter

### Chapter Pattern

Each chapter exports `export function ChapterNName()`, uses `<Section>` for text blocks, `<InteractiveSection>` for widget containers, `<Callout type="tip|info|warning|insight">` for callouts, and embeds interactive components with props and `onChange` callbacks. `<FormulaHighlight formula="..." symbols={...}>` uses `{symbol}` syntax for hoverable math terms.

## Styling

**Tailwind CSS v4** — `index.css` uses `@import "tailwindcss"` with `@config "../tailwind.config.js"`. PostCSS configured in `postcss.config.js` with `@tailwindcss/postcss` + `autoprefixer`.

**Color palette:** `primary` (dark navy #1D3557), `accent` (teal #0F766E), `highlight` (gold #B0892E), plus `ink`, `ink-muted`, `paper`, `surface`, `border`, `secondary`, `muted`. Available as both Tailwind classes and CSS custom properties.

**Fonts:** Source Sans 3 (body), Source Serif 4 (headings), IBM Plex Mono (code).

**CSS utilities in `index.css`:** `.panel` (card with hover shadow), `.chip` (uppercase badge), `.section-divider`, `.smallcaps`.

## Animation Conventions

Framer Motion throughout. Standard spring: `stiffness: 300, damping: 30`.

`Section` uses `useInView` hook with custom easing `[0.25, 0.1, 0.25, 1]`. `InteractiveSection` uses `whileInView` directly.

## SVG Coordinate System (ProgressRing.tsx)

The `Gauge` component and `describeArc()` use `polarToCartesian()` which applies a **-90° offset** (0° = top). Always use `polarToCartesian()` for arc-related positions — never raw `Math.cos/Math.sin` — or coordinates will be ~90° misaligned. The gauge arc spans -135° to +135°; the needle `rotate` maps directly to this range.

## Adding a New Chapter

1. Create `src/components/chapters/ChapterN-Name.tsx` with `export function ChapterNName()`
2. Import and render in `src/App.tsx` (add `···` divider above it)
3. Add to `chapters` array in `src/components/layout/ChapterNav.tsx`
