import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { danceStyles, days, schedule, styleById } from '../../data/content.js';
import { pickColors, useTheme } from '../../hooks/useTheme.js';

const filters = [{ id: 'all', name: 'All styles' }, ...danceStyles];

export default function Timetable() {
  const theme = useTheme();
  const [active, setActive] = useState('all');

  const byDay = useMemo(() => {
    const list = active === 'all' ? schedule : schedule.filter((c) => c.style === active);
    return days.map((d) => ({ day: d, classes: list.filter((c) => c.day === d) }));
  }, [active]);

  return (
    <section className="section container">
      <LayoutGroup>
        <div className="filters" role="tablist" aria-label="Filter by style">
          {filters.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={active === f.id}
              className={`filters__btn ${active === f.id ? 'active' : ''}`}
              onClick={() => setActive(f.id)}
            >
              {active === f.id && <motion.span layoutId="filter-pill" className="filters__pill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="filters__label">{f.name}</span>
            </button>
          ))}
        </div>

        <div className="timetable">
          {byDay.map(({ day, classes }, di) => (
            <motion.div
              className="timetable__day"
              key={day}
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: di * 0.05 }}
            >
              <h3 className="timetable__dayname">{day}</h3>
              <AnimatePresence mode="popLayout">
                {classes.length === 0 && (
                  <motion.p key="empty" className="timetable__empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    —
                  </motion.p>
                )}
                {classes.map((c) => {
                  const s = styleById[c.style];
                  return (
                    <motion.div
                      key={`${c.day}-${c.time}`}
                      layout
                      className="timetable__class"
                      style={{ '--a': pickColors(s, theme)[0], '--b': pickColors(s, theme)[1] }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                      whileHover={{ scale: 1.04 }}
                    >
                      <span className="timetable__time">{c.time}</span>
                      <strong>{s.name}</strong>
                      <span className="timetable__meta">{c.level} · {c.batch}</span>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </LayoutGroup>
      <p className="timetable__note">
        Batches fill fast — message us to reserve your spot. Private and online sessions available on request.
      </p>
    </section>
  );
}
