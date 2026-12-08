import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useIsTouch } from '../../hooks/useIsTouch.js';

// A dot that follows the mouse exactly + a ring that trails with a spring.
// The ring grows over links/buttons and shows a label over [data-cursor].
export default function CustomCursor() {
  const isTouch = useIsTouch();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });
  const [variant, setVariant] = useState('default');
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (isTouch) return undefined;
    document.documentElement.classList.add('has-custom-cursor');
    const move = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target.closest?.('[data-cursor], a, button, input, textarea, select, label');
      if (target?.dataset?.cursor) {
        setVariant('label');
        setLabel(target.dataset.cursor);
      } else if (target) {
        setVariant('hover');
        setLabel('');
      } else {
        setVariant('default');
        setLabel('');
      }
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [isTouch, x, y]);

  if (isTouch) return null;

  const sizes = { label: 96, hover: 64, default: 36 };
  const size = sizes[variant];

  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div
        className={`cursor-ring cursor-ring--${variant}`}
        style={{ x: ringX, y: ringY }}
        animate={{ width: size, height: size, scale: down ? 0.8 : 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      >
        {label && <span>{label}</span>}
      </motion.div>
    </>
  );
}
