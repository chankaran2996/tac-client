import { motion } from 'framer-motion';
import { choreoServices } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';
import TiltCard from '../common/TiltCard.jsx';

export default function Services() {
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="What we choreograph"
        title="Any occasion. Any group. Any song."
        text="Tell us the moment — we will build the moves, the music edit and the rehearsal plan to make it unforgettable."
      />
      <div className="services">
        {choreoServices.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 3) * 0.1, duration: 0.7 }}
          >
            <TiltCard className="service-card">
              <span className="service-card__tag">{s.tag}</span>
              <span className="service-card__num">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="service-card__arrow" aria-hidden="true">→</span>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
