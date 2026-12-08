import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import CTABanner from '../components/common/CTABanner.jsx';
import Plans from '../components/pricing/Plans.jsx';
import FAQ from '../components/pricing/FAQ.jsx';

export default function Pricing() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Membership"
        title="Simple plans. Serious moves."
        text="Start with a free trial, then pick the plan that matches how often you want to dance."
        bgWord="PRICING"
      />
      <Plans />
      <FAQ />
      <CTABanner />
    </PageTransition>
  );
}
