import { motion } from 'framer-motion';

type CalloutType = 'info' | 'tip' | 'warning' | 'insight';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const calloutStyles: Record<CalloutType, {
  border: string;
  dot: string;
  title: string;
  bg: string;
}> = {
  info: {
    border: 'border-primary',
    dot: 'bg-primary',
    title: 'text-ink',
    bg: 'rgba(29, 53, 87, 0.04)',
  },
  tip: {
    border: 'border-accent',
    dot: 'bg-accent',
    title: 'text-ink',
    bg: 'rgba(15, 118, 110, 0.04)',
  },
  warning: {
    border: 'border-highlight',
    dot: 'bg-highlight',
    title: 'text-ink',
    bg: 'rgba(176, 137, 46, 0.04)',
  },
  insight: {
    border: 'border-primary',
    dot: 'bg-primary',
    title: 'text-ink',
    bg: 'rgba(29, 53, 87, 0.04)',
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
      className={`my-6 p-5 panel border-l-4 ${styles.border} ${className}`}
      style={{ background: styles.bg }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex gap-4">
        <div className="flex items-center pt-1">
          <span className={`w-2.5 h-2.5 rounded-full ${styles.dot}`} />
        </div>
        <div className="flex-1 pt-0.5">
          {title && (
            <h4 className={`font-semibold ${styles.title} mb-1.5`}>{title}</h4>
          )}
          <div className="text-sm text-ink-muted leading-relaxed">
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
      className={`my-8 p-6 panel border-l-4 border-accent ${className}`}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex items-center justify-center rounded-full bg-accent text-white flex-shrink-0">
          <span className="text-sm font-semibold">KI</span>
        </div>
        <div>
          <h4 className="font-semibold text-ink mb-2">Key Insight</h4>
          <p className="text-ink leading-relaxed">{children}</p>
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
      className={`my-6 pl-5 border-l-2 border-accent italic text-ink-muted ${className}`}
    >
      <p className="mb-2 text-ink-muted">{children}</p>
      {author && <cite className="text-sm not-italic text-ink-muted">— {author}</cite>}
    </blockquote>
  );
}
