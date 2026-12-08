import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import Timetable from '../components/schedule/Timetable.jsx';
import StudioHours from '../components/schedule/StudioHours.jsx';

export default function Schedule() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Weekly schedule"
        title="Find a batch that fits your week."
        text="Morning, evening and weekend classes for every style and age group. Filter by style to see your options."
        bgWord="SCHEDULE"
      />
      <Timetable />
      <StudioHours />
      <CTABanner />
    </PageTransition>
  );
}
