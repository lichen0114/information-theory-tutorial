import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  buildHuffmanTree,
  getSymbolCodes,
  averageCodeLength,
  HuffmanNode,
} from '../../utils/huffman';
import { entropy } from '../../utils/entropy';
import { getTopLetters } from '../../utils/distributions';

interface CodeTreeBuilderProps {
  initialSymbols?: { symbol: string; probability: number }[];
  showTree?: boolean;
}

export function CodeTreeBuilder({
  initialSymbols,
  showTree = true,
}: CodeTreeBuilderProps) {
  const defaultSymbols = useMemo(() => getTopLetters(6), []);
  const [symbols] = useState(initialSymbols || defaultSymbols);

  const tree = useMemo(() => buildHuffmanTree(symbols), [symbols]);
  const codes = useMemo(() => getSymbolCodes(tree), [tree]);
  const avgLength = useMemo(() => averageCodeLength(codes), [codes]);
  const entropyValue = useMemo(
    () => entropy(symbols.map((s) => s.probability)),
    [symbols]
  );

  return (
    <div className="w-full max-w-2xl">
      {/* Code table */}
      <div className="mb-6 p-4 bg-surface rounded-xl">
        <h3 className="text-lg font-semibold text-text mb-4">
          Huffman Codes
        </h3>
        <div className="space-y-2">
          {codes.map((code, i) => (
            <motion.div
              key={code.symbol}
              className="flex items-center gap-4 p-2 bg-white rounded-lg"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <span className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded font-bold">
                {code.symbol}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-lg tracking-wider">
                    {code.code.split('').map((bit, j) => (
                      <motion.span
                        key={j}
                        className={bit === '1' ? 'text-primary' : 'text-muted'}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.05 + j * 0.02 }}
                      >
                        {bit}
                      </motion.span>
                    ))}
                  </span>
                  <span className="text-xs text-muted">
                    ({code.codeLength} bits)
                  </span>
                </div>
                <div className="text-xs text-muted">
                  Probability: {(code.probability * 100).toFixed(1)}%
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-surface rounded-xl text-center">
          <div className="text-sm text-muted mb-1">Average Code Length</div>
          <div className="text-2xl font-mono font-bold text-primary">
            {avgLength.toFixed(3)}
          </div>
          <div className="text-xs text-muted">bits per symbol</div>
        </div>
        <div className="p-4 bg-surface rounded-xl text-center">
          <div className="text-sm text-muted mb-1">Entropy (theoretical min)</div>
          <div className="text-2xl font-mono font-bold text-secondary">
            {entropyValue.toFixed(3)}
          </div>
          <div className="text-xs text-muted">bits per symbol</div>
        </div>
      </div>

      {/* Efficiency */}
      <div className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Coding Efficiency</span>
          <span className="text-lg font-mono font-bold text-primary">
            {((entropyValue / avgLength) * 100).toFixed(1)}%
          </span>
        </div>
        <div className="mt-2 h-2 bg-white rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${(entropyValue / avgLength) * 100}%` }}
            transition={{ delay: 0.5, duration: 0.8 }}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          Huffman coding gets very close to the theoretical minimum!
        </p>
      </div>

      {/* Tree visualization */}
      {showTree && tree && (
        <div className="mt-6 p-4 bg-surface rounded-xl overflow-x-auto">
          <h3 className="text-lg font-semibold text-text mb-4">
            Huffman Tree
          </h3>
          <TreeVisualization node={tree} />
        </div>
      )}
    </div>
  );
}

interface TreeVisualizationProps {
  node: HuffmanNode;
  depth?: number;
  path?: string;
}

function TreeVisualization({
  node,
  depth = 0,
  path = '',
}: TreeVisualizationProps) {
  const hasChildren = node.left || node.right;
  const maxWidth = 600;
  const spacing = maxWidth / Math.pow(2, depth + 1);

  if (!hasChildren) {
    return (
      <motion.div
        className="flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: depth * 0.1 }}
      >
        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-md">
          {node.symbol}
        </div>
        <div className="text-xs text-muted mt-1 font-mono">{path || '0'}</div>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className="w-10 h-10 rounded-full bg-slate-300 flex items-center justify-center text-xs font-mono shadow-md"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: depth * 0.1 }}
      >
        {node.probability.toFixed(2)}
      </motion.div>

      <div className="flex items-start mt-2" style={{ gap: spacing }}>
        {node.left && (
          <div className="flex flex-col items-center">
            <motion.div
              className="w-0.5 h-6 bg-slate-300"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: depth * 0.1 + 0.1 }}
            />
            <span className="text-xs text-muted mb-1">0</span>
            <TreeVisualization
              node={node.left}
              depth={depth + 1}
              path={path + '0'}
            />
          </div>
        )}
        {node.right && (
          <div className="flex flex-col items-center">
            <motion.div
              className="w-0.5 h-6 bg-slate-300"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: depth * 0.1 + 0.1 }}
            />
            <span className="text-xs text-muted mb-1">1</span>
            <TreeVisualization
              node={node.right}
              depth={depth + 1}
              path={path + '1'}
            />
          </div>
        )}
      </div>
    </div>
  );
}
