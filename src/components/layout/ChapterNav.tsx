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
        className="fixed top-4 left-4 z-50 lg:hidden p-2 bg-white rounded-lg shadow-md border border-slate-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          className="w-6 h-6 text-secondary"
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
        className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 z-40 overflow-y-auto
          ${isOpen ? 'block' : 'hidden'} lg:block`}
        initial={{ x: -264 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        <div className="p-6">
          <h1 className="text-lg font-bold text-text mb-1">
            Information Theory
          </h1>
          <p className="text-sm text-muted mb-8">An Interactive Tutorial</p>

          <div className="space-y-1">
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => handleSelect(chapter.id)}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  currentChapter === chapter.id
                    ? 'bg-primary/10 text-primary'
                    : 'hover:bg-surface text-secondary hover:text-text'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                      currentChapter === chapter.id
                        ? 'bg-primary text-white'
                        : 'bg-surface text-muted'
                    }`}
                  >
                    {chapter.number}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm truncate">
                      {chapter.title}
                    </div>
                    <div className="text-xs text-muted truncate">
                      {chapter.subtitle}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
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
        className="flex items-center gap-3 mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold">
          {number}
        </span>
        {subtitle && (
          <span className="text-sm text-muted uppercase tracking-wide">
            {subtitle}
          </span>
        )}
      </motion.div>

      <motion.h2
        className="text-4xl md:text-5xl font-bold text-text mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        {title}
      </motion.h2>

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
