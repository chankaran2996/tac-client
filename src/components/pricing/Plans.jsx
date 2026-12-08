import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { plans } from '../../data/content.js';
import MagneticButton from '../common/MagneticButton.jsx';
import TiltCard from '../common/TiltCard.jsx';

export default function Plans() {
  const [billing, setBilling] = useState('monthly');

  return (
    <section className="section container">
      <div className="billing-toggle" role="radiogroup" aria-label="Billing period">
        {['monthly', 'quarterly'].map((b) => (
          <button key={b} role="radio" aria-checked={billing === b} className={billing === b ? 'active' : ''} onClick={() => setBilling(b)}>
            {billing === b && <motion.span layoutId="billing-pill" className="billing-toggle__pill" />}
            <span>{b === 'monthly' ? 'Monthly' : 'Quarterly · save ~7%'}</span>
          </button>
        ))}
      </div>

      <div className="plans">
        {plans.map((p, i) => {
          const price = p.price[billing];
          const unit = p.name === 'Drop-in' ? p.unit : billing === 'monthly' ? '/ month' : '/ 3 months';
          return (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.8 }}
            >
              <TiltCard className={`plan ${p.highlight ? 'plan--highlight' : ''}`} max={6}>
                {p.highlight && <span className="plan__badge">Most popular</span>}
                <h3>{p.name}</h3>
                <p className="plan__blurb">{p.blurb}</p>
                <div className="plan__price">
                  <span className="plan__currency">₹</span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={price}
                      className="plan__amount"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -30, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {price.toLocaleString('en-IN')}
                    </motion.span>
                  </AnimatePresence>
                  <span className="plan__unit">{unit}</span>
                </div>
                <ul>
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <MagneticButton to="/contact" className={`btn ${p.highlight ? 'btn--accent' : 'btn--ghost'} plan__cta`}>
                  {p.name === 'Drop-in' ? 'Book free trial' : 'Join now'}
                </MagneticButton>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>
      <p className="plans__note">Joining with a sibling or friend? Ask us about group offers. Private one-on-one sessions are quoted separately.</p>
    </section>
  );
}
