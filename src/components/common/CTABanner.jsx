import { lazy } from 'react';
import LazyScene from './LazyScene.jsx';
import { studio } from '../../data/content.js';
import MagneticButton from './MagneticButton.jsx';
import SplitText from './SplitText.jsx';
import Reveal from './Reveal.jsx';

const DiscoBall = lazy(() => import('../three/DiscoBall.jsx'));

// "Book your free trial" banner with a 3D disco ball that follows the mouse.
export default function CTABanner({
  title = 'Your first class is on us.',
  text = 'Pick any style, any batch. Walk in, warm up and find your groove — no experience needed.',
}) {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <div className="cta__copy">
          <Reveal as="span" className="eyebrow">Free trial class</Reveal>
          <SplitText as="h2" text={title} className="h2" />
          <Reveal as="p" delay={0.15}>{text}</Reveal>
          <Reveal className="cta__buttons" delay={0.25}>
            <MagneticButton to="/contact" className="btn btn--accent">Book free trial</MagneticButton>
            <MagneticButton href={`https://wa.me/${studio.whatsapp}`} className="btn btn--ghost">WhatsApp us</MagneticButton>
          </Reveal>
        </div>
        <LazyScene className="cta__3d" data-cursor="Groove" render={() => <DiscoBall />} />
      </div>
    </section>
  );
}
