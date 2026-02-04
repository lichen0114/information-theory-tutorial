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
      className="fixed top-0 left-0 right-0 h-1 z-50 origin-left"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, #6366f1 0%, #8b5cf6 50%, #0ea5e9 100%)',
      }}
    />
  );
}

interface ChapterProgressProps {
  chapters: { id: string; title: string }[];
  currentChapter: number;
}

export function ChapterProgress({ chapters, currentChapter }: ChapterProgressProps) {
  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40">
      <div className="glass rounded-full px-5 py-3 shadow-elevated border border-white/50">
        <div className="flex items-center gap-3">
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
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === currentChapter
                    ? 'bg-gradient-to-r from-primary-500 to-violet-500 shadow-glow'
                    : index < currentChapter
                    ? 'bg-primary-400/50'
                    : 'bg-slate-300'
                }`}
                whileHover={{ scale: 1.4 }}
              />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 glass-dark text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                {chapter.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
