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
    <div className="min-h-screen">
      <ScrollProgress />
      <ChapterNav
        currentChapter={currentChapter}
        onChapterSelect={setCurrentChapter}
      />

      {/* Main content */}
      <main className="lg:ml-64">
        <div className="max-w-4xl mx-auto px-6 py-10">
          {/* Hero section */}
          <motion.header
            className="py-12 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Subtle radial gradient decoration */}
            <div
              className="absolute -top-20 -left-32 w-96 h-96 rounded-full pointer-events-none opacity-30"
              style={{ background: 'radial-gradient(circle, rgba(15,118,110,0.15), transparent 70%)' }}
            />
            <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr] items-center relative">
              <div>
                <div className="smallcaps mb-3">Interactive Tutorial</div>
                <h1 className="text-4xl md:text-6xl font-serif text-ink mb-2">
                  Information Theory
                </h1>
                <div className="h-1 w-24 rounded-full mb-5" style={{ background: 'linear-gradient(90deg, var(--accent), var(--highlight))' }} />
                <p className="text-lg md:text-xl text-secondary max-w-xl leading-relaxed">
                  An interactive exploration of how we measure, compress, and
                  transmit information — no math background required.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="chip">7 Chapters</span>
                  <span className="chip">Hands-on Visuals</span>
                  <span className="chip">Beginner Friendly</span>
                </div>
              </div>

              <div className="panel p-6 border-l-4" style={{ borderLeftColor: 'var(--accent)' }}>
                <div className="smallcaps mb-4">Overview</div>
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="font-semibold text-ink">Foundations</div>
                      <p className="text-sm text-ink-muted">
                        Surprise, entropy, and encoding fundamentals.
                      </p>
                    </div>
                    <span className="font-mono text-primary text-sm">01–03</span>
                  </div>
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="font-semibold text-ink">Inference</div>
                      <p className="text-sm text-ink-muted">
                        Cross-entropy, joint entropy, and mutual information.
                      </p>
                    </div>
                    <span className="font-mono text-primary text-sm">04–06</span>
                  </div>
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <div className="font-semibold text-ink">Communication</div>
                      <p className="text-sm text-ink-muted">
                        Noisy channels and capacity limits.
                      </p>
                    </div>
                    <span className="font-mono text-primary text-sm">07</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.header>

          {/* Introduction */}
          <motion.section
            className="py-8 mb-12"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl md:text-3xl font-serif text-ink mb-4">
              What You'll Learn
            </h2>
            <p className="text-secondary mb-6">
              Information theory is the mathematical study of how we communicate.
              Developed by Claude Shannon in 1948, it answers fundamental questions like:
            </p>
            <ul className="divide-y divide-border border-y border-border mb-6">
              <li className="flex items-start gap-3 py-3">
                <span className="text-accent font-semibold">›</span>
                <span>How do we measure information?</span>
              </li>
              <li className="flex items-start gap-3 py-3">
                <span className="text-accent font-semibold">›</span>
                <span>What's the smallest way to represent a message?</span>
              </li>
              <li className="flex items-start gap-3 py-3">
                <span className="text-accent font-semibold">›</span>
                <span>How fast can we communicate through noisy channels?</span>
              </li>
              <li className="flex items-start gap-3 py-3">
                <span className="text-accent font-semibold">›</span>
                <span>Why do some things tell us more than others?</span>
              </li>
            </ul>
            <p className="text-secondary">
              This tutorial uses interactive visualizations to build your intuition
              before introducing any formulas. By the end, you'll understand concepts
              used in everything from ZIP files to neural networks.
            </p>
          </motion.section>

          <div className="section-divider mb-12" />

          {/* Chapters */}
          <Chapter1Surprise />
          <div className="flex justify-center py-8 text-border select-none" aria-hidden="true">···</div>
          <Chapter2Entropy />
          <div className="flex justify-center py-8 text-border select-none" aria-hidden="true">···</div>
          <Chapter3Encoding />
          <div className="flex justify-center py-8 text-border select-none" aria-hidden="true">···</div>
          <Chapter4CrossEntropy />
          <div className="flex justify-center py-8 text-border select-none" aria-hidden="true">···</div>
          <Chapter5JointEntropy />
          <div className="flex justify-center py-8 text-border select-none" aria-hidden="true">···</div>
          <Chapter6MutualInfo />
          <div className="flex justify-center py-8 text-border select-none" aria-hidden="true">···</div>
          <Chapter7Channels />

          {/* Footer */}
          <footer className="py-10 text-center text-ink-muted text-sm border-t border-border mt-16">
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
