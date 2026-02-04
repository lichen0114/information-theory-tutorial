/**
 * Common probability distributions and helpers
 */

/**
 * Create a uniform distribution
 */
export function uniform(n: number): number[] {
  return new Array(n).fill(1 / n);
}

/**
 * Create a binary distribution (e.g., coin flip)
 */
export function binary(p: number): number[] {
  return [p, 1 - p];
}

/**
 * Create a geometric-like distribution (powers of 1/2)
 */
export function geometric(n: number): number[] {
  const probs: number[] = [];
  let remaining = 1;

  for (let i = 0; i < n - 1; i++) {
    probs.push(remaining / 2);
    remaining /= 2;
  }
  probs.push(remaining);

  return probs;
}

/**
 * Create a skewed distribution
 */
export function skewed(n: number, skew: number = 2): number[] {
  const weights = new Array(n).fill(0).map((_, i) => Math.pow(n - i, skew));
  const sum = weights.reduce((a, b) => a + b, 0);
  return weights.map(w => w / sum);
}

/**
 * Weather distribution examples for different cities
 */
export const weatherDistributions = {
  'San Diego': { sunny: 0.85, cloudy: 0.10, rainy: 0.05 },
  'Seattle': { sunny: 0.35, cloudy: 0.40, rainy: 0.25 },
  'London': { sunny: 0.25, cloudy: 0.50, rainy: 0.25 },
  'Miami': { sunny: 0.70, cloudy: 0.20, rainy: 0.10 },
  'Random City': { sunny: 0.33, cloudy: 0.34, rainy: 0.33 },
};

/**
 * English letter frequencies (approximate)
 */
export const englishLetterFrequencies: Record<string, number> = {
  E: 0.127, T: 0.091, A: 0.082, O: 0.075, I: 0.070,
  N: 0.067, S: 0.063, H: 0.061, R: 0.060, D: 0.043,
  L: 0.040, C: 0.028, U: 0.028, M: 0.024, W: 0.024,
  F: 0.022, G: 0.020, Y: 0.020, P: 0.019, B: 0.015,
  V: 0.010, K: 0.008, J: 0.002, X: 0.002, Q: 0.001,
  Z: 0.001,
};

/**
 * Get top N letters by frequency
 */
export function getTopLetters(n: number = 8): { symbol: string; probability: number }[] {
  return Object.entries(englishLetterFrequencies)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([symbol, prob]) => {
      // Renormalize
      const total = Object.entries(englishLetterFrequencies)
        .sort((a, b) => b[1] - a[1])
        .slice(0, n)
        .reduce((sum, [, p]) => sum + p, 0);
      return { symbol, probability: prob / total };
    });
}

/**
 * Create a joint distribution from marginals with specified correlation
 * Returns 2x2 joint distribution for binary X, Y
 */
export function createJointDistribution(
  pX: number,
  pY: number,
  correlation: number
): number[][] {
  // Bounds for valid joint distribution
  const minP11 = Math.max(0, pX + pY - 1);
  const maxP11 = Math.min(pX, pY);

  // Map correlation [-1, 1] to valid P(X=1, Y=1) range
  const p11 = minP11 + (correlation + 1) / 2 * (maxP11 - minP11);

  const p10 = pX - p11;
  const p01 = pY - p11;
  const p00 = 1 - p11 - p10 - p01;

  return [
    [p00, p01],
    [p10, p11],
  ];
}

/**
 * Disease test example distributions
 */
export interface TestScenario {
  name: string;
  prevalence: number;      // P(Disease)
  sensitivity: number;     // P(Positive | Disease) - true positive rate
  specificity: number;     // P(Negative | No Disease) - true negative rate
}

export const testScenarios: TestScenario[] = [
  { name: 'Common Cold Test', prevalence: 0.10, sensitivity: 0.90, specificity: 0.95 },
  { name: 'Rare Disease Test', prevalence: 0.001, sensitivity: 0.99, specificity: 0.95 },
  { name: 'Cancer Screening', prevalence: 0.01, sensitivity: 0.85, specificity: 0.90 },
  { name: 'Perfect Test', prevalence: 0.05, sensitivity: 1.0, specificity: 1.0 },
];

/**
 * Calculate posterior probability given test result
 * P(Disease | Positive) using Bayes' theorem
 */
export function posteriorProbability(
  scenario: TestScenario,
  testPositive: boolean
): number {
  const { prevalence, sensitivity, specificity } = scenario;

  if (testPositive) {
    // P(D|+) = P(+|D)P(D) / P(+)
    const pPositive = sensitivity * prevalence + (1 - specificity) * (1 - prevalence);
    return (sensitivity * prevalence) / pPositive;
  } else {
    // P(D|-) = P(-|D)P(D) / P(-)
    const pNegative = (1 - sensitivity) * prevalence + specificity * (1 - prevalence);
    return ((1 - sensitivity) * prevalence) / pNegative;
  }
}

/**
 * Sample from a discrete distribution
 */
export function sample(probs: number[]): number {
  const r = Math.random();
  let cumulative = 0;
  for (let i = 0; i < probs.length; i++) {
    cumulative += probs[i];
    if (r < cumulative) return i;
  }
  return probs.length - 1;
}

/**
 * Generate random samples from a distribution
 */
export function generateSamples(probs: number[], n: number): number[] {
  return new Array(n).fill(0).map(() => sample(probs));
}

/**
 * Calculate empirical distribution from samples
 */
export function empiricalDistribution(samples: number[], numCategories: number): number[] {
  const counts = new Array(numCategories).fill(0);
  for (const s of samples) {
    counts[s]++;
  }
  return counts.map(c => c / samples.length);
}
