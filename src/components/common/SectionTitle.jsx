import Reveal from './Reveal.jsx';
import SplitText from './SplitText.jsx';

export default function SectionTitle({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`section-title section-title--${align}`}>
      {eyebrow && (
        <Reveal as="span" className="eyebrow" y={20}>
          {eyebrow}
        </Reveal>
      )}
      <SplitText as="h2" text={title} className="h2" />
      {text && (
        <Reveal as="p" className="section-title__text" delay={0.15}>
          {text}
        </Reveal>
      )}
    </div>
  );
}
