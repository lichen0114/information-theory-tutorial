/**
 * Core information theory calculations
 */

/**
 * Compute the surprise (self-information) of an event with probability p
 * In bits (log base 2)
 */
export function surprise(p: number): number {
  if (p <= 0) return Infinity;
  if (p >= 1) return 0;
  return -Math.log2(p);
}

/**
 * Compute Shannon entropy of a discrete probability distribution
 * H(X) = -Σ p(x) log₂ p(x)
 */
export function entropy(probs: number[]): number {
  return probs.reduce((sum, p) => {
    if (p <= 0) return sum;
    return sum - p * Math.log2(p);
  }, 0);
}

/**
 * Compute cross-entropy between true distribution P and model distribution Q
 * H(P,Q) = -Σ p(x) log₂ q(x)
 */
export function crossEntropy(p: number[], q: number[]): number {
  if (p.length !== q.length) {
    throw new Error('Distributions must have same length');
  }
  return p.reduce((sum, pi, i) => {
    if (pi <= 0) return sum;
    if (q[i] <= 0) return Infinity;
    return sum - pi * Math.log2(q[i]);
  }, 0);
}

/**
 * Compute KL Divergence (relative entropy) D_KL(P || Q)
 * Measures how much using Q instead of P costs in extra bits
 */
export function klDivergence(p: number[], q: number[]): number {
  return crossEntropy(p, q) - entropy(p);
}

/**
 * Compute joint entropy H(X,Y) from joint distribution
 * Joint distribution should be a 2D array where jointProbs[x][y] = P(X=x, Y=y)
 */
export function jointEntropy(jointProbs: number[][]): number {
  let sum = 0;
  for (const row of jointProbs) {
    for (const p of row) {
      if (p > 0) {
        sum -= p * Math.log2(p);
      }
    }
  }
  return sum;
}

/**
 * Compute marginal distribution P(X) from joint distribution P(X,Y)
 */
export function marginalX(jointProbs: number[][]): number[] {
  return jointProbs.map(row => row.reduce((a, b) => a + b, 0));
}

/**
 * Compute marginal distribution P(Y) from joint distribution P(X,Y)
 */
export function marginalY(jointProbs: number[][]): number[] {
  const yLen = jointProbs[0]?.length || 0;
  const result: number[] = new Array(yLen).fill(0);
  for (const row of jointProbs) {
    for (let j = 0; j < yLen; j++) {
      result[j] += row[j];
    }
  }
  return result;
}

/**
 * Compute conditional entropy H(Y|X) = H(X,Y) - H(X)
 */
export function conditionalEntropy(jointProbs: number[][]): number {
  return jointEntropy(jointProbs) - entropy(marginalX(jointProbs));
}

/**
 * Compute mutual information I(X;Y) = H(X) + H(Y) - H(X,Y)
 */
export function mutualInformation(jointProbs: number[][]): number {
  const hX = entropy(marginalX(jointProbs));
  const hY = entropy(marginalY(jointProbs));
  const hXY = jointEntropy(jointProbs);
  return hX + hY - hXY;
}

/**
 * Compute channel capacity for a binary symmetric channel
 * with crossover probability p (probability of bit flip)
 */
export function binarySymmetricChannelCapacity(p: number): number {
  if (p <= 0 || p >= 1) return 1;
  return 1 + p * Math.log2(p) + (1 - p) * Math.log2(1 - p);
}

/**
 * Normalize an array of values to sum to 1
 */
export function normalize(values: number[]): number[] {
  const sum = values.reduce((a, b) => a + b, 0);
  if (sum === 0) return values.map(() => 1 / values.length);
  return values.map(v => v / sum);
}

/**
 * Format bits to a readable string
 */
export function formatBits(bits: number, decimals: number = 2): string {
  if (!Number.isFinite(bits)) return '∞';
  return bits.toFixed(decimals);
}
