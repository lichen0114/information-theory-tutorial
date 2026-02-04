import { motion } from 'framer-motion';
import { useRef } from 'react';
import { useInView } from '../../hooks/useScrollProgress';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Section({ children, className = '', delay = 0 }: SectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { isInView } = useInView(ref, { threshold: 0.1, once: true });

  return (
    <motion.section
      ref={ref}
      className={`py-8 ${className}`}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.section>
  );
}

interface InteractiveSectionProps {
  children: React.ReactNode;
  title?: string;
  description?: string;
  className?: string;
}

export function InteractiveSection({
  children,
  title,
  description,
  className = '',
}: InteractiveSectionProps) {
  return (
    <motion.div
      className={`relative my-8 group ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {/* Outer glow effect on hover */}
      <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 via-violet-500/20 to-sky-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Main card with glassmorphism */}
      <div className="relative p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden">
        {/* Top gradient accent line */}
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-primary-400/50 to-transparent" />

        {title && (
          <h3 className="text-lg font-semibold text-slate-800 mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
            {title}
          </h3>
        )}
        {description && (
          <p className="text-sm text-muted mb-4">{description}</p>
        )}
        <div className="flex flex-col items-center">{children}</div>
      </div>
    </motion.div>
  );
}

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
  lead?: boolean;
}

export function Paragraph({ children, className = '', lead = false }: ParagraphProps) {
  return (
    <p
      className={`mb-4 ${
        lead ? 'text-xl text-secondary leading-relaxed' : 'text-slate-700'
      } ${className}`}
    >
      {children}
    </p>
  );
}

interface HeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3;
  className?: string;
}

export function Heading({ children, level = 2, className = '' }: HeadingProps) {
  const sizes = {
    1: 'text-4xl md:text-5xl font-bold mb-6',
    2: 'text-2xl md:text-3xl font-semibold mb-4',
    3: 'text-xl font-semibold mb-3',
  };

  const baseClass = `text-slate-800 ${sizes[level]} ${className}`;

  if (level === 1) {
    return <h1 className={baseClass}>{children}</h1>;
  }
  if (level === 3) {
    return (
      <h3 className={baseClass}>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
          {children}
        </span>
      </h3>
    );
  }
  return (
    <h2 className={baseClass}>
      <span className="flex items-center gap-3">
        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-violet-500" />
        {children}
      </span>
    </h2>
  );
}
