import { motion } from 'framer-motion';
import SectionTitle from '../common/SectionTitle.jsx';

const levels = [
  { name: 'Little Movers', age: '5 – 8 yrs', text: 'Rhythm games, coordination and joyful routines that build confidence early.' },
  { name: 'Juniors', age: '9 – 14 yrs', text: 'Proper technique across styles, with stage performances every term.' },
  { name: 'Teens & Adults', age: '15+ yrs', text: 'Beginner to advanced batches. Fitness, technique and choreography that slays.' },
  { name: 'Crew', age: 'By audition', text: 'Our performance team for competitions, shows, reels and paid events.' },
];

export default function Levels() {
  return (
    <section className="section container">
      <SectionTitle
        eyebrow="Batches for everyone"
        title="Find your level."
        text="Every style runs separate batches by age and experience — so you always learn alongside people at your pace."
      />
      <div className="levels">
        {levels.map((l, i) => (
          <motion.div
            className="levels__card"
            key={l.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7 }}
            whileHover={{ y: -10 }}
          >
            <div className="levels__bar" aria-hidden="true">
              {[0, 1, 2, 3].map((b) => (
                <span key={b} className={b <= i ? 'on' : ''} />
              ))}
            </div>
            <h3>{l.name}</h3>
            <span className="levels__age">{l.age}</span>
            <p>{l.text}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
