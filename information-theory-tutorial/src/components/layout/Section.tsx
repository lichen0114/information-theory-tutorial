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
      className={`my-8 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="panel p-6 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: 'linear-gradient(90deg, var(--primary), var(--accent))' }}
        />
        {title && (
          <h3 className="text-lg font-semibold text-ink mb-2">
            {title}
          </h3>
        )}
        {description && (
          <p className="text-sm text-ink-muted mb-4">{description}</p>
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
        lead ? 'text-lg md:text-xl text-ink-muted leading-relaxed' : 'text-ink'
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
    1: 'text-4xl md:text-5xl font-semibold mb-6',
    2: 'text-2xl md:text-3xl font-semibold mb-4',
    3: 'text-xl font-semibold mb-3',
  };

  const baseClass = `text-ink ${sizes[level]} ${className} font-serif`;

  if (level === 1) {
    return <h1 className={baseClass}>{children}</h1>;
  }
  if (level === 3) {
    return (
      <h3 className={baseClass}>
        {children}
      </h3>
    );
  }
  return (
    <h2 className={baseClass}>
      {children}
    </h2>
  );
}
