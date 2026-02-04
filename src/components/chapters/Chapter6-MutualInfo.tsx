import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { VennDiagram } from '../interactive/VennDiagram';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { mutualInformation, entropy } from '../../utils/entropy';
import { createJointDistribution } from '../../utils/distributions';

export function Chapter6MutualInfo() {
  return (
    <article id="chapter-6" className="py-16">
      <ChapterHeader
        number={6}
        title="What Do You Learn?"
        subtitle="Mutual Information"
        hook="Medical tests aren't perfect — how much do they actually tell you?"
      />

      <Section>
        <Paragraph lead>
          When two things are related, knowing one tells you something about the other.
          But <em>how much</em> does it tell you? That's what <strong>mutual information</strong>
          measures — the amount of information shared between two random variables.
        </Paragraph>

        <Paragraph>
          Unlike correlation (which only captures linear relationships), mutual information
          captures <em>any</em> kind of dependency. It's the most general measure of how
          much one variable tells you about another.
        </Paragraph>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">The Overlap in the Venn Diagram</h3>
        <Paragraph>
          Remember our information Venn diagram? Mutual information I(X;Y) is the
          overlapping region — the information that exists in both X and Y.
        </Paragraph>

        <InteractiveSection
          title="Mutual Information Visualized"
          description="Adjust correlation to see how mutual information (the overlap) changes."
        >
          <VennDiagram />
        </InteractiveSection>

        <Callout type="insight">
          When correlation is zero, the circles barely overlap — knowing X tells you
          almost nothing about Y. As correlation increases, the overlap grows, meaning
          X and Y share more information.
        </Callout>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Medical Test Example</h3>
        <Paragraph>
          Let's think about a medical test for a disease. The test result (positive/negative)
          and disease status (sick/healthy) are two random variables. How much does the
          test actually tell you?
        </Paragraph>

        <MedicalTestDemo />

        <KeyInsight>
          Mutual information tells us: how much does the test <em>reduce our uncertainty</em>
          about whether we have the disease? A perfect test would have mutual information
          equal to H(Disease). A useless test would have I = 0.
        </KeyInsight>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">Multiple Equivalent Formulas</h3>
        <Paragraph>
          Mutual information can be computed in several equivalent ways, each giving
          a different intuition:
        </Paragraph>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <motion.div
            className="p-4 bg-blue-50 rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-blue-700 mb-2">As Uncertainty Reduction</h4>
            <code className="text-sm">I(X;Y) = H(X) - H(X|Y)</code>
            <p className="text-xs text-blue-600 mt-2">
              "How much does knowing Y reduce uncertainty about X?"
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-amber-50 rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-amber-700 mb-2">As Overlap</h4>
            <code className="text-sm">I(X;Y) = H(X) + H(Y) - H(X,Y)</code>
            <p className="text-xs text-amber-600 mt-2">
              "Total individual entropies minus joint entropy"
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-green-50 rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-green-700 mb-2">As KL Divergence</h4>
            <code className="text-sm">I(X;Y) = D_KL(P(X,Y) || P(X)P(Y))</code>
            <p className="text-xs text-green-600 mt-2">
              "How different is the joint from independence?"
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-purple-50 rounded-xl"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-purple-700 mb-2">Symmetric!</h4>
            <code className="text-sm">I(X;Y) = I(Y;X)</code>
            <p className="text-xs text-purple-600 mt-2">
              "X tells you as much about Y as Y tells you about X"
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-xl font-semibold mb-4">Key Properties</h3>

        <div className="space-y-3">
          <motion.div
            className="p-4 bg-surface rounded-xl flex items-start gap-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-2xl">≥</span>
            <div>
              <h4 className="font-semibold">Non-negative</h4>
              <p className="text-sm text-secondary">
                I(X;Y) ≥ 0 always. Information can only be shared, never "anti-shared."
              </p>
            </div>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl flex items-start gap-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <span className="text-2xl">=</span>
            <div>
              <h4 className="font-semibold">Zero iff Independent</h4>
              <p className="text-sm text-secondary">
                I(X;Y) = 0 if and only if X and Y are completely independent.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl flex items-start gap-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <span className="text-2xl">↔</span>
            <div>
              <h4 className="font-semibold">Symmetric</h4>
              <p className="text-sm text-secondary">
                I(X;Y) = I(Y;X). Unlike correlation direction, information sharing is mutual.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl flex items-start gap-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <span className="text-2xl">≤</span>
            <div>
              <h4 className="font-semibold">Bounded by Entropy</h4>
              <p className="text-sm text-secondary">
                I(X;Y) ≤ min(H(X), H(Y)). You can't share more info than either variable has.
              </p>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.5}>
        <h3 className="text-xl font-semibold mb-4">Applications</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-2">🔬 Feature Selection</h4>
            <p className="text-sm text-secondary">
              In machine learning, mutual information helps select features that are
              most informative about the target variable.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-2">🧬 Bioinformatics</h4>
            <p className="text-sm text-secondary">
              Finding gene regulatory relationships by measuring mutual information
              between gene expression levels.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-2">🗣️ Language Models</h4>
            <p className="text-sm text-secondary">
              Measuring how much context words tell you about the next word —
              fundamental to understanding language structure.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-2">🧠 Neuroscience</h4>
            <p className="text-sm text-secondary">
              Understanding information flow between brain regions by measuring
              mutual information in neural activity.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.6}>
        <FormulaReveal title="The Complete Picture">
          <div className="space-y-4">
            <Paragraph>
              All the entropy relationships in one place:
            </Paragraph>
            <div className="p-4 bg-slate-50 rounded-lg font-mono text-sm space-y-2">
              <div><strong>Mutual Information:</strong></div>
              <div>I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X)</div>
              <div>I(X;Y) = H(X) + H(Y) - H(X,Y)</div>
              <div>I(X;Y) = D_KL(P(X,Y) || P(X)P(Y))</div>
              <div className="pt-2 border-t border-slate-300">
                <strong>Venn Diagram Identity:</strong>
              </div>
              <div>H(X,Y) = H(X) + H(Y) - I(X;Y)</div>
              <div>H(X,Y) = H(X|Y) + H(Y|X) + I(X;Y)</div>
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
          We've learned how to measure information. But what about transmitting it
          through noisy channels? Continue to Chapter 7: Noisy Telephone.
        </p>
      </motion.div>
    </article>
  );
}

