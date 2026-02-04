import { ChapterHeader } from '../layout/ChapterNav';
import { Section, InteractiveSection, Paragraph } from '../layout/Section';
import { Callout, KeyInsight } from '../layout/Callout';
import { CodeTreeBuilder } from '../interactive/CodeTreeBuilder';
import { MessageEncoder } from '../interactive/MessageEncoder';
import { FormulaReveal, MathBlock } from '../visualizations/FormulaHighlight';
import { motion } from 'framer-motion';

export function Chapter3Encoding() {
  return (
    <article id="chapter-3" className="py-16">
      <ChapterHeader
        number={3}
        title="Compressing Messages"
        subtitle="Encoding Information"
        hook="How would you send secret messages using only flashlight blinks?"
      />

      <Section>
        <Paragraph lead>
          Imagine you need to send a message using only binary signals — like
          flashlight blinks (on/off), or computer bits (0/1). How do you do it
          efficiently?
        </Paragraph>

        <Paragraph>
          The naive approach is to give every letter the same length code. With 26
          letters, you'd need 5 bits each (since 2⁵ = 32 ≥ 26). But can we do better?
        </Paragraph>

        <Callout type="tip">
          The key insight: give shorter codes to common letters (like E, T, A)
          and longer codes to rare letters (like Q, Z). This saves bits on average!
        </Callout>
      </Section>

      <Section delay={0.1}>
        <h3 className="text-xl font-semibold mb-4">Morse Code: An Early Example</h3>
        <Paragraph>
          Samuel Morse figured this out in the 1830s! In Morse code:
        </Paragraph>
        <ul className="list-disc list-inside space-y-2 text-secondary mb-4">
          <li><strong>E</strong> (most common) = · (1 unit)</li>
          <li><strong>T</strong> (second most common) = — (1 unit)</li>
          <li><strong>Z</strong> (rare) = — — · · (4 units)</li>
          <li><strong>Q</strong> (rare) = — — · — (4 units)</li>
        </ul>
        <Paragraph>
          This wasn't just convenience — it was information theory before
          information theory existed!
        </Paragraph>
      </Section>

      <Section delay={0.2}>
        <h3 className="text-xl font-semibold mb-4">Huffman Coding: The Optimal Solution</h3>
        <Paragraph>
          In 1952, David Huffman discovered an algorithm to create the optimal
          variable-length code for any probability distribution. The result
          gets as close to the entropy limit as possible!
        </Paragraph>

        <InteractiveSection
          title="Huffman Codes for English Letters"
          description="See how Huffman coding assigns shorter codes to more frequent letters."
        >
          <CodeTreeBuilder />
        </InteractiveSection>

        <KeyInsight>
          The average code length from Huffman coding is always between H (entropy)
          and H+1 bits. Entropy is the fundamental limit — you can't do better!
        </KeyInsight>
      </Section>

      <Section delay={0.3}>
        <h3 className="text-xl font-semibold mb-4">Try Encoding a Message</h3>
        <Paragraph>
          Type a message below and see how Huffman coding compresses it compared
          to fixed-length encoding.
        </Paragraph>

        <InteractiveSection
          title="Message Encoder"
          description="Type letters and watch them get encoded in real-time."
        >
          <MessageEncoder />
        </InteractiveSection>

        <Callout type="insight">
          Try typing "EEEE" vs "ZZZZ" — notice how common letters need fewer bits!
          The word "THE" is very efficient because T, H, and E are all common.
        </Callout>
      </Section>

      <Section delay={0.4}>
        <h3 className="text-xl font-semibold mb-4">How Huffman Coding Works</h3>

        <div className="space-y-4 mb-6">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-primary mb-2">Step 1: Sort by Probability</h4>
            <p className="text-sm text-secondary">
              List all symbols with their probabilities, sorted from least to most likely.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold text-primary mb-2">Step 2: Combine Smallest</h4>
            <p className="text-sm text-secondary">
              Take the two least probable symbols and combine them into a new "super-symbol"
              with probability = sum of the two.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold text-primary mb-2">Step 3: Repeat</h4>
            <p className="text-sm text-secondary">
              Keep combining the two smallest until only one super-symbol remains.
              This creates a binary tree.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold text-accent mb-2">Step 4: Assign Codes</h4>
            <p className="text-sm text-secondary">
              Walk down the tree: every left branch is "0", every right branch is "1".
              The path to each symbol is its code.
            </p>
          </motion.div>
        </div>

        <Callout type="tip">
          This is a "greedy" algorithm — at each step, it makes the locally optimal
          choice. Remarkably, this leads to the globally optimal code!
        </Callout>
      </Section>

      <Section delay={0.5}>
        <FormulaReveal title="Why This Works (The Math)">
          <div className="space-y-4">
            <Paragraph>
              Shannon's source coding theorem proves that entropy is the limit:
            </Paragraph>
            <MathBlock description="Source Coding Theorem">
              {"H(X) ≤ L < H(X) + 1"}
            </MathBlock>
            <Paragraph>
              Where L is the average code length and H(X) is the entropy. This means:
            </Paragraph>
            <ul className="list-disc list-inside space-y-2 text-secondary">
              <li>You cannot compress below entropy (L ≥ H)</li>
              <li>Huffman coding achieves at most H+1 bits per symbol</li>
              <li>With block coding, you can get arbitrarily close to H</li>
            </ul>
          </div>
        </FormulaReveal>
      </Section>

      <Section delay={0.6}>
        <h3 className="text-xl font-semibold mb-4">Real-World Applications</h3>

        <div className="grid md:grid-cols-2 gap-4">
          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-2">📁 File Compression</h4>
            <p className="text-sm text-secondary">
              ZIP, GZIP, and PNG all use Huffman coding (or variants) to compress data.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-2">🎵 Audio/Video</h4>
            <p className="text-sm text-secondary">
              MP3 and JPEG use Huffman coding as part of their compression pipeline.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-2">📱 Data Transmission</h4>
            <p className="text-sm text-secondary">
              Fax machines and modems used Huffman-like codes for efficiency.
            </p>
          </motion.div>

          <motion.div
            className="p-4 bg-surface rounded-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-semibold mb-2">🔐 Cryptography</h4>
            <p className="text-sm text-secondary">
              Understanding optimal encoding helps design secure communication systems.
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
          But what happens when our assumptions about probabilities are wrong?
          Continue to Chapter 4: When You're Wrong.
        </p>
      </motion.div>
    </article>
  );
}
