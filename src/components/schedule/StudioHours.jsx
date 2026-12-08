import { motion } from 'framer-motion';
import { studio } from '../../data/content.js';
import Reveal from '../common/Reveal.jsx';

export default function StudioHours() {
  return (
    <section className="section container hours">
      <Reveal className="hours__copy">
        <span className="eyebrow">Studio hours</span>
        <h2 className="h2">Open early. Open late.</h2>
        <p>Morning batches for before work, evening batches after school and office, and weekend sessions for families.</p>
      </Reveal>
      <div className="hours__list">
        {studio.hours.map((h, i) => (
          <motion.div
            className="hours__row"
            key={h.days}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <span>{h.days}</span>
            <strong>{h.time}</strong>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
