"use client";

import React, { useState, useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
// @ts-ignore
import * as random from "maath/random/dist/maath-random.esm";

const StarBackground = (props: any) => {
  const ref: any = useRef();
  // Further reduced number of stars for better performance
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(999), { radius: 1.2 })
  );

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta/10;
    ref.current.rotation.y -= delta/15;
  })

  return (
    <group rotation={[0,0, Math.PI / 4]}>
        <Points
        ref={ref}
        positions={sphere}
        stride={3}
        frustumCulled
        {...props}
        >
            <PointMaterial
                transparent
                color="#fff"
                size={0.003}
                sizeAttenuation={true}
                depthWrite={false}
            />
        </Points>
    </group>
  )
};

// Add a simple div fallback for static generation with fewer stars
const StaticStarBackground = () => (
  <div className="w-full h-auto fixed inset-0 z-[20] bg-black">
    <div className="absolute inset-0" style={{ 
      backgroundImage: 'radial-gradient(white 1px, transparent 1px)', 
      backgroundSize: '50px 50px' 
    }}></div>
  </div>
);

const StarsCanvas = () => {
  // The server and the first client render must produce identical DOM, so both
  // emit the static version. Swapping to the Canvas only after mount keeps the
  // 3D background without tripping hydration.
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <StaticStarBackground />;
  }

  // In the browser, use the full 3D version
  return (
    <div className="w-full h-auto fixed inset-0 z-[20]">
      <Canvas camera={{position: [0, 0, 1]}}>
        <Suspense fallback={null}>
          <StarBackground />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
