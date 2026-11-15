import { useEffect, useMemo, useRef } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Billboard, Line } from "@react-three/drei";
import {
  AdditiveBlending,
  BackSide,
  Color,
  DoubleSide,
  type Group,
  type Mesh,
  type MeshBasicMaterial,
  type RingGeometry,
} from "three";
import type { Line2 } from "three-stdlib";
import type { Planet as PlanetData } from "./bodies";
import type { BodyHandlers, SystemRefs } from "./system";
import {
  atmosphereFragment,
  planetFragment,
  ringFragment,
  sphereVertex,
} from "./shaders";

type PlanetProps = BodyHandlers & {
  planet: PlanetData;
  system: SystemRefs;
  index: number;
  interactive: boolean;
};

const ORBIT_SEGMENTS = 160;
const PULSE_PERIOD = 5;
const PULSE_LENGTH = 0.35;

const Planet = ({
  planet,
  system,
  index,
  hovered,
  selected,
  interactive,
  onHover,
  onSelect,
}: PlanetProps) => {
  const anchor = useRef<Group>(null);
  const body = useRef<Mesh>(null);
  const pulse = useRef<Mesh<RingGeometry, MeshBasicMaterial>>(null);
  const moon = useRef<Group>(null);
  const orbitLine = useRef<Line2>(null);
  const hoverAmount = useRef(0);

  const isHovered = hovered === planet.id;
  const isSelected = selected === planet.id;

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uGas: { value: planet.surface === "gas" ? 1 : 0 },
      uSeed: { value: index * 1.7 + 0.3 },
      uColorA: { value: new Color(planet.colors[0]) },
      uColorB: { value: new Color(planet.colors[1]) },
      uColorC: { value: new Color(planet.colors[2]) },
      uGlow: { value: new Color(planet.glow) },
    }),
    [planet, index]
  );

  const atmosphereUniforms = useMemo(
    () => ({
      uGlow: { value: new Color(planet.glow) },
      uIntensity: { value: 0.55 },
    }),
    [planet]
  );

  const ringUniforms = useMemo(
    () => ({
      uColorA: { value: new Color(planet.colors[2]) },
      uColorB: { value: new Color(planet.colors[0]) },
      uInner: { value: planet.size * 1.45 },
      uOuter: { value: planet.size * 2.4 },
    }),
    [planet]
  );

  const orbitPoints = useMemo(
    () =>
      Array.from({ length: ORBIT_SEGMENTS + 1 }, (_, i) => {
        const angle = (i / ORBIT_SEGMENTS) * Math.PI * 2;
        return [
          Math.cos(angle) * planet.orbitRadius,
          0,
          Math.sin(angle) * planet.orbitRadius,
        ] as [number, number, number];
      }),
    [planet.orbitRadius]
  );

  useEffect(() => {
    const node = anchor.current;
    if (!node) return;
    system.registry.set(planet.id, node);
    return () => {
      system.registry.delete(planet.id);
    };
  }, [planet.id, system]);

  useFrame((state, delta) => {
    if (!anchor.current || !body.current) return;

    const angle = planet.phase + system.clock.current * planet.speed;
    anchor.current.position.set(
      Math.cos(angle) * planet.orbitRadius,
      Math.sin(angle * 2) * 0.12,
      Math.sin(angle) * planet.orbitRadius
    );

    body.current.rotation.y += delta * (0.15 + planet.speed * 0.4);

    const target = isHovered || isSelected ? 1 : 0;
    hoverAmount.current += (target - hoverAmount.current) * (1 - Math.exp(-delta * 8));
    const scale = 1 + hoverAmount.current * 0.18;
    anchor.current.scale.setScalar(scale);

    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uHover.value = hoverAmount.current;
    atmosphereUniforms.uIntensity.value = 0.55 + hoverAmount.current * 0.9;

    if (orbitLine.current) {
      orbitLine.current.material.opacity = 0.12 + hoverAmount.current * 0.45;
    }

    if (moon.current) {
      moon.current.rotation.y = state.clock.elapsedTime * 0.8;
    }

    if (pulse.current) {
      const cycle = (state.clock.elapsedTime - 3.4 - index * 1.15) / PULSE_PERIOD;
      const k = cycle < 0 ? 1 : (cycle % 1) / PULSE_LENGTH;
      const visible = interactive && k < 1 ? 1 - hoverAmount.current : 0;
      pulse.current.scale.setScalar(planet.size * (1.3 + Math.min(k, 1) * 1.3));
      pulse.current.material.opacity = visible * (1 - Math.min(k, 1)) * 0.7;
    }
  });

  const handleOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    onHover(planet.id);
  };

  const handleOut = () => {
    if (hovered === planet.id) onHover(null);
  };

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    if (event.delta > 6) return;
    onSelect(planet.id);
  };

  return (
    <group rotation={[planet.tilt, 0, planet.tilt * 0.5]}>
      <Line
        ref={orbitLine}
        points={orbitPoints}
        color={planet.glow}
        lineWidth={1}
        transparent
        opacity={0.12}
      />

      <group ref={anchor}>
        <mesh ref={body}>
          <sphereGeometry args={[planet.size, 96, 96]} />
          <shaderMaterial
            vertexShader={sphereVertex}
            fragmentShader={planetFragment}
            uniforms={uniforms}
          />
        </mesh>

        <mesh scale={1.28}>
          <sphereGeometry args={[planet.size, 64, 64]} />
          <shaderMaterial
            vertexShader={sphereVertex}
            fragmentShader={atmosphereFragment}
            uniforms={atmosphereUniforms}
            side={BackSide}
            blending={AdditiveBlending}
            transparent
            depthWrite={false}
          />
        </mesh>

        <mesh
          onPointerOver={handleOver}
          onPointerOut={handleOut}
          onClick={handleClick}
        >
          <sphereGeometry args={[Math.max(planet.size * 1.8, 0.8), 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>

        {planet.rings && (
          <mesh rotation={[-Math.PI / 2.4, 0.2, 0]}>
            <ringGeometry args={[planet.size * 1.45, planet.size * 2.4, 128]} />
            <shaderMaterial
              vertexShader={sphereVertex}
              fragmentShader={ringFragment}
              uniforms={ringUniforms}
              side={DoubleSide}
              transparent
              depthWrite={false}
            />
          </mesh>
        )}

        {planet.moon && (
          <group ref={moon} rotation={[0.35, 0, 0]}>
            <mesh position={[planet.size * 2.1, 0, 0]}>
              <sphereGeometry args={[planet.size * 0.22, 32, 32]} />
              <meshStandardMaterial color="#d9d2ff" roughness={0.9} />
            </mesh>
          </group>
        )}

        <Billboard>
          <mesh ref={pulse} raycast={() => null}>
            <ringGeometry args={[1, 1.05, 96]} />
            <meshBasicMaterial
              color={planet.glow}
              transparent
              opacity={0}
              depthWrite={false}
              blending={AdditiveBlending}
              toneMapped={false}
            />
          </mesh>
        </Billboard>
      </group>
    </group>
  );
};

export default Planet;
