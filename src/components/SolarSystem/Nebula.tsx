import { useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BackSide } from "three";
import { nebulaFragment, nebulaVertex } from "./shaders";

const Nebula = () => {
  const compact = useThree((state) => state.size.width < 900);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime * (compact ? 0.35 : 1);
  });

  return (
    <mesh raycast={() => null}>
      <sphereGeometry args={[220, compact ? 24 : 48, compact ? 24 : 48]} />
      <shaderMaterial
        vertexShader={nebulaVertex}
        fragmentShader={nebulaFragment}
        uniforms={uniforms}
        side={BackSide}
        depthWrite={false}
      />
    </mesh>
  );
};

export default Nebula;
