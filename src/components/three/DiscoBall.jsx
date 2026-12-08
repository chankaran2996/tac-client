import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { useWindowPointer } from '../../hooks/useWindowPointer.js';
import { useScenePalette } from '../../hooks/useTheme.js';

function Ball({ pointer }) {
  const ball = useRef();
  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    ball.current.rotation.y = t * 0.4;
    ball.current.rotation.x = THREE.MathUtils.damp(ball.current.rotation.x, -pointer.current.y * 0.6, 3, delta);
    ball.current.rotation.z = THREE.MathUtils.damp(ball.current.rotation.z, -pointer.current.x * 0.4, 3, delta);
  });
  return (
    <group>
      {/* string */}
      <mesh position={[0, 3.2, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 3.2, 8]} />
        <meshBasicMaterial color="#666" />
      </mesh>
      <mesh ref={ball}>
        <icosahedronGeometry args={[1.6, 3]} />
        <meshStandardMaterial color="#d9d9d9" metalness={0.85} roughness={0.12} flatShading />
      </mesh>
    </group>
  );
}

// Coloured stage lights orbiting the ball so its facets flicker.
function StageLights() {
  const group = useRef();
  const P = useScenePalette();
  useFrame(({ clock }) => {
    group.current.rotation.y = clock.getElapsedTime() * 0.8;
  });
  return (
    <group ref={group}>
      <pointLight position={[4, 1, 2]} intensity={60} color={P.ballLights[0]} />
      <pointLight position={[-4, -1, 2]} intensity={60} color={P.ballLights[1]} />
      <pointLight position={[0, 3, -3]} intensity={50} color={P.ballLights[2]} />
      <pointLight position={[0, -3, 3]} intensity={40} color={P.ballLights[3]} />
    </group>
  );
}

export default function DiscoBall() {
  const pointer = useWindowPointer();
  const P = useScenePalette();
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 45 }} dpr={[1, 1.75]} gl={{ alpha: true }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} />
      <StageLights />
      <Float speed={1.2} floatIntensity={0.6} rotationIntensity={0.2}>
        <Ball pointer={pointer} />
      </Float>
      <Sparkles count={70} scale={[7, 6, 4]} size={3} speed={0.6} color={P.sparkles} />
    </Canvas>
  );
}
