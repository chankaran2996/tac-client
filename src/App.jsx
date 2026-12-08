import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';

import Navbar from './components/common/Navbar.jsx';
import Footer from './components/common/Footer.jsx';
import CustomCursor from './components/common/CustomCursor.jsx';
import ScrollProgress from './components/common/ScrollProgress.jsx';
import Preloader from './components/common/Preloader.jsx';
import { useSmoothScroll } from './hooks/useSmoothScroll.js';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Classes from './pages/Classes.jsx';
import Choreography from './pages/Choreography.jsx';
import Schedule from './pages/Schedule.jsx';
import Pricing from './pages/Pricing.jsx';
import Gallery from './pages/Gallery.jsx';
import Contact from './pages/Contact.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const lenis = useSmoothScroll();

  // Jump to top on every route change
  useEffect(() => {
    if (lenis.current) lenis.current.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [location.pathname, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Preloader onDone={() => setLoading(false)} />}</AnimatePresence>
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/classes" element={<Classes />} />
          <Route path="/choreography" element={<Choreography />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </MotionConfig>
  );
}
