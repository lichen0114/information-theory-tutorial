# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start dev server at http://localhost:5173
npm run build    # TypeScript check + production build
npm run lint     # ESLint
npm run preview  # Preview production build
```

## Architecture Overview

This is an interactive information theory tutorial built as a single-page React application using the "explorable explanation" paradigm. The tutorial teaches information theory concepts through hands-on visualizations.

### Tech Stack
- React 19 + TypeScript
- Framer Motion for animations
- Tailwind CSS v4 (via `@tailwindcss/postcss`)
- Vite

### Component Organization

**Chapters** (`src/components/chapters/`): Each chapter is a self-contained article teaching one concept:
1. Surprise (self-information)
2. Entropy
3. Huffman Encoding
4. Cross-Entropy & KL Divergence
5. Joint Entropy
6. Mutual Information
7. Channel Capacity

**Interactive Components** (`src/components/interactive/`): Standalone interactive widgets used within chapters. Each is designed to be reusable and accepts configuration via props:
- `CoinFlipper` - Animated coin with adjustable bias
- `DistributionBuilder` - Drag bars to create probability distributions
- `VennDiagram` - Information relationships visualization
- `NoisyChannel` - Channel capacity simulator

**Layout Components** (`src/components/layout/`):
- `ChapterNav` - Sidebar navigation with glassmorphism effect
- `Section` / `InteractiveSection` - Content containers with hover glow effects
- `Callout` - Info/tip/warning/insight boxes with gradient styling
- `ScrollProgress` - Gradient progress bar at top of page

**Utility Functions** (`src/utils/`):
- `entropy.ts` - Core calculations: entropy, cross-entropy, KL divergence, mutual information, channel capacity
- `huffman.ts` - Huffman tree building and encoding
- `distributions.ts` - Common distributions and sampling utilities

**Custom Hooks** (`src/hooks/`):
- `useScrollProgress` - Track scroll position through document
- `useInView` - Detect when elements enter viewport (used for scroll animations)
- `useInteractiveValue` - State management for interactive components with history

### Design System

The design uses an indigo-based color palette with glassmorphism and gradient effects.

**Tailwind Config** (`tailwind.config.js` - note: in parent directory):
- `primary` - Full indigo scale (50-900) with default #6366f1
- `accent` - Full amber scale (50-900) with default #f59e0b
- `secondary` (#64748b), `surface` (#f8fafc), `muted` (#94a3b8)
- Custom gradients: `gradient-primary`, `gradient-accent`, `gradient-mesh`
- Custom shadows: `glow`, `elevated`, `elevated-lg`

**CSS Utilities** (`src/index.css`):
- `.text-gradient` - Indigo-violet-cyan gradient text
- `.glass`, `.glass-subtle`, `.glass-dark` - Glassmorphism effects
- `.hover-lift` - Subtle lift animation on hover
- `.glow-on-hover` - Blur glow effect behind element
- `.btn-gradient` - Gradient button styling

### Animation Conventions

All animations use Framer Motion with spring physics. Standard pattern:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
/>
```

For viewport-triggered animations:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
/>
```

### Adding a New Chapter

1. Create `src/components/chapters/ChapterN-Name.tsx`
2. Export from the file with `export function ChapterNName()`
3. Add import and render in `src/App.tsx`
4. Add to chapter list in `src/components/layout/ChapterNav.tsx`
