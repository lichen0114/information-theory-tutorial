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

  // Subtle color set for bars
  const barColors = [
    'bg-primary/70',
    'bg-accent/70',
    'bg-highlight/70',
    'bg-primary/40',
    'bg-accent/40',
    'bg-highlight/40',
  ];

  return (
    <div className="flex flex-col items-center gap-6 w-full max-w-md">
      {/* Distribution bars */}
      <div className="flex flex-col items-center gap-2 w-full select-none">
        {/* Bar area — fixed height, only contains bar boxes */}
        <div
          ref={containerRef}
          className="relative flex items-end justify-center gap-3 w-full"
          style={{ height }}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {probs.map((p, i) => (
            <div
              key={i}
              className="relative w-14 bg-paper border border-border rounded-xl overflow-hidden cursor-ns-resize shadow-inner"
              style={{ height }}
            >
              {/* Uniform ghost bar */}
              {showUniformComparison && (
                <div
                  className="absolute bottom-0 left-0 right-0 bg-border/40 border-t-2 border-dashed border-border"
                  style={{ height: `${(1 / probs.length) * 100}%` }}
                />
              )}

              {/* Actual probability bar */}
              <motion.div
                className={`absolute bottom-0 left-0 right-0 ${barColors[i % barColors.length]} rounded-xl`}
                animate={{ height: `${p * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseDown={() => handleMouseDown(i)}
              />

              {/* Drag handle with visual affordance */}
              <motion.div
                className={`absolute left-1 right-1 h-4 rounded-lg cursor-ns-resize flex items-center justify-center transition-colors ${
                  draggingIndex === i
                    ? 'bg-surface/90'
                    : 'bg-surface/70 hover:bg-surface/90'
                }`}
                animate={{ bottom: `calc(${p * 100}% - 8px)` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                onMouseDown={() => handleMouseDown(i)}
              >
                <div className="flex gap-0.5">
                  <div className="w-0.5 h-2 bg-ink-muted rounded-full" />
                  <div className="w-0.5 h-2 bg-ink-muted rounded-full" />
                  <div className="w-0.5 h-2 bg-ink-muted rounded-full" />
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Labels and percentages — below the bar area, in normal flow */}
        <div className="flex justify-center gap-3">
          {probs.map((p, i) => (
            <div key={i} className="flex flex-col items-center gap-1 w-14">
              <span className="text-sm font-semibold text-ink">
                {displayLabels[i]}
              </span>
              <span className="text-xs font-mono text-ink-muted bg-paper border border-border px-2 py-0.5 rounded-md">
                {(p * 100).toFixed(0)}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Entropy display */}
      {showEntropy && (
        <motion.div
          className="flex items-center gap-6 p-5 panel"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-center">
            <div className="text-3xl font-mono font-bold text-primary">
              {currentEntropy.toFixed(3)}
            </div>
            <div className="text-xs text-ink-muted mt-1">Current entropy (bits)</div>
          </div>

          {showUniformComparison && (
            <>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <div className="text-3xl font-mono font-bold text-ink-muted">
                  {uniformEntropy.toFixed(3)}
                </div>
                <div className="text-xs text-ink-muted mt-1">Max entropy (uniform)</div>
              </div>
            </>
          )}
        </motion.div>
      )}

      {/* Controls */}
      <div className="flex gap-3">
        <button
          className="px-4 py-2 text-sm font-medium bg-surface border border-border rounded-lg transition-colors hover:bg-paper"
          onClick={makeUniform}
        >
          Make Uniform
        </button>
        <button
          className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg transition-colors hover:bg-primary/90"
          onClick={() => {
            const skewed = [0.5, 0.25, 0.15, 0.1];
            setProbs(skewed);
            onChange?.(skewed);
          }}
        >
          Skew It
        </button>
      </div>

      <p className="text-sm text-ink-muted text-center">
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
          className="px-4 py-2 text-sm font-medium bg-surface border border-border rounded-lg transition-colors hover:bg-paper"
          onClick={() => onSelect(preset.probs, preset.name)}
        >
          {preset.name}
        </button>
      ))}
    </div>
  );
}
