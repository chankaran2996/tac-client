import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { danceStyles, navLinks, studio } from '../../data/content.js';
import { logoFor, useTheme } from '../../hooks/useTheme.js';

export default function Footer() {
  const theme = useTheme();
  return (
    <footer className="footer">
      <div className="footer__big" aria-hidden="true">
        <motion.span
          initial={{ y: '100%' }}
          whileInView={{ y: '0%' }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          LET&apos;S DANCE
        </motion.span>
      </div>

      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logoFor(theme)} alt="TAC Studios" className="footer__logo" />
          <p>{studio.tagline}</p>
          <p className="muted">Bollywood · Western · Hip Hop · Folk · Tamil Rap · Custom Choreography</p>
        </div>

        <div>
          <h4>Explore</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Styles</h4>
          <ul>
            {danceStyles.map((s) => (
              <li key={s.id}><Link to={`/classes#${s.id}`}>{s.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4>Visit</h4>
          <ul>
            <li>{studio.address}</li>
            <li><a href={`tel:${studio.phone.replace(/\s/g, '')}`}>{studio.phone}</a></li>
            <li><a href={`mailto:${studio.email}`}>{studio.email}</a></li>
            {studio.socials.map((s) => (
              <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} TAC Studios. All rights reserved.</span>
        <button className="footer__top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
