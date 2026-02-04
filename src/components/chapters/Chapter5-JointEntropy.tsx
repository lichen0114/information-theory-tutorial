import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { VennDiagram } from '../interactive/VennDiagram';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';
import { motion } from 'framer-motion';

export function Chapter5JointEntropy() {
  return (
    <article id="chapter-5" className="py-16">
      <ChapterHeader
        number={5}
        title="Two Things at Once"
        subtitle="Joint Entropy"
        hook="Knowing someone's height, can you guess their shoe size?"
      />

      <Section>
        <Paragraph lead>
          So far, we've measured the uncertainty of single events. But the world is
          full of related things. Height relates to shoe size. Weather relates to
          umbrella sales. How do we measure uncertainty when multiple things are involved?
        </Paragraph>

        <Paragraph>
          This brings us to <strong>joint entropy</strong>, <strong>conditional entropy</strong>,
          and the relationships between them — visualized beautifully as overlapping circles!
        </Paragraph>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">The Information Venn Diagram</h3>
        <Paragraph>
          When we have two random variables X and Y, their information relationships
          can be visualized as two overlapping circles:
        </Paragraph>

        <InteractiveSection
          title="Interactive Venn Diagram"
          description="Adjust the probabilities and correlation to see how entropy measures change."
        >
          <VennDiagram />
        </InteractiveSection>

        <Callout type="info" title="What the regions mean">
          <ul className="list-disc list-inside space-y-1">
            <li><strong>H(X)</strong> - Total uncertainty in X (left circle)</li>
            <li><strong>H(Y)</strong> - Total uncertainty in Y (right circle)</li>
            <li><strong>H(X,Y)</strong> - Joint uncertainty of both (entire area)</li>
            <li><strong>I(X;Y)</strong> - Shared information (overlap)</li>
            <li><strong>H(X|Y)</strong> - Uncertainty in X after knowing Y</li>
            <li><strong>H(Y|X)</strong> - Uncertainty in Y after knowing X</li>
          </ul>
        </Callout>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Key Concepts Explained</h3>

        <div className="space-y-6">
          <motion.div
            className="p-5 bg-purple-50 rounded-xl border-l-4 border-purple-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-purple-800 mb-2">Joint Entropy H(X,Y)</h4>
            <p className="text-secondary">
              The total uncertainty when considering both X and Y together.
              If you need to describe both outcomes, how many bits do you need on average?
            </p>
            <div className="mt-2 p-2 bg-white/50 rounded text-sm font-mono">
              H(X,Y) ≤ H(X) + H(Y)
            </div>
            <p className="text-xs text-muted mt-1">
              Joint entropy is at most the sum of individual entropies (equality when independent)
            </p>
          </motion.div>

          <motion.div
            className="p-5 bg-blue-50 rounded-xl border-l-4 border-blue-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-blue-800 mb-2">Conditional Entropy H(Y|X)</h4>
            <p className="text-secondary">
              The remaining uncertainty in Y after you learn X.
              If someone tells you their height, how uncertain are you about their shoe size?
            </p>
            <div className="mt-2 p-2 bg-white/50 rounded text-sm font-mono">
              H(Y|X) = H(X,Y) - H(X)
            </div>
            <p className="text-xs text-muted mt-1">
              Conditional entropy is always ≤ H(Y). Knowledge never increases uncertainty!
            </p>
          </motion.div>

          <motion.div
            className="p-5 bg-green-50 rounded-xl border-l-4 border-green-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-green-800 mb-2">Chain Rule</h4>
            <p className="text-secondary">
              The joint entropy equals the entropy of the first, plus the conditional entropy
              of the second given the first.
            </p>
            <div className="mt-2 p-2 bg-white/50 rounded text-sm font-mono">
              H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)
            </div>
            <p className="text-xs text-muted mt-1">
              This is fundamental: you can break down joint uncertainty into sequential parts
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">Independent vs. Dependent Variables</h3>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <motion.div
            className="p-5 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-primary mb-3">Independent (No Overlap)</h4>
            <div className="flex justify-center mb-3">
              <svg width="120" height="60" viewBox="0 0 120 60">
                <circle cx="30" cy="30" r="25" fill="#3b82f680" stroke="#3b82f6" strokeWidth="2" />
                <circle cx="90" cy="30" r="25" fill="#f59e0b80" stroke="#f59e0b" strokeWidth="2" />
              </svg>
            </div>
            <ul className="text-sm text-secondary space-y-1">
              <li>• Circles don't overlap</li>
              <li>• H(X,Y) = H(X) + H(Y)</li>
              <li>• Knowing X tells you nothing about Y</li>
              <li>• Example: coin flip and die roll</li>
            </ul>
          </motion.div>

          <motion.div
            className="p-5 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-primary mb-3">Highly Dependent (Big Overlap)</h4>
            <div className="flex justify-center mb-3">
              <svg width="120" height="60" viewBox="0 0 120 60">
                <circle cx="45" cy="30" r="25" fill="#3b82f680" stroke="#3b82f6" strokeWidth="2" />
                <circle cx="75" cy="30" r="25" fill="#f59e0b80" stroke="#f59e0b" strokeWidth="2" />
              </svg>
            </div>
            <ul className="text-sm text-secondary space-y-1">
              <li>• Large overlap region</li>
              <li>• H(X,Y) {'<'} H(X) + H(Y)</li>
              <li>• Knowing X reduces uncertainty in Y</li>
              <li>• Example: height and shoe size</li>
            </ul>
          </motion.div>
        </div>

        <KeyInsight>
          The overlap — mutual information I(X;Y) — represents shared knowledge.
          When variables are related, knowing one gives you information about the other,
          reducing the total uncertainty below the sum of parts.
        </KeyInsight>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-xl font-semibold mb-4">Real-World Examples</h3>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-3xl mb-2">🌡️☔</div>
            <h4 className="font-semibold mb-1">Temperature & Rain</h4>
            <p className="text-sm text-secondary">
              Hot days are less likely to be rainy. Knowing temperature reduces
              uncertainty about precipitation.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-3xl mb-2">📊💰</div>
            <h4 className="font-semibold mb-1">Education & Income</h4>
            <p className="text-sm text-secondary">
              Education level correlates with income. Each provides information
              about the other.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-3xl mb-2">🎲🎲</div>
            <h4 className="font-semibold mb-1">Two Fair Dice</h4>
            <p className="text-sm text-secondary">
              Independent! Knowing one die tells you nothing about the other.
              Joint entropy = 2 × log₂(6) ≈ 5.17 bits.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.5}>
        <FormulaReveal title="The Mathematical Relationships">
          <div className="space-y-4">
            <Paragraph>
              Joint entropy:
            </Paragraph>
            <MathBlock>
              H(X,Y) = -Σₓ Σᵧ p(x,y) log₂ p(x,y)
            </MathBlock>
            <Paragraph>
              Conditional entropy:
            </Paragraph>
            <MathBlock>
              H(Y|X) = H(X,Y) - H(X)
            </MathBlock>
            <Paragraph>
              Key relationships:
            </Paragraph>
            <div className="p-3 bg-slate-50 rounded-lg font-mono text-sm space-y-2">
              <div>H(X,Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)</div>
              <div>H(X,Y) ≤ H(X) + H(Y) <span className="text-muted">(equality iff independent)</span></div>
              <div>H(Y|X) ≤ H(Y) <span className="text-muted">(conditioning reduces entropy)</span></div>
            </div>
          </div>
        </FormulaReveal>
      </Section>

      <motion.div
        className="mt-12 p-6 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-lg text-secondary">
          That overlap — the shared information — is so important it gets its own name.
          Continue to Chapter 6: What Do You Learn? (Mutual Information)
        </p>
      </motion.div>
    </article>
  );
}
