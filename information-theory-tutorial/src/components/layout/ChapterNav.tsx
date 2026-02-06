import { motion } from 'framer-motion';
import { useState } from 'react';

interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
}

const chapters: Chapter[] = [
  { id: 'chapter-1', number: 1, title: 'The Surprise Game', subtitle: 'What is Information?' },
  { id: 'chapter-2', number: 2, title: 'How Much Uncertainty?', subtitle: 'Measuring with Entropy' },
  { id: 'chapter-3', number: 3, title: 'Compressing Messages', subtitle: 'Encoding Information' },
  { id: 'chapter-4', number: 4, title: 'When You\'re Wrong', subtitle: 'Cross-Entropy & KL Divergence' },
  { id: 'chapter-5', number: 5, title: 'Two Things at Once', subtitle: 'Joint Entropy' },
  { id: 'chapter-6', number: 6, title: 'What Do You Learn?', subtitle: 'Mutual Information' },
  { id: 'chapter-7', number: 7, title: 'Noisy Telephone', subtitle: 'Channel Capacity' },
];

interface ChapterNavProps {
  currentChapter?: string;
  onChapterSelect?: (id: string) => void;
}

export function ChapterNav({ currentChapter, onChapterSelect }: ChapterNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id: string) => {
    onChapterSelect?.(id);
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Mobile toggle */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden panel p-2 shadow-sm"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          className="w-5 h-5 text-primary"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
          />
        </svg>
      </button>

      {/* Sidebar */}
      <motion.nav
        className={`fixed left-0 top-0 h-full w-64 bg-surface border-r border-border z-40 overflow-y-auto
          ${isOpen ? 'block' : 'hidden'} lg:block`}
        initial={{ x: -264 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="p-6">
          {/* Logo area */}
          <div className="mb-6">
            <div className="smallcaps text-xs mb-2">Interactive Tutorial</div>
            <h1 className="text-lg font-serif text-ink">
              Information Theory
            </h1>
          </div>

          <div className="h-px mb-6" style={{ background: 'var(--border)' }} />

          <div className="space-y-2">
            {chapters.map((chapter) => {
              const isActive = currentChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  onClick={() => handleSelect(chapter.id)}
                  className={`w-full text-left px-3 py-3 border-l-2 transition-all rounded-r-lg ${
                    isActive
                      ? 'bg-paper border-primary'
                      : 'border-transparent hover:bg-paper/60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-primary text-white shadow-sm'
                          : 'border border-border text-ink-muted'
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className={`font-medium text-sm truncate ${
                        isActive ? 'text-ink' : 'text-ink-muted'
                      }`}>
                        {chapter.title}
                      </div>
                      <div className="text-xs text-ink-muted truncate mt-0.5">
                        {chapter.subtitle}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </motion.nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-ink/20 z-30 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}

interface ChapterHeaderProps {
  number: number;
  title: string;
  subtitle?: string;
  hook?: string;
}

export function ChapterHeader({
  number,
  title,
  subtitle,
  hook,
}: ChapterHeaderProps) {
  return (
    <header className="mb-12">
      <motion.div
        className="flex items-center gap-4 mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center text-lg font-semibold">
          {number}
        </span>
        {subtitle && (
          <span className="smallcaps text-sm">
            {subtitle}
          </span>
        )}
      </motion.div>

      <motion.h2
        className="text-4xl md:text-5xl font-serif text-ink mb-3"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {title}
      </motion.h2>
      <div className="h-px w-16 bg-accent mb-6" />

      {hook && (
        <motion.p
          className="text-xl text-secondary leading-relaxed max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {hook}
        </motion.p>
      )}
    </header>
  );
}
