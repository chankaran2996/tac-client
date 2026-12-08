import { motion } from 'framer-motion';
import { whyUs } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';
import TiltCard from '../common/TiltCard.jsx';

export default function WhyChooseUs() {
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="Why TAC"
        title="More than a dance class."
        text="A studio built for people who want to learn properly, have fun every session and actually perform."
      />
      <div className="why-grid">
        {whyUs.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 60, rotate: i % 2 ? 2 : -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: (i % 3) * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <TiltCard className="why-card">
              <span className="why-card__num">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
