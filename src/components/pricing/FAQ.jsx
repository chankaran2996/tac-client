import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { faqs } from '../../data/content.js';
import SectionTitle from '../common/SectionTitle.jsx';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="section container faq">
      <SectionTitle eyebrow="Questions" title="Good to know." />
      <div className="faq__list">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              className={`faq__item ${isOpen ? 'open' : ''}`}
              key={f.q}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <button className="faq__q" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span>{f.q}</span>
                <motion.i animate={{ rotate: isOpen ? 45 : 0 }} aria-hidden="true">+</motion.i>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="faq__a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p>{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
