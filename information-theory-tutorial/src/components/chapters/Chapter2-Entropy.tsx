import { useState } from 'react';
import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { DistributionBuilder } from '../interactive/DistributionBuilder';
import { EntropyCalculator, WeatherEntropy } from '../interactive/EntropyCalculator';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';
import { motion } from 'framer-motion';

export function Chapter2Entropy() {
  const [probs, setProbs] = useState([0.25, 0.25, 0.25, 0.25]);

  return (
    <article id="chapter-2" className="py-16">
      <ChapterHeader
        number={2}
        title="How Much Uncertainty?"
        subtitle="Measuring with Entropy"
        hook="If you had to guess tomorrow's weather, where would you rather be — sunny San Diego or rainy Seattle?"
      />

      <Section>
        <Paragraph lead>
          In Chapter 1, we learned that rare events carry more information.
          But what about situations where many things <em>could</em> happen?
          How do we measure the total uncertainty?
        </Paragraph>

        <Paragraph>
          That's where <strong>entropy</strong> comes in. Entropy measures
          "how uncertain" or "how unpredictable" a situation is. It's the
          average amount of surprise you'd expect from an outcome.
        </Paragraph>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">Weather Uncertainty</h3>
        <Paragraph>
          Let's think about weather predictions. In San Diego, it's sunny most
          days — pretty predictable! In Seattle, the weather is more variable.
          Which city has more uncertainty?
        </Paragraph>

        <InteractiveSection
          title="Compare Weather Uncertainty"
          description="Click different cities to see how entropy changes with the weather distribution."
        >
          <WeatherEntropy />
        </InteractiveSection>

        <Callout type="insight">
          San Diego's weather is <em>low entropy</em> (predictable), while a city
          with equal chances of sun, clouds, and rain has <em>high entropy</em> (unpredictable).
        </Callout>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Build Your Own Distribution</h3>
        <Paragraph>
          Now let's explore entropy hands-on. Drag the bars below to create
          any probability distribution, and watch how the entropy changes.
        </Paragraph>

        <InteractiveSection
          title="Distribution Builder"
          description="Drag the bars to adjust probabilities. The dashed line shows the uniform (maximum entropy) distribution."
        >
          <DistributionBuilder
            initialProbs={probs}
            onChange={setProbs}
            labels={['A', 'B', 'C', 'D']}
          />
        </InteractiveSection>

        <Paragraph>
          Try these experiments:
        </Paragraph>
        <ul className="list-disc list-inside space-y-2 text-secondary mb-4">
          <li>Make all bars equal (uniform) — this maximizes entropy</li>
          <li>Make one bar much taller than others — this reduces entropy</li>
          <li>Put everything in one outcome — entropy drops to zero!</li>
        </ul>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">Understanding the Calculation</h3>
        <Paragraph>
          Entropy adds up the surprise contribution from each possible outcome,
          weighted by how likely that outcome is.
        </Paragraph>

        <InteractiveSection title="Entropy Breakdown">
          <EntropyCalculator probs={probs} labels={['A', 'B', 'C', 'D']} />
        </InteractiveSection>

        <KeyInsight>
          Entropy measures "how uncertain" a situation is. Maximum entropy means
          complete unpredictability (like a fair die). Zero entropy means we know
          exactly what will happen.
        </KeyInsight>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-xl font-semibold mb-4">Key Properties of Entropy</h3>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-primary mb-2">Always Non-Negative</h4>
            <p className="text-sm text-secondary">
              You can't have negative uncertainty. The minimum entropy is 0
              (complete certainty).
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-primary mb-2">Maximum at Uniform</h4>
            <p className="text-sm text-secondary">
              Entropy is highest when all outcomes are equally likely.
              For n outcomes, max entropy = log₂(n) bits.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-accent mb-2">Units are Bits</h4>
            <p className="text-sm text-secondary">
              1 bit = uncertainty of a fair coin flip. A fair 8-sided die
              has entropy of 3 bits (2³ = 8).
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-accent mb-2">Additive for Independent Events</h4>
            <p className="text-sm text-secondary">
              Flip two coins? Total entropy = 2 bits. Roll a die and flip a
              coin? Entropy = log₂(6) + 1 ≈ 3.58 bits.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.5}>
        <FormulaReveal title="The Entropy Formula">
          <div className="space-y-4">
            <Paragraph>
              Shannon entropy is defined as the expected value of surprise:
            </Paragraph>
            <MathBlock description="Shannon Entropy">
              H(X) = -Σ p(x) log₂ p(x)
            </MathBlock>
            <Paragraph>
              Each term p(x) × (-log₂ p(x)) represents the probability of outcome x
              times its surprise. We sum over all possible outcomes.
            </Paragraph>
            <div className="p-3 bg-slate-50 rounded-lg">
              <div className="font-mono text-sm space-y-1">
                <div>Fair coin: H = -0.5×log₂(0.5) - 0.5×log₂(0.5) = <strong>1 bit</strong></div>
                <div>Biased coin (90%): H = -0.9×log₂(0.9) - 0.1×log₂(0.1) = <strong>0.47 bits</strong></div>
                <div>Fair die: H = 6 × (-1/6 × log₂(1/6)) = <strong>2.58 bits</strong></div>
              </div>
            </div>
          </div>
        </FormulaReveal>
      </Section>

      <Section delay={0.6}>
        <h3 className="text-xl font-semibold mb-4">Why Entropy Matters</h3>
        <Paragraph>
          Entropy isn't just an abstract concept — it has real implications:
        </Paragraph>
        <ul className="list-disc list-inside space-y-2 text-secondary mb-4">
          <li>
            <strong>Compression:</strong> You can't compress data below its entropy.
            A file with entropy H needs at least H bits per symbol.
          </li>
          <li>
            <strong>Machine Learning:</strong> Cross-entropy loss measures how well
            a model's predictions match reality.
          </li>
          <li>
            <strong>Cryptography:</strong> Good encryption maximizes the entropy
            of ciphertext, making it appear random.
          </li>
          <li>
            <strong>Physics:</strong> Thermodynamic entropy is related to
            information entropy (they share the same mathematical form!).
          </li>
        </ul>
      </Section>

      <motion.div
        className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-secondary">
          Now that we understand entropy, let's see how it helps us compress
          information. Continue to Chapter 3: Compressing Messages.
        </p>
      </motion.div>
    </article>
  );
}
