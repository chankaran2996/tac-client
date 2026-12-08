import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from '../common/MagneticButton.jsx';
import Reveal from '../common/Reveal.jsx';

const occasions = ['Weddings', 'Sangeet', 'Corporate', 'Annual Day', 'Music Videos', 'Flash Mobs'];

// Big zooming headline + parallax chips that promote custom choreography.
export default function ChoreoTeaser() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.75, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-6, 6]);
  const y1 = useTransform(scrollYProgress, [0, 1], [120, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  return (
    <section className="choreo-teaser" ref={ref}>
      <motion.div className="choreo-teaser__card" style={{ scale }}>
        <motion.div className="choreo-teaser__chips choreo-teaser__chips--a" style={{ y: y1, rotate }} aria-hidden="true">
          {occasions.slice(0, 3).map((o) => <span key={o}>{o}</span>)}
        </motion.div>
        <motion.div className="choreo-teaser__chips choreo-teaser__chips--b" style={{ y: y2 }} aria-hidden="true">
          {occasions.slice(3).map((o) => <span key={o}>{o}</span>)}
        </motion.div>

        <div className="choreo-teaser__content">
          <Reveal as="span" className="eyebrow">Custom choreography</Reveal>
          <Reveal as="h2" className="h2">Your song. Your story.<br />Our moves.</Reveal>
          <Reveal as="p" delay={0.1}>
            From a 22-person family sangeet to a solo audition piece, we design routines around your music, your group and your
            date — then rehearse you until it feels effortless.
          </Reveal>
          <Reveal delay={0.2}>
            <MagneticButton to="/choreography" className="btn btn--dark btn--lg">Plan my performance</MagneticButton>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
