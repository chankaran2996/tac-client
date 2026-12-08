import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle.jsx';
import MagneticButton from '../common/MagneticButton.jsx';

const packages = [
  { name: 'Couple Entry', detail: '1 song · 2 dancers', sessions: '4 – 6 sessions', note: 'Perfect for reception entries & first dances.' },
  { name: 'Family Sangeet', detail: 'Up to 5 songs · any group size', sessions: '10 – 16 sessions', note: 'Kids to grandparents, everyone shines.', featured: true },
  { name: 'Event / Corporate', detail: 'Custom show length', sessions: 'Planned with you', note: 'Annual days, launches, flash mobs & more.' },
];

export default function Packages() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="Packages" title="Pick a starting point." text="Every package is customised. Final quote depends on songs, dancers, sessions and venue." />
      <div className="packages">
        {packages.map((p, i) => (
          <motion.div
            key={p.name}
            className={`package ${p.featured ? 'package--featured' : ''}`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.8 }}
            whileHover={{ y: -12 }}
          >
            {p.featured && <span className="package__badge">Most booked</span>}
            <h3>{p.name}</h3>
            <p className="package__detail">{p.detail}</p>
            <p className="package__sessions">{p.sessions}</p>
            <p>{p.note}</p>
            <MagneticButton to="/contact" className={`btn ${p.featured ? 'btn--accent' : 'btn--ghost'}`}>Get a quote</MagneticButton>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
