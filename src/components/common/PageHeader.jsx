import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SplitText from './SplitText.jsx';

// Big header used on inner pages, with a parallax background word.
export default function PageHeader({ eyebrow, title, text, bgWord }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-25%']);
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section className="page-header" ref={ref}>
      <motion.div className="page-header__bg" style={{ x }} aria-hidden="true">
        {bgWord || title}
      </motion.div>
      <motion.div className="container page-header__inner" style={{ y, opacity }}>
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {eyebrow}
        </motion.span>
        <SplitText as="h1" text={title} className="h1" animateOnMount delay={0.55} />
        {text && (
          <motion.p
            className="page-header__text"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            {text}
          </motion.p>
        )}
      </motion.div>
      <div className="page-header__orb" aria-hidden="true" />
    </section>
  );
}
