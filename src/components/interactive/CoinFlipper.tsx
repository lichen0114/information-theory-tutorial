import { motion, useAnimation } from 'framer-motion';
import { useState, useCallback } from 'react';
import { surprise } from '../../utils/entropy';
import { useHistory } from '../../hooks/useInteractiveValue';

interface CoinFlipperProps {
  initialBias?: number;
  onFlip?: (result: 'H' | 'T', surprise: number) => void;
}

export function CoinFlipper({ initialBias = 0.5, onFlip }: CoinFlipperProps) {
  const [bias, setBias] = useState(initialBias);
  const [result, setResult] = useState<'H' | 'T' | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [lastSurprise, setLastSurprise] = useState<number | null>(null);
  const controls = useAnimation();
  const history = useHistory<'H' | 'T'>(50);

  const flip = useCallback(async () => {
    if (isFlipping) return;

    setIsFlipping(true);
    setLastSurprise(null);

    // Animate the flip
    await controls.start({
      rotateY: [0, 1800],
      transition: { duration: 1, ease: 'easeOut' },
    });

    // Determine result based on bias
    const isHeads = Math.random() < bias;
    const newResult = isHeads ? 'H' : 'T';
    const surpriseValue = surprise(isHeads ? bias : 1 - bias);

    setResult(newResult);
    setLastSurprise(surpriseValue);
    history.add(newResult);
    onFlip?.(newResult, surpriseValue);

    setIsFlipping(false);
  }, [bias, controls, history, isFlipping, onFlip]);

  const headsCount = history.counts.get('H') || 0;
  const tailsCount = history.counts.get('T') || 0;
  const empiricalHeads = history.length > 0 ? headsCount / history.length : 0.5;

  return (
    <div className="flex flex-col items-center gap-6 p-6 w-full max-w-md">
      {/* Coin */}
      <div className="relative" style={{ perspective: 600 }}>
        <motion.div
          className="w-24 h-24 rounded-full cursor-pointer relative"
          style={{ transformStyle: 'preserve-3d' }}
          animate={controls}
          onClick={flip}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Heads side */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-3xl font-bold text-amber-900 shadow-lg"
            style={{ backfaceVisibility: 'hidden' }}
          >
            H
          </div>
          {/* Tails side */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-300 to-slate-500 flex items-center justify-center text-3xl font-bold text-slate-700 shadow-lg"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            T
          </div>
        </motion.div>

        {/* Click hint */}
        {!result && (
          <motion.p
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-muted whitespace-nowrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Click to flip!
          </motion.p>
        )}
      </div>

      {/* Surprise display */}
      {lastSurprise !== null && (
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-lg">
            Result: <span className="font-bold">{result === 'H' ? 'Heads' : 'Tails'}</span>
          </div>
          <div className="text-sm text-muted">
            Surprise: <span className="font-mono text-primary">{lastSurprise.toFixed(2)} bits</span>
          </div>
        </motion.div>
      )}

      {/* Bias slider */}
      <div className="w-full space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Bias (P of Heads)</span>
          <span className="font-mono text-primary">{(bias * 100).toFixed(0)}%</span>
        </div>
        <input
          type="range"
          min="0.01"
          max="0.99"
          step="0.01"
          value={bias}
          onChange={(e) => setBias(parseFloat(e.target.value))}
          className="w-full h-2 bg-surface rounded-lg appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between text-xs text-muted">
          <span>Always Tails</span>
          <span>Fair</span>
          <span>Always Heads</span>
        </div>
      </div>

      {/* Statistics */}
      {history.length > 0 && (
        <motion.div
          className="w-full p-4 bg-surface rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-sm font-medium text-secondary mb-3">
            Results ({history.length} flips)
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted">Heads</span>
                <span className="font-mono text-sm">{headsCount}</span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-amber-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${empiricalHeads * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-muted">Tails</span>
                <span className="font-mono text-sm">{tailsCount}</span>
              </div>
              <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-slate-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${(1 - empiricalHeads) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>
            </div>
          </div>
          <button
            className="mt-3 text-sm text-primary hover:underline"
            onClick={() => history.clear()}
          >
            Reset history
          </button>
        </motion.div>
      )}
    </div>
  );
}
