import { motion, AnimatePresence } from 'framer-motion';
import { useState, useCallback, useEffect } from 'react';
import { binarySymmetricChannelCapacity } from '../../utils/entropy';

interface NoisyChannelProps {
  className?: string;
}

interface Bit {
  id: number;
  value: 0 | 1;
  transmitted: 0 | 1;
  received: 0 | 1;
  flipped: boolean;
  position: number;
}

export function NoisyChannel({ className = '' }: NoisyChannelProps) {
  const [errorRate, setErrorRate] = useState(0.1);
  const [bits, setBits] = useState<Bit[]>([]);
  const [nextId, setNextId] = useState(0);
  const [stats, setStats] = useState({ sent: 0, errors: 0 });
  const [isRunning, setIsRunning] = useState(false);

  const capacity = binarySymmetricChannelCapacity(errorRate);

  const sendBit = useCallback(() => {
    const value = Math.random() > 0.5 ? 1 : 0;
    const flipped = Math.random() < errorRate;
    const received = flipped ? (1 - value) as 0 | 1 : value;

    const newBit: Bit = {
      id: nextId,
      value,
      transmitted: value,
      received,
      flipped,
      position: 0,
    };

    setBits((prev) => [...prev.slice(-20), newBit]);
    setNextId((n) => n + 1);
    setStats((s) => ({
      sent: s.sent + 1,
      errors: s.errors + (flipped ? 1 : 0),
    }));
  }, [errorRate, nextId]);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(sendBit, 500);
    return () => clearInterval(interval);
  }, [isRunning, sendBit]);

  const reset = () => {
    setBits([]);
    setStats({ sent: 0, errors: 0 });
    setNextId(0);
  };

  return (
    <div className={`w-full max-w-xl ${className}`}>
      {/* Channel visualization */}
      <div className="relative h-40 mb-6 overflow-hidden">
        {/* Sender */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-16 h-24 bg-paper rounded-lg flex flex-col items-center justify-center border border-border">
          <span className="w-8 h-8 rounded-full bg-primary text-white text-sm font-semibold flex items-center justify-center">S</span>
          <span className="text-xs text-ink-muted mt-1">Sender</span>
        </div>

        {/* Channel (noisy wire) */}
        <div className="absolute left-20 right-20 top-1/2 -translate-y-1/2">
          <div className="h-1 bg-border rounded" />

          {/* Noise indicators */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 0.5,
              repeat: Infinity,
            }}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.span
                key={i}
                className="absolute text-highlight text-xs"
                style={{ left: `${20 + i * 15}%`, top: -15 }}
                animate={{
                  y: [0, -5, 0],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 1,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              >
                ⚡
              </motion.span>
            ))}
          </motion.div>

          {/* Bits traveling */}
          <AnimatePresence>
            {bits.slice(-5).map((bit) => (
              <motion.div
                key={bit.id}
                className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  bit.flipped ? 'bg-highlight' : 'bg-accent'
                }`}
                initial={{ left: 0, scale: 0 }}
                animate={{
                  left: ['0%', '100%'],
                  scale: [0, 1, 1, 0],
                }}
                transition={{
                  duration: 1.5,
                  times: [0, 0.1, 0.9, 1],
                }}
                exit={{ opacity: 0 }}
              >
                {bit.received}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Receiver */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-16 h-24 bg-paper rounded-lg flex flex-col items-center justify-center border border-border">
          <span className="w-8 h-8 rounded-full bg-accent text-white text-sm font-semibold flex items-center justify-center">R</span>
          <span className="text-xs text-ink-muted mt-1">Receiver</span>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4 mb-6">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span className="text-ink-muted">Error Rate (Noise)</span>
            <span className="font-mono text-primary">{(errorRate * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="0.5"
            step="0.01"
            value={errorRate}
            onChange={(e) => setErrorRate(parseFloat(e.target.value))}
            className="w-full accent-accent"
          />
          <div className="flex justify-between text-xs text-ink-muted">
            <span>Perfect</span>
            <span>Random (50%)</span>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
              isRunning
                ? 'bg-highlight text-white hover:bg-highlight/90'
                : 'bg-primary text-white hover:bg-primary/90'
            }`}
            onClick={() => setIsRunning(!isRunning)}
          >
            {isRunning ? 'Stop' : 'Start Transmission'}
          </button>
          <button
            className="px-4 py-2 bg-surface border border-border hover:bg-paper rounded-lg transition-colors"
            onClick={sendBit}
            disabled={isRunning}
          >
            Send 1 Bit
          </button>
          <button
            className="px-4 py-2 bg-surface border border-border hover:bg-paper rounded-lg transition-colors"
            onClick={reset}
          >
            Reset
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="p-4 panel text-center">
          <div className="text-2xl font-mono font-bold text-primary">
            {stats.sent}
          </div>
          <div className="text-xs text-ink-muted">Bits Sent</div>
        </div>
        <div className="p-4 panel text-center">
          <div className="text-2xl font-mono font-bold text-highlight">
            {stats.errors}
          </div>
          <div className="text-xs text-ink-muted">Errors</div>
        </div>
        <div className="p-4 panel text-center">
          <div className="text-2xl font-mono font-bold text-secondary">
            {stats.sent > 0 ? ((stats.errors / stats.sent) * 100).toFixed(1) : 0}%
          </div>
          <div className="text-xs text-ink-muted">Error Rate</div>
        </div>
      </div>

      {/* Channel Capacity */}
      <div className="p-6 panel border-l-4 border-accent">
        <h4 className="text-sm font-medium text-ink mb-2">
          Channel Capacity (Shannon's Limit)
        </h4>
        <div className="flex items-baseline gap-2">
          <motion.span
            className="text-4xl font-mono font-bold text-primary"
            key={capacity.toFixed(3)}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
          >
            {capacity.toFixed(3)}
          </motion.span>
          <span className="text-ink-muted">bits per transmission</span>
        </div>
        <p className="mt-3 text-sm text-ink-muted">
          {errorRate === 0
            ? 'Perfect channel! You can transmit 1 full bit per transmission.'
            : errorRate >= 0.5
            ? 'Channel is useless - output is completely random!'
            : `With ${(errorRate * 100).toFixed(0)}% noise, you can reliably transmit at most ${capacity.toFixed(3)} bits per channel use.`}
        </p>
      </div>

      {/* Bit history */}
      {bits.length > 0 && (
        <div className="mt-6 p-4 panel">
          <h4 className="text-sm font-medium text-secondary mb-2">
            Recent Transmissions
          </h4>
          <div className="flex flex-wrap gap-1">
            {bits.slice(-20).map((bit) => (
              <motion.div
                key={bit.id}
                className={`w-8 h-8 rounded flex flex-col items-center justify-center text-xs ${
                  bit.flipped ? 'bg-highlight/15' : 'bg-accent/15'
                }`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
              >
                <span className="text-ink-muted">{bit.transmitted}</span>
                <span
                  className={bit.flipped ? 'text-highlight font-bold' : 'text-accent font-bold'}
                >
                  {bit.received}
                </span>
              </motion.div>
            ))}
          </div>
          <div className="flex gap-4 mt-2 text-xs text-ink-muted">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-accent/20 rounded" /> Correct
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 bg-highlight/20 rounded" /> Flipped
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
