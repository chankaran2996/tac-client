import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useSpring } from 'framer-motion';

const MotionLink = motion.create(Link);

// Button that is pulled towards the mouse when hovered.
export default function MagneticButton({ children, to, href, onClick, className = 'btn', strength = 0.35, type, ...rest }) {
  const ref = useRef(null);
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const props = { ref, className, style: { x, y }, onMouseMove: onMove, onMouseLeave: reset, whileTap: { scale: 0.94 }, ...rest };
  const inner = <span className="btn__label">{children}</span>;

  if (to) return <MotionLink to={to} {...props}>{inner}</MotionLink>;
  if (href) return <motion.a href={href} target="_blank" rel="noreferrer" {...props}>{inner}</motion.a>;
  return <motion.button type={type || 'button'} onClick={onClick} {...props}>{inner}</motion.button>;
}
