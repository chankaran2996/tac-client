import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import StyleNav from '../components/classes/StyleNav.jsx';
import StyleDetail from '../components/classes/StyleDetail.jsx';
import Levels from '../components/classes/Levels.jsx';
import { danceStyles } from '../data/content.js';
import { scrollToId } from '../hooks/useSmoothScroll.js';

export default function Classes() {
  const { hash } = useLocation();

  // Support links like /classes#hiphop
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => scrollToId(hash.slice(1)), 900);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Classes"
        title="All styles. Endless ways to move."
        text="From Hip-Hop foundations to Krump, Waacking and Dancehall — choose one style or try them all."
        bgWord="CLASSES"
      />
      <StyleNav />
      {danceStyles.map((s, i) => (
        <StyleDetail key={s.id} style={s} index={i} />
      ))}
      <Levels />
      <CTABanner title="Try any style free." />
    </PageTransition>
  );
}
