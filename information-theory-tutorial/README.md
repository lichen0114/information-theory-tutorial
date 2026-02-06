# Information Theory Tutorial

An interactive, visual exploration of Shannon's information theory — from surprise and entropy to channel capacity. No math background required.

## Overview

This single-page web app teaches the core ideas of information theory through hands-on visualizations and explorable widgets. Built as a scroll-based tutorial with 7 chapters, it covers:

- How we **measure** information (surprise and entropy)
- How we **compress** messages (optimal encoding)
- How we **compare** distributions (cross-entropy and KL divergence)
- How we **quantify** relationships between variables (joint entropy and mutual information)
- How we **communicate** through noisy channels (channel capacity)

Inspired by the [Explorable Explanations](https://explorabl.es/) movement.

## Tech Stack

- **React 19** with TypeScript
- **Vite** for development and builds
- **Framer Motion** for animations
- **Tailwind CSS v4** via `@tailwindcss/postcss`

## Getting Started

**Prerequisites:** Node.js (v18+)

```bash
# Install dependencies
npm install

# Start the dev server (http://localhost:5173)
npm run dev

# Type-check and build for production
npm run build

# Lint with ESLint
npm run lint

# Preview the production build
npm run preview
```

## Chapters

| # | Title | Core Concept | Interactive Widgets |
|---|-------|-------------|-------------------|
| 1 | The Surprise Game | What is information? | CoinFlipper, SurpriseMeter |
| 2 | How Much Uncertainty? | Measuring with entropy | DistributionBuilder, EntropyCalculator |
| 3 | Compressing Messages | Encoding information | CodeTreeBuilder, MessageEncoder |
| 4 | When You're Wrong | Cross-entropy & KL divergence | DistributionComparer |
| 5 | Two Things at Once | Joint entropy | VennDiagram |
| 6 | What Do You Learn? | Mutual information | VennDiagram |
| 7 | Noisy Telephone | Channel capacity | NoisyChannel |

## Project Structure

```
src/
├── components/
│   ├── chapters/        # One file per chapter (Chapter1-Surprise.tsx … Chapter7-Channels.tsx)
│   ├── interactive/     # Reusable widgets (CoinFlipper, DistributionBuilder, etc.)
│   ├── layout/          # ChapterNav, Section, Callout, ScrollProgress, etc.
│   └── visualizations/  # AnimatedBar, FormulaHighlight, ProgressRing, etc.
├── hooks/               # useInteractiveValue, useDistribution, useHistory, useInView, etc.
├── utils/               # entropy.ts, huffman.ts, distributions.ts
├── App.tsx              # Root — hero section + all chapters in sequence
└── index.css            # Tailwind entry point + design tokens
```

## Adding a New Chapter

1. Create `src/components/chapters/ChapterN-Name.tsx` exporting `function ChapterNName()`
2. Import and render it in `src/App.tsx` (add a `···` divider above it)
3. Add an entry to the `chapters` array in `src/components/layout/ChapterNav.tsx`
