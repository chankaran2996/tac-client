import { motion } from 'framer-motion';
import { studio } from '../../data/content.js';

export default function ContactInfo() {
  const items = [
    { label: 'Call', value: studio.phone, href: `tel:${studio.phone.replace(/\s/g, '')}` },
    { label: 'WhatsApp', value: 'Chat with us', href: `https://wa.me/${studio.whatsapp}` },
    { label: 'Email', value: studio.email, href: `mailto:${studio.email}` },
    { label: 'Visit', value: studio.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studio.address)}` },
  ];

  return (
    <aside className="contact-info">
      {items.map((it, i) => (
        <motion.a
          key={it.label}
          href={it.href}
          target={it.href.startsWith('http') ? '_blank' : undefined}
          rel="noreferrer"
          className="contact-info__item"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9 + i * 0.1 }}
          whileHover={{ x: 8 }}
        >
          <span>{it.label}</span>
          <strong>{it.value}</strong>
          <i aria-hidden="true">↗</i>
        </motion.a>
      ))}

      <div className="contact-info__hours">
        <span className="eyebrow">Studio hours</span>
        {studio.hours.map((h) => (
          <div key={h.days}><span>{h.days}</span><strong>{h.time}</strong></div>
        ))}
      </div>

      <div className="contact-info__socials">
        {studio.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
        ))}
      </div>
    </aside>
  );
}
