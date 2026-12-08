import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { timeline } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';
import Reveal from '../common/Reveal.jsx';

// Vertical journey whose line draws itself as you scroll.
export default function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="section container">
      <SectionTitle eyebrow="The journey" title="From one room to every stage." align="center" />
      <div className="timeline" ref={ref}>
        <div className="timeline__line" aria-hidden="true">
          <motion.span style={{ scaleY }} />
        </div>
        {timeline.map((t, i) => (
          <div className={`timeline__item ${i % 2 ? 'timeline__item--right' : ''}`} key={t.title}>
            <motion.span
              className="timeline__dot"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '-40% 0px' }}
              transition={{ type: 'spring', stiffness: 300, damping: 15 }}
            />
            <Reveal className="timeline__card" x={i % 2 ? 60 : -60} y={0}>
              <span className="timeline__year">{t.year}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
