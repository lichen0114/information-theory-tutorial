import { motion } from 'framer-motion';

interface ProbabilityAreaProps {
  probabilities: number[];
  labels?: string[];
  colors?: string[];
  size?: number;
  showLabels?: boolean;
}

const defaultColors = [
  '#2563eb', // blue
  '#f59e0b', // amber
  '#10b981', // emerald
  '#8b5cf6', // violet
  '#ef4444', // red
  '#06b6d4', // cyan
  '#ec4899', // pink
  '#84cc16', // lime
];

export function ProbabilityArea({
  probabilities,
  labels,
  colors = defaultColors,
  size = 200,
  showLabels = true,
}: ProbabilityAreaProps) {
  // Calculate areas as squares with proportional areas
  const totalArea = size * size;
  const areas = probabilities.map((p) => p * totalArea);
  const sides = areas.map((a) => Math.sqrt(a));

  // Position squares in a treemap-like layout
  let x = 0;
  let y = 0;
  let rowHeight = 0;
  const positions: { x: number; y: number; side: number }[] = [];

  for (let i = 0; i < sides.length; i++) {
    if (x + sides[i] > size) {
      x = 0;
      y += rowHeight + 4;
      rowHeight = 0;
    }
    positions.push({ x, y, side: sides[i] });
    x += sides[i] + 4;
    rowHeight = Math.max(rowHeight, sides[i]);
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="overflow-visible">
        {positions.map((pos, i) => (
          <motion.g key={i}>
            <motion.rect
              x={pos.x}
              y={pos.y}
              width={0}
              height={0}
              rx={4}
              fill={colors[i % colors.length]}
              initial={{ width: 0, height: 0 }}
              animate={{ width: pos.side, height: pos.side }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
                delay: i * 0.1,
              }}
            />
            {showLabels && pos.side > 30 && (
              <motion.text
                x={pos.x + pos.side / 2}
                y={pos.y + pos.side / 2}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize={Math.min(14, pos.side * 0.3)}
                fontWeight={500}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                {labels?.[i] || `${(probabilities[i] * 100).toFixed(0)}%`}
              </motion.text>
            )}
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

interface ProbabilityCirclesProps {
  probabilities: number[];
  labels?: string[];
  colors?: string[];
  maxRadius?: number;
}

export function ProbabilityCircles({
  probabilities,
  labels,
  colors = defaultColors,
  maxRadius = 60,
}: ProbabilityCirclesProps) {
  const maxProb = Math.max(...probabilities);

  return (
    <div className="flex items-end justify-center gap-6">
      {probabilities.map((p, i) => {
        const radius = Math.sqrt(p / maxProb) * maxRadius;
        return (
          <div key={i} className="flex flex-col items-center gap-2">
            <motion.div
              className="rounded-full flex items-center justify-center"
              style={{
                backgroundColor: colors[i % colors.length],
                width: maxRadius * 2,
                height: maxRadius * 2,
              }}
              initial={{ scale: 0 }}
              animate={{ scale: radius / maxRadius }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 25,
                delay: i * 0.1,
              }}
            >
              <span className="text-white font-mono text-sm">
                {(p * 100).toFixed(0)}%
              </span>
            </motion.div>
            {labels?.[i] && (
              <span className="text-sm text-secondary">{labels[i]}</span>
            )}
          </div>
        );
      })}
    </div>
  );
}
