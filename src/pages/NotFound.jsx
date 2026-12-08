import { motion } from 'framer-motion';
import PageTransition from '../components/common/PageTransition.jsx';
import MagneticButton from '../components/common/MagneticButton.jsx';

export default function NotFound() {
  return (
    <PageTransition>
      <section className="not-found container">
        <motion.h1
          className="not-found__code"
          animate={{ rotate: [0, -4, 4, -2, 0], y: [0, -10, 0] }}
          transition={{ duration: 2.4, repeat: Infinity }}
        >
          404
        </motion.h1>
        <p>Looks like you missed a step. This page doesn&apos;t exist.</p>
        <MagneticButton to="/" className="btn btn--accent">Back to the dance floor</MagneticButton>
      </section>
    </PageTransition>
  );
}
