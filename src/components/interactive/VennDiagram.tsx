import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  entropy,
  jointEntropy,
  mutualInformation,
  marginalX,
  marginalY,
  conditionalEntropy,
} from '../../utils/entropy';
import { createJointDistribution } from '../../utils/distributions';

interface VennDiagramProps {
  className?: string;
}

export function VennDiagram({ className = '' }: VennDiagramProps) {
  const [pX, setPX] = useState(0.5);
  const [pY, setPY] = useState(0.5);
  const [correlation, setCorrelation] = useState(0.5);

  const jointProbs = useMemo(
    () => createJointDistribution(pX, pY, correlation),
    [pX, pY, correlation]
  );

  const hX = entropy(marginalX(jointProbs));
  const hY = entropy(marginalY(jointProbs));
  const hXY = jointEntropy(jointProbs);
  const iXY = mutualInformation(jointProbs);
  const hXGivenY = conditionalEntropy(jointProbs);
  const hYGivenX = hXY - hX;

  // Visual sizing based on entropy values
  const scale = 60;
  const radiusX = Math.sqrt(hX) * scale;
  const radiusY = Math.sqrt(hY) * scale;
  const overlap = Math.sqrt(iXY) * scale;

  const centerX1 = 150;
  const centerX2 = 150 + radiusX + radiusY - overlap * 2;
  const centerY = 120;

  return (
    <div className={`w-full max-w-2xl ${className}`}>
      {/* Venn diagram */}
      <div className="relative h-64 mb-6">
        <svg width="100%" height="100%" viewBox="0 0 350 240" className="overflow-visible">
          {/* Definitions for gradients */}
          <defs>
            <linearGradient id="xGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
            </linearGradient>
            <linearGradient id="yGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* X circle */}
          <motion.circle
            cx={centerX1}
            cy={centerY}
            r={radiusX}
            fill="url(#xGradient)"
            stroke="#3b82f6"
            strokeWidth="2"
            animate={{ r: radiusX, cx: centerX1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          />

          {/* Y circle */}
          <motion.circle
            cx={centerX2}
            cy={centerY}
            r={radiusY}
            fill="url(#yGradient)"
            stroke="#f59e0b"
            strokeWidth="2"
            animate={{ r: radiusY, cx: centerX2 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          />

          {/* Labels */}
          <text x={centerX1 - 30} y={centerY + 5} className="text-lg font-bold fill-blue-700">
            H(X)
          </text>
          <text x={centerX2 + 15} y={centerY + 5} className="text-lg font-bold fill-amber-700">
            H(Y)
          </text>

          {iXY > 0.05 && (
            <text
              x={(centerX1 + centerX2) / 2}
              y={centerY + 5}
              textAnchor="middle"
              className="text-sm font-bold fill-purple-700"
            >
              I(X;Y)
            </text>
          )}
        </svg>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm text-muted mb-1">P(X=1)</label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={pX}
            onChange={(e) => setPX(parseFloat(e.target.value))}
            className="w-full accent-blue-600"
          />
          <div className="text-sm font-mono text-center">{pX.toFixed(2)}</div>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">Correlation</label>
          <input
            type="range"
            min="-0.9"
            max="0.9"
            step="0.05"
            value={correlation}
            onChange={(e) => setCorrelation(parseFloat(e.target.value))}
            className="w-full accent-purple-600"
          />
          <div className="text-sm font-mono text-center">{correlation.toFixed(2)}</div>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">P(Y=1)</label>
          <input
            type="range"
            min="0.1"
            max="0.9"
            step="0.05"
            value={pY}
            onChange={(e) => setPY(parseFloat(e.target.value))}
            className="w-full accent-amber-600"
          />
          <div className="text-sm font-mono text-center">{pY.toFixed(2)}</div>
        </div>
      </div>

      {/* Entropy values */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <div className="p-3 bg-blue-50 rounded-lg text-center">
          <div className="text-xs text-blue-600 mb-1">H(X)</div>
          <div className="text-xl font-mono font-bold text-blue-700">
            {hX.toFixed(3)}
          </div>
        </div>
        <div className="p-3 bg-amber-50 rounded-lg text-center">
          <div className="text-xs text-amber-600 mb-1">H(Y)</div>
          <div className="text-xl font-mono font-bold text-amber-700">
            {hY.toFixed(3)}
          </div>
        </div>
        <div className="p-3 bg-purple-50 rounded-lg text-center">
          <div className="text-xs text-purple-600 mb-1">I(X;Y)</div>
          <motion.div
            className="text-xl font-mono font-bold text-purple-700"
            key={iXY.toFixed(3)}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
          >
            {iXY.toFixed(3)}
          </motion.div>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg text-center">
          <div className="text-xs text-slate-600 mb-1">H(X,Y)</div>
          <div className="text-xl font-mono font-bold text-slate-700">
            {hXY.toFixed(3)}
          </div>
        </div>
        <div className="p-3 bg-blue-50/50 rounded-lg text-center">
          <div className="text-xs text-blue-600 mb-1">H(X|Y)</div>
          <div className="text-xl font-mono font-bold text-blue-600">
            {hXGivenY.toFixed(3)}
          </div>
        </div>
        <div className="p-3 bg-amber-50/50 rounded-lg text-center">
          <div className="text-xs text-amber-600 mb-1">H(Y|X)</div>
          <div className="text-xl font-mono font-bold text-amber-600">
            {hYGivenX.toFixed(3)}
          </div>
        </div>
      </div>

      {/* Key relationships */}
      <div className="mt-4 p-4 bg-surface rounded-xl text-sm space-y-2">
        <div className="flex justify-between">
          <span>H(X) + H(Y) - I(X;Y)</span>
          <span className="font-mono">
            {hX.toFixed(3)} + {hY.toFixed(3)} - {iXY.toFixed(3)} ={' '}
            <span className="font-bold">{hXY.toFixed(3)}</span>
          </span>
        </div>
        <div className="text-muted text-center">
          = H(X,Y) ✓
        </div>
      </div>

      <p className="mt-4 text-sm text-muted text-center">
        {iXY < 0.1
          ? 'X and Y are nearly independent - knowing one tells you little about the other.'
          : iXY > 0.5
          ? 'X and Y are strongly related - knowing one greatly reduces uncertainty about the other!'
          : 'X and Y share some information.'}
      </p>
    </div>
  );
}
