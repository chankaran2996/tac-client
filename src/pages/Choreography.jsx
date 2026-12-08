import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import VelocityMarquee from '../components/common/VelocityMarquee.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import Services from '../components/choreography/Services.jsx';
import Process from '../components/choreography/Process.jsx';
import Packages from '../components/choreography/Packages.jsx';

export default function Choreography() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Custom choreography"
        title="Make your moment unforgettable."
        text="Weddings, sangeets, corporate shows, school annual days, music videos and flash mobs — choreographed for you."
        bgWord="CHOREOGRAPHY"
      />
      <Services />
      <VelocityMarquee items={['Sangeet', 'Reception', 'Annual Day', 'Music Video', 'Flash Mob', 'Corporate']} />
      <Process />
      <Packages />
      <CTABanner title="Got a date? Let's plan the show." text="Share your event, songs and group size. We'll send a plan and quote within 24 hours." />
    </PageTransition>
  );
}
