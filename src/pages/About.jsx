import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import Story from '../components/about/Story.jsx';
import Values from '../components/about/Values.jsx';
import Timeline from '../components/about/Timeline.jsx';
import Team from '../components/about/Team.jsx';

export default function About() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="About TAC Studios"
        title="We don't just teach steps."
        text="We build dancers — confident, expressive and ready for the stage."
        bgWord="ABOUT US"
      />
      <Story />
      <Values />
      <Timeline />
      <Team />
      <CTABanner title="Come dance with the family." />
    </PageTransition>
  );
}
