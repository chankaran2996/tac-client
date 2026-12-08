import { lazy, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from '../common/MagneticButton.jsx';
import SceneBoundary from '../common/SceneBoundary.jsx';

const HeroScene = lazy(() => import('../three/HeroScene.jsx'));

const lines = ['Dance is', 'a language.', 'Speak it loud.'];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const sceneScale = useTransform(scrollYProgress, [0, 1], [1, 1.35]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section className="hero" ref={ref}>
      <motion.div className="hero__scene" style={{ scale: sceneScale, opacity: sceneOpacity }} aria-hidden="true">
        <SceneBoundary fallback={<div className="hero__scene-fallback" />}>
          <HeroScene />
        </SceneBoundary>
      </motion.div>
      <div className="hero__grain" aria-hidden="true" />

      <motion.div className="container hero__content" style={{ y: textY, opacity: textOpacity }}>
        <motion.span
          className="eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          TAC Studios · Dance Academy
        </motion.span>

        <h1 className="hero__title" aria-label={lines.join(' ')}>
          {lines.map((line, i) => (
            <span className="hero__line" key={line} aria-hidden="true">
              <motion.span
                initial={{ y: '115%' }}
                animate={{ y: '0%' }}
                transition={{ delay: 0.7 + i * 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                className={i === 2 ? 'text-gradient' : ''}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          className="hero__sub"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
        >
          Hip-Hop, Popping, Locking, Breaking, House, Krump, Waacking, Dancehall and more — for kids, teens and adults.
          Learn from performers, train like a pro and own every stage you step on.
        </motion.p>

        <motion.div
          className="hero__buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
        >
          <MagneticButton to="/contact" className="btn btn--accent btn--lg">Book a free trial</MagneticButton>
          <MagneticButton to="/classes" className="btn btn--ghost btn--lg">Explore styles</MagneticButton>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        aria-hidden="true"
      >
        <span>Scroll</span>
        <motion.i animate={{ y: [0, 14, 0] }} transition={{ duration: 1.6, repeat: Infinity }} />
      </motion.div>
    </section>
  );
}
