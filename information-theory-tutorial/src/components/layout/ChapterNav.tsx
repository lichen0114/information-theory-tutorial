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
        className="fixed top-4 left-4 z-50 lg:hidden p-3 glass rounded-xl shadow-elevated border border-white/50"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          className="w-5 h-5 text-primary-600"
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
        className={`fixed left-0 top-0 h-full w-64 bg-white/80 backdrop-blur-xl border-r border-slate-200/50 z-40 overflow-y-auto
          ${isOpen ? 'block' : 'hidden'} lg:block`}
        initial={{ x: -264 }}
        animate={{ x: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Gradient accent strip */}
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-400 via-violet-500 to-sky-400" />

        <div className="p-6">
          {/* Logo area with gradient icon */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center shadow-lg shadow-primary-500/25">
              <span className="text-lg">📊</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-gradient">
                Information Theory
              </h1>
              <p className="text-xs text-muted">An Interactive Tutorial</p>
            </div>
          </div>

          <div className="space-y-2">
            {chapters.map((chapter) => {
              const isActive = currentChapter === chapter.id;
              return (
                <button
                  key={chapter.id}
                  onClick={() => handleSelect(chapter.id)}
                  className={`w-full text-left p-3 rounded-xl transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-primary-50 to-violet-50 shadow-sm'
                      : 'hover:bg-slate-50/80'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-200 ${
                        isActive
                          ? 'bg-gradient-to-br from-primary-500 to-violet-600 text-white shadow-md shadow-primary-500/30'
                          : 'bg-slate-100 text-muted group-hover:bg-slate-200'
                      }`}
                    >
                      {chapter.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className={`font-medium text-sm truncate transition-colors ${
                        isActive ? 'text-primary-700' : 'text-slate-700 group-hover:text-slate-900'
                      }`}>
                        {chapter.title}
                      </div>
                      <div className="text-xs text-muted truncate mt-0.5">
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
          className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-30 lg:hidden"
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
        <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-violet-600 text-white flex items-center justify-center text-xl font-bold shadow-lg shadow-primary-500/30">
          {number}
        </span>
        {subtitle && (
          <span className="text-sm text-muted uppercase tracking-wide font-medium">
            {subtitle}
          </span>
        )}
      </motion.div>

      <motion.h2
        className="text-4xl md:text-5xl font-bold mb-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span className="text-gradient">{title}</span>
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
