import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { logoFor, useTheme } from '../../hooks/useTheme.js';

export default function Preloader({ onDone }) {
  const theme = useTheme();
  const [count, setCount] = useState(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let n = 0;
    let timeout;
    const id = setInterval(() => {
      n = Math.min(100, n + Math.ceil(Math.random() * 9));
      setCount(n);
      if (n >= 100) {
        clearInterval(id);
        timeout = setTimeout(() => doneRef.current(), 350);
      }
    }, 45);
    return () => {
      clearInterval(id);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <motion.div
      className="preloader"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={logoFor(theme)}
        alt="TAC Studios"
        initial={{ opacity: 0, scale: 0.85, filter: 'blur(10px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="preloader__bar">
        <motion.span style={{ scaleX: count / 100 }} />
      </div>
      <span className="preloader__count">{count}%</span>
    </motion.div>
  );
}
