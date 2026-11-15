import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Billboard, Html } from "@react-three/drei";
import { AdditiveBlending, Color, type Group, type Mesh } from "three";
import { sun } from "./bodies";
import type { BodyHandlers, SystemRefs } from "./system";
import { coronaFragment, coronaVertex, sphereVertex, sunFragment } from "./shaders";

export const SUN_RADIUS = 1.5;

type SunProps = BodyHandlers & {
  system: SystemRefs;
  showLabels: boolean;
};

const Sun = ({ system, hovered, selected, showLabels, onHover, onSelect }: SunProps) => {
  const anchor = useRef<Group>(null);
  const surface = useRef<Mesh>(null);
  const hoverAmount = useRef(0);
  const isActive = hovered === sun.id || selected === sun.id;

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
    const target = isActive ? 1 : 0;
    hoverAmount.current += (target - hoverAmount.current) * (1 - Math.exp(-delta * 6));
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uHover.value = hoverAmount.current;
    coronaUniforms.uTime.value = state.clock.elapsedTime;
    if (surface.current) surface.current.rotation.y += delta * 0.05;
    if (anchor.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.01;
      anchor.current.scale.setScalar(pulse + hoverAmount.current * 0.06);
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 6) return;
    onSelect(sun.id);
  };

  const Icon = sun.icon;

  return (
    <group ref={anchor}>
      <mesh
        ref={surface}
        onPointerOver={(event) => {
          event.stopPropagation();
          onHover(sun.id);
        }}
        onPointerOut={() => {
          if (hovered === sun.id) onHover(null);
        }}
        onClick={handleClick}
      >
        <sphereGeometry args={[SUN_RADIUS, 128, 128]} />
        <shaderMaterial
          vertexShader={sphereVertex}
          fragmentShader={sunFragment}
          uniforms={uniforms}
          toneMapped={false}
        />
      </mesh>

      <Billboard>
        <mesh raycast={() => null}>
          <planeGeometry args={[SUN_RADIUS * 7, SUN_RADIUS * 7]} />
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

      {showLabels && (
        <Html
          position={[0, -SUN_RADIUS - 0.55, 0]}
          center
          zIndexRange={[10, 0]}
          style={{ pointerEvents: "none" }}
        >
          <div className={`solar-label solar-label--sun ${hovered === sun.id ? "is-active" : ""}`}>
            <Icon aria-hidden />
            <span>Om mig</span>
          </div>
        </Html>
      )}
    </group>
  );
};

export default Sun;
