import { motion } from 'framer-motion';

type CalloutType = 'info' | 'tip' | 'warning' | 'insight';

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}

const calloutStyles: Record<CalloutType, {
  gradient: string;
  border: string;
  icon: string;
  iconGradient: string;
  titleColor: string;
}> = {
  info: {
    gradient: 'from-blue-50/80 to-indigo-50/80',
    border: 'border-l-blue-500',
    icon: 'ℹ️',
    iconGradient: 'from-blue-500 to-indigo-600',
    titleColor: 'text-blue-800',
  },
  tip: {
    gradient: 'from-emerald-50/80 to-teal-50/80',
    border: 'border-l-emerald-500',
    icon: '💡',
    iconGradient: 'from-emerald-500 to-teal-600',
    titleColor: 'text-emerald-800',
  },
  warning: {
    gradient: 'from-amber-50/80 to-orange-50/80',
    border: 'border-l-amber-500',
    icon: '⚠️',
    iconGradient: 'from-amber-500 to-orange-600',
    titleColor: 'text-amber-800',
  },
  insight: {
    gradient: 'from-purple-50/80 to-violet-50/80',
    border: 'border-l-purple-500',
    icon: '✨',
    iconGradient: 'from-purple-500 to-violet-600',
    titleColor: 'text-purple-800',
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
      className={`my-6 p-5 rounded-xl bg-gradient-to-br ${styles.gradient} backdrop-blur-sm border-l-4 ${styles.border} shadow-sm ${className}`}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex gap-4">
        <div className={`w-9 h-9 flex items-center justify-center rounded-xl bg-gradient-to-br ${styles.iconGradient} shadow-md flex-shrink-0`}>
          <span className="text-white text-sm">{styles.icon}</span>
        </div>
        <div className="flex-1 pt-0.5">
          {title && (
            <h4 className={`font-semibold ${styles.titleColor} mb-1.5`}>{title}</h4>
          )}
          <div className="text-sm text-slate-600 leading-relaxed">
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
      className={`my-8 p-6 bg-gradient-to-r from-primary-50/80 via-violet-50/80 to-sky-50/80 backdrop-blur-sm border-l-4 border-primary-500 rounded-r-xl shadow-sm ${className}`}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 shadow-lg shadow-primary-500/30 flex-shrink-0">
          <span className="text-lg">🔑</span>
        </div>
        <div>
          <h4 className="font-semibold text-gradient mb-2">Key Insight</h4>
          <p className="text-slate-700 leading-relaxed">{children}</p>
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
      className={`my-6 pl-5 border-l-2 border-gradient-to-b from-primary-400 to-violet-400 italic text-slate-500 ${className}`}
      style={{
        borderImage: 'linear-gradient(to bottom, #818cf8, #a78bfa) 1',
      }}
    >
      <p className="mb-2 text-slate-600">{children}</p>
      {author && <cite className="text-sm not-italic text-muted">— {author}</cite>}
    </blockquote>
  );
}
