import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { danceStyles } from '../../data/content.js';
import StyleArt from '../common/StyleArt.jsx';
import TiltCard from '../common/TiltCard.jsx';

// Sticky section: scrolling down moves the dance-style cards sideways.
export default function StylesScroller() {
  const section = useRef(null);
  const track = useRef(null);
  const [distance, setDistance] = useState(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (!track.current) return;
      setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    measure();
    // re-measure when the cards resize (fonts loading, orientation change…)
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const rawX = useTransform(scrollYProgress, [0, 1], [0, -distance]);
  const x = useSpring(rawX, { stiffness: 120, damping: 30, mass: 0.4 });
  const progress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section className="styles-scroller" ref={section} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="styles-scroller__sticky">
        <div className="container styles-scroller__head">
          <div>
            <span className="eyebrow">What we teach</span>
            <h2 className="h2">All styles. <span className="text-gradient">One studio.</span></h2>
          </div>
          <div className="styles-scroller__progress" aria-hidden="true">
            <motion.span style={{ width: progress }} />
          </div>
        </div>

        <motion.div className="styles-scroller__track" ref={track} style={{ x }}>
          {danceStyles.map((s, i) => (
            <Link to={`/classes#${s.id}`} key={s.id} className="style-card-link" data-cursor="Explore">
              <TiltCard className="style-card" max={8}>
                <StyleArt style={s} label={false} className="style-card__art" />
                <div className="style-card__body">
                  <span className="style-card__num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{s.name}</h3>
                  <p>{s.short}</p>
                  <div className="style-card__meta">
                    <span>{s.level}</span>
                    <span>{s.duration}</span>
                  </div>
                </div>
              </TiltCard>
            </Link>
          ))}
          <div className="style-card style-card--end">
            <h3>Can&apos;t pick one?</h3>
            <p>All Access lets you try every style, every week.</p>
            <Link to="/pricing" className="btn btn--accent">See plans</Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
