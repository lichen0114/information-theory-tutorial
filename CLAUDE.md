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
- `components/interactive/` — Reusable widgets (CoinFlipper, DistributionBuilder, SurpriseMeter, EntropyCalculator, VennDiagram, NoisyChannel, MessageEncoder, CodeTreeBuilder, DistributionComparer)
- `components/layout/` — ChapterNav, Section/InteractiveSection, Callout/KeyInsight/Quote, ScrollProgress, Heading, Paragraph
- `components/visualizations/` — AnimatedBar, FlowingBits, FormulaHighlight, ProbabilityArea, ProgressRing (includes Gauge)

### Chapter Pattern

Each chapter follows this structure:
- Exported as `export function ChapterNName()`
- Uses `<Section>` for content blocks and `<InteractiveSection>` for widget containers
- Embeds interactive components with props and `onChange` callbacks
- Uses `<Callout type="tip|info|warning|insight">` for callouts
- Uses `<FormulaReveal>` (collapsible math section) and `<FormulaHighlight formula="..." symbols={...}>` for interactive formulas

### FormulaHighlight Syntax

`FormulaHighlight` parses `{symbol}` tokens in the formula string. Each `{symbol}` becomes a hoverable element that shows a tooltip from the `symbols` map:
```tsx
<FormulaHighlight
  formula="H(X) = -Σ {P}(x) log₂ {P}(x)"
  symbols={{ P: "Probability of event x" }}
/>
```

### Utility Layer

- `utils/entropy.ts` — `surprise()`, `entropy()`, `crossEntropy()`, `klDivergence()`, `jointEntropy()`, `mutualInformation()`, `conditionalEntropy()`, `binarySymmetricChannelCapacity()`, `normalize()`, `formatBits()`
- `utils/huffman.ts` — `buildHuffmanTree()`, `getSymbolCodes()`, `encodeMessage()`, `codingEfficiency()`
- `utils/distributions.ts` — `uniform()`, `binary()`, `geometric()`, `skewed()`, `sample()`, `createJointDistribution()`, plus reference data (`weatherDistributions`, `englishLetterFrequencies`)

### Custom Hooks

- `useInteractiveValue(initial, options)` — bounded number with clamping/snapping; returns `set()`, `increment()`, `decrement()`, `reset()`, `percentage`
- `useDistribution(initialProbs)` — manages and auto-normalizes a probability distribution array
- `useHistory<T>(maxLength)` — tracks value history with frequency counts
- `useScrollProgress(ref)` / `useInView(ref, { threshold, once })` / `useScrollToChapter()` — scroll tracking and viewport detection

Interactive components are **controlled via props + onChange callbacks** — no shared state between components.

## Styling

**Tailwind CSS v4** via `@tailwindcss/postcss` (configured in `postcss.config.js` alongside `autoprefixer`). The CSS entry point (`src/index.css`) uses:
```css
@import "tailwindcss";
@config "../tailwind.config.js";
```

Two layers of design tokens:

1. **Tailwind config** (`tailwind.config.js`): color scales (50-900) for `primary` (dark navy `#1D3557`), `accent` (teal `#0F766E`), `highlight` (gold `#B0892E`), plus flat colors `ink`, `ink-muted`, `paper`, `surface`, `border`, `secondary`, `muted`. Fonts: Source Sans 3 (body), Source Serif 4 (headings), IBM Plex Mono (code).

2. **CSS custom properties** (`:root` in `index.css`): `--ink`, `--paper`, `--surface`, `--border`, `--primary`, `--accent`, `--highlight` — used by utility classes `.panel`, `.chip`, `.section-divider`, `.smallcaps`.

Colors are available as both Tailwind classes (`text-primary`, `bg-accent-200`) and CSS variables (`var(--accent)`).

## Animation Conventions

All animations use Framer Motion. Standard spring: `stiffness: 300, damping: 30`.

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

`Section` uses `useInView` hook with custom easing `[0.25, 0.1, 0.25, 1]`. `InteractiveSection` uses `whileInView` directly.

## SVG Coordinate System (ProgressRing.tsx)

The `Gauge` component and `describeArc()` use a shared `polarToCartesian()` helper that applies a **-90° offset** (so 0° = top/12 o'clock, not right/3 o'clock). When computing positions on the arc (tick marks, labels, endpoints), **always use `polarToCartesian()`** — never raw `Math.cos/Math.sin` — or positions will be ~90° off from the arc path.

The gauge arc spans -135° to +135° (270° total). The needle's `rotate` value maps directly to this range (no additional offset needed).

## Adding a New Chapter

1. Create `src/components/chapters/ChapterN-Name.tsx` with `export function ChapterNName()`
2. Import and render in `src/App.tsx` (add a `···` divider above it)
3. Add to the `chapters` array in `src/components/layout/ChapterNav.tsx`
