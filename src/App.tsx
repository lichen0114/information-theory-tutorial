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
    <div className="min-h-screen bg-white">
      <ScrollProgress />
      <ChapterNav
        currentChapter={currentChapter}
        onChapterSelect={setCurrentChapter}
      />

      {/* Main content */}
      <main className="lg:ml-64">
        <div className="max-w-3xl mx-auto px-6 py-8">
          {/* Hero section */}
          <motion.header
            className="py-16 text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-block mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            >
              <span className="text-6xl">📊</span>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold text-text mb-4">
              Information Theory
            </h1>
            <p className="text-xl text-secondary max-w-xl mx-auto mb-8">
              An interactive exploration of how we measure, compress, and
              transmit information — no math background required.
            </p>
            <motion.div
              className="flex flex-wrap justify-center gap-3 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                7 Interactive Chapters
              </span>
              <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full">
                Hands-on Visualizations
              </span>
              <span className="px-3 py-1 bg-amber-50 text-amber-700 rounded-full">
                Beginner Friendly
              </span>
            </motion.div>
          </motion.header>

          {/* Introduction */}
          <motion.section
            className="py-8 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-2xl font-semibold mb-4">What You'll Learn</h2>
            <p className="text-secondary mb-6">
              Information theory is the mathematical study of how we communicate.
              Developed by Claude Shannon in 1948, it answers fundamental questions like:
            </p>
            <ul className="space-y-3 mb-6">
              <li className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <span>How do we measure information?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <span>What's the smallest way to represent a message?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <span>How fast can we communicate through noisy channels?</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-primary">→</span>
                <span>Why do some things tell us more than others?</span>
              </li>
            </ul>
            <p className="text-secondary">
              This tutorial uses interactive visualizations to build your intuition
              before introducing any formulas. By the end, you'll understand concepts
              used in everything from ZIP files to neural networks.
            </p>
          </motion.section>

          <hr className="border-slate-200 mb-12" />

          {/* Chapters */}
          <Chapter1Surprise />
          <Chapter2Entropy />
          <Chapter3Encoding />
          <Chapter4CrossEntropy />
          <Chapter5JointEntropy />
          <Chapter6MutualInfo />
          <Chapter7Channels />

          {/* Footer */}
          <footer className="py-12 text-center text-muted text-sm border-t border-slate-200 mt-16">
            <p className="mb-2">
              Built with React, TypeScript, Framer Motion, and Tailwind CSS.
            </p>
            <p>
              Inspired by{' '}
              <a
                href="https://explorabl.es/"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explorable Explanations
              </a>
              .
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
