import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { CoinFlipper } from '../interactive/CoinFlipper';
import { SurpriseMeter, SurpriseExamples } from '../interactive/SurpriseMeter';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';

export function Chapter1Surprise() {
  const [probability, setProbability] = useState(0.5);

  return (
    <article id="chapter-1" className="py-16">
      <ChapterHeader
        number={1}
        title="The Surprise Game"
        subtitle="What is Information?"
        hook="What if I told you that boring things have less information than surprising things?"
      />

      <Section>
        <Paragraph lead>
          Imagine you're watching the news. The anchor says "The sun rose this morning."
          Not exactly breaking news, right? But if they said "A meteor is heading toward Earth!"
          — that's information you'd pay attention to.
        </Paragraph>

        <Paragraph>
          This intuition is at the heart of information theory: <strong>information is surprise</strong>.
          The less likely something is to happen, the more information it carries when it does happen.
        </Paragraph>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">Try it: Flip a Coin</h3>
        <Paragraph>
          Let's explore this with a simple coin flip. A fair coin is 50-50, so each
          outcome is equally surprising. But what if we use a biased coin?
        </Paragraph>

        <InteractiveSection
          title="Coin Flipper"
          description="Click the coin to flip it. Adjust the bias to see how surprise changes."
        >
          <CoinFlipper />
        </InteractiveSection>

        <Callout type="tip" title="Notice something?">
          When you use a very biased coin (say, 90% heads), getting tails is
          <em> much more surprising</em> than getting heads. That's because rare events
          carry more information!
        </Callout>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Measuring Surprise</h3>
        <Paragraph>
          We measure surprise in <strong>bits</strong>. One bit is the amount of surprise
          you get from a fair coin flip. If something has a 50% chance, learning the
          outcome gives you exactly 1 bit of information.
        </Paragraph>

        <InteractiveSection
          title="Surprise Meter"
          description="Drag the slider to change the probability and see how surprising the event becomes."
        >
          <SurpriseMeter
            probability={probability}
            onProbabilityChange={setProbability}
          />
        </InteractiveSection>

        <Paragraph>
          Notice how the surprise (in bits) increases as events become rarer.
          Something with 1% probability carries much more information than
          something with 50% probability.
        </Paragraph>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">Real-World Examples</h3>
        <Paragraph>
          Let's see how much surprise different events carry:
        </Paragraph>

        <InteractiveSection title="Surprise in Everyday Events">
          <SurpriseExamples />
        </InteractiveSection>

        <KeyInsight>
          Information = Surprise. The more unexpected something is, the more information
          it carries. A lottery win carries millions of times more information than a
          coin landing heads!
        </KeyInsight>
      </Section>

      <Section delay={0.4}>
        <FormulaReveal title="Want to see the math?">
          <div className="space-y-4">
            <Paragraph>
              The surprise (or "self-information") of an event with probability p is:
            </Paragraph>
            <MathBlock description="Surprise in bits">
              I(x) = -log₂(p)
            </MathBlock>
            <Paragraph>
              We use log base 2 so our units are in "bits". The negative sign makes
              sure rare events (low p) give high surprise (high I).
            </Paragraph>
            <div className="p-3 bg-slate-50 rounded-lg font-mono text-sm">
              <div>• p = 0.5 (fair coin) → I = -log₂(0.5) = 1 bit</div>
              <div>• p = 0.25 (1 in 4) → I = -log₂(0.25) = 2 bits</div>
              <div>• p = 0.125 (1 in 8) → I = -log₂(0.125) = 3 bits</div>
            </div>
          </div>
        </FormulaReveal>
      </Section>

      <Section delay={0.5}>
        <h3 className="text-xl font-semibold mb-4">Why Does This Matter?</h3>
        <Paragraph>
          Understanding information as surprise helps us:
        </Paragraph>
        <ul className="list-disc list-inside space-y-2 text-secondary mb-4">
          <li>Figure out how much we can compress data</li>
          <li>Design efficient communication systems</li>
          <li>Understand machine learning and AI</li>
          <li>Measure the value of new knowledge</li>
        </ul>
        <Paragraph>
          In the next chapter, we'll see what happens when we combine the surprise
          from all possible outcomes — that's called <strong>entropy</strong>.
        </Paragraph>
      </Section>

      <motion.div
        className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-secondary">
          Ready to learn about uncertainty? Continue to Chapter 2: How Much Uncertainty?
        </p>
      </motion.div>
    </article>
  );
}
