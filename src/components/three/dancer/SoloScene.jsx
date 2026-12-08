import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import Dancer from './Dancer.jsx';
import { useWindowPointer } from '../../../hooks/useWindowPointer.js';

function Turntable({ pointer, children }) {
  const group = useRef();
  useFrame((_, delta) => {
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.current.x * 0.7, 3, delta);
  });
  return <group ref={group}>{children}</group>;
}

// One dancer performing a single style (used on the Classes page).
export default function SoloScene({ style, accent = '#ff4d2e', active = true }) {
  const pointer = useWindowPointer();
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 1.25, 4.4], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      onCreated={({ camera }) => camera.lookAt(0, 0.95, 0)}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[2, 5, 4]} intensity={1.6} />
      <pointLight position={[-2, 1.5, 2]} intensity={14} color={accent} />
      <Turntable pointer={pointer}>
        <Dancer style={style} accent={accent} color="#f5f3ee" />
        <ContactShadows position={[0, 0.005, 0]} opacity={0.55} scale={4} blur={2.2} far={2.5} frames={Infinity} />
      </Turntable>
    </Canvas>
  );
}
