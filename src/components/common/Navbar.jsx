import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { navLinks } from '../../data/content.js';
import MagneticButton from './MagneticButton.jsx';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setScrolled(y > 40);
  });

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link to="/" className="navbar__logo" aria-label="TAC Studios home">
          <img src="/logo-white.png" alt="TAC Studios" />
        </Link>

        <nav className="navbar__links" aria-label="Main">
          {navLinks.slice(1).map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `navbar__link ${isActive ? 'active' : ''}`}>
              {l.label}
              {location.pathname === l.to && <motion.span className="navbar__underline" layoutId="nav-underline" />}
            </NavLink>
          ))}
        </nav>

        <div className="navbar__actions">
          <MagneticButton to="/contact" className="btn btn--accent btn--sm navbar__cta">
            Free Trial
          </MagneticButton>
          <button
            className={`burger ${open ? 'is-open' : ''}`}
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul>
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ y: 60, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25 + i * 0.05, duration: 0.5 }}
                >
                  <NavLink to={l.to} className={({ isActive }) => (isActive ? 'active' : '')}>
                    <span className="mobile-menu__num">0{i + 1}</span>
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
