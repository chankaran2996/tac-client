import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion';

// Infinite marquee whose speed, direction and skew react to scroll velocity.
export default function VelocityMarquee({ items, baseVelocity = -3, className = '' }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(smooth, [-2000, 2000], [10, -10]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * baseVelocity * (delta / 1000);
    if (factor.get() < 0) dir.current = -1;
    else if (factor.get() > 0) dir.current = 1;
    move += dir.current * move * factor.get();
    baseX.set(baseX.get() + move);
  });

  return (
    <div className={`marquee ${className}`}>
      <motion.div className="marquee__track" style={{ x, skewX }}>
        {[0, 1].map((k) => (
          <div className="marquee__group" key={k} aria-hidden={k === 1}>
            {items.map((t, i) => (
              <span className="marquee__item" key={i}>
                {t} <em>✦</em>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
