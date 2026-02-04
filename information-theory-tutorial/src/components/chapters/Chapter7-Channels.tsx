import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { NoisyChannel } from '../interactive/NoisyChannel';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';
import { motion } from 'framer-motion';

export function Chapter7Channels() {
  return (
    <article id="chapter-7" className="py-16">
      <ChapterHeader
        number={7}
        title="Noisy Telephone"
        subtitle="Channel Capacity"
        hook="Why do videos buffer and calls drop?"
      />

      <Section>
        <Paragraph lead>
          Every communication channel has noise. Phone lines crackle. Wifi signals
          interfere. Hard drives develop bad sectors. How do we communicate reliably
          when errors are inevitable?
        </Paragraph>

        <Paragraph>
          Claude Shannon's 1948 paper answered this question and gave us the field
          of information theory. His key insight: there's a fundamental limit to
          how fast you can communicate through a noisy channel, and you can get
          arbitrarily close to it while keeping errors near zero!
        </Paragraph>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">The Noisy Channel Model</h3>
        <Paragraph>
          Imagine you're sending bits (0s and 1s) through a "channel" that sometimes
          flips them. This is called a <strong>Binary Symmetric Channel</strong> (BSC).
        </Paragraph>

        <InteractiveSection
          title="Noisy Channel Simulator"
          description="Send bits through a noisy channel. Adjust the error rate to see how noise affects transmission."
        >
          <NoisyChannel />
        </InteractiveSection>

        <Callout type="info" title="Channel Capacity">
          The "capacity" number tells you the maximum rate (in bits per transmission)
          at which you can communicate <em>reliably</em> through this channel. Shannon
          proved you can get arbitrarily close to this limit with clever coding!
        </Callout>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Shannon's Revolutionary Discovery</h3>

        <div className="space-y-6">
          <motion.div
            className="p-5 bg-green-50 rounded-xl border-l-4 border-green-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-green-800 mb-2">The Good News</h4>
            <p className="text-secondary">
              If your transmission rate is below channel capacity, you can make
              the error probability as small as you want — essentially zero!
              This is done through "error-correcting codes" that add redundancy.
            </p>
          </motion.div>

          <motion.div
            className="p-5 bg-red-50 rounded-xl border-l-4 border-red-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-red-800 mb-2">The Bad News</h4>
            <p className="text-secondary">
              If you try to transmit faster than channel capacity, errors are
              unavoidable. No amount of clever coding can help — this is a
              fundamental physical limit.
            </p>
          </motion.div>

          <motion.div
            className="p-5 bg-blue-50 rounded-xl border-l-4 border-blue-500"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-blue-800 mb-2">The Surprising Part</h4>
            <p className="text-secondary">
              Before Shannon, engineers thought there was a trade-off: you could
              have speed OR reliability, but not both. Shannon showed you can have
              both (up to the capacity limit)!
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">How Error Correction Works</h3>
        <Paragraph>
          The key idea is <strong>redundancy</strong>. Instead of sending each bit once,
          we encode messages with extra bits that help detect and correct errors.
        </Paragraph>

        <div className="grid md:grid-cols-2 gap-6 my-6">
          <motion.div
            className="p-5 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-3">Simple Repetition</h4>
            <div className="font-mono text-sm mb-3">
              <div>Send 0 → transmit 000</div>
              <div>Send 1 → transmit 111</div>
            </div>
            <p className="text-sm text-secondary">
              If one bit flips (e.g., 010), majority vote gives the right answer.
              But this is inefficient: 3× the bits for limited protection!
            </p>
          </motion.div>

          <motion.div
            className="p-5 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-3">Hamming Codes</h4>
            <div className="font-mono text-sm mb-3">
              <div>4 data bits + 3 check bits</div>
              <div>Can correct any single error!</div>
            </div>
            <p className="text-sm text-secondary">
              Much more efficient: only 75% overhead instead of 200%.
              Modern codes (like LDPC, Turbo) get even closer to capacity.
            </p>
          </motion.div>
        </div>

        <KeyInsight>
          Error-correcting codes are everywhere: QR codes, WiFi, 5G, Bluetooth,
          hard drives, CDs, and even DNA storage. They're why your phone call
          is clear even with weak signal!
        </KeyInsight>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-xl font-semibold mb-4">Capacity of Different Channels</h3>

        <div className="space-y-4">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">Binary Symmetric Channel</h4>
                <p className="text-sm text-muted">Error prob p</p>
              </div>
              <code className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                C = 1 - H(p)
              </code>
            </div>
            <div className="mt-2 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '70%' }} />
            </div>
            <p className="text-xs text-muted mt-1">
              At 10% error rate: C ≈ 0.53 bits per transmission
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">Binary Erasure Channel</h4>
                <p className="text-sm text-muted">Erasure prob ε</p>
              </div>
              <code className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                C = 1 - ε
              </code>
            </div>
            <p className="text-xs text-muted mt-2">
              Sometimes bits are "lost" (erased) rather than flipped. Easier to handle than flips!
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">Gaussian Channel (WiFi, cellular)</h4>
                <p className="text-sm text-muted">Signal-to-noise ratio S/N</p>
              </div>
              <code className="text-sm font-mono bg-slate-100 px-2 py-1 rounded">
                C = ½ log₂(1 + S/N)
              </code>
            </div>
            <p className="text-xs text-muted mt-2">
              This is the famous Shannon-Hartley theorem. More signal power = more capacity.
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.5}>
        <h3 className="text-xl font-semibold mb-4">Real-World Applications</h3>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            className="p-4 bg-surface rounded-xl text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="text-4xl mb-2">📱</div>
            <h4 className="font-semibold mb-1">5G Networks</h4>
            <p className="text-sm text-secondary">
              LDPC codes achieve 99%+ of channel capacity
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="text-4xl mb-2">🛸</div>
            <h4 className="font-semibold mb-1">Deep Space</h4>
            <p className="text-sm text-secondary">
              Voyager uses Reed-Solomon + convolutional codes
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-4xl mb-2">💿</div>
            <h4 className="font-semibold mb-1">DVDs/Blu-ray</h4>
            <p className="text-sm text-secondary">
              Survive scratches thanks to error correction
            </p>
          </motion.div>
        </div>
      </Section>

      <Section delay={0.6}>
        <FormulaReveal title="Channel Capacity Formula">
          <div className="space-y-4">
            <Paragraph>
              For a discrete memoryless channel, capacity is:
            </Paragraph>
            <MathBlock description="Channel Capacity">
              C = max_P(X) I(X;Y)
            </MathBlock>
            <Paragraph>
              We maximize mutual information over all possible input distributions.
              For the Binary Symmetric Channel with flip probability p:
            </Paragraph>
            <MathBlock description="BSC Capacity">
              C = 1 - H(p) = 1 + p log₂(p) + (1-p) log₂(1-p)
            </MathBlock>
            <Paragraph>
              For the Gaussian channel (continuous signals with noise):
            </Paragraph>
            <MathBlock description="Shannon-Hartley Theorem">
              C = B log₂(1 + S/N)
            </MathBlock>
            <p className="text-sm text-muted">
              Where B is bandwidth and S/N is signal-to-noise ratio.
            </p>
          </div>
        </FormulaReveal>
      </Section>

      <motion.div
        className="mt-12 p-8 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h3 className="text-2xl font-bold text-primary mb-4">🎉 Congratulations!</h3>
        <Paragraph>
          You've completed the Information Theory tutorial! You now understand:
        </Paragraph>
        <ul className="text-left max-w-md mx-auto space-y-2 mb-6">
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Information as surprise
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Entropy as uncertainty
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Optimal compression with Huffman coding
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Cross-entropy and KL divergence
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Joint entropy and information Venn diagrams
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Mutual information
          </li>
          <li className="flex items-center gap-2">
            <span className="text-green-500">✓</span>
            Channel capacity and error correction
          </li>
        </ul>
        <p className="text-secondary">
          These concepts are the foundation of modern communication, compression,
          machine learning, and much more. Keep exploring!
        </p>
      </motion.div>
    </article>
  );
}
