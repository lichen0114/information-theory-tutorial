import { motion } from 'framer-motion';
import { entropy } from '../../utils/entropy';
import { weatherDistributions } from '../../utils/distributions';
import { useState } from 'react';

interface EntropyCalculatorProps {
  probs: number[];
  labels?: string[];
}

export function EntropyCalculator({ probs, labels }: EntropyCalculatorProps) {
  const entropyValue = entropy(probs);
  const maxEntropy = Math.log2(probs.length);
  const efficiency = entropyValue / maxEntropy;

  return (
    <div className="p-6 bg-surface rounded-xl w-full max-w-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-text">Entropy</h3>
        <motion.div
          className="text-3xl font-mono font-bold text-primary"
          key={entropyValue.toFixed(3)}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
        >
          {entropyValue.toFixed(3)}
          <span className="text-sm font-normal text-muted ml-1">bits</span>
        </motion.div>
      </div>

      {/* Visual meter */}
      <div className="mb-4">
        <div className="flex justify-between text-xs text-muted mb-1">
          <span>Certain</span>
          <span>Max uncertainty</span>
        </div>
        <div className="h-3 bg-slate-200 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400"
            animate={{ width: `${efficiency * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          />
        </div>
      </div>

      {/* Breakdown */}
      <div className="space-y-2">
        {probs.map((p, i) => {
          if (p <= 0) return null;
          const contribution = -p * Math.log2(p);
          return (
            <motion.div
              key={i}
              className="flex items-center gap-2 text-sm"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <span className="w-8 text-muted">{labels?.[i] || i + 1}</span>
              <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary/60"
                  animate={{ width: `${(contribution / entropyValue) * 100}%` }}
                />
              </div>
              <span className="w-16 text-right font-mono text-xs text-muted">
                +{contribution.toFixed(3)}
              </span>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-slate-200 text-sm text-muted">
        <p>
          Each outcome contributes -{'{'}p × log₂(p){'}'} bits to the total entropy.
        </p>
      </div>
    </div>
  );
}

interface WeatherEntropyProps {
  className?: string;
}

export function WeatherEntropy({ className = '' }: WeatherEntropyProps) {
  const [selectedCity, setSelectedCity] = useState<keyof typeof weatherDistributions>('San Diego');

  const distribution = weatherDistributions[selectedCity];
  const probs = Object.values(distribution);
  const labels = Object.keys(distribution);
  const entropyValue = entropy(probs);

  const weatherEmojis: Record<string, string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
  };

  return (
    <div className={`p-6 bg-surface rounded-xl ${className}`}>
      <h3 className="text-lg font-semibold text-text mb-4">
        Weather Uncertainty
      </h3>

      {/* City selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {Object.keys(weatherDistributions).map((city) => (
          <button
            key={city}
            className={`px-3 py-1.5 text-sm rounded-lg transition-colors ${
              selectedCity === city
                ? 'bg-primary text-white'
                : 'bg-white hover:bg-slate-100'
            }`}
            onClick={() => setSelectedCity(city as keyof typeof weatherDistributions)}
          >
            {city}
          </button>
        ))}
      </div>

      {/* Distribution display */}
      <div className="flex justify-around mb-6">
        {labels.map((weather, i) => (
          <motion.div
            key={weather}
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="text-3xl mb-1">{weatherEmojis[weather]}</div>
            <div className="text-sm text-muted capitalize">{weather}</div>
            <motion.div
              className="text-lg font-mono font-medium text-primary"
              key={`${selectedCity}-${weather}`}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
            >
              {(probs[i] * 100).toFixed(0)}%
            </motion.div>
          </motion.div>
        ))}
      </div>

      {/* Entropy result */}
      <div className="p-4 bg-white rounded-lg text-center">
        <div className="text-sm text-muted mb-1">Uncertainty about tomorrow's weather</div>
        <motion.div
          className="text-3xl font-mono font-bold text-primary"
          key={`${selectedCity}-entropy`}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
        >
          {entropyValue.toFixed(2)} bits
        </motion.div>
        <p className="text-sm text-muted mt-2">
          {entropyValue < 1
            ? "Pretty predictable weather!"
            : entropyValue < 1.4
            ? "Somewhat unpredictable"
            : "Hard to guess!"}
        </p>
      </div>
    </div>
  );
}
