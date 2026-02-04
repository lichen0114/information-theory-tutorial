import { motion } from 'framer-motion';
import { useState } from 'react';

interface FormulaHighlightProps {
  formula: string;
  explanations: Record<string, string>;
  className?: string;
}

export function FormulaHighlight({
  formula,
  explanations,
  className = '',
}: FormulaHighlightProps) {
  const [activeSymbol, setActiveSymbol] = useState<string | null>(null);

  // Parse formula and wrap symbols
  const parts = formula.split(/(\{[^}]+\})/g);

  return (
    <div className={`relative ${className}`}>
      <div className="text-xl font-mono flex flex-wrap items-center justify-center gap-1">
        {parts.map((part, i) => {
          if (part.startsWith('{') && part.endsWith('}')) {
            const symbol = part.slice(1, -1);
            const explanation = explanations[symbol];
            const isActive = activeSymbol === symbol;

            return (
              <motion.span
                key={i}
                className={`px-2 py-1 rounded cursor-pointer transition-colors border ${
                  isActive
                    ? 'bg-paper border-accent text-ink'
                    : 'border-transparent text-ink-muted hover:bg-paper hover:border-border'
                }`}
                onMouseEnter={() => setActiveSymbol(symbol)}
                onMouseLeave={() => setActiveSymbol(null)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {symbol}
                {explanation && isActive && (
                  <motion.div
                    className="absolute left-1/2 -translate-x-1/2 mt-2 px-3 py-2 bg-ink text-paper text-sm rounded-lg shadow-lg z-10 whitespace-nowrap"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    {explanation}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-ink rotate-45" />
                  </motion.div>
                )}
              </motion.span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </div>
    </div>
  );
}

interface FormulaRevealProps {
  children: React.ReactNode;
  title?: string;
  defaultOpen?: boolean;
}

export function FormulaReveal({
  children,
  title = 'Show the math',
  defaultOpen = false,
}: FormulaRevealProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <button
        className="w-full px-4 py-3 flex items-center justify-between bg-surface hover:bg-paper transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-sm font-medium text-secondary">{title}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        >
          <svg
            className="w-5 h-5 text-ink-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </motion.span>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? 'auto' : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="overflow-hidden"
      >
        <div className="px-4 py-4 border-t border-border bg-surface">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

interface MathBlockProps {
  children: string;
  description?: string;
}

export function MathBlock({ children, description }: MathBlockProps) {
  return (
    <div className="my-4 p-4 bg-paper rounded-lg text-center border border-border">
      <div className="text-xl font-mono text-ink">{children}</div>
      {description && (
        <p className="mt-2 text-sm text-ink-muted">{description}</p>
      )}
    </div>
  );
}
