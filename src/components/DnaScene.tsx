"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Line, OrbitControls } from "@react-three/drei";
import type { Group } from "three";

function Helix() {
  const ref = useRef<Group>(null);

  const points = useMemo(() => {
    const result: [number, number, number][] = [];
    for (let i = 0; i <= 60; i += 1) {
      const t = i / 60;
      const angle = t * Math.PI * 8;
      const radius = 90;
      result.push([Math.cos(angle) * radius, (t - 0.5) * 240, Math.sin(angle) * radius]);
    }
    return result;
  }, []);

  const pointsB = useMemo(() => {
    const result: [number, number, number][] = [];
    for (let i = 0; i <= 60; i += 1) {
      const t = i / 60;
      const angle = t * Math.PI * 8 + Math.PI;
      const radius = 90;
      result.push([Math.cos(angle) * radius, (t - 0.5) * 240, Math.sin(angle) * radius]);
    }
    return result;
  }, []);

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.35;
  });

  return (
    <group ref={ref}>
      <Line points={points} color="#4fb3ad" lineWidth={2} />
      <Line points={pointsB} color="#8fd6b4" lineWidth={2} />
    </group>
  );
}

export function DnaScene() {
  return (
    <div className="h-[28rem] w-full">
      <Canvas camera={{ position: [0, 0, 360], fov: 45 }} dpr={[1, 2]}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[2, 3, 2]} intensity={1.4} />
        <Helix />
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
}