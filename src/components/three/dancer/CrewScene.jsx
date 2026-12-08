import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import Dancer from './Dancer.jsx';
import DiscoFloor from './DiscoFloor.jsx';
import { useWindowPointer } from '../../../hooks/useWindowPointer.js';
import { useScenePalette } from '../../../hooks/useTheme.js';

const crew = [
  { position: [0, 0, 0.8], color: '#f5f3ee', accent: 0, offset: 0, trails: true },
  { position: [-1.75, 0, 0.1], color: '#2b2b2b', accent: 1, offset: 0.04 },
  { position: [1.75, 0, 0.1], color: '#2b2b2b', accent: 2, offset: 0.08 },
  { position: [-0.95, 0, -1.2], color: '#d8d4cc', accent: 3, offset: 0.12 },
  { position: [0.95, 0, -1.2], color: '#d8d4cc', accent: 4, offset: 0.16 },
];

// Gently swings the stage toward the mouse.
function Stage({ pointer, children }) {
  const group = useRef();
  useFrame((_, delta) => {
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.current.x * 0.45, 2.5, delta);
  });
  return <group ref={group}>{children}</group>;
}

// Rotating coloured spotlights from above.
function Lights() {
  const P = useScenePalette();
  const a = useRef();
  const b = useRef();
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    a.current.position.set(Math.sin(t * 0.7) * 3, 5, Math.cos(t * 0.7) * 2 + 2);
    b.current.position.set(Math.cos(t * 0.5) * -3, 5, Math.sin(t * 0.5) * 2 + 2);
  });
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[2, 6, 5]} intensity={1.2} />
      <spotLight ref={a} angle={0.5} penumbra={0.6} intensity={60} color={P.crewLights[0]} />
      <spotLight ref={b} angle={0.5} penumbra={0.6} intensity={60} color={P.crewLights[1]} />
      <pointLight position={[0, 2.5, 3]} intensity={12} color={P.crewLights[2]} />
    </>
  );
}

// Narrow screens: a trio instead of five, so dancers stay big enough to see.
const trio = [
  { ...crew[0], position: [0, 0, 0.6] },
  { ...crew[1], position: [-1.0, 0, -0.6] },
  { ...crew[2], position: [1.0, 0, -0.6] },
];

const FOV = 38;

// Picks the line-up and moves the camera back until the crew fits the canvas.
function ResponsiveCrew({ style }) {
  const { size, camera } = useThree();
  const P = useScenePalette();
  const aspect = size.width / size.height;
  const narrow = aspect < 1.1;
  const members = narrow ? trio : crew;
  const crewWidth = narrow ? 3.0 : 4.8;

  useEffect(() => {
    const halfTan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const dist = Math.max(5.8, crewWidth / 2 / (halfTan * aspect) + 0.8);
    camera.position.set(0, (2.2 * dist) / 5.8, dist);
    camera.lookAt(0, 0.85, 0);
    camera.updateProjectionMatrix();
  }, [aspect, camera, crewWidth]);

  return members.map((d, i) => <Dancer key={`${narrow}-${i}`} style={style} {...d} accent={P.crewAccents[d.accent]} />);
}

export default function CrewScene({ style, active = true }) {
  const pointer = useWindowPointer();
  const P = useScenePalette();
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 2.2, 5.8], fov: FOV }}
      dpr={[1, 1.75]}
      gl={{ alpha: true, antialias: true }}
    >
      <Lights />
      <Stage pointer={pointer}>
        <ResponsiveCrew style={style} />
        <DiscoFloor />
        <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={8} blur={2.4} far={3} frames={Infinity} />
      </Stage>
      <Sparkles count={60} scale={[8, 4, 4]} position={[0, 2, 0]} size={2.5} speed={0.5} color={P.sparkles} />
    </Canvas>
  );
}
