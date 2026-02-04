import { motion } from 'framer-motion';

interface AnimatedBarProps {
  value: number;
  maxValue?: number;
  label?: string;
  sublabel?: string;
  color?: string;
  height?: number;
  showValue?: boolean;
  delay?: number;
  horizontal?: boolean;
}

export function AnimatedBar({
  value,
  maxValue = 1,
  label,
  sublabel,
  color = 'bg-primary',
  height = 120,
  showValue = true,
  delay = 0,
  horizontal = false,
}: AnimatedBarProps) {
  const percentage = Math.min(100, (value / maxValue) * 100);

  if (horizontal) {
    return (
      <div className="flex items-center gap-3 w-full">
        {label && (
          <span className="text-sm font-medium text-secondary min-w-[60px]">
            {label}
          </span>
        )}
        <div className="flex-1 h-8 bg-paper border border-border rounded-lg overflow-hidden relative">
          <motion.div
            className={`h-full ${color} rounded-lg`}
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
              delay,
            }}
          />
          {showValue && (
            <motion.span
              className="absolute right-2 top-1/2 -translate-y-1/2 text-sm font-mono text-secondary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 0.2 }}
            >
              {(value * 100).toFixed(1)}%
            </motion.span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className="relative bg-paper border border-border rounded-lg overflow-hidden w-12"
        style={{ height }}
      >
        <motion.div
          className={`absolute bottom-0 left-0 right-0 ${color} rounded-lg`}
          initial={{ height: 0 }}
          animate={{ height: `${percentage}%` }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            delay,
          }}
        />
      </div>
      {label && (
        <span className="text-sm font-medium text-ink">{label}</span>
      )}
      {sublabel && (
        <span className="text-xs text-ink-muted font-mono">{sublabel}</span>
      )}
      {showValue && (
        <motion.span
          className="text-sm font-mono text-secondary"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 0.2 }}
        >
          {(value * 100).toFixed(0)}%
        </motion.span>
      )}
    </div>
  );
}

interface BarChartProps {
  values: number[];
  labels?: string[];
  maxValue?: number;
  color?: string;
  height?: number;
  gap?: number;
}

export function BarChart({
  values,
  labels,
  maxValue,
  color = 'bg-primary',
  height = 120,
  gap = 4,
}: BarChartProps) {
  const max = maxValue ?? Math.max(...values, 0.001);

  return (
    <div className="flex items-end justify-center" style={{ gap }}>
      {values.map((value, index) => (
        <AnimatedBar
          key={index}
          value={value}
          maxValue={max}
          label={labels?.[index]}
          color={color}
          height={height}
          showValue={false}
          delay={index * 0.05}
        />
      ))}
    </div>
  );
}
