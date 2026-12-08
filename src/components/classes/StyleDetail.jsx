import { lazy, useRef } from 'react';
import LazyScene from '../common/LazyScene.jsx';

const SoloScene = lazy(() => import('../three/dancer/SoloScene.jsx'));
import { motion, useScroll, useTransform } from 'framer-motion';
import StyleArt from '../common/StyleArt.jsx';
import TiltCard from '../common/TiltCard.jsx';
import Reveal from '../common/Reveal.jsx';
import MagneticButton from '../common/MagneticButton.jsx';
import { pickColors, useTheme } from '../../hooks/useTheme.js';

// One full-width block per dance style, alternating sides, with parallax art.
export default function StyleDetail({ style, index }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const artY = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const numX = useTransform(scrollYProgress, [0, 1], index % 2 ? [-80, 80] : [80, -80]);
  const flip = index % 2 === 1;
  const colors = pickColors(style, useTheme());
  const num = String(index + 1).padStart(2, '0');

  return (
    <section id={style.id} className={`style-detail ${flip ? 'style-detail--flip' : ''}`} ref={ref} style={{ '--a': colors[0], '--b': colors[1] }}>
      <motion.span className="style-detail__bignum" style={{ x: numX }} aria-hidden="true">
        {num}
      </motion.span>
      <div className="container style-detail__grid">
        <motion.div className="style-detail__art" style={{ y: artY }}>
          <TiltCard max={10} data-cursor={style.name.split(' ')[0]}>
            <StyleArt style={style} />
            <LazyScene
              className="style-detail__dancer"
              render={(active) => <SoloScene style={style.id} accent={colors[0]} active={active} />}
            />
          </TiltCard>
        </motion.div>

        <div className="style-detail__copy">
          <Reveal as="span" className="eyebrow">Style {num}</Reveal>
          <Reveal as="h2" className="h2 style-detail__title">{style.name}</Reveal>
          <Reveal as="p" className="style-detail__short" delay={0.05}>{style.short}</Reveal>
          <Reveal as="p" delay={0.1}>{style.description}</Reveal>

          <Reveal delay={0.15}>
            <h4 className="style-detail__learn-title">What you&apos;ll learn</h4>
            <ul className="style-detail__learn">
              {style.learn.map((l, i) => (
                <motion.li
                  key={l}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                >
                  {l}
                </motion.li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="style-detail__footer" delay={0.2}>
            <div className="style-detail__meta">
              <span><small>Level</small>{style.level}</span>
              <span><small>Class</small>{style.duration}</span>
            </div>
            <MagneticButton to="/schedule" className="btn btn--ghost">See batches</MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
