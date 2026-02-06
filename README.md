# Interactive Information Theory Tutorial

[**Live Demo**](https://information-theory-tutorial.vercel.app)

A visual, scroll-based web app that teaches Shannon's information theory through 7 progressive chapters with hands-on interactive widgets.

## Overview

This single-page application guides learners through the fundamentals of information theory — from the basic concept of "surprise" all the way to channel capacity — using animated visualizations, interactive controls, and intuitive analogies. No prerequisites beyond curiosity.

## Chapters

| # | Title | What You'll Learn |
|---|-------|-------------------|
| 1 | **The Surprise Game** | Information = surprise. Explore how the rarity of an event determines its information content. |
| 2 | **How Much Uncertainty?** | Entropy as the average surprise in a distribution. Visualize total uncertainty with weather examples. |
| 3 | **Compressing Messages** | Efficient binary encoding, variable-length codes, Morse code, and Huffman coding. |
| 4 | **When You're Wrong** | Cross-entropy and KL divergence — the cost of using incorrect probability assumptions. |
| 5 | **Two Things at Once** | Joint entropy for multiple random variables, visualized with Venn diagrams. |
| 6 | **What Do You Learn?** | Mutual information — measuring shared information between two variables. |
| 7 | **Noisy Telephone** | Channel capacity and Shannon's foundational 1948 result on reliable communication over noisy channels. |

## Tech Stack

- **React 19** + **TypeScript**
- **Vite** — dev server & bundler
- **Framer Motion** — animations & scroll-triggered transitions
- **Tailwind CSS v4** — utility-first styling via `@tailwindcss/postcss`

## Getting Started

```bash
git clone <repo-url>
cd informatoin_theory/information-theory-tutorial
npm install
npm run dev
```

The dev server starts at [http://localhost:5173](http://localhost:5173).

## Build Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | TypeScript check + Vite production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Project Structure

```
information-theory-tutorial/src/
├── App.tsx                      # Root component — renders all chapters sequentially
├── components/
│   ├── chapters/                # One file per chapter (Chapter1 – Chapter7)
│   ├── interactive/             # Hands-on widgets (CoinFlipper, EntropyCalculator,
│   │                            #   DistributionBuilder, VennDiagram, NoisyChannel, …)
│   ├── layout/                  # ChapterNav, Section, Callout, ScrollProgress, …
│   └── visualizations/          # AnimatedBar, FormulaHighlight, ProgressRing, …
├── hooks/                       # useInteractiveValue, useDistribution, useHistory,
│                                #   useScrollProgress, useInView, useScrollToChapter
└── utils/
    ├── entropy.ts               # surprise, entropy, crossEntropy, klDivergence, …
    ├── huffman.ts               # buildHuffmanTree, getSymbolCodes, codingEfficiency
    └── distributions.ts         # uniform, binary, geometric, skewed, sample, …
```
