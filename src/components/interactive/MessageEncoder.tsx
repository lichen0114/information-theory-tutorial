import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import {
  buildHuffmanTree,
  getSymbolCodes,
  encodeMessage,
} from '../../utils/huffman';
import { getTopLetters } from '../../utils/distributions';
import { BitStream } from '../visualizations/FlowingBits';

export function MessageEncoder() {
  const [message, setMessage] = useState('HELLO');

  // Build codes for A-Z
  const symbols = useMemo(() => {
    const letters = getTopLetters(26);
    // Ensure all 26 letters are present
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const existing = new Set(letters.map((l) => l.symbol));
    const missing = alphabet.split('').filter((l) => !existing.has(l));
    const minProb = Math.min(...letters.map((l) => l.probability)) / 2;

    return [
      ...letters,
      ...missing.map((symbol) => ({ symbol, probability: minProb })),
    ];
  }, []);

  const tree = useMemo(() => buildHuffmanTree(symbols), [symbols]);
  const codes = useMemo(() => getSymbolCodes(tree), [tree]);
  const codeMap = useMemo(
    () => new Map(codes.map((c) => [c.symbol, c])),
    [codes]
  );

  const encoded = useMemo(() => {
    const upperMessage = message.toUpperCase().replace(/[^A-Z]/g, '');
    return encodeMessage(upperMessage, codes);
  }, [message, codes]);

  const fixedLength = message.toUpperCase().replace(/[^A-Z]/g, '').length * 5; // 5 bits for 26 letters
  const savings = fixedLength > 0 ? ((fixedLength - encoded.bits) / fixedLength) * 100 : 0;

  return (
    <div className="w-full max-w-xl space-y-6">
      {/* Input */}
      <div>
        <label className="block text-sm font-medium text-text mb-2">
          Type a message (letters only)
        </label>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value.toUpperCase())}
          className="w-full px-4 py-3 text-lg font-mono border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50"
          placeholder="HELLO"
          maxLength={20}
        />
      </div>

      {/* Letter breakdown */}
      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {message
            .toUpperCase()
            .split('')
            .filter((char) => /[A-Z]/.test(char))
            .map((char, i) => {
              const code = codeMap.get(char);
              return (
                <motion.div
                  key={`${char}-${i}`}
                  className="flex flex-col items-center p-2 bg-surface rounded-lg"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                >
                  <span className="w-8 h-8 flex items-center justify-center bg-primary text-white rounded font-bold">
                    {char}
                  </span>
                  <span className="mt-1 text-xs font-mono text-muted">
                    {code?.code || '?'}
                  </span>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* Encoded output */}
      <div className="p-4 bg-slate-900 rounded-lg">
        <div className="text-xs text-slate-400 mb-2">Encoded message</div>
        {encoded.encoded ? (
          <BitStream bits={encoded.encoded} animateIn />
        ) : (
          <span className="text-slate-500">Type something above...</span>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-3 gap-4">
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-mono font-bold text-primary">
            {encoded.bits}
          </div>
          <div className="text-xs text-muted">Huffman bits</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-mono font-bold text-secondary">
            {fixedLength}
          </div>
          <div className="text-xs text-muted">Fixed-length bits</div>
        </div>
        <div className="p-4 bg-surface rounded-lg text-center">
          <div className="text-2xl font-mono font-bold text-accent">
            {savings.toFixed(0)}%
          </div>
          <div className="text-xs text-muted">Compression</div>
        </div>
      </div>

      <p className="text-sm text-muted text-center">
        Common letters (E, T, A) get shorter codes, saving bits overall!
      </p>
    </div>
  );
}
