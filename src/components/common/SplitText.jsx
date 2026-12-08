import { motion } from 'framer-motion';

// Splits a string into words that rise up one after another.
export default function SplitText({ text, className = '', delay = 0, stagger = 0.06, as = 'span', animateOnMount = false }) {
  const Tag = motion[as];
  const words = text.split(' ');
  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-60px' } };

  return (
    <Tag
      className={`split ${className}`}
      {...trigger}
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span className="split__mask" key={i} aria-hidden="true">
          <motion.span
            className="split__word"
            variants={{
              hidden: { y: '110%', rotate: 6 },
              show: { y: '0%', rotate: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
