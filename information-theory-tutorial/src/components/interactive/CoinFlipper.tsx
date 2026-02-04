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
      {/* Coin with glow effect */}
      <div className="relative" style={{ perspective: 600 }}>
        {/* Glow behind coin */}
        <div className="absolute inset-0 w-28 h-28 -left-2 -top-2 bg-gradient-to-br from-amber-400/40 to-orange-500/40 rounded-full blur-xl" />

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
            className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 flex items-center justify-center text-3xl font-bold text-amber-900 shadow-lg shadow-amber-500/40"
            style={{ backfaceVisibility: 'hidden' }}
          >
            <span className="drop-shadow-md">H</span>
          </div>
          {/* Tails side */}
          <div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-slate-200 via-slate-400 to-slate-600 flex items-center justify-center text-3xl font-bold text-slate-100 shadow-lg shadow-slate-500/40"
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
          >
            <span className="drop-shadow-md">T</span>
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
          className="text-center p-4 bg-gradient-to-br from-slate-50 to-slate-100/80 rounded-xl"
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
        >
          <div className="text-lg">
            Result: <span className="font-bold">{result === 'H' ? 'Heads' : 'Tails'}</span>
          </div>
          <div className="text-sm text-muted">
            Surprise: <span className="font-mono text-gradient font-semibold">{lastSurprise.toFixed(2)} bits</span>
          </div>
        </motion.div>
      )}

      {/* Bias slider */}
      <div className="w-full space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted font-medium">Bias (P of Heads)</span>
          <span className="font-mono text-gradient font-semibold">{(bias * 100).toFixed(0)}%</span>
        </div>

        {/* Custom styled slider */}
        <div className="relative">
          <div className="h-2 bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 rounded-full" />
          <div
            className="absolute top-0 h-2 bg-gradient-to-r from-primary-400 to-violet-500 rounded-full"
            style={{ width: `${bias * 100}%` }}
          />
          <input
            type="range"
            min="0.01"
            max="0.99"
            step="0.01"
            value={bias}
            onChange={(e) => setBias(parseFloat(e.target.value))}
            className="absolute top-0 w-full h-2 opacity-0 cursor-pointer"
          />
          {/* Custom thumb */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-gradient-to-br from-primary-500 to-violet-600 rounded-full border-3 border-white shadow-lg shadow-primary-500/40 pointer-events-none"
            style={{ left: `calc(${bias * 100}% - 10px)` }}
          />
        </div>

        <div className="flex justify-between text-xs text-muted">
          <span>Always Tails</span>
          <span>Fair</span>
          <span>Always Heads</span>
        </div>
      </div>

      {/* Statistics */}
      {history.length > 0 && (
        <motion.div
          className="w-full p-5 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200/60 shadow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
            Results ({history.length} flips)
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600 font-medium">Heads</span>
                <span className="font-mono text-sm font-semibold text-amber-600">{headsCount}</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${empiricalHeads * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-600 font-medium">Tails</span>
                <span className="font-mono text-sm font-semibold text-slate-600">{tailsCount}</span>
              </div>
              <div className="h-3 bg-slate-100 rounded-full overflow-hidden shadow-inner">
                <motion.div
                  className="h-full bg-gradient-to-r from-slate-400 to-slate-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${(1 - empiricalHeads) * 100}%` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              </div>
            </div>
          </div>
          <button
            className="mt-4 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors flex items-center gap-1"
            onClick={() => history.clear()}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Reset history
          </button>
        </motion.div>
      )}
    </div>
  );
}
