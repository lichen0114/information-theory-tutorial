import { motion } from 'framer-motion';
import { useState, useCallback, useRef } from 'react';
import { entropy, normalize } from '../../utils/entropy';

interface DistributionBuilderProps {
  initialProbs?: number[];
  labels?: string[];
  showEntropy?: boolean;
  showUniformComparison?: boolean;
  onChange?: (probs: number[]) => void;
  height?: number;
}

export function DistributionBuilder({
  initialProbs = [0.25, 0.25, 0.25, 0.25],
  labels,
  showEntropy = true,
  showUniformComparison = true,
  onChange,
  height = 150,
}: DistributionBuilderProps) {
  const [probs, setProbs] = useState(initialProbs);
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const uniformEntropy = Math.log2(probs.length);
  const currentEntropy = entropy(probs);

  const handleMouseDown = useCallback((index: number) => {
    setDraggingIndex(index);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (draggingIndex === null || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const y = e.clientY - rect.top;
      const newValue = Math.max(0.01, Math.min(1, 1 - y / height));

      setProbs((prev) => {
        const updated = [...prev];
        updated[draggingIndex] = newValue;
        const normalized = normalize(updated);
        onChange?.(normalized);
        return normalized;
      });
    },
    [draggingIndex, height, onChange]
  );

  const handleMouseUp = useCallback(() => {
    setDraggingIndex(null);
  }, []);

  const makeUniform = useCallback(() => {
    const uniform = new Array(probs.length).fill(1 / probs.length);
    setProbs(uniform);
    onChange?.(uniform);
  }, [probs.length, onChange]);

  const defaultLabels = probs.map((_, i) => String.fromCharCode(65 + i));
  const displayLabels = labels || defaultLabels;

  // Color gradients for bars
  const barGradients = [
    'from-primary-400 to-primary-600',
    'from-violet-400 to-violet-600',
    'from-sky-400 to-sky-600',
    'from-emerald-400 to-emerald-600',
    'from-amber-400 to-amber-600',
    'from-rose-400 to-rose-600',
  ];

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      {/* Distribution bars */}
      <div
        ref={containerRef}
        className="relative flex items-end justify-center gap-3 w-full select-none"
        style={{ height }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {probs.map((p, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className="relative w-14 bg-slate-100 rounded-xl overflow-hidden cursor-ns-resize shadow-inner-soft"
              style={{ height }}
            >
              {/* Uniform ghost bar */}
              {showUniformComparison && (
                <div
                  className="absolute bottom-0 left-0 right-0 bg-slate-300/30 border-t-2 border-dashed border-slate-400/50"
                  style={{ height: `${(1 / probs.length) * 100}%` }}
                />
              )}

              {/* Actual probability bar with gradient */}
              <motion.div
                className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t ${barGradients[i % barGradients.length]} rounded-xl shadow-sm`}
                animate={{ height: `${p * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseDown={() => handleMouseDown(i)}
              />

              {/* Drag handle with visual affordance */}
              <motion.div
                className={`absolute left-1 right-1 h-4 rounded-lg cursor-ns-resize flex items-center justify-center transition-colors ${
                  draggingIndex === i
                    ? 'bg-white/90'
                    : 'bg-white/70 hover:bg-white/90'
                }`}
                animate={{ bottom: `calc(${p * 100}% - 8px)` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseDown={() => handleMouseDown(i)}
              >
                <div className="flex gap-0.5">
                  <div className="w-0.5 h-2 bg-slate-400 rounded-full" />
                  <div className="w-0.5 h-2 bg-slate-400 rounded-full" />
                  <div className="w-0.5 h-2 bg-slate-400 rounded-full" />
                </div>
              </motion.div>
            </div>

            {/* Label */}
            <span className="text-sm font-semibold text-slate-700">
              {displayLabels[i]}
            </span>

            {/* Probability value */}
            <span className="text-xs font-mono text-muted bg-slate-100 px-2 py-0.5 rounded-md">
              {(p * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>

      {/* Entropy display */}
      {showEntropy && (
        <motion.div
          className="flex items-center gap-6 p-5 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-200/60 shadow-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center">
            <div className="text-3xl font-mono font-bold text-gradient">
              {currentEntropy.toFixed(3)}
            </div>
            <div className="text-xs text-muted mt-1">Current entropy (bits)</div>
          </div>

          {showUniformComparison && (
            <>
              <div className="w-px h-12 bg-gradient-to-b from-transparent via-slate-300 to-transparent" />
              <div className="text-center">
                <div className="text-3xl font-mono font-bold text-slate-400">
                  {uniformEntropy.toFixed(3)}
                </div>
                <div className="text-xs text-muted mt-1">Max entropy (uniform)</div>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        <button
          className="px-4 py-2 text-sm font-medium bg-gradient-to-br from-slate-100 to-slate-200 hover:from-slate-200 hover:to-slate-300 rounded-xl transition-all shadow-sm hover:shadow"
          onClick={makeUniform}
        >
          Make Uniform
        </button>
        <button
          className="px-4 py-2 text-sm font-medium bg-gradient-to-br from-primary-500 to-violet-600 text-white rounded-xl transition-all shadow-md shadow-primary-500/25 hover:shadow-lg hover:shadow-primary-500/30"
          onClick={() => {
            const skewed = [0.5, 0.25, 0.15, 0.1];
            setProbs(skewed);
            onChange?.(skewed);
          }}
        >
          Skew It
        </button>
      </div>

      <p className="text-sm text-muted text-center">
        Drag the bars to adjust probabilities. Watch how entropy changes!
      </p>
    </div>
  );
}

interface PresetDistributionsProps {
  onSelect: (probs: number[], name: string) => void;
}

export function PresetDistributions({ onSelect }: PresetDistributionsProps) {
  const presets = [
    { name: 'Uniform', probs: [0.25, 0.25, 0.25, 0.25] },
    { name: 'Skewed', probs: [0.5, 0.25, 0.15, 0.1] },
    { name: 'Certain', probs: [0.97, 0.01, 0.01, 0.01] },
    { name: 'Binary', probs: [0.5, 0.5, 0, 0] },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {presets.map((preset) => (
        <button
          key={preset.name}
          className="px-4 py-2 text-sm font-medium bg-gradient-to-br from-slate-50 to-slate-100 hover:from-primary-500 hover:to-violet-600 hover:text-white rounded-xl transition-all border border-slate-200/60 hover:border-transparent shadow-sm hover:shadow-md hover:shadow-primary-500/20"
          onClick={() => onSelect(preset.probs, preset.name)}
        >
          {preset.name}
        </button>
      ))}
    </div>
  );
}
