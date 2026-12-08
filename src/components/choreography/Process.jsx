import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { choreoProcess } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';

function Step({ step, index, progress, total }) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.25, 1]);
  const scale = useTransform(progress, [start, end], [0.92, 1]);
  const fill = useTransform(progress, [start, end], ['0%', '100%']);
  return (
    <motion.div className="process__step" style={{ opacity, scale }}>
      <span className="process__num">{step.step}</span>
      <div>
        <h3>{step.title}</h3>
        <p>{step.text}</p>
        <div className="process__bar"><motion.span style={{ width: fill }} /></div>
      </div>
    </motion.div>
  );
}

// Steps light up one by one as the user scrolls through the section.
export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.55'] });

  return (
    <section className="section container process" ref={ref}>
      <SectionTitle eyebrow="How it works" title="Four steps to showtime." />
      <div className="process__list">
        {choreoProcess.map((s, i) => (
          <Step key={s.step} step={s} index={i} progress={scrollYProgress} total={choreoProcess.length} />
        ))}
      </div>
    </section>
  );
}
