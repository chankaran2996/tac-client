import Reveal from '../common/Reveal.jsx';
import { studio } from '../../data/content.js';

export default function MapEmbed() {
  return (
    <Reveal className="container map">
      <iframe
        title="TAC Studios location"
        src={`https://www.google.com/maps?q=${encodeURIComponent(studio.address)}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </Reveal>
  );
}
