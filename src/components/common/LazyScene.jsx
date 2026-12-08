import { useRef } from 'react';
import { useInView } from 'framer-motion';
import SceneBoundary from './SceneBoundary.jsx';

// Mounts a 3D scene only once it comes near the viewport, and pauses its
// render loop while it is off-screen. `render(active)` returns the scene.
export default function LazyScene({ render, className = '', fallback = null, ...rest }) {
  const ref = useRef(null);
  const near = useInView(ref, { once: true, margin: '300px' });
  const visible = useInView(ref, { margin: '50px' });
  return (
    <div ref={ref} className={className} {...rest}>
      {near && <SceneBoundary fallback={fallback}>{render(visible)}</SceneBoundary>}
    </div>
  );
}
