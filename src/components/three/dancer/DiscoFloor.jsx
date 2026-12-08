import { useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScenePalette } from '../../../hooks/useTheme.js';

// Light-up dance floor: tiles flash to the beat in the brand palette.
export default function DiscoFloor({ cols = 11, rows = 7, size = 0.62, bpm = 110 }) {
  const mesh = useRef();
  const P = useScenePalette();
  const COLORS = useMemo(() => P.floor.map((c) => new THREE.Color(c)), [P]);
  const count = cols * rows;
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const seeds = useMemo(() => Array.from({ length: count }, () => Math.random()), [count]);

  useLayoutEffect(() => {
    let i = 0;
    for (let x = 0; x < cols; x++) {
      for (let z = 0; z < rows; z++) {
        tmp.position.set((x - (cols - 1) / 2) * size, 0, (z - (rows - 1) / 2) * size);
        tmp.rotation.x = -Math.PI / 2;
        tmp.updateMatrix();
        mesh.current.setMatrixAt(i, tmp.matrix);
        mesh.current.setColorAt(i, COLORS[0]);
        i++;
      }
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [cols, rows, size, tmp, COLORS]);

  useFrame(({ clock }) => {
    const b = (clock.getElapsedTime() * bpm) / 60;
    const n = Math.floor(b);
    const pulse = 1 - (b - n); // flash then fade each beat
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const on = (Math.floor(s * 97 + n * 7) % 4) === 0;
      const c = COLORS[(Math.floor(s * 50) + n) % COLORS.length];
      const x = Math.floor(i / rows) - (cols - 1) / 2;
      const z = (i % rows) - (rows - 1) / 2;
      const edge = 1 - Math.min(1, Math.hypot(x / cols, z / rows) * 1.6); // brighter in the centre
      const k = (on ? 0.25 + 0.75 * pulse : 0.06) * (0.35 + 0.65 * edge);
      color.copy(c).multiplyScalar(k);
      mesh.current.setColorAt(i, color);
    }
    mesh.current.instanceColor.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <planeGeometry args={[size * 0.94, size * 0.94]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* dark base under the tiles */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.005} receiveShadow>
        <planeGeometry args={[cols * size + 0.3, rows * size + 0.3]} />
        <meshStandardMaterial color={P.floorBase} />
      </mesh>
    </group>
  );
}
