import { useState, useEffect } from 'react';
import { ChapterNav } from './components/layout/ChapterNav';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Chapter1Surprise } from './components/chapters/Chapter1-Surprise';
import { Chapter2Entropy } from './components/chapters/Chapter2-Entropy';
import { Chapter3Encoding } from './components/chapters/Chapter3-Encoding';
import { Chapter4CrossEntropy } from './components/chapters/Chapter4-CrossEntropy';
import { Chapter5JointEntropy } from './components/chapters/Chapter5-JointEntropy';
import { Chapter6MutualInfo } from './components/chapters/Chapter6-MutualInfo';
import { Chapter7Channels } from './components/chapters/Chapter7-Channels';
import { motion } from 'framer-motion';

function App() {
  const [currentChapter, setCurrentChapter] = useState('chapter-1');

  // Update current chapter based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      const chapters = [
        'chapter-1',
        'chapter-2',
        'chapter-3',
        'chapter-4',
        'chapter-5',
        'chapter-6',
        'chapter-7',
      ];

      for (const id of chapters.reverse()) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            setCurrentChapter(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-mesh">
      <ScrollProgress />
      <ChapterNav
        currentChapter={currentChapter}
        onChapterSelect={setCurrentChapter}
      />

      {/* Main content */}
      <main className="lg:ml-64">
        <div className="max-w-3xl mx-auto px-6 py-8">
          {/* Hero section with gradient background and floating orbs */}
          <motion.header
            className="py-20 text-center relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Animated floating orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <motion.div
                className="absolute top-10 left-10 w-72 h-72 bg-primary-300/30 rounded-full blur-3xl"
                animate={{
                  x: [0, 30, 0],
                  y: [0, -20, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                className="absolute top-20 right-10 w-96 h-96 bg-sky-300/20 rounded-full blur-3xl"
                animate={{
                  x: [0, -20, 0],
                  y: [0, 30, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                }}
              />
              <motion.div
                className="absolute -bottom-20 left-1/3 w-80 h-80 bg-violet-300/25 rounded-full blur-3xl"
                animate={{
                  x: [0, 25, 0],
                  y: [0, -15, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2,
                }}
              />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <motion.div
                className="inline-block mb-8"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
              >
                {/* Gradient icon container */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-violet-600 flex items-center justify-center shadow-elevated-lg shadow-primary-500/30">
                  <span className="text-4xl">📊</span>
                </div>
              </motion.div>

              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                <span className="text-gradient">Information Theory</span>
              </h1>

              <p className="text-xl text-secondary max-w-xl mx-auto mb-10 leading-relaxed">
                An interactive exploration of how we measure, compress, and
                transmit information — no math background required.
              </p>

              <motion.div
                className="flex flex-wrap justify-center gap-4 text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <span className="px-4 py-2 glass rounded-full text-primary-700 font-medium shadow-sm border border-primary-200/50">
                  7 Interactive Chapters
                </span>
                <span className="px-4 py-2 glass rounded-full text-emerald-700 font-medium shadow-sm border border-emerald-200/50">
                  Hands-on Visualizations
                </span>
                <span className="px-4 py-2 glass rounded-full text-amber-700 font-medium shadow-sm border border-amber-200/50">
                  Beginner Friendly
                </span>
              </motion.div>
            </div>
          </motion.header>

          {/* Introduction */}
          <motion.section
            className="py-8 mb-12 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-500 to-violet-500"></span>
              What You'll Learn
            </h2>
            <p className="text-secondary mb-6">
              Information theory is the mathematical study of how we communicate.
              Developed by Claude Shannon in 1948, it answers fundamental questions like:
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="text-gradient font-bold">→</span>
                <span>How do we measure information?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gradient font-bold">→</span>
                <span>What's the smallest way to represent a message?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gradient font-bold">→</span>
                <span>How fast can we communicate through noisy channels?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-gradient font-bold">→</span>
                <span>Why do some things tell us more than others?</span>
              </li>
            </ul>
            <p className="text-secondary">
              This tutorial uses interactive visualizations to build your intuition
              before introducing any formulas. By the end, you'll understand concepts
              used in everything from ZIP files to neural networks.
            </p>
          </motion.section>

          <hr className="border-slate-200/60 mb-12" />

          {/* Chapters */}
          <Chapter1Surprise />
          <Chapter2Entropy />
          <Chapter3Encoding />
          <Chapter4CrossEntropy />
          <Chapter5JointEntropy />
          <Chapter6MutualInfo />
          <Chapter7Channels />

          {/* Footer */}
          <footer className="py-16 text-center text-muted text-sm border-t border-slate-200/60 mt-16">
            <div className="glass-subtle rounded-2xl p-8 inline-block">
              <p className="mb-3">
                Built with React, TypeScript, Framer Motion, and Tailwind CSS.
              </p>
              <p>
                Inspired by{' '}
                <a
                  href="https://explorabl.es/"
                  className="text-gradient font-medium hover:opacity-80 transition-opacity"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Explorable Explanations
                </a>
                .
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
