import { motion } from 'framer-motion';
import { danceStyles } from '../../data/content.js';
import { scrollToId } from '../../hooks/useSmoothScroll.js';
import { pickColors, useTheme } from '../../hooks/useTheme.js';

// Pill row that jumps to each style section on the Classes page.
export default function StyleNav() {
  const go = (id) => scrollToId(id);
  const theme = useTheme();
  return (
    <nav className="style-nav container" aria-label="Dance styles">
      {danceStyles.map((s, i) => (
        <motion.button
          key={s.id}
          onClick={() => go(s.id)}
          style={{ '--a': pickColors(s, theme)[0] }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 + i * 0.06 }}
          whileHover={{ y: -4 }}
        >
          <i aria-hidden="true">{s.glyph}</i> {s.name}
        </motion.button>
      ))}
    </nav>
  );
}
