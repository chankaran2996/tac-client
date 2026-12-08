import { Component, Suspense } from 'react';

// True when the browser can create a WebGL context.
let webglSupport;
export function hasWebGL() {
  if (webglSupport !== undefined) return webglSupport;
  try {
    const canvas = document.createElement('canvas');
    webglSupport = !!(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error) {
    console.warn('3D scene disabled:', error?.message);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

// Wraps every 3D scene: if WebGL is missing or the scene crashes,
// the rest of the page keeps working and `fallback` is shown instead.
export default function SceneBoundary({ children, fallback = null }) {
  if (!hasWebGL()) return fallback;
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </Boundary>
  );
}
