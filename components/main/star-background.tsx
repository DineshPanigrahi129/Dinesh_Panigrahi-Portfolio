"use client";

import {
  Points,
  PointMaterial,
  type PointsInstancesProps,
} from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import * as random from "maath/random";
import { useState, useRef, Suspense } from "react";
import type { Points as PointsType } from "three";

export const StarBackground = (props: PointsInstancesProps) => {
  const ref = useRef<PointsType | null>(null);
  const [sphere] = useState(() => {
    // Three.js expects every point to contain a complete x/y/z triple.
    // 5,000 floats left an incomplete final vertex and produced NaN bounds.
    const generated = random.inSphere(new Float32Array(5001), {
      radius: 1.2,
    });

    // Keep only complete, finite vertices so invalid values never reach Three.js.
    const validPositions: number[] = [];
    for (let index = 0; index + 2 < generated.length; index += 3) {
      const x = generated[index];
      const y = generated[index + 1];
      const z = generated[index + 2];

      if (Number.isFinite(x) && Number.isFinite(y) && Number.isFinite(z)) {
        validPositions.push(x, y, z);
      }
    }

    return new Float32Array(validPositions);
  });

  useFrame((_state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points
        ref={ref}
        stride={3}
        positions={sphere}
        frustumCulled
        {...props}
      >
        <PointMaterial
          transparent
          color="#ff5266"
          size={0.0024}
          sizeAttenuation
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

export const StarsCanvas = () => (
  <div className="w-full h-auto fixed inset-0 -z-10">
    <Canvas camera={{ position: [0, 0, 1] }}>
      <Suspense fallback={null}>
        <StarBackground />
      </Suspense>
    </Canvas>
  </div>
);
