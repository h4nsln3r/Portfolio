import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { AdditiveBlending, Quaternion, Vector3, type Mesh } from "three";

const STREAK_LENGTH = 6;
const SPEED = 38;
const LIFE = 1.4;
const UP = new Vector3(0, 1, 0);

const streakVertex = /* glsl */ `
varying float vAlong;
void main() {
  vAlong = uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const streakFragment = /* glsl */ `
uniform float uOpacity;
varying float vAlong;
void main() {
  float a = clamp(vAlong, 0.0, 1.0);
  float glow = a * a * uOpacity;
  gl_FragColor = vec4(vec3(0.8, 0.97, 1.0) * glow * 1.5, glow);
}
`;

const ShootingStars = () => {
  const mesh = useRef<Mesh>(null);
  const state = useRef({
    active: false,
    age: 0,
    cooldown: 2.5,
    from: new Vector3(),
    direction: new Vector3(),
  });
  const quaternion = useMemo(() => new Quaternion(), []);
  const uniforms = useMemo(() => ({ uOpacity: { value: 0 } }), []);

  useFrame((_, rawDelta) => {
    const streak = mesh.current;
    if (!streak) return;
    const delta = Math.min(rawDelta, 0.1);
    const s = state.current;

    if (!s.active) {
      streak.visible = false;
      s.cooldown -= delta;
      if (s.cooldown > 0) return;

      const angle = Math.random() * Math.PI * 2;
      s.from.set(Math.cos(angle) * 45, 8 + Math.random() * 20, Math.sin(angle) * 45);
      s.direction
        .set((Math.random() - 0.5) * 30, -5 + Math.random() * 8, (Math.random() - 0.5) * 30)
        .sub(s.from)
        .normalize();
      quaternion.setFromUnitVectors(UP, s.direction);
      streak.quaternion.copy(quaternion);
      s.age = 0;
      s.active = true;
    }

    s.age += delta;
    const progress = s.age / LIFE;
    streak.visible = true;
    streak.position.copy(s.from).addScaledVector(s.direction, s.age * SPEED - STREAK_LENGTH / 2);
    uniforms.uOpacity.value = Math.sin(Math.min(progress, 1) * Math.PI);

    if (progress >= 1) {
      s.active = false;
      s.cooldown = 3 + Math.random() * 5;
    }
  });

  return (
    <mesh ref={mesh} visible={false} raycast={() => null} frustumCulled={false}>
      <cylinderGeometry args={[0.035, 0.0, STREAK_LENGTH, 6, 1, true]} />
      <shaderMaterial
        vertexShader={streakVertex}
        fragmentShader={streakFragment}
        uniforms={uniforms}
        blending={AdditiveBlending}
        transparent
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
};

export default ShootingStars;
