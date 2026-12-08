import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { danceStyles } from '../../data/content.js';
import Reveal from '../common/Reveal.jsx';
import StyleArt from '../common/StyleArt.jsx';

export default function Story() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 120]);

  return (
    <section className="section container story" ref={ref}>
      <div className="story__copy">
        <Reveal as="span" className="eyebrow">Our story</Reveal>
        <Reveal as="h2" className="h2">Built by dancers, for anyone who wants to move.</Reveal>
        <Reveal as="p" delay={0.1}>
          TAC Studios started with one simple idea: dance should not feel intimidating. It should feel like the best hour of
          your day. What began as a small batch of friends in a single room grew into a full studio teaching eleven styles to
          kids, teens and adults.
        </Reveal>
        <Reveal as="p" delay={0.2}>
          From the foundations of Hip-Hop and Breaking to the hits of Popping, the funk of Locking, the flow of House, the
          fire of Krump and the glamour of Waacking — and we choreograph for weddings, schools, companies and creators across the city.
        </Reveal>
        <Reveal as="p" delay={0.3} className="story__sign">
          TAC Studios — <strong>where every beat counts.</strong>
        </Reveal>
      </div>
      <div className="story__visual">
        <motion.div style={{ y: y1 }} className="story__frame story__frame--a">
          <StyleArt style={danceStyles[0]} />
        </motion.div>
        <motion.div style={{ y: y2 }} className="story__frame story__frame--b">
          <StyleArt style={danceStyles[4]} />
        </motion.div>
      </div>
    </section>
  );
}
