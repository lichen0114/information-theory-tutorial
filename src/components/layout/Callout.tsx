import { motion } from 'framer-motion';

type CalloutType = 'info' | 'tip' | 'warning' | 'insight';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const calloutStyles: Record<CalloutType, { bg: string; border: string; icon: string; iconBg: string }> = {
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    icon: 'ℹ️',
    iconBg: 'bg-blue-100',
  },
  tip: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    icon: '💡',
    iconBg: 'bg-green-100',
  },
  warning: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    icon: '⚠️',
    iconBg: 'bg-amber-100',
  },
  insight: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    icon: '✨',
    iconBg: 'bg-purple-100',
  },
};

export function Callout({
  type = 'info',
  title,
  children,
  className = '',
}: CalloutProps) {
  const styles = calloutStyles[type];

  return (
    <motion.div
      className={`my-6 p-4 rounded-lg border ${styles.bg} ${styles.border} ${className}`}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex gap-3">
        <span
          className={`w-8 h-8 flex items-center justify-center rounded-full ${styles.iconBg} flex-shrink-0`}
        >
          {styles.icon}
        </span>
        <div className="flex-1">
          {title && (
            <h4 className="font-semibold text-text mb-1">{title}</h4>
          )}
          <div className="text-sm text-secondary leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

interface KeyInsightProps {
  children: React.ReactNode;
  className?: string;
}

export function KeyInsight({ children, className = '' }: KeyInsightProps) {
  return (
    <motion.div
      className={`my-8 p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-l-4 border-primary rounded-r-lg ${className}`}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <div className="flex items-start gap-3">
        <span className="text-2xl">🔑</span>
        <div>
          <h4 className="font-semibold text-primary mb-2">Key Insight</h4>
          <p className="text-text leading-relaxed">{children}</p>
        </div>
      </div>
    </motion.div>
  );
}

interface QuoteProps {
  children: React.ReactNode;
  author?: string;
  className?: string;
}

export function Quote({ children, author, className = '' }: QuoteProps) {
  return (
    <blockquote
      className={`my-6 pl-4 border-l-2 border-muted italic text-secondary ${className}`}
    >
      <p className="mb-2">{children}</p>
      {author && <cite className="text-sm not-italic text-muted">— {author}</cite>}
    </blockquote>
  );
}
