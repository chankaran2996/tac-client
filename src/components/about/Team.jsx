import { motion } from 'framer-motion';
import { team } from '../../data/content.js';
import { pickColors, useTheme } from '../../hooks/useTheme.js';
import SectionTitle from '../common/SectionTitle.jsx';
import TiltCard from '../common/TiltCard.jsx';

export default function Team() {
  const theme = useTheme();
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="The crew"
        title="Meet your instructors."
        text="Performers, competition winners and patient teachers who remember what it felt like to learn their first step."
      />
      <div className="team">
        {team.map((m, i) => (
          <motion.div
            key={m.role}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.8 }}
          >
            <TiltCard className="team__card" data-cursor="Hello">
              <div className="team__photo" style={{ '--a': pickColors(m, theme)[0], '--b': pickColors(m, theme)[1] }}>
                <span>{m.styles.split(' · ')[0][0]}</span>
              </div>
              <h3>{m.name}</h3>
              <p className="team__role">{m.role}</p>
              <p className="team__styles">{m.styles}</p>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
