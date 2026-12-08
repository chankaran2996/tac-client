import PageTransition from '../components/common/PageTransition.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import ContactForm from '../components/contact/ContactForm.jsx';
import ContactInfo from '../components/contact/ContactInfo.jsx';
import MapEmbed from '../components/contact/MapEmbed.jsx';

export default function Contact() {
  return (
    <PageTransition>
      <PageHeader
        eyebrow="Contact"
        title="Let's get you moving."
        text="Book a free trial, ask about batches or plan your event choreography. We usually reply within a few hours."
        bgWord="CONTACT"
      />
      <section className="section container contact">
        <ContactForm />
        <ContactInfo />
      </section>
      <MapEmbed />
    </PageTransition>
  );
}
