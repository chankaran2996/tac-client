import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useWindowPointer } from '../../hooks/useWindowPointer.js';
import { useScenePalette } from '../../hooks/useTheme.js';

// The pulsing "heart" of the scene — a liquid sphere that breathes like a beat.
function Core() {
  const mesh = useRef();
  const mat = useRef();
  const P = useScenePalette();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    // 120 BPM pulse
    const beat = Math.pow(Math.max(0, Math.sin(t * Math.PI * 2)), 8);
    mesh.current.scale.setScalar(1.55 + beat * 0.08);
    mesh.current.rotation.y = t * 0.15;
    if (mat.current) mat.current.distort = 0.38 + beat * 0.12;
  });
  return (
    <mesh ref={mesh}>
      <icosahedronGeometry args={[1, 64]} />
      <MeshDistortMaterial ref={mat} color={P.core} emissive={P.coreEmissive} roughness={0.18} metalness={0.35} distort={0.4} speed={2.2} />
    </mesh>
  );
}

// Thin orbit rings — like the arc of a spin.
function Rings() {
  const group = useRef();
  const P = useScenePalette();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    group.current.children.forEach((ring, i) => {
      ring.rotation.x = t * (0.2 + i * 0.07) + i;
      ring.rotation.y = t * (0.15 + i * 0.05);
    });
  });
  return (
    <group ref={group}>
      {[2.4, 2.9, 3.4].map((r, i) => (
        <mesh key={r}>
          <torusGeometry args={[r, 0.008 + i * 0.004, 16, 200]} />
          <meshBasicMaterial color={P.rings[i === 1 ? 1 : 0]} transparent opacity={0.55 - i * 0.12} />
        </mesh>
      ))}
    </group>
  );
}

// Floating shapes in the brand palette.
function Shards() {
  const P = useScenePalette();
  const shapes = useMemo(() => {
    const rand = (min, max) => min + Math.random() * (max - min);
    return Array.from({ length: 14 }, (_, i) => ({
      position: [rand(-6, 6), rand(-3.5, 3.5), rand(-4, 1)],
      rotation: [rand(0, Math.PI), rand(0, Math.PI), 0],
      scale: rand(0.15, 0.4),
      kind: i % 3,
      speed: rand(1, 2.5),
    }));
  }, []);

  return shapes.map((s, i) => (
    <Float key={i} speed={s.speed} rotationIntensity={2} floatIntensity={2}>
      <mesh position={s.position} rotation={s.rotation} scale={s.scale}>
        {s.kind === 0 && <octahedronGeometry args={[1, 0]} />}
        {s.kind === 1 && <torusGeometry args={[0.8, 0.3, 16, 40]} />}
        {s.kind === 2 && <tetrahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial color={P.shards[i % P.shards.length]} roughness={0.3} metalness={0.4} flatShading />
      </mesh>
    </Float>
  ));
}

// Tilts the whole scene towards the mouse and parallaxes the camera.
function Rig({ children, pointer }) {
  const group = useRef();
  const target = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }, delta) => {
    const { x, y } = pointer.current;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.5, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.3, 3, delta);
    target.set(x * 0.6, y * 0.4, 8);
    camera.position.lerp(target, 1 - Math.exp(-2 * delta));
    camera.lookAt(0, 0, 0);
  });
  return <group ref={group}>{children}</group>;
}

// Desktop: sphere sits to the right of the headline.
// Tablet / phone (portrait): it moves up and shrinks behind the text.
function ResponsiveCore() {
  const { width, height } = useThree((s) => s.viewport);
  const aspect = width / height;
  let position = [Math.min(2.9, width * 0.22), 0, 0];
  let scale = 1;
  if (aspect < 1.1) {
    position = [width * 0.12, height * 0.24, -1];
    scale = Math.max(0.5, Math.min(0.85, width / 6));
  }
  return (
    <group position={position} scale={scale}>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
        <Core />
      </Float>
      <Rings />
    </group>
  );
}

export default function HeroScene() {
  const pointer = useWindowPointer();
  const P = useScenePalette();
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} />
      <pointLight position={[-5, -2, 3]} intensity={40} color={P.heroLights[0]} />
      <pointLight position={[4, -3, 2]} intensity={30} color={P.heroLights[1]} />
      <Rig pointer={pointer}>
        <ResponsiveCore />
        <Shards />
      </Rig>
      <Sparkles count={120} scale={[16, 9, 6]} size={2.2} speed={0.4} color={P.heroSparkles} opacity={0.6} />
    </Canvas>
  );
}