function MedicalTestDemo() {
  const [sensitivity, setSensitivity] = useState(0.9);
  const [specificity, setSpecificity] = useState(0.95);
  const [prevalence, setPrevalence] = useState(0.05);

  // Build joint distribution P(Disease, TestResult)
  // D=0: healthy, D=1: sick
  // T=0: negative, T=1: positive
  const pD1 = prevalence;
  const pD0 = 1 - prevalence;

  const pT1_D1 = sensitivity; // True positive
  const pT0_D1 = 1 - sensitivity; // False negative
  const pT0_D0 = specificity; // True negative
  const pT1_D0 = 1 - specificity; // False positive

  const jointProbs = [
    [pD0 * pT0_D0, pD0 * pT1_D0], // Healthy: [negative, positive]
    [pD1 * pT0_D1, pD1 * pT1_D1], // Sick: [negative, positive]
  ];

  const mi = mutualInformation(jointProbs);
  const hDisease = entropy([pD0, pD1]);

  return (
    <div className="p-6 bg-surface rounded-xl space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-muted mb-1">
            Disease Prevalence
          </label>
          <input
            type="range"
            min="0.01"
            max="0.3"
            step="0.01"
            value={prevalence}
            onChange={(e) => setPrevalence(parseFloat(e.target.value))}
            className="w-full accent-primary"
          />
          <div className="text-sm font-mono text-center">
            {(prevalence * 100).toFixed(0)}%
          </div>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">
            Sensitivity (True Positive)
          </label>
          <input
            type="range"
            min="0.5"
            max="0.99"
            step="0.01"
            value={sensitivity}
            onChange={(e) => setSensitivity(parseFloat(e.target.value))}
            className="w-full accent-green-500"
          />
          <div className="text-sm font-mono text-center">
            {(sensitivity * 100).toFixed(0)}%
          </div>
        </div>
        <div>
          <label className="block text-sm text-muted mb-1">
            Specificity (True Negative)
          </label>
          <input
            type="range"
            min="0.5"
            max="0.99"
            step="0.01"
            value={specificity}
            onChange={(e) => setSpecificity(parseFloat(e.target.value))}
            className="w-full accent-blue-500"
          />
          <div className="text-sm font-mono text-center">
            {(specificity * 100).toFixed(0)}%
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg text-center">
          <div className="text-sm text-muted mb-1">H(Disease)</div>
          <div className="text-2xl font-mono font-bold text-primary">
            {hDisease.toFixed(3)}
          </div>
          <div className="text-xs text-muted">bits</div>
        </div>
        <div className="p-4 bg-white rounded-lg text-center">
          <div className="text-sm text-muted mb-1">I(Disease; Test)</div>
          <motion.div
            className="text-2xl font-mono font-bold text-green-600"
            key={mi.toFixed(3)}
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
          >
            {mi.toFixed(3)}
          </motion.div>
          <div className="text-xs text-muted">bits</div>
        </div>
        <div className="p-4 bg-white rounded-lg text-center">
          <div className="text-sm text-muted mb-1">Information Captured</div>
          <div className="text-2xl font-mono font-bold text-amber-600">
            {((mi / hDisease) * 100).toFixed(0)}%
          </div>
          <div className="text-xs text-muted">of max</div>
        </div>
      </div>

      <p className="text-sm text-muted text-center">
        {mi / hDisease > 0.8
          ? "This test captures most of the information about disease status!"
          : mi / hDisease > 0.5
          ? "This test is moderately informative."
          : "This test doesn't tell you much — you're almost as uncertain after the test as before!"}
      </p>
    </div>
  );
}
