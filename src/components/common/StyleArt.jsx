import { motion } from 'framer-motion';
import { pickColors, useTheme } from '../../hooks/useTheme.js';

// Generated artwork for a dance style (used where a photo would go).
export default function StyleArt({ style, label = true, className = '' }) {
  const [a, b] = pickColors(style, useTheme());
  return (
    <div className={`style-art ${className}`} style={{ '--a': a, '--b': b }}>
      <motion.div
        className="style-art__blob"
        animate={{
          borderRadius: [
            '42% 58% 70% 30% / 45% 45% 55% 55%',
            '70% 30% 46% 54% / 30% 39% 61% 70%',
            '42% 58% 70% 30% / 45% 45% 55% 55%',
          ],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="style-art__glyph"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {style.glyph}
      </motion.span>
      <div className="style-art__rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {label && <span className="style-art__word">{style.name}</span>}
    </div>
  );
}
