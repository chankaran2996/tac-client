import { lazy, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import LazyScene from '../common/LazyScene.jsx';
import SectionTitle from '../common/SectionTitle.jsx';
import { styleById } from '../../data/content.js';
import { pickColors, scenePalettes, useTheme } from '../../hooks/useTheme.js';

const CrewScene = lazy(() => import('../three/dancer/CrewScene.jsx'));

const options = [
  { id: 'hiphop', label: 'Hip Hop', caption: 'Groove, bounce & chest pops' },
  { id: 'bollywood', label: 'Bollywood', caption: 'Hands up, hips sway, full filmy' },
  { id: 'folk', label: 'Folk', caption: 'Bhangra knee lifts & shoulder bounce' },
  { id: 'tamilrap', label: 'Tamil Rap', caption: 'Sharp kuthu hits on every beat' },
  { id: 'western', label: 'Western', caption: 'Flowing contemporary lines' },
  { id: 'custom', label: 'Freestyle', caption: 'A mash-up of every style' },
];

// Interactive 3D crew: choose a style and the dancers switch their moves.
export default function DanceFloor() {
  const [style, setStyle] = useState('hiphop');
  const current = options.find((o) => o.id === style);
  const theme = useTheme();
  const accent = styleById[style] ? pickColors(styleById[style], theme)[0] : scenePalettes[theme].accent;

  return (
    <section className="section dance-floor" style={{ '--a': accent }}>
      <div className="container">
        <SectionTitle
          eyebrow="Live on the TAC floor"
          title="Pick a style. Watch the crew move."
          text="Tap a style below and our 3D crew switches routines in real time. On desktop, move your mouse to walk around the stage."
          align="center"
        />
      </div>

      <LazyScene className="dance-floor__stage" data-cursor="Dance" render={(active) => <CrewScene style={style} active={active} />} />

      <div className="container">
        <LayoutGroup>
          <div className="filters dance-floor__styles" role="tablist" aria-label="Choose a dance style">
            {options.map((o) => (
              <button
                key={o.id}
                role="tab"
                aria-selected={style === o.id}
                className={`filters__btn ${style === o.id ? 'active' : ''}`}
                onClick={() => setStyle(o.id)}
              >
                {style === o.id && <motion.span layoutId="crew-pill" className="filters__pill" />}
                <span className="filters__label">{o.label}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <AnimatePresence mode="wait">
          <motion.p
            key={current.id}
            className="dance-floor__caption"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
          >
            {current.caption}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
}
