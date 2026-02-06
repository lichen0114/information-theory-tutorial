import { motion } from 'framer-motion';

interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  bgColor?: string;
  showLabel?: boolean;
  label?: string;
}

export function ProgressRing({
  progress,
  size = 120,
  strokeWidth = 8,
  color = '#1D3557',
  bgColor = '#E4E7EC',
  showLabel = true,
  label,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={bgColor}
          strokeWidth={strokeWidth}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
          style={{ strokeDasharray: circumference }}
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-ink"
            key={Math.round(progress)}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            {Math.round(progress)}%
          </motion.span>
          {label && <span className="text-xs text-ink-muted">{label}</span>}
        </div>
      )}
    </div>
  );
}

interface GaugeProps {
  value: number;
  min?: number;
  max?: number;
  label?: string;
  unit?: string;
  size?: number;
  color?: string;
  showTicks?: boolean;
}

export function Gauge({
  value,
  min = 0,
  max = 1,
  label,
  unit = '',
  size = 160,
  color = '#1D3557',
  showTicks = true,
}: GaugeProps) {
  const normalizedValue = (value - min) / (max - min);
  const angle = -135 + normalizedValue * 270; // -135 to 135 degrees

  const radius = size / 2 - 20;
  const tickRadius = radius + 10;

  // Generate tick marks — use polarToCartesian so ticks align with the arc
  const ticks = showTicks
    ? [0, 0.25, 0.5, 0.75, 1].map((t) => {
        const tickAngle = -135 + t * 270;
        const tickValue = min + t * (max - min);
        const inner = polarToCartesian(size / 2, size / 2, radius - 5, tickAngle);
        const outer = polarToCartesian(size / 2, size / 2, radius, tickAngle);
        const labelPos = polarToCartesian(size / 2, size / 2, tickRadius, tickAngle);
        return {
          x1: inner.x, y1: inner.y,
          x2: outer.x, y2: outer.y,
          labelX: labelPos.x, labelY: labelPos.y,
          value: tickValue,
        };
      })
    : [];

  return (
    <div className="relative inline-flex flex-col items-center">
      <svg width={size} height={size * 0.85} className="overflow-visible">
        {/* Background arc */}
        <path
          d={describeArc(size / 2, size / 2, radius, -135, 135)}
          fill="none"
          stroke="#E4E7EC"
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Value arc */}
        <motion.path
          d={describeArc(size / 2, size / 2, radius, -135, angle)}
          fill="none"
          stroke={color}
          strokeWidth={8}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        />

        {/* Tick marks */}
        {ticks.map((tick, i) => (
          <g key={i}>
            <line
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              stroke="#7A8798"
              strokeWidth={2}
            />
            <text
              x={tick.labelX}
              y={tick.labelY}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-ink-muted"
            >
              {tick.value.toFixed(1)}
            </text>
          </g>
        ))}

        {/* Needle */}
        <motion.line
          x1={size / 2}
          y1={size / 2}
          x2={size / 2}
          y2={size / 2 - radius + 15}
          stroke={color}
          strokeWidth={3}
          strokeLinecap="round"
          style={{ transformOrigin: `${size / 2}px ${size / 2}px` }}
          animate={{ rotate: angle }}
          transition={{ type: 'spring', stiffness: 200, damping: 25 }}
        />

        {/* Center dot */}
        <circle cx={size / 2} cy={size / 2} r={6} fill={color} />
      </svg>

      <div className="text-center -mt-2">
        <motion.span
          className="text-2xl font-mono font-bold"
          style={{ color }}
          key={value.toFixed(2)}
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
        >
          {value.toFixed(2)}
        </motion.span>
        {unit && <span className="text-sm text-ink-muted ml-1">{unit}</span>}
        {label && <p className="text-sm text-ink-muted mt-1">{label}</p>}
      </div>
    </div>
  );
}

// Helper function to describe an SVG arc
function describeArc(
  x: number,
  y: number,
  radius: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(x, y, radius, endAngle);
  const end = polarToCartesian(x, y, radius, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? 0 : 1;

  return [
    'M',
    start.x,
    start.y,
    'A',
    radius,
    radius,
    0,
    largeArcFlag,
    0,
    end.x,
    end.y,
  ].join(' ');
}

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angleInDegrees: number
) {
  const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180;
  return {
    x: centerX + radius * Math.cos(angleInRadians),
    y: centerY + radius * Math.sin(angleInRadians),
  };
}
