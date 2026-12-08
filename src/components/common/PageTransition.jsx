import { motion } from 'framer-motion';

// Wraps every page: content slides in, and a curtain wipes across on exit/enter.
export default function PageTransition({ children }) {
  return (
    <>
      <motion.main
        className="page"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, y: -20, transition: { duration: 0.35 } }}
      >
        {children}
      </motion.main>
      <motion.div
        className="curtain"
        initial={{ scaleY: 1, originY: 0 }}
        animate={{ scaleY: 0, originY: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
        exit={{ scaleY: 1, originY: 1, transition: { duration: 0.45, ease: [0.76, 0, 0.24, 1] } }}
      >
        <img src="/logo-white.png" alt="" />
      </motion.div>
    </>
  );
}
