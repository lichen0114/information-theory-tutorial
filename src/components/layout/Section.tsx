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
    <div
      className={`my-8 p-6 bg-surface rounded-xl border border-slate-200 ${className}`}
    >
      {title && (
        <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-muted mb-4">{description}</p>
      )}
      <div className="flex flex-col items-center">{children}</div>
    </div>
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
        lead ? 'text-xl text-secondary leading-relaxed' : 'text-text'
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

  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  return (
    <Tag className={`text-text ${sizes[level]} ${className}`}>
      {children}
    </Tag>
  );
}
