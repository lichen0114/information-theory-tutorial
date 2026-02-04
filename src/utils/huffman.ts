/**
 * Huffman coding implementation
 */

export interface HuffmanNode {
  symbol?: string;
  probability: number;
  code?: string;
  left?: HuffmanNode;
  right?: HuffmanNode;
  id: string;
}

export interface SymbolCode {
  symbol: string;
  probability: number;
  code: string;
  codeLength: number;
}

/**
 * Build a Huffman tree from symbol probabilities
 */
export function buildHuffmanTree(
  symbols: { symbol: string; probability: number }[]
): HuffmanNode | null {
  if (symbols.length === 0) return null;
  if (symbols.length === 1) {
    return {
      symbol: symbols[0].symbol,
      probability: symbols[0].probability,
      code: '0',
      id: symbols[0].symbol,
    };
  }

  // Create leaf nodes
  let nodes: HuffmanNode[] = symbols.map((s, i) => ({
    symbol: s.symbol,
    probability: s.probability,
    id: s.symbol,
  }));

  let nodeCounter = 0;

  // Build tree by combining lowest probability nodes
  while (nodes.length > 1) {
    // Sort by probability (ascending)
    nodes.sort((a, b) => a.probability - b.probability);

    // Take two lowest probability nodes
    const left = nodes.shift()!;
    const right = nodes.shift()!;

    // Create parent node
    const parent: HuffmanNode = {
      probability: left.probability + right.probability,
      left,
      right,
      id: `internal_${nodeCounter++}`,
    };

    nodes.push(parent);
  }

  // Assign codes
  assignCodes(nodes[0], '');

  return nodes[0];
}

/**
 * Recursively assign codes to tree nodes
 */
function assignCodes(node: HuffmanNode | undefined, code: string): void {
  if (!node) return;
  node.code = code || '0'; // Root with single node gets '0'
  if (node.left) assignCodes(node.left, code + '0');
  if (node.right) assignCodes(node.right, code + '1');
}

/**
 * Get all symbol codes from a Huffman tree
 */
export function getSymbolCodes(tree: HuffmanNode | null): SymbolCode[] {
  if (!tree) return [];

  const codes: SymbolCode[] = [];

  function traverse(node: HuffmanNode): void {
    if (node.symbol !== undefined) {
      codes.push({
        symbol: node.symbol,
        probability: node.probability,
        code: node.code || '',
        codeLength: (node.code || '').length,
      });
    }
    if (node.left) traverse(node.left);
    if (node.right) traverse(node.right);
  }

  traverse(tree);
  return codes.sort((a, b) => b.probability - a.probability);
}

/**
 * Encode a message using Huffman codes
 */
export function encodeMessage(
  message: string,
  codes: SymbolCode[]
): { encoded: string; bits: number } {
  const codeMap = new Map(codes.map(c => [c.symbol, c.code]));
  let encoded = '';

  for (const char of message) {
    const code = codeMap.get(char) || codeMap.get(char.toUpperCase()) || '';
    encoded += code;
  }

  return { encoded, bits: encoded.length };
}

/**
 * Calculate average code length
 */
export function averageCodeLength(codes: SymbolCode[]): number {
  return codes.reduce((sum, c) => sum + c.probability * c.codeLength, 0);
}

/**
 * Calculate coding efficiency (entropy / average code length)
 */
export function codingEfficiency(codes: SymbolCode[]): number {
  const probs = codes.map(c => c.probability);
  const entropy = probs.reduce((sum, p) => {
    if (p <= 0) return sum;
    return sum - p * Math.log2(p);
  }, 0);

  const avgLength = averageCodeLength(codes);
  if (avgLength === 0) return 0;

  return entropy / avgLength;
}

/**
 * Get tree depth (for visualization)
 */
export function getTreeDepth(tree: HuffmanNode | null): number {
  if (!tree) return 0;
  return 1 + Math.max(
    getTreeDepth(tree.left || null),
    getTreeDepth(tree.right || null)
  );
}

/**
 * Get all nodes at a specific depth level
 */
export function getNodesAtDepth(
  tree: HuffmanNode | null,
  depth: number
): HuffmanNode[] {
  if (!tree) return [];
  if (depth === 0) return [tree];

  return [
    ...getNodesAtDepth(tree.left || null, depth - 1),
    ...getNodesAtDepth(tree.right || null, depth - 1),
  ];
}
