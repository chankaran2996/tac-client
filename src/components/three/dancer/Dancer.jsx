import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Trail } from '@react-three/drei';
import { moves, NEUTRAL, POSE_KEYS } from './moves.js';

// Body proportions (metres-ish)
const THIGH = 0.45;
const SHIN = 0.46;
const FOOT_H = 0.05;
const UPPER_ARM = 0.3;
const FOREARM = 0.28;

// Capsule hanging down from its joint
function Limb({ length, radius, mat }) {
  return (
    <mesh position={[0, -length / 2, 0]} castShadow>
      <capsuleGeometry args={[radius, Math.max(0.01, length - radius * 2), 6, 14]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

function Ball({ radius, mat, ...props }) {
  return (
    <mesh castShadow {...props}>
      <sphereGeometry args={[radius, 18, 18]} />
      <meshStandardMaterial {...mat} />
    </mesh>
  );
}

function Hand({ mat, trail, trailColor }) {
  const hand = <Ball radius={0.055} mat={mat} />;
  if (!trail) return hand;
  return (
    <Trail width={2.2} length={2.5} decay={3} color={trailColor} attenuation={(w) => w * w}>
      {hand}
    </Trail>
  );
}

/**
 * Stylised mannequin dancer built from primitives.
 * - `style`: key from moves.js (hiphop, bollywood, folk, western, tamilrap, custom)
 * - Switching style blends smoothly: every joint is damped toward its target pose.
 */
export default function Dancer({
  style = 'hiphop',
  color = '#f5f3ee',
  accent = '#ff4d2e',
  offset = 0,
  speed = 1,
  trails = false,
  ...props
}) {
  const j = useRef({});
  const pose = useRef({ ...NEUTRAL });
  const clock = useRef(offset);

  const body = useMemo(() => ({ color, roughness: 0.35, metalness: 0.15 }), [color]);
  const joint = useMemo(
    () => ({ color: accent, roughness: 0.3, metalness: 0.2, emissive: accent, emissiveIntensity: 0.35 }),
    [accent]
  );
  const set = (key) => (el) => {
    j.current[key] = el;
  };

  useFrame((_, delta) => {
    const J = j.current;
    if (!J.root) return;
    const dt = Math.min(delta, 0.05);
    clock.current += dt * speed;
    const target = (moves[style] || moves.hiphop)(clock.current);
    const k = 1 - Math.exp(-16 * dt);
    const P = pose.current;
    for (const key of POSE_KEYS) P[key] += ((target[key] ?? NEUTRAL[key]) - P[key]) * k;

    // keep the lowest foot on the floor
    const legH = (thF, thO, kn) => (THIGH * Math.cos(thF) + SHIN * Math.cos(thF - kn)) * Math.cos(thO);
    const hipY = Math.max(legH(P.lThF, P.lThO, P.lKn), legH(P.rThF, P.rThO, P.rKn)) + FOOT_H;

    J.root.rotation.y = P.rootYaw;
    J.hips.position.set(P.hipsX, hipY + P.lift, 0);
    J.hips.rotation.set(0, P.hipsYaw, P.hipsSway);
    J.spine.rotation.set(P.spineX, 0, P.spineZ);
    J.chest.rotation.set(0, P.chestYaw, 0);
    J.head.rotation.set(P.headX, P.headYaw, P.headZ);

    J.lSh.rotation.set(-P.lShF, 0, P.lShO);
    J.rSh.rotation.set(-P.rShF, 0, -P.rShO);
    J.lEl.rotation.set(-P.lEl, 0, 0);
    J.rEl.rotation.set(-P.rEl, 0, 0);

    // counter the hip sway so legs stay roughly vertical
    J.lTh.rotation.set(-P.lThF, 0, P.lThO - P.hipsSway);
    J.rTh.rotation.set(-P.rThF, 0, -P.rThO - P.hipsSway);
    J.lKn.rotation.set(P.lKn, 0, 0);
    J.rKn.rotation.set(P.rKn, 0, 0);
    // keep feet roughly flat
    J.lFt.rotation.set(P.lThF - P.lKn, 0, 0);
    J.rFt.rotation.set(P.rThF - P.rKn, 0, 0);
  });

  const arm = (side) => {
    const s = side === 'l' ? 1 : -1;
    return (
      <group ref={set(`${side}Sh`)} position={[0.21 * s, 0.02, 0]}>
        <Ball radius={0.065} mat={joint} />
        <Limb length={UPPER_ARM} radius={0.052} mat={body} />
        <group ref={set(`${side}El`)} position={[0, -UPPER_ARM, 0]}>
          <Ball radius={0.05} mat={joint} />
          <Limb length={FOREARM} radius={0.045} mat={body} />
          <group position={[0, -FOREARM - 0.03, 0]}>
            <Hand mat={joint} trail={trails} trailColor={accent} />
          </group>
        </group>
      </group>
    );
  };

  const leg = (side) => {
    const s = side === 'l' ? 1 : -1;
    return (
      <group ref={set(`${side}Th`)} position={[0.1 * s, -0.04, 0]}>
        <Limb length={THIGH} radius={0.072} mat={body} />
        <group ref={set(`${side}Kn`)} position={[0, -THIGH, 0]}>
          <Ball radius={0.062} mat={joint} />
          <Limb length={SHIN} radius={0.058} mat={body} />
          <group ref={set(`${side}Ft`)} position={[0, -SHIN, 0]}>
            <mesh position={[0, -0.01, 0.06]} castShadow>
              <boxGeometry args={[0.1, 0.06, 0.24]} />
              <meshStandardMaterial {...joint} />
            </mesh>
          </group>
        </group>
      </group>
    );
  };

  return (
    <group {...props}>
      <group ref={set('root')}>
        <group ref={set('hips')} position={[0, 1, 0]}>
          <Ball radius={0.13} mat={body} scale={[1.25, 0.8, 0.9]} />
          <group ref={set('spine')} position={[0, 0.06, 0]}>
            <mesh position={[0, 0.22, 0]} castShadow scale={[1.15, 1, 0.75]}>
              <capsuleGeometry args={[0.15, 0.24, 8, 18]} />
              <meshStandardMaterial {...body} />
            </mesh>
            <group ref={set('chest')} position={[0, 0.42, 0]}>
              <group ref={set('head')} position={[0, 0.08, 0]}>
                <mesh position={[0, 0.04, 0]}>
                  <cylinderGeometry args={[0.04, 0.05, 0.1, 12]} />
                  <meshStandardMaterial {...body} />
                </mesh>
                <Ball radius={0.12} mat={body} position={[0, 0.2, 0]} scale={[0.9, 1.05, 0.95]} />
                {/* visor shows which way the dancer is facing */}
                <Ball radius={0.09} mat={joint} position={[0, 0.21, 0.085]} scale={[1, 0.4, 0.5]} />
              </group>
              {arm('l')}
              {arm('r')}
            </group>
          </group>
          {leg('l')}
          {leg('r')}
        </group>
      </group>
    </group>
  );
}
