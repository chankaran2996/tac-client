import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const text =
  'At TAC Studios we believe everyone can dance. Whether it is your first step or your hundredth show, we break every move down, build your confidence beat by beat and put you on stage where you belong.';

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [8, 0]);
  return (
    <motion.span className="manifesto__word" style={{ opacity, y }}>
      {children}
    </motion.span>
  );
}

// Each word lights up as you scroll through the paragraph.
export default function Manifesto() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] });
  const words = text.split(' ');

  return (
    <section className="manifesto container" ref={ref}>
      <span className="eyebrow">Our philosophy</span>
      <p className="manifesto__text" aria-label={text}>
        {words.map((w, i) => {
          const start = i / words.length;
          return (
            <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
              {w}
            </Word>
          );
        })}
      </p>
    </section>
  );
}
