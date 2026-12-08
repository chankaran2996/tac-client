import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { danceStyles, studio } from '../../data/content.js';
import MagneticButton from '../common/MagneticButton.jsx';

const initial = { name: '', phone: '', email: '', style: '', type: 'Free trial class', message: '' };
const enquiryTypes = ['Free trial class', 'Join a batch', 'Wedding / event choreography', 'Private classes', 'Something else'];

// Enquiry form. On submit it opens WhatsApp with the details pre-filled
// (no backend needed). Swap handleSubmit for an API call if you add one.
export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please tell us your name';
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const text = [
      `Hi TAC Studios! I'd like to enquire about: ${form.type}`,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email && `Email: ${form.email}`,
      form.style && `Style: ${form.style}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setSent(true);
  };

  return (
    <div className="contact-form">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            className="contact-form__success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="contact-form__check"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 15, delay: 0.1 }}
            >
              ✓
            </motion.div>
            <h3>Thank you, {form.name.split(' ')[0]}!</h3>
            <p>We&apos;ve opened WhatsApp with your details. Hit send and our team will get back to you within a few hours.</p>
            <button className="btn btn--ghost" onClick={() => { setForm(initial); setSent(false); }}>
              <span className="btn__label">Send another enquiry</span>
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}>
            <div className="chips" role="radiogroup" aria-label="Enquiry type">
              {enquiryTypes.map((t) => (
                <label key={t} className={`chip ${form.type === t ? 'active' : ''}`}>
                  <input type="radio" name="type" value={t} checked={form.type === t} onChange={update} />
                  {t}
                </label>
              ))}
            </div>

            <div className="form-row">
              <Field label="Your name *" name="name" value={form.name} onChange={update} error={errors.name} autoComplete="name" />
              <Field label="Phone / WhatsApp *" name="phone" type="tel" value={form.phone} onChange={update} error={errors.phone} autoComplete="tel" />
            </div>
            <div className="form-row">
              <Field label="Email" name="email" type="email" value={form.email} onChange={update} error={errors.email} autoComplete="email" />
              <div className="field">
                <select name="style" value={form.style} onChange={update} id="style" className={form.style ? 'filled' : ''}>
                  <option value="" />
                  {danceStyles.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
                  <option value="Not sure yet">Not sure yet</option>
                </select>
                <label htmlFor="style">Interested style</label>
              </div>
            </div>
            <div className="field">
              <textarea id="message" name="message" rows={4} value={form.message} onChange={update} placeholder=" " />
              <label htmlFor="message">Tell us more (age, experience, event date…)</label>
            </div>

            <MagneticButton type="submit" className="btn btn--accent btn--lg">Send enquiry →</MagneticButton>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, name, error, ...rest }) {
  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <input id={name} name={name} placeholder=" " aria-invalid={!!error} {...rest} />
      <label htmlFor={name}>{label}</label>
      <AnimatePresence>
        {error && (
          <motion.span className="field__error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
