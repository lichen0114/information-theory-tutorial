import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Bit {
  id: number;
  value: 0 | 1;
  x: number;
}

interface FlowingBitsProps {
  speed?: number;
  density?: number;
  height?: number;
  bitProbability?: number;
  paused?: boolean;
}

export function FlowingBits({
  speed = 50,
  density = 0.3,
  height = 40,
  bitProbability = 0.5,
  paused = false,
}: FlowingBitsProps) {
  const [bits, setBits] = useState<Bit[]>([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    if (paused) return;

    const interval = setInterval(() => {
      if (Math.random() < density) {
        const newBit: Bit = {
          id: nextId,
          value: Math.random() < bitProbability ? 1 : 0,
          x: -20,
        };
        setBits((prev) => [...prev.slice(-50), newBit]);
        setNextId((prev) => prev + 1);
      }
    }, 1000 / speed);

    return () => clearInterval(interval);
  }, [speed, density, bitProbability, paused, nextId]);

  return (
    <div
      className="relative overflow-hidden bg-ink rounded-lg"
      style={{ height }}
    >
      {bits.map((bit) => (
        <motion.span
          key={bit.id}
          className={`absolute font-mono text-lg font-bold ${
            bit.value === 1 ? 'text-paper' : 'text-paper/60'
          }`}
          style={{ top: height / 2 - 12 }}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 400, opacity: [0, 1, 1, 0] }}
          transition={{
            duration: 4,
            ease: 'linear',
          }}
          onAnimationComplete={() => {
            setBits((prev) => prev.filter((b) => b.id !== bit.id));
          }}
        >
          {bit.value}
        </motion.span>
      ))}
    </div>
  );
}

interface BitStreamProps {
  bits: string;
  highlightIndex?: number;
  animateIn?: boolean;
}

export function BitStream({
  bits,
  highlightIndex = -1,
  animateIn = true,
}: BitStreamProps) {
  return (
    <div className="flex gap-1 font-mono text-lg overflow-x-auto py-2">
      {bits.split('').map((bit, i) => (
        <motion.span
          key={i}
          className={`px-1.5 py-0.5 rounded ${
            i === highlightIndex
              ? 'bg-accent text-white'
              : bit === '1'
              ? 'bg-primary/20 text-primary'
              : 'bg-paper text-ink-muted'
          }`}
          initial={animateIn ? { opacity: 0, y: -10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
        >
          {bit}
        </motion.span>
      ))}
    </div>
  );
}

interface AnimatedBitCounterProps {
  value: number;
  label?: string;
  unit?: string;
}

export function AnimatedBitCounter({
  value,
  label,
  unit = 'bits',
}: AnimatedBitCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const steps = 20;
    const stepDuration = 300 / steps;
    const stepValue = (value - displayValue) / steps;

    let step = 0;
    const interval = setInterval(() => {
      step++;
      if (step >= steps) {
        setDisplayValue(value);
        clearInterval(interval);
      } else {
        setDisplayValue((prev) => prev + stepValue);
      }
    }, stepDuration);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <div className="flex flex-col items-center">
      {label && <span className="text-sm text-ink-muted mb-1">{label}</span>}
      <div className="flex items-baseline gap-1">
        <motion.span
          className="text-3xl font-mono font-bold text-primary"
          key={Math.floor(displayValue * 100)}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          {displayValue.toFixed(2)}
        </motion.span>
        <span className="text-sm text-ink-muted">{unit}</span>
      </div>
    </div>
  );
}
