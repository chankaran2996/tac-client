import PageTransition from '../components/common/PageTransition.jsx';
import VelocityMarquee from '../components/common/VelocityMarquee.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import Hero from '../components/home/Hero.jsx';
import Manifesto from '../components/home/Manifesto.jsx';
import StylesScroller from '../components/home/StylesScroller.jsx';
import Stats from '../components/home/Stats.jsx';
import DanceFloor from '../components/home/DanceFloor.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import ChoreoTeaser from '../components/home/ChoreoTeaser.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import { danceStyles } from '../data/content.js';

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <VelocityMarquee items={danceStyles.map((s) => s.name)} />
      <Manifesto />
      <Stats />
      <StylesScroller />
      <DanceFloor />
      <WhyChooseUs />
      <ChoreoTeaser />
      <Testimonials />
      <VelocityMarquee items={['Learn', 'Practise', 'Perform', 'Repeat']} baseVelocity={3} className="marquee--outline" />
      <CTABanner />
    </PageTransition>
  );
}
