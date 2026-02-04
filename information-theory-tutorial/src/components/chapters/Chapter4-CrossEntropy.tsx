import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { DistributionComparer } from '../interactive/DistributionComparer';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';
import { motion } from 'framer-motion';

export function Chapter4CrossEntropy() {
  return (
    <article id="chapter-4" className="py-16">
      <ChapterHeader
        number={4}
        title="When You're Wrong"
        subtitle="Cross-Entropy & KL Divergence"
        hook="What if you packed for sunny weather, but it rained?"
      />

      <Section>
        <Paragraph lead>
          In Chapter 3, we learned to create optimal codes based on probabilities.
          But what if our assumed probabilities don't match reality? How much does
          being wrong cost us?
        </Paragraph>

        <Paragraph>
          This is where <strong>cross-entropy</strong> and <strong>KL divergence</strong>
          come in — they measure the penalty for using wrong assumptions.
        </Paragraph>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">A Packing Analogy</h3>
        <Paragraph>
          Imagine you're packing for a trip. You check the forecast and expect:
        </Paragraph>
        <ul className="list-disc list-inside space-y-1 text-secondary mb-4">
          <li>70% sunny</li>
          <li>20% cloudy</li>
          <li>10% rainy</li>
        </ul>
        <Paragraph>
          So you pack mostly sunscreen, some light jackets, and barely any rain gear.
          But what if the actual weather turns out to be:
        </Paragraph>
        <ul className="list-disc list-inside space-y-1 text-secondary mb-4">
          <li>20% sunny</li>
          <li>40% cloudy</li>
          <li>40% rainy</li>
        </ul>
        <Paragraph>
          You'd be caught unprepared! Your "encoding" (packing) was optimized for the
          wrong distribution. In information theory, this mismatch has a measurable cost.
        </Paragraph>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Cross-Entropy: The True Cost</h3>
        <Paragraph>
          <strong>Cross-entropy H(P,Q)</strong> measures the average number of bits needed
          when reality follows distribution P, but we use a code optimized for distribution Q.
        </Paragraph>

        <Callout type="info">
          If P and Q are the same, cross-entropy equals regular entropy — no waste!
          When they differ, we always need <em>more</em> bits than the optimal.
        </Callout>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">KL Divergence: The Extra Cost</h3>
        <Paragraph>
          <strong>KL Divergence D_KL(P||Q)</strong> measures exactly how many <em>extra</em>
          bits we waste by using Q instead of P:
        </Paragraph>

        <div className="p-4 bg-surface rounded-xl text-center my-4">
          <code className="text-lg">D_KL(P||Q) = H(P,Q) - H(P)</code>
          <p className="text-sm text-muted mt-2">
            Extra bits = Cross-entropy - True entropy
          </p>
        </div>

        <Paragraph>
          KL divergence is always ≥ 0, and equals 0 only when P = Q exactly.
          It's sometimes called "relative entropy" or "information gain."
        </Paragraph>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-xl font-semibold mb-4">Interactive: Compare Distributions</h3>
        <Paragraph>
          Adjust the two distributions below — P (reality) and Q (your assumption) —
          and see how cross-entropy and KL divergence change.
        </Paragraph>

        <InteractiveSection
          title="Distribution Comparer"
          description="Adjust P (what actually happens) and Q (what you expect). See how wrong assumptions cost extra bits!"
        >
          <DistributionComparer />
        </InteractiveSection>

        <KeyInsight>
          KL divergence measures the "cost of being wrong." The more your model (Q)
          differs from reality (P), the more bits you waste. This is why machine learning
          models minimize cross-entropy — they're learning to match reality!
        </KeyInsight>
      </Section>

      <Section delay={0.5}>
        <h3 className="text-xl font-semibold mb-4">Important Properties</h3>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <motion.div
            className="p-4 bg-red-50 rounded-xl border border-red-200"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-red-700 mb-2">⚠️ Not Symmetric</h4>
            <p className="text-sm text-secondary">
              D_KL(P||Q) ≠ D_KL(Q||P) in general! The "direction" matters.
              Using Q when truth is P is different from using P when truth is Q.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-green-50 rounded-xl border border-green-200"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-green-700 mb-2">✓ Always Non-Negative</h4>
            <p className="text-sm text-secondary">
              D_KL(P||Q) ≥ 0 always. You can only do as well as the optimal code,
              never better. This is known as Gibbs' inequality.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-blue-50 rounded-xl border border-blue-200"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-blue-700 mb-2">📊 Not a True Distance</h4>
            <p className="text-sm text-secondary">
              Because it's not symmetric and doesn't satisfy the triangle inequality,
              KL divergence isn't technically a "distance" — it's a divergence.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-amber-50 rounded-xl border border-amber-200"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-amber-700 mb-2">💥 Can Be Infinite</h4>
            <p className="text-sm text-secondary">
              If Q assigns 0 probability to something that P says can happen,
              D_KL(P||Q) = ∞. Your model completely fails!
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.6}>
        <FormulaReveal title="The Formulas">
          <div className="space-y-4">
            <Paragraph>
              Cross-entropy between P (reality) and Q (model):
            </Paragraph>
            <MathBlock description="Cross-Entropy">
              H(P,Q) = -Σ p(x) log₂ q(x)
            </MathBlock>
            <Paragraph>
              KL Divergence (extra bits wasted):
            </Paragraph>
            <MathBlock description="KL Divergence">
              D_KL(P||Q) = Σ p(x) log₂ [p(x)/q(x)]
            </MathBlock>
            <Paragraph>
              Or equivalently:
            </Paragraph>
            <MathBlock description="KL = Cross-Entropy - Entropy">
              D_KL(P||Q) = H(P,Q) - H(P)
            </MathBlock>
          </div>
        </FormulaReveal>
      </Section>

      <Section delay={0.7}>
        <h3 className="text-xl font-semibold mb-4">Why This Matters</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-2">🤖 Machine Learning</h4>
            <p className="text-sm text-secondary">
              Neural networks minimize cross-entropy loss when training classifiers.
              It's the most common loss function for classification tasks!
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-2">📊 Model Comparison</h4>
            <p className="text-sm text-secondary">
              KL divergence lets us measure how well different models approximate
              the true distribution. Lower = better!
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-2">🎯 Variational Inference</h4>
            <p className="text-sm text-secondary">
              Bayesian methods use KL divergence to find approximate distributions
              that are close to the true posterior.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-2">🔬 Information Theory</h4>
            <p className="text-sm text-secondary">
              KL divergence appears throughout information theory, from rate-distortion
              to hypothesis testing.
            </p>
          </motion.div>
        </div>
      </Section>

      <motion.div
        className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-secondary">
          So far we've looked at single random variables. What happens with two?
          Continue to Chapter 5: Two Things at Once.
        </p>
      </motion.div>
    </article>
  );
}
