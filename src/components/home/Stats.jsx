import { useEffect, useRef } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import { stats } from '../../data/content.js';

function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  useEffect(() => {
    if (!inView) return undefined;
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString('en-IN') + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="stats container">
      {stats.map((s, i) => (
        <motion.div
          className="stats__item"
          key={s.label}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.8 }}
        >
          <div className="stats__value">
            <Counter value={s.value} suffix={s.suffix} />
          </div>
          <div className="stats__label">{s.label}</div>
        </motion.div>
      ))}
    </section>
  );
}
