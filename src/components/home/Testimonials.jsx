import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { testimonials } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const t = testimonials[index];

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <section
      className="section container testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <SectionTitle eyebrow="Student stories" title="Heard on the dance floor." />

      <div className="testimonials__stage">
        <span className="testimonials__quote-mark" aria-hidden="true">“</span>
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -40, filter: 'blur(8px)' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <blockquote>{t.quote}</blockquote>
            <figcaption>
              <span className="testimonials__avatar">{t.name[0]}</span>
              <span>
                <strong>{t.name}</strong>
                <em>{t.role}</em>
              </span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
          {testimonials.map((item, i) => (
            <button
              key={item.name}
              role="tab"
              aria-selected={i === index}
              aria-label={`Testimonial from ${item.name}`}
              className={i === index ? 'active' : ''}
              onClick={() => setIndex(i)}
            >
              {i === index && <motion.span layoutId="dot" className="testimonials__dot-fill" />}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
