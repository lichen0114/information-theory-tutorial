# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

All commands run from the `information-theory-tutorial/` directory:

```bash
cd information-theory-tutorial
npm run dev      # Start dev server at http://localhost:5173
npm run build    # TypeScript check (tsc -b) + Vite production build
npm run lint     # ESLint
npm run preview  # Preview production build locally
```

No test framework is configured.

## Architecture

**Single-page scroll app** — React 19 + TypeScript + Vite + Framer Motion + Tailwind CSS v4.

The app lives in `information-theory-tutorial/`. There is no router. Navigation is scroll-based: chapters are DOM elements with IDs (`#chapter-1` through `#chapter-7`). `ChapterNav` tracks scroll position to highlight the active chapter and smooth-scrolls on click.

### Component Hierarchy

`App.tsx` renders `ScrollProgress`, `ChapterNav`, a hero section, then all seven chapters sequentially with `···` dividers. Each chapter is self-contained.

**Four component directories:**
- `components/chapters/` — One file per chapter (`Chapter1-Surprise.tsx` through `Chapter7-Channels.tsx`)
- `components/interactive/` — Reusable widgets: `CoinFlipper`, `DistributionBuilder`, `DistributionComparer`, `EntropyCalculator`, `SurpriseMeter`, `VennDiagram`, `NoisyChannel`, `MessageEncoder`, `CodeTreeBuilder`
- `components/layout/` — `ChapterNav`, `Section`/`InteractiveSection`, `Callout`/`KeyInsight`/`Quote`, `ScrollProgress`, `Heading`, `Paragraph`
- `components/visualizations/` — `AnimatedBar`, `FlowingBits`, `FormulaHighlight`, `ProbabilityArea`, `ProgressRing`

### Chapter Pattern

Each chapter follows this structure:
- Exported as `export function ChapterNName()`
- Uses `<Section>` for content blocks and `<InteractiveSection>` for widget containers
- Embeds interactive components with props for configuration and `onChange` callbacks
- Uses `<Callout type="tip|info|warning|insight">` and `<FormulaReveal>` for math

### Utility Layer

- `utils/entropy.ts` — `surprise()`, `entropy()`, `crossEntropy()`, `klDivergence()`, `jointEntropy()`, `mutualInformation()`, `conditionalEntropy()`, `binarySymmetricChannelCapacity()`, `normalize()`, `formatBits()`
- `utils/huffman.ts` — `buildHuffmanTree()`, `getSymbolCodes()`, `encodeMessage()`, `codingEfficiency()`
- `utils/distributions.ts` — `uniform()`, `binary()`, `geometric()`, `skewed()`, `sample()`, `createJointDistribution()`, plus reference data (`weatherDistributions`, `englishLetterFrequencies`)

### Custom Hooks

- `useInteractiveValue(initial, options)` — bounded value with clamping/snapping; returns `set()`, `increment()`, `decrement()`, `reset()`, `percentage`
- `useDistribution(initialProbs)` — manages and auto-normalizes a probability distribution array
- `useHistory<T>(maxLength)` — tracks value history with frequency counts
- `useScrollProgress(ref)` / `useInView(ref, { threshold, once })` / `useScrollToChapter()` — scroll tracking and viewport detection

## Styling

**Tailwind CSS v4** via `@tailwindcss/postcss`. The CSS entry point (`src/index.css`) uses:
```css
@import "tailwindcss";
@config "../tailwind.config.js";
```

Two layers of design tokens:

1. **Tailwind config** (`tailwind.config.js` in `information-theory-tutorial/`): color scales for `primary` (dark navy, default `#1D3557`), `accent` (teal, default `#0F766E`), `highlight` (gold, default `#B0892E`), plus `ink`, `ink-muted`, `paper`, `surface`, `border`, `secondary`, `muted`. Fonts: Source Sans 3, Source Serif 4, IBM Plex Mono.

2. **CSS custom properties** (`:root` in `index.css`): `--ink`, `--paper`, `--surface`, `--border`, `--primary`, `--accent`, `--highlight` — used by utility classes `.panel`, `.chip`, `.section-divider`, `.smallcaps`.

Components use Tailwind utility classes inline. Custom colors are available as both Tailwind classes (`text-primary`, `bg-accent-200`, etc.) and CSS variables.

## Animation Conventions

All animations use Framer Motion:
```tsx
// Standard entry animation
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
/>

// Viewport-triggered (fires once)
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
/>
```

`Section` uses `useInView` hook with custom easing. `InteractiveSection` uses `whileInView` directly.

## Adding a New Chapter

1. Create `src/components/chapters/ChapterN-Name.tsx` with `export function ChapterNName()`
2. Import and render in `src/App.tsx` (add a `···` divider above it)
3. Add to the `chapters` array in `src/components/layout/ChapterNav.tsx`
