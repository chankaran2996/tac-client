import { motion } from 'framer-motion';
import { values } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';

export default function Values() {
  return (
    <section className="section container">
      <SectionTitle eyebrow="What we stand for" title="Four counts we live by." />
      <div className="values">
        {values.map((v, i) => (
          <motion.div
            className="values__item"
            key={v.title}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            whileHover={{ x: 16 }}
          >
            <span className="values__count">{i + 1}</span>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
