import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-primary z-50 origin-left"
      style={{ scaleX }}
    />
  );
}

interface ChapterProgressProps {
  chapters: { id: string; title: string }[];
  currentChapter: number;
}

export function ChapterProgress({ chapters, currentChapter }: ChapterProgressProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-slate-200">
      <div className="flex items-center gap-2">
        {chapters.map((chapter, index) => (
          <button
            key={chapter.id}
            onClick={() => {
              const element = document.getElementById(chapter.id);
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative"
            title={chapter.title}
          >
            <motion.div
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentChapter
                  ? 'bg-primary'
                  : index < currentChapter
                  ? 'bg-primary/40'
                  : 'bg-slate-300'
              }`}
              whileHover={{ scale: 1.5 }}
            />
            <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              {chapter.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
