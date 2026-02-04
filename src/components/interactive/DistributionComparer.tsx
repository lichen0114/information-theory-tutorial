import { motion } from 'framer-motion';
import { useState, useCallback } from 'react';
import { entropy, crossEntropy, klDivergence } from '../../utils/entropy';

interface DistributionComparerProps {
  initialP?: number[];
  initialQ?: number[];
  labels?: string[];
}

export function DistributionComparer({
  initialP = [0.7, 0.2, 0.1],
  initialQ = [0.33, 0.34, 0.33],
  labels = ['A', 'B', 'C'],
}: DistributionComparerProps) {
  const [p, setP] = useState(initialP);
  const [q, setQ] = useState(initialQ);

  const hP = entropy(p);
  const hPQ = crossEntropy(p, q);
  const kl = klDivergence(p, q);

  const normalize = (arr: number[]): number[] => {
    const sum = arr.reduce((a, b) => a + b, 0);
    return arr.map((v) => v / sum);
  };

  const updateP = useCallback((index: number, value: number) => {
    setP((prev) => {
      const updated = [...prev];
      updated[index] = Math.max(0.01, value);
      return normalize(updated);
    });
  }, []);

  const updateQ = useCallback((index: number, value: number) => {
    setQ((prev) => {
      const updated = [...prev];
      updated[index] = Math.max(0.01, value);
      return normalize(updated);
    });
  }, []);

  return (
    <div className="w-full max-w-xl space-y-6">
      {/* Side-by-side distributions */}
      <div className="grid grid-cols-2 gap-6">
        {/* P distribution (Reality) */}
        <div className="p-4 bg-blue-50 rounded-xl">
          <h4 className="text-sm font-medium text-blue-800 mb-3">
            P - Reality (True Distribution)
          </h4>
          <div className="space-y-3">
            {p.map((prob, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{labels[i]}</span>
                  <span className="font-mono text-blue-600">
                    {(prob * 100).toFixed(0)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.98"
                  step="0.01"
                  value={prob}
                  onChange={(e) => updateP(i, parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-blue-600 bg-blue-200"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Q distribution (Assumption) */}
        <div className="p-4 bg-amber-50 rounded-xl">
          <h4 className="text-sm font-medium text-amber-800 mb-3">
            Q - Assumption (Your Model)
          </h4>
          <div className="space-y-3">
            {q.map((prob, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{labels[i]}</span>
                  <span className="font-mono text-amber-600">
                    {(prob * 100).toFixed(0)}%
                  </span>
                </div>
                <input
                  type="range"
                  min="0.01"
                  max="0.98"
                  step="0.01"
                  value={prob}
                  onChange={(e) => updateQ(i, parseFloat(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-amber-600 bg-amber-200"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Visual comparison */}
      <div className="flex justify-center gap-4 py-4">
        {labels.map((label, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div className="flex items-end gap-1" style={{ height: 100 }}>
              <motion.div
                className="w-6 bg-blue-500 rounded-t"
                animate={{ height: p[i] * 100 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
              <motion.div
                className="w-6 bg-amber-500 rounded-t"
                animate={{ height: q[i] * 100 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            </div>
            <span className="text-sm font-medium">{label}</span>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-blue-500 rounded" />
          <span>Reality (P)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-amber-500 rounded" />
          <span>Assumption (Q)</span>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-surface rounded-xl text-center">
          <div className="text-sm text-muted mb-1">H(P)</div>
          <div className="text-xl font-mono font-bold text-blue-600">
            {hP.toFixed(3)}
          </div>
          <div className="text-xs text-muted">True entropy</div>
        </div>
        <div className="p-4 bg-surface rounded-xl text-center">
          <div className="text-sm text-muted mb-1">H(P,Q)</div>
          <div className="text-xl font-mono font-bold text-purple-600">
            {hPQ.toFixed(3)}
          </div>
          <div className="text-xs text-muted">Cross-entropy</div>
        </div>
        <div className="p-4 bg-surface rounded-xl text-center">
          <div className="text-sm text-muted mb-1">D_KL(P||Q)</div>
          <motion.div
            className="text-xl font-mono font-bold"
            animate={{
              color: kl > 0.5 ? '#ef4444' : kl > 0.1 ? '#f59e0b' : '#10b981',
            }}
          >
            {kl.toFixed(3)}
          </motion.div>
          <div className="text-xs text-muted">Extra bits wasted</div>
        </div>
      </div>

      {/* Interpretation */}
      <motion.div
        className="p-4 bg-surface rounded-xl"
        key={kl.toFixed(2)}
        initial={{ opacity: 0.5 }}
        animate={{ opacity: 1 }}
      >
        <p className="text-sm text-secondary">
          {kl < 0.01 ? (
            <>
              Your assumption matches reality almost perfectly! No extra bits wasted.
            </>
          ) : kl < 0.1 ? (
            <>
              Your assumption is pretty good. You're only wasting about{' '}
              <span className="font-mono text-primary">{kl.toFixed(3)}</span> extra
              bits per symbol.
            </>
          ) : kl < 0.5 ? (
            <>
              Your assumption is off. You're wasting{' '}
              <span className="font-mono text-amber-600">{kl.toFixed(3)}</span>{' '}
              extra bits per symbol due to wrong expectations.
            </>
          ) : (
            <>
              Your assumption is very wrong! You're wasting{' '}
              <span className="font-mono text-red-600">{kl.toFixed(3)}</span>{' '}
              extra bits per symbol. Time to update your beliefs!
            </>
          )}
        </p>
      </motion.div>
    </div>
  );
}
