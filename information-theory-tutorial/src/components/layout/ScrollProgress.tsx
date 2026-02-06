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
        background: 'linear-gradient(90deg, var(--primary), var(--accent), var(--highlight))',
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
      <div className="panel rounded-full px-5 py-3 shadow-sm">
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
                    ? 'bg-primary'
                    : index < currentChapter
                    ? 'bg-primary/40'
                    : 'bg-border'
                }`}
                whileHover={{ scale: 1.4 }}
              />
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1.5 bg-ink text-paper text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                {chapter.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
