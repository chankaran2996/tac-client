import { motion } from 'framer-motion';

// Fades + slides children in when they scroll into view.
export default function Reveal({ children, delay = 0, y = 40, x = 0, className = '', as = 'div', once = true }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
