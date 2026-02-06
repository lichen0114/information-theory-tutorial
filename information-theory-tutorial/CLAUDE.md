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
- `components/interactive/` — Reusable widgets: CoinFlipper, DistributionBuilder, DistributionComparer, EntropyCalculator, SurpriseMeter, VennDiagram, NoisyChannel, MessageEncoder, CodeTreeBuilder
- `components/layout/` — ChapterNav, Section/InteractiveSection, Callout/KeyInsight/Quote, ScrollProgress, Heading, Paragraph
- `components/visualizations/` — AnimatedBar, FlowingBits, FormulaHighlight, ProbabilityArea, ProgressRing
- `utils/` — entropy.ts (info theory math), huffman.ts (Huffman encoding), distributions.ts (distributions + reference data)
- `hooks/` — useInteractiveValue, useDistribution, useHistory, useScrollProgress, useInView, useScrollToChapter

### Chapter Pattern

Each chapter exports `export function ChapterNName()`, uses `<Section>` for text blocks, `<InteractiveSection>` for widget containers, `<Callout type="tip|info|warning|insight">` for callouts, and embeds interactive components with props and `onChange` callbacks.

## Styling

**Tailwind CSS v4** — `index.css` uses `@import "tailwindcss"` with `@config "../tailwind.config.js"`.

**Color palette:** `primary` (dark navy #1D3557), `accent` (teal #0F766E), `highlight` (gold #B0892E), plus `ink`, `ink-muted`, `paper`, `surface`, `border`, `secondary`, `muted`. Available as both Tailwind classes and CSS custom properties.

**Fonts:** Source Sans 3 (body), Source Serif 4 (headings), IBM Plex Mono (code).

**CSS utilities in `index.css`:** `.panel` (card with hover shadow), `.chip` (uppercase badge), `.section-divider`, `.smallcaps`.

## Animation Conventions

Framer Motion throughout. Standard patterns:
```tsx
// Mount animation
<motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
  transition={{ type: 'spring', stiffness: 300, damping: 30 }} />

// Scroll-triggered (fires once)
<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }} />
```

## Adding a New Chapter

1. Create `src/components/chapters/ChapterN-Name.tsx` with `export function ChapterNName()`
2. Import and render in `src/App.tsx` (add `···` divider above it)
3. Add to `chapters` array in `src/components/layout/ChapterNav.tsx`
