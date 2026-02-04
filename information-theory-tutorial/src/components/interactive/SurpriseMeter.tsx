import { motion } from 'framer-motion';
import { surprise } from '../../utils/entropy';
import { Gauge } from '../visualizations/ProgressRing';

interface SurpriseMeterProps {
  probability: number;
  showSlider?: boolean;
  onProbabilityChange?: (p: number) => void;
}

export function SurpriseMeter({
  probability,
  showSlider = true,
  onProbabilityChange,
}: SurpriseMeterProps) {
  const surpriseValue = surprise(probability);
  const maxSurprise = 6; // Cap display at 6 bits for reasonable visualization

  // Determine the "rarity" description
  const getRarityDescription = (p: number): string => {
    if (p >= 0.9) return 'Almost certain';
    if (p >= 0.7) return 'Very likely';
    if (p >= 0.5) return 'Likely';
    if (p >= 0.3) return 'Possible';
    if (p >= 0.1) return 'Unlikely';
    if (p >= 0.01) return 'Rare';
    return 'Extremely rare';
  };

  return (
    <div className="flex flex-col items-center gap-6 p-6 w-full max-w-sm">
      <Gauge
        value={Math.min(surpriseValue, maxSurprise)}
        min={0}
        max={maxSurprise}
        label="Surprise"
        unit="bits"
        color={surpriseValue > 3 ? '#B0892E' : '#1D3557'}
      />

      <div className="text-center">
        <div className="text-sm text-ink-muted mb-1">
          When something with probability <span className="font-mono text-primary">{(probability * 100).toFixed(1)}%</span> happens...
        </div>
        <motion.div
          className="text-lg font-medium"
          key={getRarityDescription(probability)}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {getRarityDescription(probability)}
        </motion.div>
      </div>

      {showSlider && (
        <div className="w-full space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-ink-muted">Probability</span>
            <span className="font-mono text-primary">{(probability * 100).toFixed(1)}%</span>
          </div>
          <input
            type="range"
            min="0.001"
            max="0.999"
            step="0.001"
            value={probability}
            onChange={(e) => onProbabilityChange?.(parseFloat(e.target.value))}
            className="w-full h-2 bg-border rounded-lg appearance-none cursor-pointer accent-accent"
          />
        </div>
      )}

      <div className="text-sm text-ink-muted text-center max-w-xs">
        The less likely something is, the more surprising (informative) it is when it happens.
      </div>
    </div>
  );
}

interface SurpriseExamplesProps {
  className?: string;
}

export function SurpriseExamples({ className = '' }: SurpriseExamplesProps) {
  const examples = [
    { event: 'Fair coin lands heads', probability: 0.5 },
    { event: 'Roll a 6 on a die', probability: 1 / 6 },
    { event: 'Draw an ace from a deck', probability: 4 / 52 },
    { event: 'Rain in the Sahara', probability: 0.01 },
    { event: 'Winning the lottery', probability: 0.0000001 },
  ];

  return (
    <div className={`space-y-3 ${className}`}>
      {examples.map((example, i) => {
        const surpriseValue = surprise(example.probability);
        return (
          <motion.div
            key={example.event}
            className="flex items-center gap-4 p-3 bg-surface border border-border rounded-lg"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex-1">
              <div className="text-sm font-medium text-ink">
                {example.event}
              </div>
              <div className="text-xs text-ink-muted">
                P = {(example.probability * 100).toFixed(4)}%
              </div>
            </div>
            <div className="text-right">
              <div className="font-mono text-primary font-medium">
                {surpriseValue.toFixed(2)}
              </div>
              <div className="text-xs text-ink-muted">bits</div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
