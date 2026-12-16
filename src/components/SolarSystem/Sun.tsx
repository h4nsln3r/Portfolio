import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import { AdditiveBlending, Color, type Group, type Mesh } from "three";
import { sun } from "./bodies";
import type { SystemRefs } from "./system";
import { coronaFragment, coronaVertex, sphereVertex, sunFragment } from "./shaders";

export const SUN_RADIUS = 1.5;

type SunProps = {
  system: SystemRefs;
  hovered: string | null;
  onHover: (id: string | null) => void;
};

const Sun = ({ system, hovered, onHover }: SunProps) => {
  const anchor = useRef<Group>(null);
  const surface = useRef<Mesh>(null);
  const corona = useRef<Mesh>(null);
  const hoverAmount = useRef(0);
  const compact = useThree((state) => state.size.width < 900);
  const isHovered = hovered === sun.id;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uColorA: { value: new Color(sun.colors[0]) },
      uColorB: { value: new Color(sun.colors[1]) },
      uColorC: { value: new Color(sun.colors[2]) },
    }),
    []
  );

  const coronaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new Color("#ff9a3c") },
    }),
    []
  );

  useEffect(() => {
    const node = anchor.current;
    if (!node) return;
    system.registry.set(sun.id, node);
    return () => {
      system.registry.delete(sun.id);
    };
  }, [system]);

  useFrame((state, delta) => {
    const target = isHovered ? 1 : 0;
    hoverAmount.current += (target - hoverAmount.current) * (1 - Math.exp(-delta * 6));
    const time = state.clock.elapsedTime * (compact ? 0.4 : 1);
    uniforms.uTime.value = time;
    uniforms.uHover.value = hoverAmount.current;
    coronaUniforms.uTime.value = time;
    if (surface.current) surface.current.rotation.y += delta * 0.05;
    if (anchor.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.01;
      anchor.current.scale.setScalar(pulse + hoverAmount.current * 0.05);
    }
    if (corona.current) {
      corona.current.scale.setScalar(1 + hoverAmount.current * 0.1);
    }
  });

  return (
    <group ref={anchor}>
      <mesh ref={surface}>
        <sphereGeometry args={[SUN_RADIUS, compact ? 64 : 128, compact ? 64 : 128]} />
        <shaderMaterial
          vertexShader={sphereVertex}
          fragmentShader={sunFragment}
          uniforms={uniforms}
          toneMapped={false}
        />
      </mesh>

      <Billboard>
        <mesh ref={corona} raycast={() => null}>
          <planeGeometry args={[SUN_RADIUS * 5.4, SUN_RADIUS * 5.4]} />
          <shaderMaterial
            vertexShader={coronaVertex}
            fragmentShader={coronaFragment}
            uniforms={coronaUniforms}
            blending={AdditiveBlending}
            transparent
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </Billboard>

      <mesh
        onPointerOver={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          onHover(sun.id);
        }}
        onPointerMove={(event: ThreeEvent<PointerEvent>) => {
          event.stopPropagation();
          if (hovered !== sun.id) onHover(sun.id);
        }}
        onPointerOut={() => {
          if (hovered === sun.id) onHover(null);
        }}
      >
        <sphereGeometry args={[SUN_RADIUS * 1.6, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
};

export default Sun;
