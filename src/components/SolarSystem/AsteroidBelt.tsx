import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type Group, type InstancedMesh } from "three";
import type { SystemRefs } from "./system";

type AsteroidBeltProps = {
  system: SystemRefs;
  inner: number;
  outer: number;
  count?: number;
};

const AsteroidBelt = ({ system, inner, outer, count = 900 }: AsteroidBeltProps) => {
  const group = useRef<Group>(null);
  const mesh = useRef<InstancedMesh>(null);

  const rocks = useMemo(
    () =>
      Array.from({ length: count }, () => {
        const angle = Math.random() * Math.PI * 2;
        const radius = inner + Math.pow(Math.random(), 0.8) * (outer - inner);
        return {
          position: [
            Math.cos(angle) * radius,
            (Math.random() - 0.5) * 0.35,
            Math.sin(angle) * radius,
          ] as const,
          rotation: [Math.random() * 6, Math.random() * 6, Math.random() * 6] as const,
          scale: 0.015 + Math.pow(Math.random(), 3) * 0.07,
        };
      }),
    [count, inner, outer]
  );

  useLayoutEffect(() => {
    if (!mesh.current) return;
    const dummy = new Object3D();
    rocks.forEach((rock, i) => {
      dummy.position.set(...rock.position);
      dummy.rotation.set(...rock.rotation);
      dummy.scale.setScalar(rock.scale);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  }, [rocks]);

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.025 * system.timeScale.current;
    }
  });

  return (
    <group ref={group} rotation={[0.03, 0, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, count]} raycast={() => null}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#9c93b8" roughness={0.95} flatShading />
      </instancedMesh>
    </group>
  );
};

export default AsteroidBelt;
