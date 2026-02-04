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

  return (
    <div className="flex flex-col items-center gap-4 w-full max-w-md">
      {/* Distribution bars */}
      <div
        ref={containerRef}
        className="relative flex items-end justify-center gap-2 w-full select-none"
        style={{ height }}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {probs.map((p, i) => (
          <div key={i} className="flex flex-col items-center gap-2">
            <div
              className="relative w-12 bg-slate-100 rounded-t-lg overflow-hidden cursor-ns-resize"
              style={{ height }}
            >
              {/* Uniform ghost bar */}
              {showUniformComparison && (
                <div
                  className="absolute bottom-0 left-0 right-0 bg-slate-300/50 border-t-2 border-dashed border-slate-400"
                  style={{ height: `${(1 / probs.length) * 100}%` }}
                />
              )}

              {/* Actual probability bar */}
              <motion.div
                className="absolute bottom-0 left-0 right-0 bg-primary rounded-t-lg"
                animate={{ height: `${p * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseDown={() => handleMouseDown(i)}
              />

              {/* Drag handle */}
              <motion.div
                className={`absolute left-0 right-0 h-3 bg-primary/80 cursor-ns-resize flex items-center justify-center ${
                  draggingIndex === i ? 'bg-accent' : ''
                }`}
                animate={{ bottom: `${p * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseDown={() => handleMouseDown(i)}
              >
                <div className="w-4 h-0.5 bg-white/60 rounded" />
              </motion.div>
            </div>

            {/* Label */}
            <span className="text-sm font-medium text-text">
              {displayLabels[i]}
            </span>

            {/* Probability value */}
            <span className="text-xs font-mono text-muted">
              {(p * 100).toFixed(0)}%
            </span>
          </div>
        ))}
      </div>

      {/* Entropy display */}
      {showEntropy && (
        <motion.div
          className="flex items-center gap-6 p-4 bg-surface rounded-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center">
            <div className="text-2xl font-mono font-bold text-primary">
              {currentEntropy.toFixed(3)}
            </div>
            <div className="text-xs text-muted">Current entropy (bits)</div>
          </div>

          {showUniformComparison && (
            <>
              <div className="w-px h-10 bg-slate-200" />
              <div className="text-center">
                <div className="text-2xl font-mono font-bold text-slate-400">
                  {uniformEntropy.toFixed(3)}
                </div>
                <div className="text-xs text-muted">Max entropy (uniform)</div>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex gap-2">
        <button
          className="px-3 py-1.5 text-sm bg-surface hover:bg-slate-200 rounded-lg transition-colors"
          onClick={makeUniform}
        >
          Make Uniform
        </button>
        <button
          className="px-3 py-1.5 text-sm bg-surface hover:bg-slate-200 rounded-lg transition-colors"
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
          className="px-3 py-1.5 text-sm bg-surface hover:bg-primary hover:text-white rounded-lg transition-colors"
          onClick={() => onSelect(preset.probs, preset.name)}
        >
          {preset.name}
        </button>
      ))}
    </div>
  );
}
